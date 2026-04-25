import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useColors } from "@/hooks/useColors";
import { SPOT_MAP, SpotMapStatus } from "@/data/mockData";

export function SpotMap() {
  const colors = useColors();

  const colorFor = (s: SpotMapStatus) => {
    switch (s) {
      case "available":
        return { bg: colors.primary + "26", fg: colors.primary, border: colors.primary };
      case "occupied":
        return {
          bg: colors.brand.terracotta + "26",
          fg: colors.brand.terracotta,
          border: colors.brand.terracotta,
        };
      case "pending":
        return {
          bg: colors.brand.warmGold + "26",
          fg: colors.brand.warmGold,
          border: colors.brand.warmGold,
        };
      case "maintenance":
        return { bg: colors.muted, fg: colors.mutedForeground, border: colors.border };
    }
  };

  return (
    <View>
      <View style={styles.legend}>
        {(
          [
            { s: "available", label: "Available" },
            { s: "occupied", label: "Occupied" },
            { s: "pending", label: "Pending" },
            { s: "maintenance", label: "Maintenance" },
          ] as { s: SpotMapStatus; label: string }[]
        ).map(({ s, label }) => {
          const c = colorFor(s);
          return (
            <View key={s} style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  { backgroundColor: c.fg },
                ]}
              />
              <Text style={[styles.legendText, { color: colors.mutedForeground }]}>
                {label}
              </Text>
            </View>
          );
        })}
      </View>

      <View style={styles.grid}>
        {SPOT_MAP.map((cell) => {
          const c = colorFor(cell.status);
          return (
            <View key={cell.id} style={styles.cellWrap}>
              <View
                style={[
                  styles.cell,
                  {
                    backgroundColor: c.bg,
                    borderColor: c.border,
                  },
                ]}
              >
                <Text style={[styles.cellNumber, { color: c.fg }]}>
                  #{cell.id}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 12,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    margin: -4,
  },
  cellWrap: {
    width: "25%",
    padding: 4,
  },
  cell: {
    aspectRatio: 1,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  cellNumber: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
});
