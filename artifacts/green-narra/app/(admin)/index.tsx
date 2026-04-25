import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Card } from "@/components/Card";
import { StatCard } from "@/components/StatCard";
import { Avatar } from "@/components/Avatar";
import { IconCircle } from "@/components/IconCircle";
import { Pill } from "@/components/Pill";
import { SpotMap } from "@/components/SpotMap";
import { ARRIVALS_TODAY } from "@/data/mockData";

export default function AdminDashboard() {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: topPad + 8,
        paddingHorizontal: 20,
        paddingBottom: bottomPad,
      }}
    >
      <View style={styles.brandRow}>
        <View style={styles.brandLeft}>
          <View style={[styles.logoMark, { backgroundColor: colors.primary }]}>
            <Feather name="triangle" size={14} color={colors.primaryForeground} />
          </View>
          <View>
            <Text style={[styles.brandText, { color: colors.foreground }]}>
              GREEN NARRA
            </Text>
            <Text style={[styles.brandSub, { color: colors.mutedForeground }]}>
              ADMIN TERMINAL
            </Text>
          </View>
        </View>
        <View style={[styles.dateChip, { backgroundColor: colors.secondary }]}>
          <Feather name="calendar" size={12} color={colors.brand.cream} />
          <Text style={[styles.dateChipText, { color: colors.brand.cream }]}>
            Apr 24, 2026
          </Text>
        </View>
      </View>

      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.title, { color: colors.foreground }]}>Dashboard</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
            Real-time view of today's operations
          </Text>
        </View>
      </View>

      <Animated.View entering={FadeInDown.duration(400)}>
        <View style={styles.statsRow}>
          <StatCard title="Arrivals Today" value="8" sublabel="↑ 2 vs yesterday" />
          <StatCard title="Departures Today" value="6" sublabel="6 checked-out" />
        </View>
        <View style={[styles.statsRow, { marginTop: 10 }]}>
          <StatCard title="Occupancy Rate" value="72%" sublabel="11 of 16 spots" />
          <StatCard title="Reservations" value="24" sublabel="this week" />
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(80).duration(400)}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Arrivals & Departures Today
          </Text>
          <TouchableOpacity>
            <Text style={[styles.viewAll, { color: colors.primary }]}>View all</Text>
          </TouchableOpacity>
        </View>
        <Card style={{ padding: 0 }}>
          {ARRIVALS_TODAY.map((g, i) => (
            <View
              key={g.id}
              style={[
                styles.arrivalRow,
                i !== ARRIVALS_TODAY.length - 1 && {
                  borderBottomColor: colors.border,
                  borderBottomWidth: 1,
                },
              ]}
            >
              <Avatar initials={g.initials} size={36} variant="moss" />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[styles.guestName, { color: colors.foreground }]}>
                  {g.name}
                </Text>
                <Text style={[styles.guestSpot, { color: colors.mutedForeground }]}>
                  {g.spotNumber} · {g.type}
                </Text>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={[styles.arrivalDate, { color: colors.foreground }]}>
                  {g.arrival}
                </Text>
                <Text style={[styles.departureDate, { color: colors.mutedForeground }]}>
                  ↓ {g.departure}
                </Text>
              </View>
            </View>
          ))}
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(160).duration(400)}>
        <Text style={[styles.sectionTitle, { color: colors.foreground, marginTop: 24, marginBottom: 12 }]}>
          Quick Actions
        </Text>
        <View style={styles.quickActions}>
          {[
            { icon: "maximize", title: "Scan QR Code", sub: "Verify guest ticket", color: colors.primary },
            { icon: "inbox", title: "New Inquiry", sub: "Review booking requests", color: colors.brand.warmGold },
            { icon: "calendar", title: "Block Dates", sub: "Manage master calendar", color: colors.brand.terracotta },
          ].map((a) => (
            <TouchableOpacity
              key={a.title}
              activeOpacity={0.85}
              style={{ flex: 1 }}
            >
              <Card style={styles.quickAction}>
                <View
                  style={[
                    styles.quickIcon,
                    { backgroundColor: a.color + "26" },
                  ]}
                >
                  <Feather name={a.icon as any} size={18} color={a.color} />
                </View>
                <Text style={[styles.quickTitle, { color: colors.foreground }]}>
                  {a.title}
                </Text>
                <Text style={[styles.quickSub, { color: colors.mutedForeground }]}>
                  {a.sub}
                </Text>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(240).duration(400)}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Occupancy Map
          </Text>
          <Pill label="Live" status="success" />
        </View>
        <Card>
          <SpotMap />
        </Card>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  brandLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logoMark: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  brandText: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.8,
  },
  brandSub: {
    fontSize: 9,
    fontFamily: "Inter_500Medium",
    letterSpacing: 1.5,
    marginTop: 2,
  },
  dateChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  dateChipText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  headerRow: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.3,
  },
  viewAll: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  arrivalRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  guestName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  guestSpot: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 2,
  },
  arrivalDate: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  departureDate: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  quickActions: {
    flexDirection: "row",
    gap: 10,
  },
  quickAction: {
    padding: 14,
    gap: 10,
  },
  quickIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  quickTitle: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  quickSub: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    lineHeight: 14,
  },
});
