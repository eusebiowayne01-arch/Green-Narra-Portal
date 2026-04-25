import React, { ReactNode } from "react";
import { View, StyleSheet, TouchableOpacity, StyleProp, ViewStyle } from "react-native";
import { useColors } from "@/hooks/useColors";

interface CardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  variant?: "default" | "outline";
}

export function Card({ children, style, onPress, variant = "default" }: CardProps) {
  const colors = useColors();

  const cardStyle = [
    styles.card,
    {
      backgroundColor: variant === "default" ? colors.card : "transparent",
      borderRadius: colors.radius,
      borderColor: colors.border,
      borderWidth: 1,
    },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={cardStyle}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    overflow: "hidden",
  },
});
