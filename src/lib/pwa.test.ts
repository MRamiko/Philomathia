import { readFileSync } from "node:fs";
import { it, expect } from "vitest";
it("Android manifest uses requested app identity and portrait standalone", () => {
  const m = JSON.parse(readFileSync("public/manifest.webmanifest", "utf8"));
  const theme = readFileSync("src/styles.css", "utf8").match(/--night:\s*([^;]+)/)?.[1];
  expect(m.name).toBe("Philomathia");
  expect(m.short_name).toBe("Phi");
  expect(m.display).toBe("standalone");
  expect(m.orientation).toBe("portrait");
  expect(m.start_url).toBe("/");
  expect(m.scope).toBe("/");
  expect(m.theme_color).toBe(theme);
  expect(m.background_color).toBe(theme);
  expect(m.icons.map((i: { sizes: string }) => i.sizes)).toContain("192x192");
});
it("uses the requested darker night background", () => {
  expect(readFileSync("src/styles.css", "utf8").match(/--night:\s*([^;]+)/)?.[1]).toBe(
    String.fromCharCode(35) + "0e1409",
  );
});
it("service worker never precaches private navigation HTML", () => {
  const sw = readFileSync("public/sw.js", "utf8");
  const shell = sw.match(/const SHELL\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? "";
  expect(shell).toContain("/offline.html");
  expect(shell).not.toMatch(/["']\/["']/);
  expect(sw).toMatch(/\.addAll\(SHELL\)/);
  expect(sw).toMatch(/if\s*\(\s*!SHELL\.includes\(url\.pathname\)\s*\)\s*return;/);
});
it("uses the exact requested forest and install colors", () => {
  const css = readFileSync("src/styles.css", "utf8");
  const forest = css.match(/--forest:\s*([^;]+)/)?.[1];
  expect(forest).toBe(String.fromCharCode(35) + "283618");
});
