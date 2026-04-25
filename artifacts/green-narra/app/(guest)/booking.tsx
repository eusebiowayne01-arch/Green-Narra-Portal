import React, { useMemo, useState } from "react";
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
import { CalendarGrid, DayStatus } from "@/components/CalendarGrid";
import { PrimaryButton } from "@/components/Buttons";
import { IconCircle } from "@/components/IconCircle";
import { SPOT_PRICES, formatCurrency } from "@/data/mockData";
import { useBookings } from "@/contexts/BookingsContext";

const TABS = ["Book Now", "My Bookings", "Receipts"];

const BOOKED_DAYS = [4, 5, 11, 12, 18, 19];
const BLOCKED_DAYS = [27, 28, 29, 30];

function buildAprilDays(selected: number[]): { day: number; status: DayStatus }[] {
  const result: { day: number; status: DayStatus }[] = [];
  // April 2026 starts on Wednesday (offset 3)
  const offset = 3;
  for (let i = 0; i < offset; i++) {
    result.push({ day: 0, status: "empty" });
  }
  for (let d = 1; d <= 30; d++) {
    let s: DayStatus = "available";
    if (selected.includes(d)) s = "selected";
    else if (BLOCKED_DAYS.includes(d)) s = "blocked";
    else if (BOOKED_DAYS.includes(d)) s = "booked";
    result.push({ day: d, status: s });
  }
  return result;
}

export default function BookingScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { addBooking } = useBookings();

  const [tab, setTab] = useState("Book Now");
  const [selectedDays, setSelectedDays] = useState<number[]>([24, 25]);
  const [spotType, setSpotType] = useState<"regular" | "canopy">("canopy");
  const [pax, setPax] = useState(4);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  const nights = useMemo(() => Math.max(1, selectedDays.length - 1) || 1, [selectedDays]);
  const rate = SPOT_PRICES[spotType];
  const total = nights * rate;

  const handleSelect = (day: number) => {
    setSelectedDays((prev) => {
      if (prev.includes(day)) return prev.filter((d) => d !== day);
      if (prev.length >= 2) return [day];
      const sorted = [...prev, day].sort((a, b) => a - b);
      // Fill range
      const range: number[] = [];
      for (let d = sorted[0]; d <= sorted[sorted.length - 1]; d++) {
        if (!BLOCKED_DAYS.includes(d) && !BOOKED_DAYS.includes(d)) range.push(d);
      }
      return range;
    });
  };

  const handlePax = (delta: number) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setPax((p) => Math.max(1, Math.min(10, p + delta)));
  };

  const days = buildAprilDays(selectedDays);

  const handleBook = () => {
    if (selectedDays.length < 2) return;
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    const start = selectedDays[0];
    const end = selectedDays[selectedDays.length - 1];
    addBooking({
      dateRange: `Apr ${start} – Apr ${end}, 2026`,
      spotType: spotType === "canopy" ? "Canopy Spot #5" : "Regular Spot #2",
      guestCount: pax,
      totalAmount: total,
    });
    router.push("/(guest)/bookings");
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <Header
        title="Booking"
        subtitle="Reserve your forest stay"
        rightAction={
          <View style={{ flexDirection: "row", gap: 10 }}>
            <IconCircle name="search" variant="moss" size={36} iconSize={15} />
            <IconCircle name="bell" variant="moss" size={36} iconSize={15} />
          </View>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad + 80 }}
      >
        <SegmentedTabs tabs={TABS} activeTab={tab} onChange={setTab} />

        {tab === "Book Now" && (
          <>
            <Animated.View entering={FadeInDown.duration(400)}>
              <Text style={[styles.sectionLabel, { color: colors.foreground }]}>
                Select Dates
              </Text>
              <View style={styles.legendRow}>
                {[
                  { color: colors.foreground, label: "Available" },
                  { color: colors.brand.terracotta, label: "Booked" },
                  { color: colors.primary, label: "Selected" },
                  { color: colors.mutedForeground, label: "Blocked" },
                ].map((l) => (
                  <View key={l.label} style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: l.color }]} />
                    <Text style={[styles.legendText, { color: colors.mutedForeground }]}>
                      {l.label}
                    </Text>
                  </View>
                ))}
              </View>
              <Card>
                <CalendarGrid
                  monthLabel="April 2026"
                  days={days}
                  onSelectDay={handleSelect}
                />
              </Card>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(80).duration(400)}>
              <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 24 }]}>
                Select Spot Type
              </Text>
              <View style={{ gap: 10 }}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => setSpotType("regular")}
                >
                  <Card
                    style={[
                      styles.spotCard,
                      spotType === "regular" && { borderColor: colors.primary, borderWidth: 2 },
                    ]}
                  >
                    <View style={styles.spotRow}>
                      <View
                        style={[
                          styles.radio,
                          { borderColor: spotType === "regular" ? colors.primary : colors.border },
                        ]}
                      >
                        {spotType === "regular" && (
                          <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />
                        )}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.spotTitle, { color: colors.foreground }]}>
                          Regular Spot
                        </Text>
                        <Text style={[styles.spotDesc, { color: colors.mutedForeground }]}>
                          Good for tents
                        </Text>
                      </View>
                      <Text style={[styles.spotPrice, { color: colors.foreground }]}>
                        ₱800<Text style={[styles.spotUnit, { color: colors.mutedForeground }]}>/night</Text>
                      </Text>
                    </View>
                  </Card>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => setSpotType("canopy")}
                >
                  <Card
                    style={[
                      styles.spotCard,
                      spotType === "canopy" && { borderColor: colors.primary, borderWidth: 2 },
                    ]}
                  >
                    <View style={styles.spotRow}>
                      <View
                        style={[
                          styles.radio,
                          { borderColor: spotType === "canopy" ? colors.primary : colors.border },
                        ]}
                      >
                        {spotType === "canopy" && (
                          <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />
                        )}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.spotTitle, { color: colors.foreground }]}>
                          Canopy Spot
                        </Text>
                        <Text style={[styles.spotDesc, { color: colors.mutedForeground }]}>
                          With canopy & platform
                        </Text>
                      </View>
                      <Text style={[styles.spotPrice, { color: colors.foreground }]}>
                        ₱1,200<Text style={[styles.spotUnit, { color: colors.mutedForeground }]}>/night</Text>
                      </Text>
                    </View>
                  </Card>
                </TouchableOpacity>
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(160).duration(400)}>
              <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 24 }]}>
                Headcount
              </Text>
              <Card style={styles.paxCard}>
                <View>
                  <Text style={[styles.paxLabel, { color: colors.mutedForeground }]}>
                    Number of Guests
                  </Text>
                  <Text style={[styles.paxHint, { color: colors.mutedForeground }]}>
                    Max 10 pax per site
                  </Text>
                </View>
                <View style={styles.paxStepper}>
                  <TouchableOpacity
                    onPress={() => handlePax(-1)}
                    style={[
                      styles.paxBtn,
                      { borderColor: colors.border },
                    ]}
                  >
                    <Feather name="minus" size={16} color={colors.foreground} />
                  </TouchableOpacity>
                  <Text style={[styles.paxValue, { color: colors.foreground }]}>{pax}</Text>
                  <TouchableOpacity
                    onPress={() => handlePax(1)}
                    style={[
                      styles.paxBtn,
                      { borderColor: colors.border },
                    ]}
                  >
                    <Feather name="plus" size={16} color={colors.foreground} />
                  </TouchableOpacity>
                </View>
              </Card>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(240).duration(400)}>
              <Card style={styles.totalCard}>
                <View>
                  <Text style={[styles.totalLabel, { color: colors.mutedForeground }]}>
                    Total Amount
                  </Text>
                  <Text style={[styles.totalSub, { color: colors.mutedForeground }]}>
                    {nights} {nights === 1 ? "night" : "nights"} × {formatCurrency(rate)}
                  </Text>
                </View>
                <Text style={[styles.totalValue, { color: colors.foreground }]}>
                  {formatCurrency(total)}
                </Text>
              </Card>
            </Animated.View>
          </>
        )}

        {tab !== "Book Now" && (
          <View style={styles.emptyState}>
            <Feather name="inbox" size={32} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              View this in the Trips tab below.
            </Text>
          </View>
        )}
      </ScrollView>

      {tab === "Book Now" && (
        <View
          style={[
            styles.stickyBar,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
              paddingBottom: Math.max(insets.bottom, Platform.OS === "web" ? 34 : 12) + 80,
            },
          ]}
        >
          <PrimaryButton
            label={`Check Availability · ${formatCurrency(total)}`}
            onPress={handleBook}
            disabled={selectedDays.length < 2}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  sectionLabel: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    marginBottom: 12,
    letterSpacing: -0.2,
  },
  legendRow: {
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
  spotCard: {
    padding: 16,
  },
  spotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  spotTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  spotDesc: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  spotPrice: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  spotUnit: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  paxCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  paxLabel: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  paxHint: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  paxStepper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  paxBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  paxValue: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    minWidth: 24,
    textAlign: "center",
  },
  totalCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    marginTop: 16,
  },
  totalLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  totalSub: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  totalValue: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  stickyBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: 1,
  },
});
