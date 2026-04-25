import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useColors } from "@/hooks/useColors";

interface PillProps {
  label: string;
  status?: "success" | "warning" | "error" | "info" | "neutral";
}

export function Pill({ label, status = "neutral" }: PillProps) {
  const colors = useColors();

  const getStatusColor = () => {
    switch (status) {
      case "success":
        return colors.primary;
      case "warning":
        return colors.brand.warmGold;
      case "error":
        return colors.destructive;
      case "info":
        return colors.brand.sky;
      default:
        return colors.mutedForeground;
    }
  };

  const dotColor = getStatusColor();

  return (
    <View style={[styles.container, { backgroundColor: colors.muted, borderRadius: colors.radius }]}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text style={[styles.label, { color: colors.foreground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  label: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
