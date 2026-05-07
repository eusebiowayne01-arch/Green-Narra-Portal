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
import { CalendarGrid, DayStatus } from "@/components/CalendarGrid";
import { PrimaryButton } from "@/components/Buttons";
import { IconCircle } from "@/components/IconCircle";
import { formatCurrency } from "@/data/mockData";
import { useBookings } from "@/contexts/BookingsContext";

type CampingType = "own" | "rental";
type CanopyType = "with" | "without";
type TentSize = "2pax" | "3pax" | "45pax";

const OWN_SPOTS: Record<CanopyType, string[]> = {
  with: ["G1", "G2", "G3"],
  without: ["R1", "R2"],
};

const OWN_BASE_RATES: Record<CanopyType, number> = {
  with: 2500,
  without: 2200,
};

const RENTAL_RATES: Record<CanopyType, Record<TentSize, number>> = {
  with: { "2pax": 3300, "3pax": 3800, "45pax": 5000 },
  without: { "2pax": 3000, "3pax": 3500, "45pax": 4700 },
};

const TENT_SIZE_LABELS: Record<TentSize, string> = {
  "2pax": "Good for 2",
  "3pax": "Good for 3",
  "45pax": "Good for 4–5",
};

const INCLUSIONS = [
  "Entrance fees to Green Narra Campsite & The Forest Creek Cabins",
  "Parking fee (park and pitch)",
  "Garbage fee — observe proper waste segregation",
  "Free-flowing GNC Blend Brewed Coffee",
  "Complimentary lemon grass tea",
  "Wood stack for bonfire (first cycle only — ₱250/exceeding cycle)",
  "Use of all campsite amenities",
];

const ADDITIONAL_RATES = { adult: 500, pwd: 450, child: 400 };
const BASE_PAX_INCLUDED = 4;
const MAX_PAX = 6;

const BOOKED_DAYS = [4, 5, 11, 12, 18, 19];
const BLOCKED_DAYS = [27, 28, 29, 30];

function calcAdditionalCost(adults: number, pwd: number, children: number): number {
  let remaining = BASE_PAX_INCLUDED;
  let cost = 0;
  const adultExtra = Math.max(0, adults - remaining);
  remaining = Math.max(0, remaining - adults);
  cost += adultExtra * ADDITIONAL_RATES.adult;
  const pwdExtra = Math.max(0, pwd - remaining);
  remaining = Math.max(0, remaining - pwd);
  cost += pwdExtra * ADDITIONAL_RATES.pwd;
  const childExtra = Math.max(0, children - remaining);
  cost += childExtra * ADDITIONAL_RATES.child;
  return cost;
}

function buildAprilDays(selected: number[]): { day: number; status: DayStatus }[] {
  const result: { day: number; status: DayStatus }[] = [];
  const offset = 3;
  for (let i = 0; i < offset; i++) result.push({ day: 0, status: "empty" });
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

  const [campingType, setCampingType] = useState<CampingType>("own");
  const [canopy, setCanopy] = useState<CanopyType>("with");
  const [selectedSpot, setSelectedSpot] = useState("G1");
  const [tentSize, setTentSize] = useState<TentSize>("2pax");
  const [selectedDays, setSelectedDays] = useState<number[]>([24, 25]);
  const [adults, setAdults] = useState(2);
  const [pwdSeniors, setPwdSeniors] = useState(0);
  const [children, setChildren] = useState(0);
  const [showInclusions, setShowInclusions] = useState(false);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  const nights = Math.max(1, selectedDays.length > 1 ? selectedDays.length - 1 : 1);
  const totalPax = adults + pwdSeniors + children;

  const baseRatePerNight = useMemo(() => {
    if (campingType === "rental") return RENTAL_RATES[canopy][tentSize];
    return OWN_BASE_RATES[canopy];
  }, [campingType, canopy, tentSize]);

  const additionalPerNight = useMemo(() => {
    if (campingType === "rental") return 0;
    return calcAdditionalCost(adults, pwdSeniors, children);
  }, [campingType, adults, pwdSeniors, children]);

  const totalAmount = (baseRatePerNight + additionalPerNight) * nights;

  const handleSelect = (day: number) => {
    setSelectedDays((prev) => {
      if (prev.includes(day)) return prev.filter((d) => d !== day);
      if (prev.length >= 2) return [day];
      const sorted = [...prev, day].sort((a, b) => a - b);
      const range: number[] = [];
      for (let d = sorted[0]; d <= sorted[sorted.length - 1]; d++) {
        if (!BLOCKED_DAYS.includes(d) && !BOOKED_DAYS.includes(d)) range.push(d);
      }
      return range;
    });
  };

  const hapticStep = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleBook = () => {
    if (selectedDays.length < 2) return;
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const start = selectedDays[0];
    const end = selectedDays[selectedDays.length - 1];
    const spotLabel = campingType === "own"
      ? `${canopy === "with" ? "Canopy Spot" : "Open Spot"} ${selectedSpot}`
      : `Tent Rental ${canopy === "with" ? "w/ Canopy" : "w/o Canopy"} · ${TENT_SIZE_LABELS[tentSize]}`;
    addBooking({
      dateRange: `Apr ${start} – Apr ${end}, 2026`,
      spotType: spotLabel,
      guestCount: campingType === "rental"
        ? tentSize === "45pax" ? 5 : tentSize === "3pax" ? 3 : 2
        : totalPax,
      totalAmount,
    });
    router.push("/(guest)/bookings");
  };

  const spotWarning = campingType === "own" && totalPax > MAX_PAX;
  const days = buildAprilDays(selectedDays);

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
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad + 90 }}
      >
        {/* Camping Type */}
        <Animated.View entering={FadeInDown.duration(400)}>
          <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Camping Type</Text>
          <View style={{ gap: 10 }}>
            {[
              {
                key: "own" as CampingType,
                title: "Own Tent / Car / Moto Camping",
                desc: "Bring your own tent, park your vehicle at your spot. Overnight camping.",
                icon: "truck",
              },
              {
                key: "rental" as CampingType,
                title: "Tent Rental — All-In Camping",
                desc: "NatureHike tents inclusive of beddings (foam mattress, sheets, blankets, pillows).",
                icon: "home",
              },
            ].map((opt) => (
              <TouchableOpacity key={opt.key} activeOpacity={0.85} onPress={() => setCampingType(opt.key)}>
                <Card style={[styles.optionCard, campingType === opt.key && { borderColor: colors.primary, borderWidth: 2 }]}>
                  <View style={styles.optionRow}>
                    <View style={[styles.radio, { borderColor: campingType === opt.key ? colors.primary : colors.border }]}>
                      {campingType === opt.key && <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />}
                    </View>
                    <View style={[styles.optionIcon, { backgroundColor: campingType === opt.key ? colors.primary + "20" : colors.secondary }]}>
                      <Feather name={opt.icon as any} size={16} color={campingType === opt.key ? colors.primary : colors.mutedForeground} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.optionTitle, { color: colors.foreground }]}>{opt.title}</Text>
                      <Text style={[styles.optionDesc, { color: colors.mutedForeground }]}>{opt.desc}</Text>
                    </View>
                  </View>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        {/* Canopy Type */}
        <Animated.View entering={FadeInDown.delay(60).duration(400)}>
          <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 24 }]}>Select Spot</Text>
          <View style={{ gap: 10 }}>
            {[
              {
                key: "with" as CanopyType,
                title: "With Canopy — Mountain View",
                spots: "Spots G1, G2, G3",
                area: "80–100 sqm per spot",
                baseRate: OWN_BASE_RATES.with,
                rentalRates: RENTAL_RATES.with,
              },
              {
                key: "without" as CanopyType,
                title: "Without Canopy — Open Field",
                spots: "Spots R1, R2",
                area: "80 sqm per spot",
                baseRate: OWN_BASE_RATES.without,
                rentalRates: RENTAL_RATES.without,
              },
            ].map((opt) => {
              const selected = canopy === opt.key;
              const displayRate = campingType === "own"
                ? `₱${opt.baseRate.toLocaleString()}/night`
                : `From ₱${opt.rentalRates["2pax"].toLocaleString()}/night`;
              return (
                <TouchableOpacity
                  key={opt.key}
                  activeOpacity={0.85}
                  onPress={() => {
                    setCanopy(opt.key);
                    setSelectedSpot(OWN_SPOTS[opt.key][0]);
                  }}
                >
                  <Card style={[styles.optionCard, selected && { borderColor: colors.primary, borderWidth: 2 }]}>
                    <View style={styles.optionRow}>
                      <View style={[styles.radio, { borderColor: selected ? colors.primary : colors.border }]}>
                        {selected && <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />}
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={styles.spotTitleRow}>
                          <Text style={[styles.optionTitle, { color: colors.foreground }]}>{opt.title}</Text>
                          <Text style={[styles.priceTag, { color: selected ? colors.primary : colors.foreground }]}>{displayRate}</Text>
                        </View>
                        <View style={styles.spotMeta}>
                          <View style={[styles.metaChip, { backgroundColor: colors.secondary }]}>
                            <Text style={[styles.metaChipText, { color: colors.brand.cream }]}>{opt.spots}</Text>
                          </View>
                          <View style={[styles.metaChip, { backgroundColor: colors.secondary }]}>
                            <Text style={[styles.metaChipText, { color: colors.brand.cream }]}>{opt.area}</Text>
                          </View>
                        </View>
                        {campingType === "own" && (
                          <Text style={[styles.optionDesc, { color: colors.mutedForeground, marginTop: 6 }]}>
                            1–4 campers inclusive · max 6 pax
                          </Text>
                        )}
                        {campingType === "rental" && (
                          <Text style={[styles.optionDesc, { color: colors.mutedForeground, marginTop: 6 }]}>
                            Inclusive of beddings · select tent size below
                          </Text>
                        )}
                      </View>
                    </View>
                  </Card>
                </TouchableOpacity>
              );
            })}
          </View>
        </Animated.View>

        {/* Spot number selection (own tent) */}
        {campingType === "own" && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <Text style={[styles.subLabel, { color: colors.mutedForeground }]}>SELECT SPECIFIC SPOT</Text>
            <View style={styles.spotChips}>
              {OWN_SPOTS[canopy].map((spot) => (
                <TouchableOpacity
                  key={spot}
                  activeOpacity={0.8}
                  onPress={() => setSelectedSpot(spot)}
                  style={[
                    styles.spotChip,
                    {
                      backgroundColor: selectedSpot === spot ? colors.primary : colors.card,
                      borderColor: selectedSpot === spot ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <Text style={[styles.spotChipText, { color: selectedSpot === spot ? colors.primaryForeground : colors.foreground }]}>
                    {spot}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        )}

        {/* Tent size selection (rental) */}
        {campingType === "rental" && (
          <Animated.View entering={FadeInDown.delay(100).duration(400)}>
            <Text style={[styles.subLabel, { color: colors.mutedForeground }]}>SELECT TENT SIZE</Text>
            <View style={{ gap: 8 }}>
              {(["2pax", "3pax", "45pax"] as TentSize[]).map((size) => {
                const rate = RENTAL_RATES[canopy][size];
                const selected = tentSize === size;
                return (
                  <TouchableOpacity
                    key={size}
                    activeOpacity={0.85}
                    onPress={() => setTentSize(size)}
                  >
                    <Card style={[styles.tentSizeCard, selected && { borderColor: colors.primary, borderWidth: 1.5 }]}>
                      <View style={[styles.radio, { borderColor: selected ? colors.primary : colors.border }]}>
                        {selected && <View style={[styles.radioDot, { backgroundColor: colors.primary }]} />}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.optionTitle, { color: colors.foreground }]}>
                          {TENT_SIZE_LABELS[size]}
                        </Text>
                        <Text style={[styles.optionDesc, { color: colors.mutedForeground }]}>
                          NatureHike P-Series{size === "45pax" ? " Ranch" : ""} · incl. beddings
                        </Text>
                      </View>
                      <Text style={[styles.priceTag, { color: selected ? colors.primary : colors.foreground }]}>
                        {formatCurrency(rate)}/night
                      </Text>
                    </Card>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Animated.View>
        )}

        {/* Calendar */}
        <Animated.View entering={FadeInDown.delay(160).duration(400)}>
          <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 24 }]}>Select Dates</Text>
          <View style={styles.legendRow}>
            {[
              { color: colors.foreground, label: "Available" },
              { color: colors.brand.terracotta, label: "Booked" },
              { color: colors.primary, label: "Selected" },
              { color: colors.mutedForeground, label: "Blocked" },
            ].map((l) => (
              <View key={l.label} style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: l.color }]} />
                <Text style={[styles.legendText, { color: colors.mutedForeground }]}>{l.label}</Text>
              </View>
            ))}
          </View>
          <Card>
            <CalendarGrid monthLabel="April 2026" days={days} onSelectDay={handleSelect} />
          </Card>
        </Animated.View>

        {/* Guests (own tent only) */}
        {campingType === "own" && (
          <Animated.View entering={FadeInDown.delay(220).duration(400)}>
            <Text style={[styles.sectionLabel, { color: colors.foreground, marginTop: 24 }]}>Guest Breakdown</Text>

            {spotWarning && (
              <View style={[styles.warningBox, { backgroundColor: colors.brand.terracotta + "20", borderColor: colors.brand.terracotta }]}>
                <Feather name="alert-triangle" size={14} color={colors.brand.terracotta} />
                <Text style={[styles.warningText, { color: colors.brand.terracotta }]}>
                  Maximum 6 campers per spot. Please adjust your headcount.
                </Text>
              </View>
            )}

            {[
              { label: "Regular Adults", sub: "₱500/pax if beyond 4th camper", value: adults, min: 1, max: MAX_PAX, onChange: setAdults },
              { label: "PWD / Senior Citizens", sub: "₱450/pax if beyond 4th · valid ID required", value: pwdSeniors, min: 0, max: MAX_PAX, onChange: setPwdSeniors },
              { label: "Children (5–11 yrs)", sub: "₱400/pax if beyond 4th camper", value: children, min: 0, max: MAX_PAX, onChange: setChildren },
            ].map((g) => (
              <Card key={g.label} style={styles.guestRow}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.guestLabel, { color: colors.foreground }]}>{g.label}</Text>
                  <Text style={[styles.guestSub, { color: colors.mutedForeground }]}>{g.sub}</Text>
                </View>
                <View style={styles.stepper}>
                  <TouchableOpacity
                    onPress={() => { hapticStep(); g.onChange(Math.max(g.min, g.value - 1)); }}
                    style={[styles.stepBtn, { borderColor: colors.border }]}
                  >
                    <Feather name="minus" size={14} color={colors.foreground} />
                  </TouchableOpacity>
                  <Text style={[styles.stepValue, { color: colors.foreground }]}>{g.value}</Text>
                  <TouchableOpacity
                    onPress={() => { hapticStep(); g.onChange(Math.min(g.max, g.value + 1)); }}
                    style={[styles.stepBtn, { borderColor: colors.border }]}
                  >
                    <Feather name="plus" size={14} color={colors.foreground} />
                  </TouchableOpacity>
                </View>
              </Card>
            ))}

            <View style={[styles.paxSummary, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
              <View style={styles.paxRow}>
                <Text style={[styles.paxSummaryLabel, { color: colors.mutedForeground }]}>Total campers</Text>
                <Text style={[styles.paxSummaryValue, { color: colors.foreground }]}>{totalPax} / {MAX_PAX} max</Text>
              </View>
              {additionalPerNight > 0 && (
                <View style={[styles.paxRow, { borderTopColor: colors.border, borderTopWidth: 1, marginTop: 8, paddingTop: 8 }]}>
                  <Text style={[styles.paxSummaryLabel, { color: colors.mutedForeground }]}>Additional pax charge</Text>
                  <Text style={[styles.paxSummaryValue, { color: colors.brand.warmGold }]}>+{formatCurrency(additionalPerNight)}/night</Text>
                </View>
              )}
              {totalPax <= BASE_PAX_INCLUDED && totalPax > 0 && (
                <View style={[styles.paxRow, { borderTopColor: colors.border, borderTopWidth: 1, marginTop: 8, paddingTop: 8 }]}>
                  <Text style={[styles.paxSummaryLabel, { color: colors.primary }]}>
                    {totalPax} campers — included in base rate
                  </Text>
                  <Feather name="check-circle" size={14} color={colors.primary} />
                </View>
              )}
            </View>
          </Animated.View>
        )}

        {/* Inclusions */}
        <Animated.View entering={FadeInDown.delay(280).duration(400)}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setShowInclusions(!showInclusions)}
            style={[styles.inclusionToggle, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Feather name="gift" size={16} color={colors.primary} />
            <Text style={[styles.inclusionToggleText, { color: colors.foreground }]}>What's Included</Text>
            <Feather name={showInclusions ? "chevron-up" : "chevron-down"} size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
          {showInclusions && (
            <Card style={styles.inclusionCard}>
              {INCLUSIONS.map((item, i) => (
                <View
                  key={i}
                  style={[styles.inclusionRow, i > 0 && { borderTopColor: colors.border, borderTopWidth: 1 }]}
                >
                  <Feather name="check" size={13} color={colors.primary} style={{ marginTop: 2 }} />
                  <Text style={[styles.inclusionText, { color: colors.mutedForeground }]}>{item}</Text>
                </View>
              ))}
            </Card>
          )}
        </Animated.View>

        {/* Summary */}
        <Animated.View entering={FadeInDown.delay(320).duration(400)}>
          <Card style={[styles.summaryCard, { marginTop: 16 }]}>
            <Text style={[styles.summaryTitle, { color: colors.foreground }]}>Booking Summary</Text>
            <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
            {[
              {
                label: "Spot",
                value: campingType === "own"
                  ? `${canopy === "with" ? "With Canopy" : "Without Canopy"} · ${selectedSpot}`
                  : `Tent Rental · ${TENT_SIZE_LABELS[tentSize]}`,
              },
              { label: "Rate", value: `${formatCurrency(baseRatePerNight)}/night` },
              { label: "Nights", value: `${nights} night${nights > 1 ? "s" : ""}` },
              ...(campingType === "own" && additionalPerNight > 0
                ? [{ label: "Additional pax", value: `+${formatCurrency(additionalPerNight)}/night` }]
                : []),
            ].map((row) => (
              <View key={row.label} style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>{row.label}</Text>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>{row.value}</Text>
              </View>
            ))}
            <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
              <Text style={[styles.totalLabel, { color: colors.mutedForeground }]}>TOTAL ESTIMATE</Text>
              <Text style={[styles.totalValue, { color: colors.foreground }]}>{formatCurrency(totalAmount)}</Text>
            </View>
          </Card>

          <View style={[styles.noticeBox, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
            <Feather name="info" size={13} color={colors.primary} />
            <Text style={[styles.noticeText, { color: colors.mutedForeground }]}>
              We do not encourage walk-ins. Your booking request will be reviewed and confirmed via our official Facebook or Instagram page.
            </Text>
          </View>
        </Animated.View>
      </ScrollView>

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
          label={`Request Booking · ${formatCurrency(totalAmount)}`}
          onPress={handleBook}
          disabled={selectedDays.length < 2 || spotWarning}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  sectionLabel: { fontSize: 14, fontFamily: "Inter_700Bold", marginBottom: 12, letterSpacing: -0.2 },
  subLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 1, marginTop: 14, marginBottom: 10 },
  optionCard: { padding: 16 },
  optionRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: "center", justifyContent: "center", marginTop: 2, flexShrink: 0 },
  radioDot: { width: 10, height: 10, borderRadius: 5 },
  optionIcon: { width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  optionTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  optionDesc: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 3, lineHeight: 18 },
  spotTitleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 },
  priceTag: { fontSize: 13, fontFamily: "Inter_700Bold" },
  spotMeta: { flexDirection: "row", gap: 6, marginTop: 8, flexWrap: "wrap" },
  metaChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  metaChipText: { fontSize: 11, fontFamily: "Inter_500Medium" },
  spotChips: { flexDirection: "row", gap: 10 },
  spotChip: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12, borderWidth: 1.5 },
  spotChipText: { fontSize: 15, fontFamily: "Inter_700Bold" },
  tentSizeCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  legendRow: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 12 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 11, fontFamily: "Inter_500Medium" },
  warningBox: { flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 12 },
  warningText: { fontSize: 12, fontFamily: "Inter_500Medium", flex: 1 },
  guestRow: { flexDirection: "row", alignItems: "center", padding: 14, marginBottom: 8 },
  guestLabel: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  guestSub: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  stepper: { flexDirection: "row", alignItems: "center", gap: 12 },
  stepBtn: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  stepValue: { fontSize: 16, fontFamily: "Inter_700Bold", minWidth: 22, textAlign: "center" },
  paxSummary: { padding: 14, borderRadius: 12, borderWidth: 1, marginTop: 4 },
  paxRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  paxSummaryLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  paxSummaryValue: { fontSize: 13, fontFamily: "Inter_700Bold" },
  inclusionToggle: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginTop: 16 },
  inclusionToggleText: { flex: 1, fontSize: 14, fontFamily: "Inter_600SemiBold" },
  inclusionCard: { padding: 0, marginTop: 8 },
  inclusionRow: { flexDirection: "row", alignItems: "flex-start", gap: 10, paddingHorizontal: 16, paddingVertical: 11 },
  inclusionText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 19 },
  summaryCard: { gap: 12 },
  summaryTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  summaryDivider: { height: 1 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  summaryLabel: { fontSize: 12, fontFamily: "Inter_500Medium" },
  summaryValue: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderTopWidth: 1, paddingTop: 12 },
  totalLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.8 },
  totalValue: { fontSize: 22, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  noticeBox: { flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 14, borderRadius: 12, borderWidth: 1, marginTop: 10 },
  noticeText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 19 },
  stickyBar: { position: "absolute", left: 0, right: 0, bottom: 0, paddingHorizontal: 20, paddingTop: 12, borderTopWidth: 1 },
});
