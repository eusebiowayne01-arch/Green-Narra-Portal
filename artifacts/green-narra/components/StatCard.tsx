import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useColors } from "@/hooks/useColors";
import { Card } from "./Card";

interface StatCardProps {
  title: string;
  value: string | number;
  sublabel?: string;
}

export function StatCard({ title, value, sublabel }: StatCardProps) {
  const colors = useColors();

  return (
    <Card style={styles.container}>
      <Text style={[styles.title, { color: colors.mutedForeground }]}>{title}</Text>
      <Text style={[styles.value, { color: colors.foreground }]}>{value}</Text>
      {sublabel && (
        <Text style={[styles.sublabel, { color: colors.primary }]}>{sublabel}</Text>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    marginBottom: 8,
  },
  value: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
  },
  sublabel: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    marginTop: 4,
  },
});
