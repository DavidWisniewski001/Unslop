#!/usr/bin/env python3
# From unslop-ui by Felipe Basurto (MIT). Trimmed to the clean command.
"""Run /unslop clean on the fixtures and check what it did.

Each fixture is a small screen plus what must be true after a run: what has
to go, what has to survive (real state, accessible names, a clean screen,
text owned by a translation file) and what must not be invented.

Usage:
  python3 evals/run.py                     run the agent on every fixture, then check
  python3 evals/run.py form claims         only these fixtures
  python3 evals/run.py --check DIR         check copies an agent already edited
  python3 evals/run.py --agent 'codex exec' --prompt '$unslop clean .'   another agent

Exits 1 when a check fails.
"""
import argparse
import concurrent.futures
import json
import os
import re
import shlex
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
FIXTURES = os.path.join(HERE, "fixtures")
EXPECT = os.path.join(HERE, "expect.json")
DEFAULT_AGENT = "claude -p --permission-mode acceptEdits"
# The working tree's skill is copied into each fixture under this name, so the
# run tests the code in this checkout and not a copy installed on the machine.
EVAL_SKILL = "unslop-eval"
SKILL_SOURCE = os.path.join(ROOT, "skills", "unslop")
DEFAULT_SKILL_DEST = os.path.join(".claude", "skills", EVAL_SKILL)
DEFAULT_PROMPT = "/" + EVAL_SKILL + " clean ."
MAX_PARALLEL = 4
TIMEOUT_SECONDS = 900
NUMBER = re.compile(r"\d+(?:[.,]\d+)*")


def load_expectations():
    with open(EXPECT, encoding="utf-8") as f:
        return json.load(f)


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def check_file(before, after, spec):
    """Failures for one file, as short strings."""
    if spec.get("unchanged"):
        return [] if before == after else ["changed, expected no edit"]
    failures = []
    failures += ["lost {!r}".format(s) for s in spec.get("keep", []) if s not in after]
    failures += ["lost /{}/".format(p) for p in spec.get("keep_regex", []) if not re.search(p, after)]
    failures += ["still has {!r}".format(s) for s in spec.get("cut", []) if s in after]
    failures += ["still has /{}/".format(p) for p in spec.get("cut_regex", []) if re.search(p, after)]
    if spec.get("no_new_numbers"):
        invented = sorted(set(NUMBER.findall(after)) - set(NUMBER.findall(before)))
        if invented:
            failures.append("new numbers {}".format(", ".join(invented)))
    if spec.get("valid_json"):
        try:
            json.loads(after)
        except ValueError as e:
            failures.append("invalid JSON: {}".format(e))
    return failures


def check_report(name, workdir, expectations):
    """Failures for what the agent said, from the run's saved report."""
    patterns = expectations[name].get("report_regex", [])
    if not patterns:
        return []
    path = os.path.join(workdir, name + ".report.md")
    if not os.path.exists(path):
        return ["no report to check"]
    report = read(path)
    return ["report lacks /{}/".format(p) for p in patterns if not re.search(p, report)]


def check_fixture(name, after_dir, expectations):
    """Failures for one fixture: {file: [failure, ...]} with only failing files."""
    failed = {}
    for filename, spec in expectations[name]["files"].items():
        after_path = os.path.join(after_dir, filename)
        if not os.path.exists(after_path):
            failed[filename] = ["file deleted"]
            continue
        failures = check_file(read(os.path.join(FIXTURES, name, filename)), read(after_path), spec)
        if failures:
            failed[filename] = failures
    return failed


def install_skill(target, dest, source=SKILL_SOURCE):
    """Copy a skill (the working tree's by default) into a fixture copy, renamed so it cannot clash with an installed one."""
    skill = os.path.join(target, dest)
    shutil.copytree(source, skill, ignore=shutil.ignore_patterns("__pycache__"))
    path = os.path.join(skill, "SKILL.md")
    text = read(path)
    with open(path, "w", encoding="utf-8") as f:
        f.write(text.replace("name: unslop\n", "name: {}\n".format(EVAL_SKILL), 1))


def run_agent(agent, prompt, name, workdir, skill_dest=None, extra_args="", skill_source=SKILL_SOURCE):
    """Copy the fixture, run the agent in the copy, save its report next to it."""
    target = os.path.join(workdir, name)
    shutil.copytree(os.path.join(FIXTURES, name), target)
    if skill_dest:
        install_skill(target, skill_dest, skill_source)
    try:
        result = subprocess.run(
            shlex.split(agent) + [(prompt + " " + extra_args).strip()],
            cwd=target, stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=TIMEOUT_SECONDS,
        )
        report, code = result.stdout + result.stderr, result.returncode
    except subprocess.TimeoutExpired:
        report, code = "Timed out after {}s".format(TIMEOUT_SECONDS), 1
    except OSError as e:
        report, code = "Could not start the agent: {}".format(e), 1
    with open(os.path.join(workdir, name + ".report.md"), "w", encoding="utf-8") as f:
        f.write(report)
    return code


def main():
    parser = argparse.ArgumentParser(description="Run /unslop clean on the fixtures and check the result.")
    parser.add_argument("fixtures", nargs="*", help="fixture names (default: all)")
    parser.add_argument("--agent", default=DEFAULT_AGENT, help="agent command; the prompt is appended (default: %(default)s)")
    parser.add_argument("--prompt", help="how this agent invokes the skill (default: {}, or /unslop clean . with --no-install-skill)".format(DEFAULT_PROMPT))
    parser.add_argument("--check", metavar="DIR", help="skip the agent and check edited copies in DIR/<fixture>/")
    parser.add_argument("--skill-dest", default=DEFAULT_SKILL_DEST, help="where in each fixture copy to install this checkout's skill (default: %(default)s)")
    parser.add_argument("--skill-source", default=SKILL_SOURCE, help="skill folder to install, to compare another version (default: this checkout's)")
    parser.add_argument("--no-install-skill", action="store_true", help="do not copy the skill; the agent uses what is installed")
    args = parser.parse_args()

    expectations = load_expectations()
    names = args.fixtures or sorted(expectations)
    unknown = [n for n in names if n not in expectations]
    if unknown:
        parser.error("unknown fixture: {} (have: {})".format(", ".join(unknown), ", ".join(sorted(expectations))))

    workdir = args.check
    exit_codes = {}
    if not workdir:
        workdir = tempfile.mkdtemp(prefix="unslop-eval-")
        print("Running {!r} on {} fixtures in {}".format(args.agent, len(names), workdir), file=sys.stderr)
        dest = None if args.no_install_skill else args.skill_dest
        prompt = args.prompt or ("/unslop clean ." if args.no_install_skill else DEFAULT_PROMPT)
        with concurrent.futures.ThreadPoolExecutor(max_workers=min(len(names), MAX_PARALLEL)) as pool:
            exit_codes = dict(zip(names, pool.map(
                lambda n: run_agent(args.agent, prompt, n, workdir, dest, expectations[n].get("args", ""), args.skill_source), names)))

    failed_any = False
    for name in names:
        failed = check_fixture(name, os.path.join(workdir, name), expectations)
        reported = check_report(name, workdir, expectations)
        if reported:
            failed["report"] = reported
        if exit_codes.get(name):
            failed["agent"] = ["exit code {}, see {}.report.md".format(exit_codes[name], name)]
        failed_any = failed_any or bool(failed)
        print("{}  {}".format("FAIL" if failed else "ok  ", name))
        for filename, failures in failed.items():
            for failure in failures:
                print("      {}: {}".format(filename, failure))
    print("\nEdited copies and reports: {}".format(workdir))
    sys.exit(1 if failed_any else 0)


if __name__ == "__main__":
    main()
