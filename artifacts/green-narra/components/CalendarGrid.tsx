import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/useColors";

export type DayStatus = "available" | "booked" | "selected" | "blocked" | "empty";

interface CalendarDay {
  day: number;
  status: DayStatus;
}

interface CalendarGridProps {
  monthLabel: string;
  days: CalendarDay[];
  onSelectDay?: (day: number) => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export function CalendarGrid({
  monthLabel,
  days,
  onSelectDay,
  onPrev,
  onNext,
}: CalendarGridProps) {
  const colors = useColors();

  const colorFor = (status: DayStatus) => {
    switch (status) {
      case "available":
        return { bg: "transparent", fg: colors.foreground, border: colors.border };
      case "booked":
        return { bg: colors.brand.terracotta + "33", fg: colors.brand.terracotta, border: colors.brand.terracotta + "55" };
      case "selected":
        return { bg: colors.primary, fg: colors.primaryForeground, border: colors.primary };
      case "blocked":
        return { bg: colors.muted, fg: colors.mutedForeground, border: colors.border };
      default:
        return { bg: "transparent", fg: "transparent", border: "transparent" };
    }
  };

  const handlePress = (day: number, status: DayStatus) => {
    if (status === "empty" || status === "blocked") return;
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onSelectDay?.(day);
  };

  return (
    <View>
      <View style={styles.monthHeader}>
        <TouchableOpacity onPress={onPrev} style={styles.arrow}>
          <Text style={[styles.arrowText, { color: colors.mutedForeground }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.monthLabel, { color: colors.foreground }]}>{monthLabel}</Text>
        <TouchableOpacity onPress={onNext} style={styles.arrow}>
          <Text style={[styles.arrowText, { color: colors.mutedForeground }]}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.weekdayRow}>
        {WEEKDAYS.map((d) => (
          <Text
            key={d}
            style={[styles.weekday, { color: colors.mutedForeground }]}
          >
            {d}
          </Text>
        ))}
      </View>

      <View style={styles.grid}>
        {days.map((d, i) => {
          const c = colorFor(d.status);
          if (d.status === "empty") {
            return <View key={i} style={styles.cellWrap} />;
          }
          return (
            <View key={i} style={styles.cellWrap}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => handlePress(d.day, d.status)}
                style={[
                  styles.cell,
                  {
                    backgroundColor: c.bg,
                    borderColor: c.border,
                  },
                ]}
              >
                <Text style={[styles.cellText, { color: c.fg }]}>{d.day}</Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  monthHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  monthLabel: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  arrow: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  arrowText: {
    fontSize: 24,
    fontFamily: "Inter_500Medium",
  },
  weekdayRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  weekday: {
    flex: 1,
    textAlign: "center",
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  cellWrap: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    padding: 3,
  },
  cell: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  cellText: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
});
