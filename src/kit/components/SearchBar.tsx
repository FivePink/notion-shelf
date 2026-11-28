import React from "react";
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { useTheme } from "../provider";

export type SearchBarProps = {
  /** 占位文字，可改 */
  placeholder?: string;
  /** 受控值；只做展示时可不传 */
  value?: string;
  onPress?: () => void;
  onChangeText?: (text: string) => void;
  /** 左侧图标，例如放大镜 */
  leading?: React.ReactNode;
  /** 右侧附加，例如语音按钮 */
  trailing?: React.ReactNode;
  height?: number;
  radius?: number;
  insetX?: number;
  style?: StyleProp<ViewStyle>;
};

/**
 * 搜索栏：一整条圆角容器，左图标 + 文字 + 右侧附加。
 * 默认是「可点击跳转」的形态（不弹键盘），需要输入时传 onChangeText 换成 TextInput。
 */
export function SearchBar({
  placeholder = "搜索",
  value,
  onPress,
  leading,
  trailing,
  height = 56,
  radius = 28,
  insetX = 0,
  style,
}: SearchBarProps) {
  const { colors, metrics } = useTheme();
  const text = value && value.length > 0 ? value : placeholder;
  const isPlaceholder = !value || value.length === 0;

  return (
    <Pressable
      accessibilityRole="search"
      accessibilityLabel={placeholder}
      onPress={onPress}
      style={[
        styles.bar,
        {
          height,
          borderRadius: radius,
          marginHorizontal: insetX,
          paddingHorizontal: Math.min(20, height * 0.34),
          backgroundColor: colors.surface,
        },
        style,
      ]}
    >
      {leading ? <View style={styles.slot}>{leading}</View> : null}
      <Text
        numberOfLines={1}
        style={[
          styles.text,
          {
            color: isPlaceholder ? colors.muted : colors.ink,
            fontSize: Math.max(12, Math.round(metrics.labelSize * 1.15)),
          },
        ]}
      >
        {text}
      </Text>
      {trailing ? <View style={styles.slot}>{trailing}</View> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
  },
  slot: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    flex: 1,
    marginLeft: 8,
  },
});
