import React, { createContext, useContext, useMemo } from "react";

import { SKINS, type Skin, type SkinColors, type SkinName } from "./theme";

export type ColorScheme = "light" | "dark";

export type Theme = {
  /** 皮肤名，对应 tokens.json 的 skins 键 */
  name: SkinName;
  scheme: ColorScheme;
  colors: SkinColors;
  metrics: Skin["metrics"];
};

/**
 * 解析皮肤。没有深色版本的皮肤（例如高德）在深色下回落到亮色，
 * 而不是硬造一套未经验证的颜色。
 */
export function resolveTheme(name: SkinName, scheme: ColorScheme): Theme {
  const skin = SKINS[name] as Skin;
  const colors = scheme === "dark" ? skin.colors.dark ?? skin.colors.light : skin.colors.light;
  return { name, scheme, colors, metrics: skin.metrics };
}

const FALLBACK = resolveTheme("neutral", "light");

const ThemeContext = createContext<Theme>(FALLBACK);

export function ThemeProvider({
  skin = "neutral",
  scheme = "light",
  children,
}: {
  skin?: SkinName;
  scheme?: ColorScheme;
  children: React.ReactNode;
}) {
  const value = useMemo(() => resolveTheme(skin, scheme), [skin, scheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}

/** 换肤时只想改颜色、不改布局的场景。 */
export function useColors(): SkinColors {
  return useTheme().colors;
}
