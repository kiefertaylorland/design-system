import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../src/themes/evangelion-controls.js", import.meta.url), "utf8");
test("Original and FX off are enforced without reading legacy preferences", () => {
  const document = new EventTarget();
  const shell = { dataset: { theme: "modern", halation: "on" }, removeAttribute(name) { assert.equal(name, "data-fui"); } };
  document.documentElement = { dataset: { evaTheme: "modern", evaFx: "on" } };
  document.readyState = "loading";
  document.querySelectorAll = () => [shell];
  runInNewContext(source, { document });
  assert.equal(document.documentElement.dataset.evaTheme, "original");
  assert.equal(document.documentElement.dataset.evaFx, "off");
  assert.equal(shell.dataset.halation, "off");
  document.dispatchEvent(new Event("DOMContentLoaded"));
  assert.equal(document.documentElement.dataset.evaFx, "off");
  assert.equal(shell.dataset.theme, "original");
  assert.doesNotMatch(source, /localStorage|data-eva-fx-control/);
});
test("the exported markup has no FX checkbox", () => {
  assert.doesNotMatch(readFileSync(new URL("../src/themes/evangelion-preferences.html", import.meta.url), "utf8"), /<input|<form|data-eva-fx-control/);
});

test("the distributed runtime and styles match their sources", () => {
  for (const file of ["evangelion.css", "evangelion-controls.js", "evangelion-preferences.html"]) {
    assert.equal(readFileSync(new URL(`../dist/${file}`, import.meta.url), "utf8"),
      readFileSync(new URL(`../src/themes/${file}`, import.meta.url), "utf8"));
  }
});
