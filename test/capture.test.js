"use strict";

const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const script = path.join(__dirname, "..", "skills", "unslop", "scripts", "capture.mjs");

function inTemp(work) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "unslop-capture-"));
  try {
    fs.writeFileSync(path.join(dir, "site.css"), "h1 { color: rgb(1, 2, 3); }");
    fs.writeFileSync(path.join(dir, "in.html"), `<!doctype html><html><head><title>T</title><link rel="stylesheet" href="site.css"></head>
<body onload="window.ran = 1"><h1>Orders</h1><div style="width:600px">wide</div><script>document.querySelector("h1").textContent = "Orders today"</script></body></html>`);
    return work(dir, (...args) => spawnSync(process.execPath, [script, ...args], { cwd: dir, encoding: "utf8", timeout: 90_000 }));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test("capture explains itself and rejects bad input", () => {
  inTemp((dir, run) => {
    assert.strictEqual(run("--help").status, 0);
    for (const [args, message] of [
      [[], /Give a page and a folder/],
      [["in.html", "out", "--widths", "abc"], /--widths takes whole numbers/],
      [["in.html", "out", "--widths", "50"], /--widths takes whole numbers/],
      [["in.html", "out", "--theme", "pink"], /--theme is light, dark or both/],
      [["missing.html", "out"], /Not an http address or an existing file/],
      [["ftp://example.com/x", "out"], /Not an http address/],
      [["in.html", "out", "--nope"], /nope/],
    ]) {
      const result = run(...args);
      assert.strictEqual(result.status, 1, args.join(" "));
      assert.match(result.stderr, message);
      assert.ok(!/\n\s+at /.test(result.stderr), "no stack trace");
    }
    assert.ok(!fs.existsSync(path.join(dir, "out")));
  });
});

test("capture does not replace earlier files unless told to", () => {
  inTemp((dir, run) => {
    fs.mkdirSync(path.join(dir, "out"));
    fs.writeFileSync(path.join(dir, "out", "375-light.png"), "keep");
    const result = run("in.html", "out", "--widths", "375");
    assert.strictEqual(result.status, 1);
    assert.match(result.stderr, /Already there: 375-light\.png/);
    assert.strictEqual(fs.readFileSync(path.join(dir, "out", "375-light.png"), "utf8"), "keep");
  });
});

test("capture saves pictures and an inert copy", (t) => {
  inTemp((dir, run) => {
    const result = run("in.html", "out", "--widths", "375,1280", "--theme", "both", "--copy");
    if (/Playwright was not found|Executable doesn't exist/.test(result.stderr)) return t.skip("no browser here");
    assert.strictEqual(result.status, 0, result.stderr);
    assert.deepStrictEqual(fs.readdirSync(path.join(dir, "out")).sort(), ["1280-dark.png", "1280-light.png", "375-dark.png", "375-light.png", "page.html"]);
    assert.match(result.stdout, /375-light\.png {2}scrolls sideways by \d+px/);
    assert.ok(!/1280-light\.png {2}scrolls/.test(result.stdout));
    const copy = fs.readFileSync(path.join(dir, "out", "page.html"), "utf8");
    assert.match(copy, /Orders today/);
    assert.match(copy, /<base href="file:/);
    assert.ok(!/<script|onload=/i.test(copy));
  });
});
