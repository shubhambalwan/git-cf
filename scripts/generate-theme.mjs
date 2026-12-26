
import { readFileSync, writeFileSync } from "node:fs";

const config = readFileSync("theme.toml", "utf8");

const match = config.match(
  /^\s*selected\s*=\s*["']([a-z-]+)["']\s*$/m
);

if (!match) {
  throw new Error("Missing selected theme in theme.toml");
}

const selected = match[1];

const allowed = [
  "dacctal",
  "ember-haze",
  "violet-meadow",
  "afterglow",
];

if (!allowed.includes(selected)) {
  throw new Error(`Unknown theme: ${selected}`);
}

const output = `
// Generated from theme.toml. Do not edit manually.
import { themeToCSS } from "./index";

export const ACTIVE_THEME = "${selected}" as const;
export const THEME_CSS = themeToCSS(ACTIVE_THEME);
`;

writeFileSync("src/ui/themes/selected.ts", output.trimStart());

console.log(`Theme selected: ${selected}`);

