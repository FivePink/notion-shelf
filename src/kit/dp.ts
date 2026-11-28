import { META } from "./theme";

/**
 * 参考像素 → dp。
 *
 * 四个案例的原始读数都来自 1080×2400@440（1dp = 2.75 参考 px）。保留原始读数便于
 * 追溯，运行时统一除一次，不随屏宽缩放 —— 这是 R2 改造后的口径（见 docs/R2-0x）。
 */
export function dp(refPx: number): number {
  return refPx / META.refDensity;
}

/** 参考像素 → dp 的柯里化版本，便于在 props 里直接传。 */
export const toDp = dp;

/**
 * 宽屏行宽上限：窗口更宽时把行收在 max 内并居中，而不是无限拉伸。
 * max 为 null 表示该皮肤不设上限（例如横屏面板）。
 */
export function rowWidth(available: number, max: number | null | undefined): number {
  if (max == null || available <= max) return available;
  return max;
}

/** 命中区至少 48dp：可见高度不足时用纵向 hitSlop 补齐，不改视觉尺寸。 */
export function hitSlopFor(visibleHeight: number, min = META.hitMinDp) {
  const pad = Math.max(0, (min - visibleHeight) / 2);
  return pad > 0 ? { top: pad, bottom: pad } : undefined;
}
