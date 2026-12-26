import { theme as dacctal } from "./dacctal";
import { theme as emberHaze } from "./ember-haze";
import { theme as violetMeadow } from "./violet-meadow";
import { theme as afterglow } from "./afterglow";

export const themes = {
  dacctal,
  "ember-haze": emberHaze,
  "violet-meadow": violetMeadow,
  afterglow,
} as const;

export type ThemeName = keyof typeof themes;

export function getTheme(name: ThemeName) {
  return themes[name];
}

export function themeToCSS(name: ThemeName): string {
  const selected = getTheme(name);

  const variables = Object.entries(selected.colors)
    .map(([key, value]) =>
      `--${key.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`)}: ${value};`
    )
    .join("\n");

  return `:root {\n  color-scheme: dark;\n  ${variables}\n}`;
}
