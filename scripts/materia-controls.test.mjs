// node --test scripts/materia-controls.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  PRESETS,
  DEFAULT_PREFS,
  MUSIC_STEPS,
  parsePrefs,
  serializePrefs,
  presetVars,
  cookieDomainFor,
  readCookie,
} from "../src/themes/materia-controls.js";

test("defaults are sound off, music off, blue windows", () => {
  assert.deepEqual({ ...DEFAULT_PREFS }, { sfx: false, music: false, preset: "blue" });
  assert.equal(PRESETS[0].id, "blue");
  assert.equal(PRESETS[0].tl, "#0000b0", "blue matches materia.css's default top-left corner");
});

test("presets have unique ids, plain labels and four hex corners", () => {
  const ids = new Set();
  for (const p of PRESETS) {
    assert.ok(!ids.has(p.id), `duplicate id ${p.id}`);
    ids.add(p.id);
    assert.match(p.id, /^[a-z]+$/);
    for (const corner of ["tl", "tr", "bl", "br"]) assert.match(p[corner], /^#[0-9a-f]{6}$/);
    assert.doesNotMatch(p.label, /shinra|midgar|saucer|mako/i, "labels avoid game names");
  }
  assert.equal(PRESETS.length, 6);
});

test("parsePrefs reads valid values", () => {
  assert.deepEqual(parsePrefs("1.0.green"), { sfx: true, music: false, preset: "green" });
  assert.deepEqual(parsePrefs("0.1.gold"), { sfx: false, music: true, preset: "gold" });
  assert.deepEqual(parsePrefs(" 1.1.midnight "), { sfx: true, music: true, preset: "midnight" });
});

test("parsePrefs falls back to defaults on anything malformed", () => {
  for (const bad of [null, undefined, "", "yes", "2.0.blue", "1.0", "1.0.BLUE", "1.0.blue;x", 42, "1.0.blue.extra"]) {
    assert.deepEqual(parsePrefs(bad), { ...DEFAULT_PREFS }, String(bad));
  }
  assert.deepEqual(parsePrefs("1.1.purple"), { sfx: true, music: true, preset: "blue" }, "unknown preset only");
});

test("serializePrefs round-trips and never writes an unknown preset", () => {
  for (const prefs of [
    { sfx: true, music: false, preset: "crimson" },
    { sfx: false, music: true, preset: "violet" },
  ]) {
    assert.deepEqual(parsePrefs(serializePrefs(prefs)), prefs);
  }
  assert.equal(serializePrefs({ sfx: 1, music: 0, preset: "<script>" }), "1.0.blue");
  assert.equal(serializePrefs(undefined), "0.0.blue");
});

test("presetVars sets both the design-system and materia-ui-css corner variables", () => {
  const vars = presetVars("crimson");
  assert.equal(vars["--kl-materia-win-tl"], "#941628");
  assert.equal(vars["--mako-win-br"], "#20040a");
  assert.equal(Object.keys(vars).length, 8);
  assert.deepEqual(presetVars("nope"), presetVars("blue"));
});

test("cookieDomainFor shares only across kieferland.dev", () => {
  assert.equal(cookieDomainFor("kieferland.dev"), ".kieferland.dev");
  assert.equal(cookieDomainFor("blog.kieferland.dev"), ".kieferland.dev");
  assert.equal(cookieDomainFor("LEARN.kieferland.dev."), ".kieferland.dev");
  for (const host of ["localhost", "127.0.0.1", "evilkieferland.dev", "kieferland.dev.example.com", "resume.vercel.app", "", undefined]) {
    assert.equal(cookieDomainFor(host), null, String(host));
  }
});

test("readCookie finds only its own cookie", () => {
  assert.equal(readCookie("a=1; kl-materia=1.0.gold; b=2"), "1.0.gold");
  assert.equal(readCookie("xkl-materia=1.1.gold"), null);
  assert.equal(readCookie(""), null);
});

test("the music loop is eight bars of eighth notes with audible frequencies", () => {
  assert.equal(MUSIC_STEPS.length, 64);
  for (const step of MUSIC_STEPS) {
    assert.ok(step.lead > 200 && step.lead < 1200, `lead ${step.lead}`);
    if (step.bass !== null) assert.ok(step.bass > 40 && step.bass < 200, `bass ${step.bass}`);
  }
});

test("the module ships no audio files, network calls or inline-style strings", () => {
  const source = readFileSync(new URL("../src/themes/materia-controls.js", import.meta.url), "utf8");
  assert.doesNotMatch(source, /\.(mp3|ogg|wav|m4a)\b/);
  assert.doesNotMatch(source, /\bfetch\(|XMLHttpRequest|new Audio\(|https?:\/\/(?!materia-ui\.com)/);
  assert.doesNotMatch(source, /style=|innerHTML|eval\(/);
});

test("the run-once flag on <html> is not the mount attribute (regression: controls drawn twice)", () => {
  const source = readFileSync(new URL("../src/themes/materia-controls.js", import.meta.url), "utf8");
  assert.match(source, /querySelectorAll\("\[data-kl-controls\]"\)/);
  assert.doesNotMatch(source, /documentElement\.dataset\.klControls\b/);
  assert.doesNotMatch(source, /documentElement\.setAttribute\("data-kl-controls"/);
});

test("dist copy matches the source", () => {
  const src = readFileSync(new URL("../src/themes/materia-controls.js", import.meta.url), "utf8");
  const dist = readFileSync(new URL("../dist/materia-controls.js", import.meta.url), "utf8");
  assert.equal(dist, src, "run node scripts/build.mjs");
});
