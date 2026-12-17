// WCAG 2 contrast guard. Reads colour tokens from src/styles/global.css:
// light values from the @theme block, dark values from the dark-mode :root override.
// Exits 0 when every required pair passes, 1 otherwise.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const cssPath = fileURLToPath(new URL("../src/styles/global.css", import.meta.url));
const css = readFileSync(cssPath, "utf8");

/** Return the text between the first `{` after `marker` and its matching `}`. */
function block(source, marker) {
  const start = source.indexOf(marker);
  if (start === -1) return "";
  const open = source.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}" && --depth === 0) return source.slice(open + 1, i);
  }
  return "";
}

function tokens(text) {
  const out = {};
  for (const m of text.matchAll(/--color-([a-z-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    out[m[1]] = m[2].toLowerCase();
  }
  return out;
}

const darkMedia = block(css, "@media (prefers-color-scheme: dark)");
const modes = {
  light: tokens(block(css, "@theme")),
  dark: tokens(block(darkMedia, ":root")),
};

function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const areas = ["language", "vision", "efficient", "robotics"];
const pairs = [
  ["ink", "paper", 7],
  ["ink", "surface", 7],
  ["heading", "paper", 7],
  ["muted", "paper", 4.5],
  ["muted", "surface", 4.5],
  ["accent", "paper", 4.5],
  ["accent", "surface", 4.5],
  ["edge", "paper", 3],
  ["edge", "surface", 3],
  ["accent-ink", "accent", 4.5],
  ...areas.map((a) => [a, "paper", 3]),
];

const rows = [];
let failed = false;
for (const [mode, t] of Object.entries(modes)) {
  for (const [fg, bg, required] of pairs) {
    const missing = [fg, bg].filter((n) => !t[n]);
    const r = missing.length ? null : ratio(t[fg], t[bg]);
    const ok = r !== null && r >= required;
    if (!ok) failed = true;
    rows.push({
      pair: `${fg} / ${bg}`,
      mode,
      ratio: r === null ? `missing ${missing.join(", ")}` : r.toFixed(2),
      required: `${required}`,
      result: ok ? "pass" : "FAIL",
    });
  }
}

const cols = ["pair", "mode", "ratio", "required", "result"];
const widths = cols.map((c) => Math.max(c.length, ...rows.map((r) => r[c].length)));
const line = (r) => cols.map((c, i) => r[c].padEnd(widths[i])).join("  ");
console.log(line(Object.fromEntries(cols.map((c) => [c, c]))));
console.log(widths.map((w) => "-".repeat(w)).join("  "));
rows.forEach((r) => console.log(line(r)));
console.log(failed ? "\nContrast check FAILED" : "\nContrast check passed");
process.exit(failed ? 1 : 0);
