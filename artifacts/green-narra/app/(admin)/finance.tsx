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
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { SegmentedTabs } from "@/components/SegmentedTabs";
import { Avatar } from "@/components/Avatar";
import { Pill } from "@/components/Pill";
import { BarChart } from "@/components/BarChart";
import { IconCircle } from "@/components/IconCircle";
import {
  FOLIO,
  formatCurrency,
  GUEST_INSIGHTS,
  REVENUE_DATA,
} from "@/data/mockData";

const TABS = ["Live Folio", "Revenue Reports", "Guest Insights"];

export default function FinanceScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState("Live Folio");

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  const totalBalance = FOLIO.reduce((s, f) => s + f.balance, 0);
  const monthlyRevenue = REVENUE_DATA[REVENUE_DATA.length - 1].value;
  const prevMonth = REVENUE_DATA[REVENUE_DATA.length - 2].value;
  const growth = (((monthlyRevenue - prevMonth) / prevMonth) * 100).toFixed(1);

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <Header
        title="Finance & Analytics"
        subtitle="Live folio and revenue health"
        rightAction={
          <View style={{ flexDirection: "row", gap: 10 }}>
            <IconCircle name="download" variant="moss" size={36} iconSize={15} />
            <IconCircle name="more-horizontal" variant="moss" size={36} iconSize={15} />
          </View>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad }}
      >
        <SegmentedTabs tabs={TABS} activeTab={tab} onChange={setTab} />

        {tab === "Live Folio" && (
          <>
            <View style={styles.summaryRow}>
              <Card style={styles.summaryItem}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>
                  Outstanding
                </Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>
                  {formatCurrency(totalBalance)}
                </Text>
                <Text style={[styles.summaryHint, { color: colors.brand.warmGold }]}>
                  3 partial payments
                </Text>
              </Card>
              <Card style={styles.summaryItem}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>
                  Today's Revenue
                </Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>
                  {formatCurrency(8400)}
                </Text>
                <Text style={[styles.summaryHint, { color: colors.primary }]}>
                  ↑ 18% vs avg
                </Text>
              </Card>
            </View>

            {FOLIO.map((f, i) => (
              <Animated.View
                key={f.id}
                entering={FadeInDown.delay(i * 60).duration(400)}
                style={{ marginBottom: 10 }}
              >
                <Card>
                  <View style={styles.folioRow}>
                    <Avatar initials={f.initials} size={40} variant="moss" />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={[styles.folioName, { color: colors.foreground }]}>
                        {f.name}
                      </Text>
                      <Text style={[styles.folioSpot, { color: colors.mutedForeground }]}>
                        {f.spot} · Check-out {f.checkout}
                      </Text>
                    </View>
                    <View style={{ alignItems: "flex-end", gap: 4 }}>
                      <Pill
                        label={f.status}
                        status={
                          f.status === "SETTLED"
                            ? "success"
                            : f.status === "PAID"
                            ? "success"
                            : "warning"
                        }
                      />
                      <Text
                        style={[
                          styles.folioBalance,
                          {
                            color:
                              f.balance === 0 ? colors.primary : colors.foreground,
                          },
                        ]}
                      >
                        {formatCurrency(f.balance)}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={[
                      styles.viewFolioBtn,
                      { borderColor: colors.border },
                    ]}
                  >
                    <Text style={[styles.viewFolioText, { color: colors.primary }]}>
                      View Folio
                    </Text>
                    <Feather name="arrow-up-right" size={12} color={colors.primary} />
                  </TouchableOpacity>
                </Card>
              </Animated.View>
            ))}
          </>
        )}

        {tab === "Revenue Reports" && (
          <>
            <Animated.View entering={FadeInDown.duration(400)}>
              <Card>
                <View style={styles.revenueHeader}>
                  <View>
                    <Text style={[styles.revenueLabel, { color: colors.mutedForeground }]}>
                      April 2026 Revenue
                    </Text>
                    <Text style={[styles.revenueValue, { color: colors.foreground }]}>
                      {formatCurrency(monthlyRevenue)}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.growthChip,
                      { backgroundColor: colors.primary + "26" },
                    ]}
                  >
                    <Feather name="trending-up" size={12} color={colors.primary} />
                    <Text style={[styles.growthText, { color: colors.primary }]}>
                      +{growth}%
                    </Text>
                  </View>
                </View>
                <View style={{ marginTop: 16 }}>
                  <BarChart data={REVENUE_DATA} height={220} />
                </View>
              </Card>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(80).duration(400)}>
              <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 24 }]}>
                Revenue Breakdown
              </Text>
              <View style={{ gap: 10 }}>
                {[
                  { label: "Canopy Spots", value: 168000, share: 0.68 },
                  { label: "Regular Spots", value: 64000, share: 0.26 },
                  { label: "Day Use", value: 15000, share: 0.06 },
                ].map((row) => (
                  <Card key={row.label}>
                    <View style={styles.breakdownTop}>
                      <Text style={[styles.breakdownLabel, { color: colors.foreground }]}>
                        {row.label}
                      </Text>
                      <Text style={[styles.breakdownValue, { color: colors.foreground }]}>
                        {formatCurrency(row.value)}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.breakdownTrack,
                        { backgroundColor: colors.muted },
                      ]}
                    >
                      <View
                        style={[
                          styles.breakdownFill,
                          {
                            backgroundColor: colors.primary,
                            width: `${row.share * 100}%`,
                          },
                        ]}
                      />
                    </View>
                  </Card>
                ))}
              </View>
            </Animated.View>
          </>
        )}

        {tab === "Guest Insights" && (
          <>
            <View style={styles.summaryRow}>
              <Card style={styles.summaryItem}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>
                  Avg Stay
                </Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>
                  {GUEST_INSIGHTS.averageStay}
                </Text>
              </Card>
              <Card style={styles.summaryItem}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>
                  Repeat Rate
                </Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>
                  {GUEST_INSIGHTS.repeatRate}
                </Text>
              </Card>
            </View>

            <Card style={{ marginBottom: 16 }}>
              <Text style={[styles.sectionLabel, { color: colors.foreground, marginBottom: 4 }]}>
                Top Spot Type
              </Text>
              <Text style={[styles.bigStat, { color: colors.primary }]}>
                {GUEST_INSIGHTS.topSpotType}
              </Text>
              <Text style={[styles.bigStatSub, { color: colors.mutedForeground }]}>
                Generates 68% of monthly revenue
              </Text>
            </Card>

            <Text style={[styles.sectionLabel, { color: colors.foreground, marginBottom: 12 }]}>
              Top Repeat Guests
            </Text>
            {GUEST_INSIGHTS.topGuests.map((g, i) => (
              <Animated.View
                key={g.id}
                entering={FadeInDown.delay(i * 60).duration(400)}
                style={{ marginBottom: 8 }}
              >
                <Card>
                  <View style={styles.folioRow}>
                    <View style={[styles.rankCircle, { backgroundColor: colors.muted }]}>
                      <Text style={[styles.rankText, { color: colors.foreground }]}>
                        {i + 1}
                      </Text>
                    </View>
                    <Avatar initials={g.initials} size={36} variant="moss" />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={[styles.folioName, { color: colors.foreground }]}>
                        {g.name}
                      </Text>
                      <Text style={[styles.folioSpot, { color: colors.mutedForeground }]}>
                        {g.visits} stays · Forest Member
                      </Text>
                    </View>
                    <Feather name="award" size={16} color={colors.brand.warmGold} />
                  </View>
                </Card>
              </Animated.View>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  summaryItem: {
    flex: 1,
    padding: 14,
  },
  summaryValue: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    marginTop: 6,
  },
  summaryLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  summaryHint: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 4,
  },
  folioRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  folioName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  folioSpot: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  folioBalance: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  viewFolioBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 12,
    alignSelf: "flex-start",
  },
  viewFolioText: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
  revenueHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  revenueLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  revenueValue: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.8,
    marginTop: 6,
  },
  growthChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  growthText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
  },
  sectionLabel: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    marginBottom: 12,
    letterSpacing: -0.2,
  },
  breakdownTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  breakdownLabel: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  breakdownValue: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  breakdownTrack: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  breakdownFill: {
    height: "100%",
    borderRadius: 3,
  },
  bigStat: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
    marginTop: 4,
  },
  bigStatSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
  rankCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  rankText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
  },
});
