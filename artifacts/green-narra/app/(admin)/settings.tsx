import React, { useState } from "react";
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
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { SegmentedTabs } from "@/components/SegmentedTabs";
import { Avatar } from "@/components/Avatar";
import { IconCircle } from "@/components/IconCircle";
import { STAFF, SPOT_PRICES, formatCurrency } from "@/data/mockData";
import { useRole } from "@/contexts/RoleContext";

const TABS = ["Staff Roles", "Price Editor"];

export default function AdminSettings() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { setRole } = useRole();
  const [tab, setTab] = useState("Staff Roles");
  const [prices, setPrices] = useState({
    regular: SPOT_PRICES.regular,
    canopy: SPOT_PRICES.canopy,
    dayUse: SPOT_PRICES.dayUse,
  });

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  const switchToGuest = () => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setRole("guest");
    router.replace("/(guest)");
  };

  const adjustPrice = (key: keyof typeof prices, delta: number) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setPrices((p) => ({ ...p, [key]: Math.max(0, p[key] + delta) }));
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <Header
        title="System Settings"
        subtitle="Roles, pricing, and access"
        rightAction={<IconCircle name="help-circle" variant="moss" size={36} iconSize={15} />}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad }}
      >
        <SegmentedTabs tabs={TABS} activeTab={tab} onChange={setTab} />

        {tab === "Staff Roles" && (
          <>
            <View style={[styles.tableHeader, { borderBottomColor: colors.border }]}>
              <Text style={[styles.thStaff, { color: colors.mutedForeground }]}>STAFF NAME</Text>
              <Text style={[styles.thRole, { color: colors.mutedForeground }]}>ROLE</Text>
              <Text style={[styles.thAccess, { color: colors.mutedForeground }]}>ACCESS</Text>
              <Text style={[styles.thActions, { color: colors.mutedForeground }]}>EDIT</Text>
            </View>

            {STAFF.map((s, i) => (
              <Animated.View
                key={s.id}
                entering={FadeInDown.delay(i * 60).duration(400)}
              >
                <View
                  style={[
                    styles.staffRow,
                    i !== STAFF.length - 1 && {
                      borderBottomColor: colors.border,
                      borderBottomWidth: 1,
                    },
                  ]}
                >
                  <View style={styles.staffLeft}>
                    <Avatar
                      initials={s.initials}
                      size={32}
                      variant={s.role === "Owner" ? "leaf" : "moss"}
                    />
                    <Text
                      style={[
                        styles.staffName,
                        { color: colors.foreground, marginLeft: 10 },
                      ]}
                      numberOfLines={1}
                    >
                      {s.name}
                    </Text>
                  </View>
                  <Text
                    style={[styles.cellRole, { color: colors.mutedForeground }]}
                    numberOfLines={1}
                  >
                    {s.role}
                  </Text>
                  <Text
                    style={[
                      styles.cellAccess,
                      {
                        color:
                          s.access === "Full Access"
                            ? colors.primary
                            : colors.brand.warmGold,
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {s.access === "Full Access" ? "Full" : "Limited"}
                  </Text>
                  <View style={styles.cellActions}>
                    <Feather name="edit-2" size={14} color={colors.mutedForeground} />
                  </View>
                </View>
              </Animated.View>
            ))}

            <TouchableOpacity activeOpacity={0.85} style={styles.addStaffBtn}>
              <Feather name="plus-circle" size={16} color={colors.primary} />
              <Text style={[styles.addStaffText, { color: colors.primary }]}>
                Add Staff
              </Text>
            </TouchableOpacity>
          </>
        )}

        {tab === "Price Editor" && (
          <>
            <Text style={[styles.helperText, { color: colors.mutedForeground }]}>
              Adjust nightly rates. Changes apply to new bookings only.
            </Text>
            <View style={{ gap: 10 }}>
              {[
                { key: "regular" as const, label: "Regular Spot", desc: "Tent-friendly site" },
                { key: "canopy" as const, label: "Canopy Spot", desc: "Includes platform" },
                { key: "dayUse" as const, label: "Day Use", desc: "8am – 6pm" },
              ].map((p) => (
                <Card key={p.key}>
                  <View style={styles.priceRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.priceLabel, { color: colors.foreground }]}>
                        {p.label}
                      </Text>
                      <Text style={[styles.priceDesc, { color: colors.mutedForeground }]}>
                        {p.desc}
                      </Text>
                    </View>
                    <View style={styles.priceStepper}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => adjustPrice(p.key, -50)}
                        style={[styles.stepBtn, { borderColor: colors.border }]}
                      >
                        <Feather name="minus" size={14} color={colors.foreground} />
                      </TouchableOpacity>
                      <Text style={[styles.priceValue, { color: colors.foreground }]}>
                        {formatCurrency(prices[p.key])}
                      </Text>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => adjustPrice(p.key, 50)}
                        style={[styles.stepBtn, { borderColor: colors.border }]}
                      >
                        <Feather name="plus" size={14} color={colors.foreground} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          </>
        )}

        <TouchableOpacity activeOpacity={0.85} onPress={switchToGuest}>
          <Card
            style={{
              backgroundColor: colors.secondary,
              borderColor: colors.primary,
              marginTop: 24,
            }}
          >
            <View style={styles.switchRow}>
              <View style={[styles.switchIcon, { backgroundColor: colors.primary }]}>
                <Feather name="user" size={16} color={colors.primaryForeground} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.switchTitle, { color: colors.foreground }]}>
                  Switch to Guest View
                </Text>
                <Text style={[styles.switchSub, { color: colors.brand.cream }]}>
                  Preview the camper-facing app
                </Text>
              </View>
              <Feather name="arrow-right" size={18} color={colors.primary} />
            </View>
          </Card>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.85} style={styles.logoutBtn}>
          <Feather name="log-out" size={16} color={colors.destructive} />
          <Text style={[styles.logoutText, { color: colors.destructive }]}>
            Logout
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  tableHeader: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 1,
    alignItems: "center",
  },
  thStaff: {
    flex: 2.2,
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.6,
  },
  thRole: {
    flex: 1.2,
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.6,
  },
  thAccess: {
    flex: 1,
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.6,
  },
  thActions: {
    width: 30,
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 0.6,
    textAlign: "right",
  },
  staffRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  staffLeft: {
    flex: 2.2,
    flexDirection: "row",
    alignItems: "center",
  },
  staffName: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    flexShrink: 1,
  },
  cellRole: {
    flex: 1.2,
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  cellAccess: {
    flex: 1,
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  cellActions: {
    width: 30,
    alignItems: "flex-end",
  },
  addStaffBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    marginTop: 8,
  },
  addStaffText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  helperText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  priceLabel: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  priceDesc: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  priceStepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  stepBtn: {
    width: 30,
    height: 30,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  priceValue: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    minWidth: 70,
    textAlign: "center",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  switchIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  switchTitle: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  switchSub: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    marginTop: 12,
  },
  logoutText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
