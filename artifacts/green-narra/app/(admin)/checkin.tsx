import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
  ScrollView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";

import { useColors } from "@/hooks/useColors";
import { Avatar } from "@/components/Avatar";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";

const MOCK_GUESTS = [
  {
    id: "a1",
    name: "Juan Dela Cruz",
    initials: "JD",
    spot: "Canopy Spot · C-05",
    dates: "Apr 24 – Apr 26, 2026",
    pax: "4 guests",
    amount: "₱4,800",
    spotType: "Canopy",
  },
  {
    id: "a2",
    name: "Maria Santos",
    initials: "MS",
    spot: "Regular Spot · R-02",
    dates: "Apr 24 – Apr 25, 2026",
    pax: "2 guests",
    amount: "₱1,600",
    spotType: "Regular",
  },
  {
    id: "a3",
    name: "Mark Reyes",
    initials: "MR",
    spot: "Canopy Spot · C-08",
    dates: "Apr 24 – Apr 26, 2026",
    pax: "6 guests",
    amount: "₱7,200",
    spotType: "Canopy",
  },
];

type ScanPhase = "idle" | "scanning" | "result";

export default function CheckInScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const scanLineAnim = useRef(new Animated.Value(0)).current;
  const resultSlideAnim = useRef(new Animated.Value(320)).current;
  const resultOpacityAnim = useRef(new Animated.Value(0)).current;
  const [phase, setPhase] = useState<ScanPhase>("idle");
  const [scanIdx, setScanIdx] = useState(0);
  const [checkedIn, setCheckedIn] = useState<Set<string>>(new Set());
  const scanLoopRef = useRef<Animated.CompositeAnimation | null>(null);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const scannedGuest = MOCK_GUESTS[scanIdx % MOCK_GUESTS.length];

  useEffect(() => {
    if (phase === "scanning") {
      scanLoopRef.current = Animated.loop(
        Animated.sequence([
          Animated.timing(scanLineAnim, {
            toValue: 1,
            duration: 1400,
            useNativeDriver: true,
          }),
          Animated.timing(scanLineAnim, {
            toValue: 0,
            duration: 1400,
            useNativeDriver: true,
          }),
        ])
      );
      scanLoopRef.current.start();

      const timer = setTimeout(() => {
        scanLoopRef.current?.stop();
        scanLineAnim.setValue(0);
        setPhase("result");
        Animated.parallel([
          Animated.spring(resultSlideAnim, {
            toValue: 0,
            useNativeDriver: true,
            tension: 55,
            friction: 10,
          }),
          Animated.timing(resultOpacityAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start();
        if (Platform.OS !== "web") {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
      }, 2600);

      return () => {
        clearTimeout(timer);
        scanLoopRef.current?.stop();
      };
    }
  }, [phase]);

  const handleSimulateScan = () => {
    setPhase("scanning");
  };

  const handleCheckIn = () => {
    setCheckedIn((prev) => new Set(prev).add(scannedGuest.id));
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  const handleRescan = () => {
    resultSlideAnim.setValue(320);
    resultOpacityAnim.setValue(0);
    setScanIdx((i) => i + 1);
    setPhase("idle");
  };

  const scanLineTranslateY = scanLineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 232],
  });

  const isCheckedIn = checkedIn.has(scannedGuest.id);

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>QR Check-In</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
            Verify guest ticket
          </Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 48, paddingTop: 28 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.viewfinderSection}>
          <View
            style={[
              styles.viewfinder,
              {
                borderColor:
                  phase === "scanning" ? colors.primary + "60" : colors.border,
                backgroundColor: colors.card,
              },
            ]}
          >
            {[
              { top: -1, left: -1 },
              { top: -1, right: -1 },
              { bottom: -1, left: -1 },
              { bottom: -1, right: -1 },
            ].map((pos, i) => (
              <View
                key={i}
                style={[
                  styles.corner,
                  pos as any,
                  { borderColor: colors.primary },
                  i === 0 && { borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 6 },
                  i === 1 && { borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 6 },
                  i === 2 && {
                    borderBottomWidth: 3,
                    borderLeftWidth: 3,
                    borderBottomLeftRadius: 6,
                  },
                  i === 3 && {
                    borderBottomWidth: 3,
                    borderRightWidth: 3,
                    borderBottomRightRadius: 6,
                  },
                ]}
              />
            ))}

            {phase === "scanning" && (
              <>
                <Animated.View
                  style={[
                    styles.scanLine,
                    {
                      backgroundColor: colors.primary,
                      transform: [{ translateY: scanLineTranslateY }],
                    },
                  ]}
                />
                <Animated.View
                  style={[
                    styles.scanGlow,
                    {
                      backgroundColor: colors.primary + "14",
                      transform: [{ translateY: scanLineTranslateY }],
                    },
                  ]}
                />
              </>
            )}

            <View style={styles.viewfinderCenter}>
              {phase === "idle" && (
                <>
                  <View
                    style={[
                      styles.idleIconWrap,
                      { backgroundColor: colors.secondary },
                    ]}
                  >
                    <Feather name="maximize" size={28} color={colors.mutedForeground} />
                  </View>
                  <Text style={[styles.viewfinderLabel, { color: colors.mutedForeground }]}>
                    Ready to scan
                  </Text>
                </>
              )}
              {phase === "scanning" && (
                <View
                  style={[
                    styles.scanningBadge,
                    { backgroundColor: colors.primary + "20" },
                  ]}
                >
                  <Text style={[styles.scanningText, { color: colors.primary }]}>
                    Scanning...
                  </Text>
                </View>
              )}
            </View>
          </View>

          <Text style={[styles.cameraHint, { color: colors.mutedForeground }]}>
            {phase === "idle"
              ? "Point camera at guest's QR ticket"
              : phase === "scanning"
              ? "Looking for QR code..."
              : "Ticket found and verified"}
          </Text>
        </View>

        {phase !== "result" && (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSimulateScan}
            disabled={phase === "scanning"}
            style={[
              styles.scanBtn,
              {
                backgroundColor:
                  phase === "scanning" ? colors.secondary : colors.primary,
              },
            ]}
          >
            <Feather
              name={phase === "scanning" ? "loader" : "camera"}
              size={18}
              color={
                phase === "scanning" ? colors.mutedForeground : colors.primaryForeground
              }
            />
            <Text
              style={[
                styles.scanBtnText,
                {
                  color:
                    phase === "scanning"
                      ? colors.mutedForeground
                      : colors.primaryForeground,
                },
              ]}
            >
              {phase === "scanning" ? "Scanning..." : "Simulate Scan"}
            </Text>
          </TouchableOpacity>
        )}

        {phase === "result" && (
          <Animated.View
            style={{
              transform: [{ translateY: resultSlideAnim }],
              opacity: resultOpacityAnim,
            }}
          >
            <Card
              style={[
                styles.resultCard,
                {
                  borderColor: isCheckedIn ? colors.primary : colors.border,
                  borderWidth: isCheckedIn ? 1.5 : 1,
                },
              ]}
            >
              <View style={styles.resultHeader}>
                <View
                  style={[
                    styles.successBadge,
                    {
                      backgroundColor: isCheckedIn
                        ? colors.primary + "1A"
                        : colors.secondary,
                    },
                  ]}
                >
                  <Feather
                    name={isCheckedIn ? "check-circle" : "user-check"}
                    size={16}
                    color={isCheckedIn ? colors.primary : colors.brand.warmGold}
                  />
                  <Text
                    style={[
                      styles.successText,
                      {
                        color: isCheckedIn ? colors.primary : colors.brand.warmGold,
                      },
                    ]}
                  >
                    {isCheckedIn ? "Checked In" : "Ticket Verified"}
                  </Text>
                </View>
                <Pill label="VALID" status="success" />
              </View>

              <View style={styles.guestRow}>
                <Avatar
                  initials={scannedGuest.initials}
                  size={50}
                  variant={scannedGuest.spotType === "Canopy" ? "leaf" : "moss"}
                />
                <View style={{ marginLeft: 14, flex: 1 }}>
                  <Text style={[styles.guestName, { color: colors.foreground }]}>
                    {scannedGuest.name}
                  </Text>
                  <Text style={[styles.guestSpot, { color: colors.mutedForeground }]}>
                    {scannedGuest.spot}
                  </Text>
                </View>
              </View>

              <View style={[styles.detailsGrid, { borderTopColor: colors.border }]}>
                {[
                  { label: "DATES", value: scannedGuest.dates },
                  { label: "PAX", value: scannedGuest.pax },
                  { label: "AMOUNT", value: scannedGuest.amount },
                  {
                    label: "STATUS",
                    value: isCheckedIn ? "Checked In" : "Arriving Today",
                  },
                ].map((d) => (
                  <View key={d.label} style={styles.detailCell}>
                    <Text style={[styles.detailLabel, { color: colors.mutedForeground }]}>
                      {d.label}
                    </Text>
                    <Text
                      style={[
                        styles.detailValue,
                        {
                          color:
                            d.label === "STATUS" && isCheckedIn
                              ? colors.primary
                              : colors.foreground,
                        },
                      ]}
                    >
                      {d.value}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.resultActions}>
                {!isCheckedIn ? (
                  <TouchableOpacity
                    activeOpacity={0.85}
                    onPress={handleCheckIn}
                    style={[styles.checkInBtn, { backgroundColor: colors.primary }]}
                  >
                    <Feather name="check" size={18} color={colors.primaryForeground} />
                    <Text
                      style={[styles.checkInBtnText, { color: colors.primaryForeground }]}
                    >
                      Confirm Check-In
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <View
                    style={[
                      styles.checkedInBanner,
                      { backgroundColor: colors.primary + "14" },
                    ]}
                  >
                    <Feather name="check-circle" size={18} color={colors.primary} />
                    <Text style={[styles.checkedInText, { color: colors.primary }]}>
                      Successfully checked in
                    </Text>
                  </View>
                )}

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleRescan}
                  style={[styles.rescanBtn, { borderColor: colors.border }]}
                >
                  <Feather name="refresh-cw" size={14} color={colors.mutedForeground} />
                  <Text style={[styles.rescanBtnText, { color: colors.mutedForeground }]}>
                    Scan another ticket
                  </Text>
                </TouchableOpacity>
              </View>
            </Card>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: { padding: 4, width: 36 },
  headerCenter: { alignItems: "center" },
  headerTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  viewfinderSection: { alignItems: "center", gap: 18, marginBottom: 28 },
  viewfinder: {
    width: 256,
    height: 256,
    borderWidth: 1,
    borderRadius: 8,
    overflow: "hidden",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  corner: {
    position: "absolute",
    width: 30,
    height: 30,
  },
  scanLine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    opacity: 0.9,
  },
  scanGlow: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 20,
    opacity: 0.7,
  },
  viewfinderCenter: { alignItems: "center", gap: 10 },
  idleIconWrap: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
  },
  viewfinderLabel: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  scanningBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  scanningText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },
  cameraHint: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  scanBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  scanBtnText: { fontSize: 15, fontFamily: "Inter_700Bold" },
  resultCard: { gap: 18 },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  successBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },
  successText: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  guestRow: { flexDirection: "row", alignItems: "center" },
  guestName: { fontSize: 19, fontFamily: "Inter_700Bold" },
  guestSpot: { fontSize: 12, fontFamily: "Inter_500Medium", marginTop: 3 },
  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    borderTopWidth: 1,
    paddingTop: 16,
    gap: 14,
  },
  detailCell: { width: "46%", gap: 3 },
  detailLabel: { fontSize: 9, fontFamily: "Inter_700Bold", letterSpacing: 0.9 },
  detailValue: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  resultActions: { gap: 10 },
  checkInBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 15,
    borderRadius: 12,
  },
  checkInBtnText: { fontSize: 15, fontFamily: "Inter_700Bold" },
  checkedInBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 15,
    borderRadius: 12,
  },
  checkedInText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  rescanBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  rescanBtnText: { fontSize: 14, fontFamily: "Inter_500Medium" },
});
