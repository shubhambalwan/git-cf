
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

type SemanticColors = {
  bg: string;
  surface: string;
  surfaceRaised: string;
  border: string;
  text: string;
  textMuted: string;
  accent: string;
  accentHover: string;
  rose: string;
  violet: string;
  amber: string;
  success: string;
  danger: string;
  warning: string;
  info: string;
};

function semanticToCgit(colors: SemanticColors) {
  return {
    "cl-black": colors.bg,
    "cl-gray-0": colors.bg,
    "cl-gray-1": colors.surface,
    "cl-gray-2": colors.surfaceRaised,
    "cl-gray-3": colors.border,
    "cl-gray-4": colors.border,
    "cl-gray-5": colors.textMuted,
    "cl-gray-6": colors.textMuted,
    "cl-gray-7": colors.textMuted,
    "cl-gray-8": colors.text,
    "cl-gray-9": colors.text,
    "cl-gray-10": colors.text,
    "cl-white": colors.text,

    "cl-red-6": colors.danger,
    "cl-red-7": colors.danger,
    "cl-orange-6": colors.accent,
    "cl-orange-7": colors.accentHover,
    "cl-yellow": colors.warning,
    "cl-green-6": colors.success,
    "cl-green-7": colors.success,
    "cl-cyan-6": colors.info,
    "cl-cyan-7": colors.info,
    "cl-blue-6": colors.info,
    "cl-blue-8": colors.violet,
    "cl-magenta-7": colors.rose,
    "cl-magenta-8": colors.rose,
  };
}

export function themeToCSS(name: ThemeName): string {
  const selected = getTheme(name);
  const colors = selected.colors;

  const variables = "bg" in colors
    ? semanticToCgit(colors as SemanticColors)
    : colors;

  const declarations = Object.entries(variables)
    .map(([key, value]) => `  --${key}: ${value};`)
    .join("\n");

  return `:root {\n  color-scheme: dark;\n${declarations}\n}`;
}

