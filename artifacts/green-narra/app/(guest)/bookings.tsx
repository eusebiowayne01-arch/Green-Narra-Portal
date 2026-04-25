import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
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
import { Pill } from "@/components/Pill";
import { IconCircle } from "@/components/IconCircle";
import { QRPlaceholder } from "@/components/QRPlaceholder";
import {
  formatCurrency,
  SAMPLE_GUEST_BOOKINGS,
} from "@/data/mockData";
import { useBookings, Booking } from "@/contexts/BookingsContext";

const TABS = ["Upcoming", "Completed", "Cancelled"];

export default function BookingsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { bookings } = useBookings();
  const [tab, setTab] = useState("Upcoming");
  const [selected, setSelected] = useState<Booking | null>(null);
  const [seeded, setSeeded] = useState<Booking[]>([]);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  // Seed demo bookings if none exist (so the screen never looks empty)
  useEffect(() => {
    const samples: Booking[] = SAMPLE_GUEST_BOOKINGS.map((b, i) => ({
      ...b,
      id: `seed-${i}`,
    }));
    setSeeded(samples);
  }, []);

  const all: Booking[] = [...bookings, ...seeded];
  const filtered =
    tab === "Upcoming"
      ? all.filter((b) => b.status !== "Cancelled")
      : tab === "Completed"
      ? all.filter((b) => b.status === "Confirmed").slice(0, 1)
      : all.filter((b) => b.status === "Cancelled");

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <Header
        title="My Bookings"
        subtitle="Your reserved forest escapes"
        rightAction={<IconCircle name="bell" variant="moss" size={36} iconSize={15} />}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad }}
      >
        <SegmentedTabs tabs={TABS} activeTab={tab} onChange={setTab} />

        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Feather name="inbox" size={36} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              No bookings here yet
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Book your first stay from the Booking tab.
            </Text>
          </View>
        ) : (
          filtered.map((b, i) => (
            <Animated.View
              key={b.id}
              entering={FadeInDown.delay(i * 60).duration(400)}
              style={{ marginBottom: 12 }}
            >
              <Card style={{ padding: 0, overflow: "hidden" }}>
                <View style={styles.cardHeader}>
                  <View
                    style={[
                      styles.dateBlock,
                      { backgroundColor: colors.secondary },
                    ]}
                  >
                    <Text style={[styles.dateMonth, { color: colors.brand.cream }]}>
                      {extractMonth(b.dateRange)}
                    </Text>
                    <Text style={[styles.dateRange, { color: colors.foreground }]}>
                      {extractDayRange(b.dateRange)}
                    </Text>
                    <Text style={[styles.dateYear, { color: colors.mutedForeground }]}>
                      {extractYear(b.dateRange)}
                    </Text>
                  </View>

                  <View style={{ flex: 1, padding: 16 }}>
                    <View style={styles.cardTopRow}>
                      <Text style={[styles.spotName, { color: colors.foreground }]}>
                        {b.spotType}
                      </Text>
                      <Pill
                        label={b.status}
                        status={
                          b.status === "Confirmed"
                            ? "success"
                            : b.status === "Pending"
                            ? "warning"
                            : "error"
                        }
                      />
                    </View>
                    <View style={styles.cardMetaRow}>
                      <View style={styles.metaItem}>
                        <Feather name="users" size={12} color={colors.mutedForeground} />
                        <Text style={[styles.metaText, { color: colors.mutedForeground }]}>
                          {b.guestCount} {b.guestCount === 1 ? "Guest" : "Guests"}
                        </Text>
                      </View>
                    </View>
                    <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
                      <View>
                        <Text style={[styles.totalLabel, { color: colors.mutedForeground }]}>
                          Total Amount
                        </Text>
                        <Text style={[styles.totalValue, { color: colors.foreground }]}>
                          {formatCurrency(b.totalAmount)}
                        </Text>
                      </View>
                      <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => setSelected(b)}
                        style={[
                          styles.detailsBtn,
                          { backgroundColor: colors.primary },
                        ]}
                      >
                        <Text
                          style={[
                            styles.detailsBtnText,
                            { color: colors.primaryForeground },
                          ]}
                        >
                          View Ticket
                        </Text>
                        <Feather name="arrow-right" size={14} color={colors.primaryForeground} />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </Card>
            </Animated.View>
          ))
        )}
      </ScrollView>

      <Modal
        visible={!!selected}
        transparent
        animationType="fade"
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalSheet, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={[styles.modalTitle, { color: colors.foreground }]}>
                  Contactless Check-in
                </Text>
                <Text style={[styles.modalSub, { color: colors.mutedForeground }]}>
                  Show this code at the gate
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setSelected(null)}
                style={[styles.closeBtn, { backgroundColor: colors.muted }]}
              >
                <Feather name="x" size={16} color={colors.foreground} />
              </TouchableOpacity>
            </View>

            {selected && (
              <>
                <View style={styles.qrWrap}>
                  <QRPlaceholder seed={selected.id} size={220} />
                </View>

                <View
                  style={[styles.modalDetails, { borderColor: colors.border }]}
                >
                  <View style={styles.modalRow}>
                    <Text style={[styles.modalRowLabel, { color: colors.mutedForeground }]}>
                      Booking ID
                    </Text>
                    <Text style={[styles.modalRowValue, { color: colors.foreground }]}>
                      GN-{selected.id.slice(-6).toUpperCase()}
                    </Text>
                  </View>
                  <View style={styles.modalRow}>
                    <Text style={[styles.modalRowLabel, { color: colors.mutedForeground }]}>
                      Spot
                    </Text>
                    <Text style={[styles.modalRowValue, { color: colors.foreground }]}>
                      {selected.spotType}
                    </Text>
                  </View>
                  <View style={styles.modalRow}>
                    <Text style={[styles.modalRowLabel, { color: colors.mutedForeground }]}>
                      Dates
                    </Text>
                    <Text style={[styles.modalRowValue, { color: colors.foreground }]}>
                      {selected.dateRange}
                    </Text>
                  </View>
                  <View style={styles.modalRow}>
                    <Text style={[styles.modalRowLabel, { color: colors.mutedForeground }]}>
                      Guests
                    </Text>
                    <Text style={[styles.modalRowValue, { color: colors.foreground }]}>
                      {selected.guestCount}
                    </Text>
                  </View>
                  <View style={[styles.modalRow, { borderTopColor: colors.border, borderTopWidth: 1, paddingTop: 12, marginTop: 4 }]}>
                    <Text style={[styles.modalRowLabel, { color: colors.foreground, fontFamily: "Inter_700Bold" }]}>
                      Total Paid
                    </Text>
                    <Text style={[styles.modalRowValue, { color: colors.primary, fontFamily: "Inter_700Bold", fontSize: 16 }]}>
                      {formatCurrency(selected.totalAmount)}
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

function extractMonth(d: string) {
  return (d.match(/^[A-Z][a-z]{2}/) || ["—"])[0].toUpperCase();
}
function extractDayRange(d: string) {
  const m = d.match(/(\d+)\s*[–-]\s*\w*\s*(\d+)/);
  return m ? `${m[1]}-${m[2]}` : "—";
}
function extractYear(d: string) {
  const m = d.match(/(\d{4})/);
  return m ? m[1] : "";
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  emptyState: {
    alignItems: "center",
    paddingVertical: 80,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  emptyText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  cardHeader: {
    flexDirection: "row",
  },
  dateBlock: {
    width: 90,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },
  dateMonth: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  dateRange: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  dateYear: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 4,
  },
  cardTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  spotName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  cardMetaRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  totalValue: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    marginTop: 2,
  },
  detailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  detailsBtnText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modalSheet: {
    width: "100%",
    maxWidth: 380,
    borderRadius: 24,
    padding: 24,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  modalSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  qrWrap: {
    alignItems: "center",
    marginBottom: 24,
  },
  modalDetails: {
    gap: 10,
    paddingTop: 16,
    borderTopWidth: 1,
  },
  modalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalRowLabel: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  modalRowValue: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
});
