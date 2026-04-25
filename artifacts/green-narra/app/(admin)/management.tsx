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
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { SegmentedTabs } from "@/components/SegmentedTabs";
import { Avatar } from "@/components/Avatar";
import { Pill } from "@/components/Pill";
import { IconCircle } from "@/components/IconCircle";
import { INQUIRIES, Inquiry } from "@/data/mockData";

const TABS = ["Inquiry Review", "Master Calendar", "Inventory"];

export default function ManagementScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState("Inquiry Review");
  const [actioned, setActioned] = useState<Record<string, "approved" | "changes">>({});

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  const handle = (id: string, action: "approved" | "changes") => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(
        action === "approved"
          ? Haptics.NotificationFeedbackType.Success
          : Haptics.NotificationFeedbackType.Warning,
      );
    }
    setActioned((prev) => ({ ...prev, [id]: action }));
  };

  const visible = INQUIRIES.filter((i) => !actioned[i.id]);

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <Header
        title="Management"
        subtitle="CRM & inquiry workflow"
        rightAction={
          <View style={{ flexDirection: "row", gap: 10 }}>
            <IconCircle name="filter" variant="moss" size={36} iconSize={15} />
            <IconCircle name="plus" variant="leaf" size={36} iconSize={15} />
          </View>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad }}
      >
        <SegmentedTabs tabs={TABS} activeTab={tab} onChange={setTab} />

        {tab === "Inquiry Review" && (
          <>
            <View style={styles.summaryRow}>
              <Card style={styles.summaryItem}>
                <Text style={[styles.summaryValue, { color: colors.foreground }]}>
                  {visible.length}
                </Text>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>
                  Pending Review
                </Text>
              </Card>
              <Card style={styles.summaryItem}>
                <Text style={[styles.summaryValue, { color: colors.primary }]}>
                  {Object.values(actioned).filter((a) => a === "approved").length}
                </Text>
                <Text style={[styles.summaryLabel, { color: colors.mutedForeground }]}>
                  Approved Today
                </Text>
              </Card>
            </View>

            {visible.length === 0 ? (
              <View style={styles.emptyState}>
                <Feather name="check-circle" size={32} color={colors.primary} />
                <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
                  All caught up
                </Text>
                <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                  No pending inquiries to review.
                </Text>
              </View>
            ) : (
              visible.map((inq, i) => (
                <Animated.View
                  key={inq.id}
                  entering={FadeInDown.delay(i * 60).duration(400)}
                  style={{ marginBottom: 12 }}
                >
                  <InquiryCard inquiry={inq} onAction={handle} />
                </Animated.View>
              ))
            )}

            <TouchableOpacity activeOpacity={0.7} style={styles.viewAllBtn}>
              <Text style={[styles.viewAllText, { color: colors.primary }]}>
                View all inquiries
              </Text>
              <Feather name="arrow-right" size={14} color={colors.primary} />
            </TouchableOpacity>
          </>
        )}

        {tab === "Master Calendar" && (
          <View style={styles.placeholderState}>
            <Feather name="calendar" size={36} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Master Calendar
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Manage availability across all spots, block dates for maintenance, and adjust capacity.
            </Text>
          </View>
        )}

        {tab === "Inventory" && (
          <View style={styles.placeholderState}>
            <Feather name="package" size={36} color={colors.mutedForeground} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              Inventory
            </Text>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Track tents, bonfire kits, brewed coffee supplies and amenities.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function InquiryCard({
  inquiry,
  onAction,
}: {
  inquiry: Inquiry;
  onAction: (id: string, action: "approved" | "changes") => void;
}) {
  const colors = useColors();
  return (
    <Card>
      <View style={styles.inqHeader}>
        <Avatar initials={inquiry.initials} size={42} variant="moss" />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <View style={styles.inqNameRow}>
            <Text style={[styles.inqName, { color: colors.foreground }]}>
              {inquiry.name}
            </Text>
            <Pill
              label={inquiry.status}
              status={inquiry.status === "NEW" ? "info" : "warning"}
            />
          </View>
          <View style={styles.sourceRow}>
            <Feather name="message-circle" size={11} color={colors.mutedForeground} />
            <Text style={[styles.sourceText, { color: colors.mutedForeground }]}>
              via {inquiry.source}
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.inqDetails, { borderColor: colors.border }]}>
        <View style={styles.detailRow}>
          <Feather name="calendar" size={12} color={colors.mutedForeground} />
          <Text style={[styles.detailText, { color: colors.foreground }]}>
            {inquiry.dateRange}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Feather name="map-pin" size={12} color={colors.mutedForeground} />
          <Text style={[styles.detailText, { color: colors.foreground }]}>
            {inquiry.spot}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Feather name="users" size={12} color={colors.mutedForeground} />
          <Text style={[styles.detailText, { color: colors.foreground }]}>
            {inquiry.pax} {inquiry.pax === 1 ? "Guest" : "Guests"}
          </Text>
        </View>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onAction(inquiry.id, "changes")}
          style={[
            styles.actionBtn,
            { borderColor: colors.border, backgroundColor: "transparent" },
          ]}
        >
          <Text style={[styles.actionText, { color: colors.foreground }]}>
            Request Changes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onAction(inquiry.id, "approved")}
          style={[
            styles.actionBtn,
            { backgroundColor: colors.primary },
          ]}
        >
          <Feather name="check" size={14} color={colors.primaryForeground} />
          <Text style={[styles.actionText, { color: colors.primaryForeground }]}>
            Approve
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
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
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.8,
  },
  summaryLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 4,
  },
  inqHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  inqNameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  inqName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    flex: 1,
  },
  sourceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  sourceText: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  inqDetails: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: 12,
    marginBottom: 14,
    gap: 8,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  detailText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  actionRow: {
    flexDirection: "row",
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
  },
  actionText: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 60,
    gap: 10,
  },
  placeholderState: {
    alignItems: "center",
    paddingVertical: 80,
    gap: 12,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  emptyText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 18,
  },
  viewAllBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    paddingVertical: 16,
  },
  viewAllText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
});
