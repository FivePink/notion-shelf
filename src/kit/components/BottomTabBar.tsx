import React from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";

import { hitSlopFor } from "../dp";
import { useTheme } from "../provider";
import type { SkinColors } from "../theme";

export type TabItem = {
  /** 稳定标识，用于 key 与埋点 */
  id: string;
  /** 可改的文字 */
  label: string;
  /** 无障碍标签，不传就用 label */
  accessibilityLabel?: string;
  /** 可改的图标：传自己的图标组件，或什么都不传只显示文字 */
  icon?: (state: { selected: boolean; color: string; size: number }) => React.ReactNode;
};

/** 自定义格子内容时拿到的上下文；颜色与尺寸已按皮肤解析好 */
export type TabItemRenderArgs = {
  item: TabItem;
  index: number;
  selected: boolean;
  color: string;
  size: number;
};

export type BottomTabBarProps = {
  items: readonly TabItem[];
  selectedIndex: number;
  onSelect?: (index: number, item: TabItem) => void;
  /** 覆盖皮肤里的栏高；不传就用皮肤默认值 */
  height?: number;
  /** 行内左右留白（不是胶囊内缩） */
  insetX?: number;
  /** 胶囊圆角 */
  radius?: number;
  /** 格子圆角 */
  tabRadius?: number;
  /** 胶囊内边距（四边相同） */
  tabPadding?: number;
  /** 胶囊内边距（需要上下左右不同时用这个，优先于 tabPadding） */
  padding?: { top?: number; right?: number; bottom?: number; left?: number };
  /** 固定格宽；不传则等分剩余宽度 */
  cellWidth?: number;
  /** 等分但每格不超过此宽度；窄屏自动缩小，宽屏保持上限并整体居中 */
  cellMaxWidth?: number;
  /** 胶囊与尾钮之间的间距 */
  gap?: number;
  /** 行底部留白（通常传安全区） */
  paddingBottom?: number;
  /** 宽屏上限；传 null 表示不设上限 */
  maxWidth?: number | null;
  /** 右侧独立圆形按钮，例如聊天入口 */
  trailing?: React.ReactNode;
  /** 尾钮直径，默认与栏高一致 */
  trailingSize?: number;
  /** 覆盖阴影；传 null 表示不要阴影 */
  shadow?: StyleProp<ViewStyle> | null;
  /** 超出圆角的部分是否裁掉 */
  clip?: boolean;
  /** 垫在格子下面的整层背景（渐变、玻璃、描边等），自行绝对定位 */
  background?: React.ReactNode;
  /**
   * 选中态的底块几何。不传则用整格铺满 + tabRadius。
   * 传了就自己给 top/height（或 top/bottom）与 borderRadius，颜色仍走 colors.tabSelected。
   */
  selectedStyle?: StyleProp<ViewStyle>;
  /** 完全自定义格子内容；不传则按 icon / 文字二选一渲染 */
  renderItem?: (args: TabItemRenderArgs) => React.ReactNode;
  /** 按下时的透明度；不传则用轻微缩放 */
  pressedOpacity?: number;
  /** 容器的 testID，供自动化采集定位 */
  testID?: string;
  /** 每个格子的 testID，供自动化采集定位 */
  itemTestID?: (item: TabItem, index: number) => string | undefined;
  /** 覆盖皮肤颜色（例如宿主已有自己的主题对象时） */
  colors?: Partial<SkinColors>;
  labelStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
};

/**
 * 胶囊式底栏：外层一行 + 内层胶囊 + 等分或定宽格子（可带一个独立尾钮）。
 *
 * 视觉参数全部来自皮肤（tokens.json）或 props，组件本身不含任何案例常量：
 * 想改高度、圆角、间距、颜色、图标、文字，改皮肤或传 props。
 * 需要玻璃底、滑动的选中块、图标加文字这类特殊外观时，用 background /
 * selectedStyle / renderItem 三个槽位，不要往组件里加案例分支。
 */
export function BottomTabBar({
  items,
  selectedIndex,
  onSelect,
  height,
  insetX,
  radius,
  tabRadius,
  tabPadding,
  padding,
  cellWidth,
  cellMaxWidth,
  gap = 0,
  paddingBottom = 0,
  maxWidth,
  trailing,
  trailingSize,
  shadow,
  clip = false,
  background,
  selectedStyle,
  renderItem,
  pressedOpacity,
  testID,
  itemTestID,
  colors: colorOverride,
  labelStyle,
  style,
}: BottomTabBarProps) {
  const theme = useTheme();
  const colors: SkinColors = { ...theme.colors, ...colorOverride };
  const metrics = theme.metrics;
  const barHeight = height ?? metrics.barHeight;
  const padX = insetX ?? metrics.insetX;
  const barRadius = radius ?? metrics.radius;
  const cellRadius = tabRadius ?? metrics.tabRadius;
  const cellPadding = tabPadding ?? metrics.tabPadding;
  const cap = maxWidth === undefined ? metrics.wideRowMaxDp : maxWidth;
  const slop = hitSlopFor(barHeight);
  const inset = padding
    ? {
        paddingTop: padding.top ?? 0,
        paddingRight: padding.right ?? 0,
        paddingBottom: padding.bottom ?? 0,
        paddingLeft: padding.left ?? 0,
      }
    : { padding: cellPadding };
  const defaultShadow: StyleProp<ViewStyle> = {
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  };
  const shadowStyle = shadow === null ? null : shadow ?? defaultShadow;

  return (
    <View
      style={[
        styles.row,
        { gap, paddingHorizontal: padX, paddingBottom },
        cap == null ? null : { maxWidth: cap, alignSelf: "center" },
        style,
      ]}
    >
      <View
        testID={testID}
        accessibilityRole="tablist"
        style={[
          styles.group,
          {
            height: barHeight,
            borderRadius: barRadius,
            backgroundColor: colors.tabbar,
            overflow: clip ? "hidden" : "visible",
          },
          inset,
          cellWidth != null || cellMaxWidth != null ? styles.groupCentered : null,
          shadowStyle,
        ]}
      >
        {background ? (
          <View pointerEvents="none" style={StyleSheet.absoluteFill}>
            {background}
          </View>
        ) : null}
        {items.map((item, index) => {
          const selected = index === selectedIndex;
          const ink = selected ? colors.ink : colors.muted;
          return (
            <Pressable
              key={item.id}
              testID={itemTestID ? itemTestID(item, index) : undefined}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={item.accessibilityLabel ?? item.label}
              hitSlop={slop}
              onPress={onSelect ? () => onSelect(index, item) : undefined}
              style={({ pressed }) => [
                styles.cell,
                cellWidth != null
                  ? { width: cellWidth, flexGrow: 0, flexShrink: 0 }
                  : cellMaxWidth != null
                    ? { flex: 1, maxWidth: cellMaxWidth }
                    : styles.cellFill,
                selectedStyle
                  ? null
                  : { borderRadius: cellRadius, backgroundColor: selected ? colors.tabSelected : "transparent" },
                pressed
                  ? pressedOpacity != null
                    ? { opacity: pressedOpacity }
                    : styles.pressed
                  : null,
              ]}
            >
              {selectedStyle ? (
                <View
                  pointerEvents="none"
                  style={[
                    styles.selectedLayer,
                    selectedStyle,
                    { backgroundColor: selected ? colors.tabSelected : "transparent" },
                  ]}
                />
              ) : null}
              {renderItem ? (
                renderItem({ item, index, selected, color: ink, size: metrics.iconSize })
              ) : item.icon ? (
                item.icon({ selected, color: ink, size: metrics.iconSize })
              ) : (
                <Text
                  numberOfLines={1}
                  style={[styles.label, { color: ink, fontSize: metrics.labelSize }, labelStyle]}
                >
                  {item.label}
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>
      {trailing ? (
        <View style={{ width: trailingSize ?? barHeight, height: trailingSize ?? barHeight }}>{trailing}</View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    alignSelf: "center",
  },
  group: {
    flex: 1,
    flexDirection: "row",
  },
  groupCentered: {
    justifyContent: "center",
  },
  cell: {
    alignItems: "center",
    justifyContent: "center",
  },
  cellFill: {
    flex: 1,
  },
  selectedLayer: {
    position: "absolute",
    left: 0,
    right: 0,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  label: {
    fontWeight: "500",
  },
});
