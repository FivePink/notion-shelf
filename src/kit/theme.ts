// AUTO-GENERATED from kit/tokens.json by kit/scripts/gen_tokens.py.
// Do not edit by hand: run `python kit/scripts/gen_tokens.py --write`.

export const META = { name: "ui-kit", version: "0.1.0", note: "唯一真源。改这里，跑 scripts/gen_tokens.py --write 生成 src/theme.ts 与 src/tokens.css。数值单位为 dp（= 参考截图 px / refDensity）。", refWidth: 1080, refDensity: 2.75, wideRowMaxDp: 600, hitMinDp: 48 } as const;

export const SCALE = { space: [2, 4, 6, 8, 12, 16, 20, 24, 32, 40], radius: [8, 12, 16, 20, 24, 28, 32, 40, 999], font: [10, 11, 12, 13, 14, 15, 16, 17, 20, 24, 28], motion: { fast: 120, base: 200, slow: 320, spring: { damping: 34, stiffness: 340, mass: 1 } } } as const;

export type SkinColors = {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  accentSoft: string;
  tabbar: string;
  tabSelected: string;
  shadow: string;
};

export type SkinMetrics = {
  barHeight: number;
  insetX: number;
  radius: number;
  tabRadius: number;
  iconSize: number;
  labelSize: number;
  tabPadding: number;
  bottomGap: number;
  wideRowMaxDp: number | null;
};

export type Skin = {
  label: string;
  sourcePx: string;
  colors: { light: SkinColors; dark: SkinColors | null };
  metrics: SkinMetrics;
};

export const SKINS = {
  neutral: {
    label: "中性默认",
    sourcePx: "无原版来源，按 TOKI 校准版的比例做的中性皮肤",
    colors: {
      light: { bg: "#F6F7F8", surface: "#FFFFFF", ink: "#1B1C1E", muted: "#8A8B8D", line: "#E9EAEB", accent: "#2F6BFF", accentSoft: "#EAF0FF", tabbar: "#FFFFFF", tabSelected: "#F6F7F8", shadow: "rgba(31,34,37,0.12)" },
      dark: { bg: "#1C1C1E", surface: "#2C2C2E", ink: "#F2F2F7", muted: "#9A9AA0", line: "#3A3A3C", accent: "#6E9BFF", accentSoft: "#233257", tabbar: "#2C2C2E", tabSelected: "#3A3A3C", shadow: "rgba(0,0,0,0.4)" },
    },
    metrics: { barHeight: 64, insetX: 20, radius: 32, tabRadius: 28, iconSize: 28, labelSize: 12, tabPadding: 4, bottomGap: 8, wideRowMaxDp: 600 },
  },
  toki: {
    label: "TOKI",
    sourcePx: "toki-shelf-app/src/toki/config.ts（1080×2400@440）",
    colors: {
      light: { bg: "#F6F7F8", surface: "#FFFFFF", ink: "#1B1C1E", muted: "#8A8B8D", line: "#E9EAEB", accent: "#1B1C1E", accentSoft: "#F6F7F8", tabbar: "#FFFFFF", tabSelected: "#F6F7F8", shadow: "rgba(31,34,37,0.12)" },
      dark: { bg: "#1C1C1E", surface: "#2C2C2E", ink: "#F2F2F7", muted: "#9A9AA0", line: "#3A3A3C", accent: "#F2F2F7", accentSoft: "#3A3A3C", tabbar: "#2C2C2E", tabSelected: "#3A3A3C", shadow: "rgba(0,0,0,0.4)" },
    },
    metrics: { barHeight: 64, insetX: 20, radius: 32, tabRadius: 28, iconSize: 28, labelSize: 12, tabPadding: 4, bottomGap: 8, wideRowMaxDp: 600 },
  },
  notion: {
    label: "Notion",
    sourcePx: "notion/notion-shelf/src/config/theme.ts + tokens.ts（1080×2400@440）",
    colors: {
      light: { bg: "#f9f8f7", surface: "#f0efed", ink: "#383836", muted: "#8e8b86", line: "#eae8e6", accent: "#383836", accentSoft: "#eae8e6", tabbar: "#ffffff", tabSelected: "#eae8e6", shadow: "rgba(56,56,54,0.10)" },
      dark: { bg: "#202020", surface: "#383836", ink: "#e6e5e3", muted: "#ada9a3", line: "#323231", accent: "#e6e5e3", accentSoft: "#323231", tabbar: "#191919", tabSelected: "#323231", shadow: "rgba(0,0,0,0.45)" },
    },
    metrics: { barHeight: 48, insetX: 16, radius: 20, tabRadius: 20, iconSize: 26, labelSize: 14, tabPadding: 4, bottomGap: 4, wideRowMaxDp: 600 },
  },
  jd: {
    label: "京东",
    sourcePx: "jd/jd-shelf/src/config/theme.ts + tokens.ts（1080×2400@440）",
    colors: {
      light: { bg: "#f2f2f2", surface: "#fefefe", ink: "#2e2d2d", muted: "#737373", line: "#f0eeee", accent: "#ff0f23", accentSoft: "#f0eeee", tabbar: "#fefefe", tabSelected: "#f0eeee", shadow: "rgba(46,45,45,0.10)" },
      dark: { bg: "#0a0a0a", surface: "#1a1c1f", ink: "#f2f2f2", muted: "#b9bec2", line: "#3c3e40", accent: "#ff0f23", accentSoft: "#3c3e40", tabbar: "#1a1c1f", tabSelected: "#3c3e40", shadow: "rgba(0,0,0,0.5)" },
    },
    metrics: { barHeight: 51.3, insetX: 12, radius: 25.8, tabRadius: 21.8, iconSize: 19.3, labelSize: 10.2, tabPadding: 2.9, bottomGap: 0.4, wideRowMaxDp: 600 },
  },
  amap: {
    label: "高德",
    sourcePx: "amap-shelf-app/src/amapTheme.ts（2400×1080@440，横屏）",
    colors: {
      light: { bg: "#f6f6f6", surface: "#ffffff", ink: "#262626", muted: "#a5a5a5", line: "rgba(15,23,42,0.04)", accent: "#3e6eff", accentSoft: "rgba(62,110,255,0.08)", tabbar: "#ffffff", tabSelected: "rgba(62,110,255,0.08)", shadow: "rgba(15,23,42,0.06)" },
      dark: null,
    },
    metrics: { barHeight: 84.4, insetX: 14.5, radius: 30.5, tabRadius: 25.5, iconSize: 25.5, labelSize: 10.2, tabPadding: 6.5, bottomGap: 0, wideRowMaxDp: null },
  },
} as const satisfies Record<string, Skin>;

export type SkinName = keyof typeof SKINS;
export const SKIN_NAMES = ["neutral", "toki", "notion", "jd", "amap"] as const;
