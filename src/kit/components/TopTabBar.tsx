import React from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { hitSlopFor } from "../dp";
import { useTheme } from "../provider";
import type { TabItem, TabItemRenderArgs } from "./BottomTabBar";

export type TopTabBarProps = {
  items: readonly TabItem[];
  selectedIndex: number;
  onSelect?: (index: number, item: TabItem) => void;
  /** 整行高（含上下留白） */
  height?: number;
  /** 胶囊自身高；行高 − 胶囊高 的一半作为上下留白 */
  pillHeight?: number;
  insetX?: number;
  maxWidth?: number | null;
  /** 左侧附加控件，例如工作区图标或返回键 */
  leading?: React.ReactNode;
  /** 右侧附加控件，例如头像或加号 */
  trailing?: React.ReactNode;
  /** 胶囊组的底色；传 null 表示不要整组底色，由每个胶囊自己画 */
  groupBackground?: string | null;
  /** 胶囊之间的间距 */
  pillGap?: number;
  /** 胶囊组的内边距（四边相同） */
  pillPadding?: number;
  /** 每个胶囊等分剩余宽度 */
  pillFlex?: boolean;
  /** 胶囊内左右留白 */
  pillPaddingHorizontal?: number;
  /** 完全自定义胶囊内容；不传则图标加文字 */
  renderItem?: (args: TabItemRenderArgs) => React.ReactNode;
  /** 行的 testID，供自动化采集定位 */
  testID?: string;
  /** 每个胶囊的 testID，供自动化采集定位 */
  itemTestID?: (item: TabItem, index: number) => string | undefined;
  style?: StyleProp<ViewStyle>;
};

/**
 * 顶部胶囊 Tab：一行胶囊，选中项底色加深。
 * 与底栏共用 TabItem，图标/文字都可换；需要「工作区图标 + 四个纯图标胶囊」
 * 这类结构时用 leading / groupBackground / renderItem 组合，不要写案例分支。
 */
export function TopTabBar({
  items,
  selectedIndex,
  onSelect,
  height,
  pillHeight,
  insetX,
  maxWidth,
  leading,
  trailing,
  groupBackground,
  pillGap,
  pillPadding,
  pillFlex = false,
  pillPaddingHorizontal,
  renderItem,
  testID,
  itemTestID,
  style,
}: TopTabBarProps) {
  const { colors, metrics } = useTheme();
  const rowHeight = height ?? metrics.barHeight;
  const pillH = pillHeight ?? rowHeight - 8;
  const padX = insetX ?? metrics.insetX;
  const cap = maxWidth === undefined ? metrics.wideRowMaxDp : maxWidth;
  const slop = hitSlopFor(pillH);
  const groupBg = groupBackground === undefined ? colors.surface : groupBackground;
  const groupPad = pillPadding ?? 4;
  const pillPadX = pillPaddingHorizontal ?? 12;

  return (
    <View
      testID={testID}
      accessibilityRole="tablist"
      style={[
        styles.row,
        { height: rowHeight, paddingHorizontal: padX },
        cap == null ? null : { maxWidth: cap, width: "100%", alignSelf: "center" },
        style,
      ]}
    >
      {leading ? <View>{leading}</View> : null}
      <View
        style={[
          styles.pills,
          {
            gap: pillGap,
            padding: groupPad,
            borderRadius: groupBg ? pillH / 2 : 0,
            backgroundColor: groupBg ?? "transparent",
          },
          pillFlex ? styles.pillsFill : null,
        ]}
      >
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
              style={[
                styles.pill,
                { height: pillH, paddingHorizontal: pillPadX },
                renderItem
                  ? null
                  : {
                      borderRadius: pillH / 2,
                      backgroundColor: selected ? colors.tabSelected : "transparent",
                    },
                pillFlex ? styles.pillFill : null,
              ]}
            >
              {renderItem ? (
                renderItem({ item, index, selected, color: ink, size: metrics.iconSize })
              ) : (
                <>
                  {item.icon ? item.icon({ selected, color: ink, size: metrics.iconSize }) : null}
                  <Text numberOfLines={1} style={[styles.label, { color: ink, fontSize: metrics.labelSize }]}>
                    {item.label}
                  </Text>
                </>
              )}
            </Pressable>
          );
        })}
      </View>
      {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  pills: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 1,
  },
  pillsFill: {
    flex: 1,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  pillFill: {
    flex: 1,
  },
  label: {
    fontWeight: "500",
  },
  trailing: {
    marginLeft: 8,
  },
});
