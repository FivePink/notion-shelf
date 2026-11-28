import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TOKENS, useDp } from '../config/tokens';
import type { ThemeTokens } from '../config/theme';

type Props = {
  theme: ThemeTokens;
  onSearch?: () => void;
  onAgent?: () => void;
  onCreate?: () => void;
};

export function BottomToolbar({ theme, onSearch, onAgent, onCreate }: Props) {
  const isDark = theme.pageBg === '#202020';
  const dp = useDp();
  const insets = useSafeAreaInsets();
  const barH = dp(TOKENS.bottomBar.heightPx);
  const btnDp = dp(TOKENS.bottomBar.buttonSizePx);
  const agentW = dp(TOKENS.bottomBar.pillWidthPx);
  const agentIcon = dp(TOKENS.bottomBar.pillIconPx);
  const iconSize = dp(TOKENS.searchCreateIconPx);

  return (
    <LinearGradient
      testID="bottomGradient"
      colors={[theme.bottomGradientTop, theme.bottomGradientBottom]}
      style={[
        styles.gradient,
        {
          // 渐变高度随底部安全区增长，工具条始终贴导航栏上沿留 4dp（R2-05）
          height: dp(TOKENS.bottomGradientHeightPx) + insets.bottom,
          paddingBottom: dp(TOKENS.bottomInsetPx) + insets.bottom,
          paddingHorizontal: dp(TOKENS.bottomBar.marginHorizontalPx),
        },
      ]}
    >
      <View
        style={[
          styles.toolbar,
          {
            height: barH,
            gap: dp(TOKENS.bottomBar.gapPx),
            width: '100%',
            maxWidth: TOKENS.wideRowMaxDp,
            alignSelf: 'center',
          },
        ]}
      >
        <Pressable
          testID="searchButton"
          accessibilityLabel="搜索"
          onPress={onSearch}
          style={({ pressed }) => [
            styles.circleButton,
            {
              width: btnDp,
              height: btnDp,
              borderRadius: dp(TOKENS.controlRadiusPx),
              borderWidth: dp(TOKENS.controlBorderPx),
              borderColor: theme.pillBg,
              backgroundColor: theme.buttonBg,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Image
            source={isDark ? require('../../assets/icons/search-dark.png') : require('../../assets/icons/search.png')}
            style={{ width: iconSize, height: iconSize }}
          />
        </Pressable>

        <Pressable
          testID="agentPill"
          accessibilityLabel="万事问 AI"
          onPress={onAgent}
          style={({ pressed }) => [
            styles.agentPill,
            {
              width: agentW,
              height: barH,
              borderRadius: dp(TOKENS.bottomBar.radiusPx),
              paddingLeft: dp(TOKENS.bottomBar.pillIconInsetPx),
              borderWidth: dp(TOKENS.controlBorderPx),
              borderColor: theme.pillBg,
              backgroundColor: theme.buttonBg,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Image
            source={isDark ? require('../../assets/icons/agent-dark.png') : require('../../assets/icons/agent.png')}
            style={{ width: agentIcon, height: agentIcon }}
          />
          <Text
            style={[
              styles.agentText,
              {
                color: theme.agentText,
                fontSize: dp(TOKENS.bottomBar.agentTextSizePx),
                marginLeft: dp(TOKENS.bottomBar.pillIconTextGapPx),
              },
            ]}
          >
            万事问 AI
          </Text>
        </Pressable>

        <Pressable
          testID="createButton"
          accessibilityLabel="创建"
          onPress={onCreate}
          style={({ pressed }) => [
            styles.circleButton,
            {
              width: btnDp,
              height: btnDp,
              borderRadius: dp(TOKENS.controlRadiusPx),
              borderWidth: dp(TOKENS.controlBorderPx),
              borderColor: theme.pillBg,
              backgroundColor: theme.buttonBg,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Image
            source={isDark ? require('../../assets/icons/create-dark.png') : require('../../assets/icons/create.png')}
            style={{ width: iconSize, height: iconSize }}
          />
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    width: '100%',
    justifyContent: 'flex-end',
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  agentPill: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  agentText: {
    fontSize: 16,
  },
});
