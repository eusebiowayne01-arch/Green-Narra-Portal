import React from "react";
import { View, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";

interface IconCircleProps {
  name: keyof typeof Feather.glyphMap;
  size?: number;
  iconSize?: number;
  variant?: "moss" | "leaf" | "muted" | "transparent";
  onPress?: () => void;
}

export function IconCircle({
  name,
  size = 40,
  iconSize,
  variant = "moss",
  onPress,
}: IconCircleProps) {
  const colors = useColors();
  const bg =
    variant === "leaf"
      ? colors.primary
      : variant === "muted"
      ? colors.muted
      : variant === "transparent"
      ? "transparent"
      : colors.secondary;
  const fg =
    variant === "leaf" ? colors.primaryForeground : colors.foreground;

  const inner = (
    <View
      style={[
        styles.circle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          borderWidth: variant === "transparent" ? 1 : 0,
          borderColor: colors.border,
        },
      ]}
    >
      <Feather name={name} size={iconSize ?? size * 0.45} color={fg} />
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          if (Platform.OS !== "web") {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
          onPress();
        }}
      >
        {inner}
      </TouchableOpacity>
    );
  }

  return inner;
}

const styles = StyleSheet.create({
  circle: {
    alignItems: "center",
    justifyContent: "center",
  },
});
