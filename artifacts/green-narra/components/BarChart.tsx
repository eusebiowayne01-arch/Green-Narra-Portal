import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Svg, { Rect, Line } from "react-native-svg";
import { useColors } from "@/hooks/useColors";

interface BarChartProps {
  data: { label: string; value: number }[];
  height?: number;
  formatValue?: (v: number) => string;
}

export function BarChart({
  data,
  height = 200,
  formatValue = (v) => `₱${(v / 1000).toFixed(0)}k`,
}: BarChartProps) {
  const colors = useColors();
  const max = Math.max(...data.map((d) => d.value)) * 1.15;
  const chartHeight = height - 40;
  const padding = 12;
  const gridLines = 4;

  return (
    <View>
      <View style={{ height, position: "relative" }}>
        <Svg width="100%" height={chartHeight} style={styles.svg}>
          {Array.from({ length: gridLines }).map((_, i) => {
            const y = (chartHeight / gridLines) * i;
            return (
              <Line
                key={i}
                x1={0}
                y1={y}
                x2="100%"
                y2={y}
                stroke={colors.border}
                strokeWidth={0.5}
                strokeDasharray="3,4"
              />
            );
          })}
        </Svg>
        <View style={styles.barsRow}>
          {data.map((d) => {
            const h = (d.value / max) * chartHeight;
            return (
              <View key={d.label} style={styles.barCol}>
                <View style={{ height: chartHeight, justifyContent: "flex-end", width: "100%", alignItems: "center" }}>
                  <Text
                    style={[
                      styles.value,
                      { color: colors.foreground, marginBottom: 4 },
                    ]}
                  >
                    {formatValue(d.value)}
                  </Text>
                  <View
                    style={{
                      height: h,
                      width: "70%",
                      backgroundColor: colors.primary,
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                      opacity: 0.92,
                    }}
                  />
                </View>
                <Text style={[styles.label, { color: colors.mutedForeground }]}>
                  {d.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  svg: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  barsRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: "100%",
  },
  barCol: {
    flex: 1,
    alignItems: "center",
  },
  value: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
  label: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 6,
    height: 24,
  },
});
