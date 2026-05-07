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
import { useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Card } from "@/components/Card";

const AMENITIES = [
  "Gravel-filled campground",
  "Dedicated spots with or without canopy and wooden table and benches per group",
  "Fenced and gated premises",
  "Multi-purpose gazebos for work, dine, and lounge",
  "Multiple wooden tables, chairs, and benches",
  "Common bonfire area",
  "2 wheeled campfire pit upon request",
  "1 portable griller",
  "Dishwashing stations",
  "4 separate toilet and bath for men and women (no bidet spray)",
  "Hot showers",
  "Electrical ports",
  "Electric kettle",
  "Coffee maker",
  "Wi-Fi",
  "CCTV",
  "Unlimited mountain spring water",
  "Free-flowing GNC Blend brewed coffee",
  "Lemon grass tea",
  "Forest trail for leisure walking, forest bathing, early morning jogging, and yoga",
];

const INCLUSIONS = [
  "Entrance fees to Green Narra Campsite and The Forest Creek Cabins",
  "Parking fee (park and pitch)",
  "Garbage fee — please observe proper waste segregation",
  "Free-flowing GNC Blend Brewed Coffee",
  "Complimentary lemon grass tea",
  "Wood stack for bonfire (first cycle only — ₱250 per exceeding cycle)",
  "Use of all campsite amenities",
];

export default function AboutScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>About</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>Green Narra Campsite</Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 60, paddingTop: 20 }}
      >
        <Animated.View entering={FadeInDown.duration(400)}>
          <Card style={styles.heroCard}>
            <View style={[styles.logoBadge, { backgroundColor: colors.primary }]}>
              <Feather name="triangle" size={22} color={colors.primaryForeground} />
            </View>
            <Text style={[styles.heroTitle, { color: colors.foreground }]}>Green Narra Campsite</Text>
            <Text style={[styles.heroSub, { color: colors.primary }]}>CAMPSITE TERMINAL v1.0</Text>
            <Text style={[styles.heroDesc, { color: colors.mutedForeground }]}>
              A family-run campsite nestled in the mountains of Tadiangan, Tuba, Benguet, Philippines. We offer a peaceful retreat surrounded by pine trees, mountain views, and crisp highland air.
            </Text>
            <View style={[styles.locationRow, { backgroundColor: colors.secondary }]}>
              <Feather name="map-pin" size={13} color={colors.primary} />
              <Text style={[styles.locationText, { color: colors.brand.cream }]}>
                Tadiangan, Tuba, Benguet, Philippines
              </Text>
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(60).duration(400)}>
          <View style={styles.sectionHeader}>
            <Feather name="gift" size={16} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>What's Included</Text>
          </View>
          <Card style={styles.listCard}>
            {INCLUSIONS.map((item, i) => (
              <View key={i} style={[styles.listRow, i > 0 && { borderTopColor: colors.border, borderTopWidth: 1 }]}>
                <View style={[styles.listDot, { backgroundColor: colors.primary }]} />
                <Text style={[styles.listText, { color: colors.mutedForeground }]}>{item}</Text>
              </View>
            ))}
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(120).duration(400)}>
          <View style={styles.sectionHeader}>
            <Feather name="home" size={16} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Campsite Amenities</Text>
          </View>
          <Card style={styles.listCard}>
            {AMENITIES.map((item, i) => (
              <View key={i} style={[styles.listRow, i > 0 && { borderTopColor: colors.border, borderTopWidth: 1 }]}>
                <Feather name="check" size={13} color={colors.primary} style={{ marginTop: 2 }} />
                <Text style={[styles.listText, { color: colors.mutedForeground }]}>{item}</Text>
              </View>
            ))}
            <View style={[styles.grabRow, { backgroundColor: colors.primary + "12", borderRadius: 8, marginTop: 8 }]}>
              <Feather name="truck" size={13} color={colors.primary} />
              <Text style={[styles.grabText, { color: colors.primary }]}>
                Grab Food delivery is available at the campsite.
              </Text>
            </View>
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(180).duration(400)}>
          <View style={styles.sectionHeader}>
            <Feather name="alert-circle" size={16} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Important Reminders</Text>
          </View>
          <Card style={styles.listCard}>
            {[
              "We do not encourage walk-ins for convenience and spot availability.",
              "Please message us through our official Facebook and Instagram page to reserve your spot.",
              "Maximum capacity per spot must be strictly observed.",
              "Proper waste segregation is required (biodegradable and non-biodegradable).",
              "Wood stack bonfire is included for the first cycle only. Exceeding cycles are ₱250 each.",
            ].map((item, i) => (
              <View key={i} style={[styles.listRow, i > 0 && { borderTopColor: colors.border, borderTopWidth: 1 }]}>
                <Feather name="info" size={13} color={colors.brand.warmGold} style={{ marginTop: 2 }} />
                <Text style={[styles.listText, { color: colors.mutedForeground }]}>{item}</Text>
              </View>
            ))}
          </Card>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(240).duration(400)}>
          <View style={styles.sectionHeader}>
            <Feather name="file-text" size={16} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Legal</Text>
          </View>
          <View style={{ gap: 10 }}>
            <TouchableOpacity activeOpacity={0.85} onPress={() => router.push("/legal")}>
              <Card style={styles.legalRow}>
                <View style={[styles.legalIcon, { backgroundColor: colors.secondary }]}>
                  <Feather name="file-text" size={16} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.legalTitle, { color: colors.foreground }]}>Terms of Service</Text>
                  <Text style={[styles.legalSub, { color: colors.mutedForeground }]}>Booking, payment, and campsite rules</Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Card>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.85} onPress={() => router.push({ pathname: "/legal", params: { tab: "privacy" } })}>
              <Card style={styles.legalRow}>
                <View style={[styles.legalIcon, { backgroundColor: colors.secondary }]}>
                  <Feather name="shield" size={16} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.legalTitle, { color: colors.foreground }]}>Privacy Policy</Text>
                  <Text style={[styles.legalSub, { color: colors.mutedForeground }]}>How we handle your information</Text>
                </View>
                <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
              </Card>
            </TouchableOpacity>
          </View>
        </Animated.View>

        <View style={[styles.versionRow, { borderTopColor: colors.border }]}>
          <Text style={[styles.versionText, { color: colors.mutedForeground }]}>
            Green Narra Campsite Terminal · v1.0{"\n"}
            Tadiangan, Tuba, Benguet, Philippines
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1 },
  backBtn: { padding: 4, width: 36 },
  headerCenter: { alignItems: "center" },
  headerTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  headerSub: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  heroCard: { alignItems: "center", gap: 10 },
  logoBadge: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
  heroTitle: { fontSize: 20, fontFamily: "Inter_700Bold", textAlign: "center" },
  heroSub: { fontSize: 10, fontFamily: "Inter_600SemiBold", letterSpacing: 2, marginTop: -4 },
  heroDesc: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21, textAlign: "center" },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, alignSelf: "center" },
  locationText: { fontSize: 12, fontFamily: "Inter_500Medium" },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 24, marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  listCard: { gap: 0, padding: 0 },
  listRow: { flexDirection: "row", alignItems: "flex-start", gap: 10, paddingHorizontal: 16, paddingVertical: 12 },
  listDot: { width: 6, height: 6, borderRadius: 3, marginTop: 6 },
  listText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  grabRow: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 12, paddingVertical: 10 },
  grabText: { fontSize: 12, fontFamily: "Inter_600SemiBold", flex: 1 },
  legalRow: { flexDirection: "row", alignItems: "center" },
  legalIcon: { width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center", marginRight: 12 },
  legalTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  legalSub: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  versionRow: { paddingTop: 20, marginTop: 16, borderTopWidth: 1 },
  versionText: { fontSize: 11, fontFamily: "Inter_400Regular", textAlign: "center", lineHeight: 18 },
});
