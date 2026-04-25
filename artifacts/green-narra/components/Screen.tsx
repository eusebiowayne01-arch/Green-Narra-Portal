import React, { ReactNode } from "react";
import { View, StyleSheet, ScrollView, ViewStyle, StyleProp, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";

interface ScreenProps {
  children: ReactNode;
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  noSafeArea?: boolean;
}

export function Screen({
  children,
  scroll = false,
  style,
  contentContainerStyle,
  noSafeArea = false,
}: ScreenProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const containerStyle = [
    styles.container,
    { backgroundColor: colors.background },
    !noSafeArea && {
      paddingTop: Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top,
      paddingBottom: Platform.OS === "web" ? Math.max(insets.bottom, 34) : 0, // bottom handled by tabs usually, or 0 if scroll
    },
    style,
  ];

  if (scroll) {
    return (
      <ScrollView
        style={containerStyle}
        contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
      >
        {children}
      </ScrollView>
    );
  }

  return <View style={containerStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
