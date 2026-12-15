import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../src/themes/evangelion-controls.js", import.meta.url), "utf8");
const key = "kl-evangelion";

function mount(value = null, reducedMotion = false) {
  const document = new EventTarget();
  const window = new EventTarget();
  const reduced = new EventTarget();
  reduced.matches = reducedMotion;
  window.matchMedia = () => reduced;
  const theme = { matches: (selector) => selector.startsWith("select") };
  const fx = { matches: (selector) => selector.startsWith("input") };
  document.documentElement = { dataset: {} };
  document.querySelectorAll = (selector) => selector.startsWith("select") ? [theme] : selector.startsWith("input") ? [fx] : [];
  const listeners = new Map();
  document.addEventListener = (name, listener) => listeners.set(name, listener);
  const localStorage = { getItem: () => value, setItem: (_, next) => { value = next; } };
  runInNewContext(source, { document, window, localStorage });
  return {
    root: document.documentElement.dataset,
    theme,
    fx,
    preference: () => JSON.parse(localStorage.getItem(key)),
    change: (target) => listeners.get("change")({ target }),
    reduced,
    window,
  };
}

test("defaults to Original with FX on and ignores corrupt or unknown preferences", () => {
  for (const value of [null, "{broken", '{"theme":"unknown","fx":"on"}']) {
    const { root, theme, fx } = mount(value);
    assert.equal(root.evaTheme, "original");
    assert.equal(root.evaFx, "on");
    assert.equal(theme.value, undefined);
    assert.equal(fx.checked, true);
  }
});

test("fresh visits respect reduced motion while keeping the FX preference enabled", () => {
  const page = mount(null, true);
  assert.equal(page.root.evaTheme, "original");
  assert.equal(page.root.evaFx, "off");
  assert.equal(page.fx.checked, true);
});

test("legacy Modern cannot override Original and FX off survives", () => {
  const page = mount('{"theme":"modern","fx":false}');
  assert.equal(page.root.evaTheme, "original");
  assert.equal(page.root.evaFx, "off");
  assert.equal(page.fx.checked, false);
});

test("legacy themes are ignored on reload and reduced motion suppresses the saved FX preference", () => {
  const page = mount();
  page.fx.checked = true;
  page.change(page.fx);
  for (const theme of ["original", "modern", "mono", "materia"]) {
    page.theme.value = theme;
    page.change(page.theme);
    const reloaded = mount(JSON.stringify({ ...page.preference(), theme }));
    assert.equal(reloaded.root.evaTheme, "original");
    assert.equal(reloaded.root.evaFx, "on");
    assert.equal(reloaded.fx.checked, true);
  }
  page.reduced.matches = true;
  page.reduced.dispatchEvent(new Event("change"));
  assert.equal(page.root.evaFx, "off");
  assert.equal(page.preference().fx, true);
  page.reduced.matches = false;
  page.reduced.dispatchEvent(new Event("change"));
  assert.equal(page.root.evaFx, "on");
});

test("the distributed runtime and styles match their sources", () => {
  for (const file of ["evangelion.css", "evangelion-controls.js", "evangelion-preferences.html"]) {
    assert.equal(readFileSync(new URL(`../dist/${file}`, import.meta.url), "utf8"),
      readFileSync(new URL(`../src/themes/${file}`, import.meta.url), "utf8"));
  }
});
