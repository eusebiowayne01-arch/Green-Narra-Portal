import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useColors } from "@/hooks/useColors";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

interface SegmentedTabsProps {
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
}

export function SegmentedTabs({ tabs, activeTab, onChange }: SegmentedTabsProps) {
  const colors = useColors();

  const handlePress = (tab: string) => {
    if (tab !== activeTab) {
      if (Platform.OS !== "web") {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      onChange(tab);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.muted, borderRadius: colors.radius }]}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <TouchableOpacity
            key={tab}
            activeOpacity={0.8}
            onPress={() => handlePress(tab)}
            style={[
              styles.tab,
              isActive && { backgroundColor: colors.card, borderRadius: colors.radius - 2 },
            ]}
          >
            <Text
              style={[
                styles.text,
                { color: isActive ? colors.foreground : colors.mutedForeground },
                isActive && styles.activeText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 4,
    marginVertical: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  activeText: {
    fontFamily: "Inter_600SemiBold",
  },
});
