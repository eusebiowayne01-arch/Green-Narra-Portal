import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useColors } from "@/hooks/useColors";

interface AvatarProps {
  initials: string;
  size?: number;
  variant?: "moss" | "leaf" | "muted";
}

export function Avatar({ initials, size = 40, variant = "moss" }: AvatarProps) {
  const colors = useColors();

  const bg =
    variant === "leaf"
      ? colors.primary
      : variant === "muted"
      ? colors.muted
      : colors.secondary;
  const fg =
    variant === "leaf" ? colors.primaryForeground : colors.foreground;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
        },
      ]}
    >
      <Text style={[styles.text, { color: fg, fontSize: size * 0.38 }]}>
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.3,
  },
});
