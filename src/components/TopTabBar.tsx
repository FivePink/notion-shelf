import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { TOKENS, useDp } from '../config/tokens';
import { TABS, type TabId } from '../config/tabs';
import type { ThemeTokens } from '../config/theme';

type Props = {
  theme: ThemeTokens;
  selected: TabId;
  onSelect: (id: TabId) => void;
};

export function TopTabBar({ theme, selected, onSelect }: Props) {
  const isDark = theme.pageBg === '#202020';
  const dp = useDp();
  // 原版：132px 可点击行承载 110px 可见胶囊，上下各留 11px。命中区 48dp、视觉 40dp（R2-05）。
  const rowH = dp(TOKENS.topBar.heightPx);
  const pillH = dp(TOKENS.topBar.pillHeightPx);
  const workspaceSlot = dp(TOKENS.topBar.workspaceSlotPx);
  const workspaceVisual = dp(TOKENS.topBar.workspaceVisualPx);
  const pillIcon = dp(TOKENS.topBar.pillIconPx);

  return (
    <View
      style={{
        paddingLeft: dp(TOKENS.topBar.marginHorizontalPx),
        paddingRight: dp(TOKENS.topBar.marginHorizontalPx + TOKENS.topBar.trailingInsetPx),
      }}
    >
      <View
        testID="topTabBar"
        style={[
          styles.bar,
          { height: rowH, width: '100%', maxWidth: TOKENS.wideRowMaxDp, alignSelf: 'center' },
        ]}
      >
        <Pressable
          testID="workspaceIcon"
          accessibilityLabel="工作区"
          accessibilityRole="button"
          onPress={() => {}}
          style={({ pressed }) => [
            styles.workspace,
            {
              width: workspaceSlot,
              height: workspaceSlot,
              marginRight: dp(TOKENS.topBar.iconGapPx),
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <Image
            source={isDark ? require('../../assets/icons/workspace-dark.png') : require('../../assets/icons/workspace.png')}
            style={{ width: workspaceVisual, height: workspaceVisual, borderRadius: workspaceVisual / 2 }}
          />
        </Pressable>

        <View style={[styles.pillGroup, { gap: dp(TOKENS.topBar.pillGapPx) }]}>
          {TABS.map((tab) => {
            const isSelected = tab.id === selected;
            return (
              <Pressable
                key={tab.id}
                testID={`tab-${tab.id}`}
                accessibilityLabel={tab.label}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => onSelect(tab.id)}
                style={[styles.pill, { flex: 1, height: rowH }]}
              >
                <View
                  style={[
                    styles.pillSurface,
                    {
                      height: pillH,
                      borderRadius: pillH / 2,
                      backgroundColor: isSelected ? theme.pillBgSelected : theme.pillBg,
                    },
                  ]}
                >
                  <Image
                    source={isSelected ? tab.iconSelected : tab.iconUnselected}
                    tintColor={isSelected ? theme.ink : theme.inkMuted}
                    style={{ width: pillIcon, height: pillIcon }}
                    resizeMode="contain"
                  />
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  workspace: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  pillGroup: {
    flexDirection: 'row',
    flex: 1,
  },
  pill: {
    justifyContent: 'center',
  },
  pillSurface: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
