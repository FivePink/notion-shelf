// 参考设备：1080×2400 @440dpi，1dp = 2.75 参考 px。
// token 保留原版 px 读数以便追溯；运行时统一除以参考密度得到 dp，不随屏宽缩放（R2-05）。
export const REF_WIDTH = 1080;
export const REF_DENSITY = 2.75;

export function toDp(px: number): number {
  return px / REF_DENSITY;
}

/** 参考 px → dp 的换算函数。无状态，可在渲染期直接调用。 */
export function useDp(): (px: number) => number {
  return toDp;
}

export const TOKENS = {
  topBar: {
    heightPx: 132,
    marginHorizontalPx: 44,
    workspaceSlotPx: 132,
    workspaceVisualPx: 133,
    iconGapPx: 11,
    pillGapPx: 22,
    pillHeightPx: 110,
    pillIconPx: 72,
    trailingInsetPx: 11,
  },
  bottomBar: {
    heightPx: 132,
    marginHorizontalPx: 44,
    buttonSizePx: 132,
    gapPx: 33,
    pillWidthPx: 662,
    pillIconPx: 88,
    pillIconInsetPx: 22,
    pillIconTextGapPx: 22,
    radiusPx: 66,
    agentTextSizePx: 44,
  },
  bottomGradientHeightPx: 200,
  bottomInsetPx: 11,
  searchCreateIconPx: 66,
  controlRadiusPx: 66,
  controlBorderPx: 3,
  // 宽屏（>=600dp）外壳行最大跨度，超出部分居中留白。设计选择，与 A8 阈值同源，不是原版证据。
  wideRowMaxDp: 600,
};
