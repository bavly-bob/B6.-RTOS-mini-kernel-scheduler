// The built-in runs must be exactly the engine runs in runs/, and every one must pass the import validator.
// Run: node --test dashboard/bundle.test.js
"use strict";
const test = require("node:test");
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { build } = require("./bundle-runs.js");
const { validateRun } = require("./app.js");

test("runs.bundle.js is up to date with runs/ (re-run: node dashboard/bundle-runs.js)", () => {
  assert.strictEqual(fs.readFileSync(path.join(__dirname, "runs.bundle.js"), "utf8"), build());
});

test("every built-in run is a valid engine run", () => {
  const runs = require("./runs.bundle.js");
  assert(runs.length > 0);
  for (const { name, run } of runs) {
    assert.deepStrictEqual(validateRun(run), [], name);
    assert.strictEqual(run.run.evidenceType, "engine_run", name);
  }
});
