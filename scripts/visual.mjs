// Render the built catalog plus optional local site builds. Never fetch live assets.
import assert from "node:assert/strict";
import { mkdir, realpath } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { chromium } from "playwright";

const builds = ["catalog", ...process.argv.slice(2)];
const browser = await chromium.launch();
const failures = [];
await mkdir("visual-results", { recursive: true });
try {
  for (const entry of builds) {
    const [name, dir = name, path = "/"] = entry.split("=");
    assert.match(name, /^[a-z0-9.-]+$/i);
    const root = await realpath(dir);
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await page.route("**/*", async route => {
      const url = new URL(route.request().url());
      if (url.origin !== "https://layout.test") return route.abort();
      const file = url.pathname.endsWith("/") ? url.pathname + "index.html" : url.pathname;
      const asset = dir.endsWith(".next")
        ? (file.startsWith("/_next/") ? file.slice(6) : "/server/app" + file)
        : file;
      const target = await realpath(resolve(root, "." + asset)).catch(() => "");
      if (!target.startsWith(root + sep)) return route.fulfill({ status: 404 });
      await route.fulfill({ path: target });
    });
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("https://layout.test" + path);
      await page.locator(".kl-project-nav:visible").waitFor({ timeout: 5000 });
      await page.evaluate(() => document.fonts.ready);
      const metrics = await page.evaluate(() => {
        const size = el => parseFloat(getComputedStyle(el).fontSize);
        const visible = selector => [...document.querySelectorAll(selector)].filter(el => el.getBoundingClientRect().width > 2);
        const nav = visible(".kl-project-nav")[0];
        const rect = nav.getBoundingClientRect();
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          body: size(document.body),
          background: getComputedStyle(document.body).backgroundColor,
          ink: getComputedStyle(document.body).color,
          // Include inherited surfaces rather than measuring against transparent pixels.
          contrast: visible(".kl-project-nav a, .eva-preferences label").map(el => {
            const luminance = rgb => rgb.match(/[0-9]+/g).slice(0, 3).reduce((sum, channel, i) => {
              const x = Number(channel) / 255;
              const linear = x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
              return sum + linear * [.2126, .7152, .0722][i];
            }, 0);
            let parent = el;
            while (parent && getComputedStyle(parent).backgroundColor === "rgba(0, 0, 0, 0)") parent = parent.parentElement;
            const fg = luminance(getComputedStyle(el).color);
            const bg = luminance(parent ? getComputedStyle(parent).backgroundColor : "rgb(255,255,255)");
            return Number(((Math.max(fg, bg) + .05) / (Math.min(fg, bg) + .05)).toFixed(2));
          }),
          sections: visible(".kl-section, .hero, .section, .consult-hero, .home-opening").map(el => parseFloat(getComputedStyle(el).paddingTop)),
          header: visible(".kl-header, .site-header > nav, .page > header > .kl-nav, .resume-toolbar").map(el => el.offsetHeight),
          headings: ["h1", "h2", "h3"].map(tag => [...new Set(visible(tag).map(size))]),
          viewport: document.documentElement.clientWidth,
          footer: Math.round(rect.width),
          links: visible(".kl-project-nav a").map(el => el.offsetHeight),
          images: visible(".feature-art img, .article-art img, .scope-art, .boundary-art, .kl-feature, .kl-thumb")
            .map(el => Math.round(el.width / el.height * 100)),
          fonts: [...document.fonts].filter(face => face.status === "loaded").map(face => face.family),
        };
      });
      console.log(name, width, JSON.stringify(metrics));
      const small = width <= 768;
      const sizes = small ? [40, 26, 20] : [64, 32, 24];
      const check = (ok, reason) => { if (!ok) failures.push([name, width, reason]); };
      check(metrics.overflow <= 1, "horizontal overflow");
      check(metrics.body === 16, "body size");
      check(metrics.header.length === 1 && metrics.header[0] >= 80, "header");
      check(metrics.sections.every(value => value === (small ? 40 : 64)), "section rhythm");
      check(Math.min(...metrics.contrast) >= 4.5, "footer and theme contrast");
      check(metrics.background !== "rgb(255, 255, 255)", "unexpected light background");
      check(metrics.headings.every((values, i) => values.every(v => v === sizes[i])), "heading hierarchy");
      check(Math.abs(metrics.footer - Math.min(1120, metrics.viewport - (small ? 32 : 64))) <= 1, "footer width");
      check(metrics.links.length === 7 && Math.min(...metrics.links) >= 44, "footer targets");
      check(metrics.images.every(ratio => Math.abs(ratio - 178) <= 1), "artwork ratio");
      check(metrics.fonts.some(f => f.includes("Geist Mono")), "mono font");
      await page.screenshot({ path: "visual-results/" + name + "-" + width + ".png", animations: "disabled" });
      const first = page.locator(".kl-project-nav:visible a").first();
      await first.focus();
      await page.keyboard.press("Tab");
      check(await page.locator(".kl-project-nav:visible a").nth(1).evaluate(a =>
        a.matches(":focus-visible") && getComputedStyle(a).outlineStyle !== "none"), "keyboard focus");
      check(metrics.fonts.some(f => f.includes("Barlow")), "condensed display font");
      check(await page.locator("[data-eva-theme-control]").count() === 0, "theme selector");
      if (name === "catalog") {
        for (const theme of ["modern", "mono", "original", "materia"]) {
          await page.evaluate(theme => window.dispatchEvent(new StorageEvent("storage", {
            key: "kl-evangelion", newValue: JSON.stringify({theme, fx: false}),
          })), theme);
          check(await page.evaluate(() => document.documentElement.dataset.evaTheme === "original"
            && document.documentElement.dataset.evaFx === "off"
            && document.documentElement.scrollWidth <= innerWidth), theme);
        }
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
assert.deepEqual(failures, []);
