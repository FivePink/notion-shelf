import React from 'react';
import { Image, Pressable, View } from 'react-native';

import { TOKENS, useDp } from '../config/tokens';
import { TABS, type TabId } from '../config/tabs';
import type { ThemeTokens } from '../config/theme';
import { TopTabBar as KitTopTabBar, type TabItem } from '../kit';

type Props = {
  theme: ThemeTokens;
  selected: TabId;
  onSelect: (id: TabId) => void;
};

/**
 * Notion 顶栏现在由 kit 的 TopTabBar 渲染（R2-08 阶段二）。
 *
 * 结构是「工作区图标 + 四个等分纯图标胶囊」，所以用 leading 放左图标、
 * groupBackground=null 关掉整组底色、renderItem 画每个胶囊自己的表面。
 * 尺寸仍取自本案例 TOKENS（132px 行高 / 110px 胶囊 / 72px 图标），画面不变。
 */
export function TopTabBar({ theme, selected, onSelect }: Props) {
  const isDark = theme.pageBg === '#202020';
  const dp = useDp();
  // 原版：132px 可点击行承载 110px 可见胶囊，上下各留 11px。命中区 48dp、视觉 40dp（R2-05）。
  const rowH = dp(TOKENS.topBar.heightPx);
  const pillH = dp(TOKENS.topBar.pillHeightPx);
  const workspaceSlot = dp(TOKENS.topBar.workspaceSlotPx);
  const workspaceVisual = dp(TOKENS.topBar.workspaceVisualPx);
  const pillIcon = dp(TOKENS.topBar.pillIconPx);

  const items: TabItem[] = TABS.map((tab) => ({
    id: tab.id,
    label: tab.label,
    accessibilityLabel: tab.label,
  }));
  const selectedIndex = Math.max(
    0,
    TABS.findIndex((tab) => tab.id === selected),
  );

  return (
    <View
      style={{
        paddingLeft: dp(TOKENS.topBar.marginHorizontalPx),
        paddingRight: dp(TOKENS.topBar.marginHorizontalPx + TOKENS.topBar.trailingInsetPx),
      }}
    >
      <KitTopTabBar
        items={items}
        selectedIndex={selectedIndex}
        onSelect={(_index, item) => onSelect(item.id as TabId)}
        height={rowH}
        pillHeight={rowH}
        insetX={0}
        maxWidth={TOKENS.wideRowMaxDp}
        pillGap={dp(TOKENS.topBar.pillGapPx)}
        pillPadding={0}
        pillPaddingHorizontal={0}
        pillFlex
        groupBackground={null}
        testID="topTabBar"
        itemTestID={(item) => `tab-${item.id}`}
        leading={
          <Pressable
            testID="workspaceIcon"
            accessibilityLabel="工作区"
            accessibilityRole="button"
            onPress={() => {}}
            style={({ pressed }) => ({
              width: workspaceSlot,
              height: workspaceSlot,
              marginRight: dp(TOKENS.topBar.iconGapPx),
              alignItems: 'center',
              justifyContent: 'center',
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Image
              source={
                isDark
                  ? require('../../assets/icons/workspace-dark.png')
                  : require('../../assets/icons/workspace.png')
              }
              style={{ width: workspaceVisual, height: workspaceVisual, borderRadius: workspaceVisual / 2 }}
            />
          </Pressable>
        }
        renderItem={({ index, selected: isSelected }) => {
          const tab = TABS[index];
          return (
            <View
              style={{
                width: '100%',
                height: pillH,
                borderRadius: pillH / 2,
                backgroundColor: isSelected ? theme.pillBgSelected : theme.pillBg,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Image
                source={isSelected ? tab.iconSelected : tab.iconUnselected}
                tintColor={isSelected ? theme.ink : theme.inkMuted}
                style={{ width: pillIcon, height: pillIcon }}
                resizeMode="contain"
              />
            </View>
          );
        }}
      />
    </View>
  );
}
