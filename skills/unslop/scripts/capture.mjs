#!/usr/bin/env node
// Opens one page in a browser and saves pictures of it at several widths,
// plus an optional editable copy. Needs Playwright in the current project.
import { createRequire } from "node:module";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const HELP = `Usage: node capture.mjs <url or .html file> <folder> [options]

  --widths 375,768,1280,1920   window widths to capture
  --theme light|dark|both      color scheme to ask the page for (default light)
  --copy                       also save page.html, the rendered page without scripts
  --force                      replace files from an earlier capture`;

class Problem extends Error {}

function readOptions(argv) {
  let parsed;
  try {
    parsed = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        widths: { type: "string", default: "375,768,1280,1920" },
        theme: { type: "string", default: "light" },
        copy: { type: "boolean", default: false },
        force: { type: "boolean", default: false },
        help: { type: "boolean", short: "h", default: false },
      },
    });
  } catch (error) {
    throw new Problem(error.message);
  }
  const { values, positionals } = parsed;
  if (values.help) return { help: true };
  if (positionals.length !== 2) throw new Problem("Give a page and a folder.");
  const widths = [...new Set(values.widths.split(",").map((part) => Number(part.trim())))];
  if (!widths.every((n) => Number.isInteger(n) && n >= 200 && n <= 4000)) {
    throw new Problem("--widths takes whole numbers from 200 to 4000, separated by commas.");
  }
  if (!["light", "dark", "both"].includes(values.theme)) throw new Problem("--theme is light, dark or both.");
  return {
    address: toAddress(positionals[0]),
    folder: path.resolve(positionals[1]),
    widths,
    themes: values.theme === "both" ? ["light", "dark"] : [values.theme],
    copy: values.copy,
    force: values.force,
  };
}

function toAddress(input) {
  if (/^https?:\/\//i.test(input)) {
    if (!URL.canParse(input)) throw new Problem(`Not a web address: ${input}`);
    return input;
  }
  const file = path.resolve(input);
  if (existsSync(file) && statSync(file).isFile()) return pathToFileURL(file).href;
  throw new Problem(`Not an http address or an existing file: ${input}`);
}

function loadPlaywright() {
  const fromProject = createRequire(path.join(process.cwd(), "capture.cjs"));
  for (const name of ["playwright", "playwright-core", "@playwright/test"]) {
    try {
      return fromProject(name).chromium;
    } catch (error) {
      if (error.code !== "MODULE_NOT_FOUND") throw error;
    }
  }
  throw new Problem("Playwright was not found. Ask the user first, then add it to the project with: npm install --save-dev playwright");
}

// Runs inside the page. Returns the rendered document with readable styles
// written into it and anything that can execute taken out.
function serialize() {
  const css = new Map();
  for (const sheet of document.styleSheets) {
    if (sheet.ownerNode?.tagName !== "LINK") continue;
    try {
      const rules = Array.from(sheet.cssRules, (rule) => rule.cssText).join("\n");
      const base = sheet.href || document.baseURI;
      css.set(sheet.ownerNode, rules.replace(/url\((["']?)(?!data:|#)([^"')]+)\1\)/g, (all, quote, link) => {
        try {
          return `url("${new URL(link, base).href}")`;
        } catch {
          return all;
        }
      }));
    } catch {
      // Another site's stylesheet cannot be read. Its link stays in the copy.
    }
  }
  const originals = document.querySelectorAll("*");
  const root = document.documentElement.cloneNode(true);
  const clones = [root, ...root.querySelectorAll("*")];
  originals.forEach((element, index) => {
    if (!css.has(element)) return;
    const style = document.createElement("style");
    style.textContent = css.get(element);
    if (element.media) style.media = element.media;
    clones[index].replaceWith(style);
  });
  for (const element of root.querySelectorAll("script, noscript, base, meta[http-equiv]")) element.remove();
  for (const element of [root, ...root.querySelectorAll("*")]) {
    for (const { name, value } of [...element.attributes]) {
      if (/^on/i.test(name) || /^\s*javascript:/i.test(value)) element.removeAttribute(name);
    }
  }
  const base = document.createElement("base");
  base.href = document.baseURI;
  root.querySelector("head").prepend(base);
  return `<!doctype html>\n${root.outerHTML}\n`;
}

async function capture(options) {
  const names = options.themes.flatMap((theme) => options.widths.map((width) => ({ theme, width, file: `${width}-${theme}.png` })));
  const files = [...names.map((n) => n.file), ...(options.copy ? ["page.html"] : [])];
  const taken = files.filter((name) => existsSync(path.join(options.folder, name)));
  if (taken.length && !options.force) throw new Problem(`Already there: ${taken.join(", ")}. Choose another folder or add --force.`);

  const chromium = loadPlaywright();
  const browser = await chromium.launch();
  try {
    mkdirSync(options.folder, { recursive: true });
    let copied = !options.copy;
    for (const { theme, width, file } of names) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: theme, reducedMotion: "reduce" });
      const response = await page.goto(options.address, { waitUntil: "load", timeout: 45_000 });
      if (response && !response.ok() && response.status() !== 304) throw new Problem(`The page answered with status ${response.status()}.`);
      await page.waitForLoadState("networkidle", { timeout: 5_000 }).catch(() => {});
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      await page.screenshot({ path: path.join(options.folder, file), fullPage: true });
      console.log(`${file}${overflow > 0 ? `  scrolls sideways by ${overflow}px` : ""}`);
      if (!copied) {
        writeFileSync(path.join(options.folder, "page.html"), await page.evaluate(serialize));
        console.log("page.html");
        copied = true;
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

try {
  const options = readOptions(process.argv.slice(2));
  if (options.help) console.log(HELP);
  else await capture(options);
} catch (error) {
  console.error(error instanceof Problem ? `${error.message}\n\n${HELP}` : `Capture failed: ${error.message}`);
  process.exitCode = 1;
}
