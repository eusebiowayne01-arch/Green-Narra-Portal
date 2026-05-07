import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Card } from "@/components/Card";
import {
  HERO_IMAGE,
  CANOPY_IMAGE,
  WATERFALL_IMAGE,
  TENT_IMAGE,
  BONFIRE_IMAGE,
} from "@/data/mockData";

const OFFERS = [
  {
    id: "o1",
    title: "Advance Booking Deal",
    badge: "15% OFF",
    badgeVariant: "leaf",
    desc: "Book 30 days in advance and save on your stay. Valid for all spot types including regular and canopy.",
    validUntil: "Valid until Jun 30, 2026",
    originalPrice: "₱800/night",
    discountedPrice: "₱680/night",
    image: HERO_IMAGE,
    tag: "Most Popular",
  },
  {
    id: "o2",
    title: "Weekday Getaway",
    badge: "20% OFF",
    badgeVariant: "leaf",
    desc: "Escape the weekend rush. Monday to Thursday stays get a special midweek discount.",
    validUntil: "Every Mon – Thu only",
    originalPrice: "₱800/night",
    discountedPrice: "₱640/night",
    image: WATERFALL_IMAGE,
    tag: "Weekday Only",
  },
  {
    id: "o3",
    title: "Group Rate",
    badge: "10% OFF",
    badgeVariant: "gold",
    desc: "Bring 5 or more guests and enjoy a group discount on any spot type. Perfect for barkada trips.",
    validUntil: "No expiry · 5+ guests",
    originalPrice: "₱1,200/night",
    discountedPrice: "₱1,080/night",
    image: BONFIRE_IMAGE,
    tag: "Group Friendly",
  },
  {
    id: "o4",
    title: "Loyalty Reward",
    badge: "5% OFF",
    badgeVariant: "terracotta",
    desc: "Returning Forest Members get an exclusive loyalty discount as a thank you for coming back.",
    validUntil: "Forest Members only",
    originalPrice: "₱800/night",
    discountedPrice: "₱760/night",
    image: TENT_IMAGE,
    tag: "Members Only",
  },
  {
    id: "o5",
    title: "New Canopy Area",
    badge: "JUST OPENED",
    badgeVariant: "leaf",
    desc: "Experience nature in elevated comfort. Our brand-new canopy platform spots are now available for booking.",
    validUntil: "Limited spots",
    originalPrice: "₱1,200/night",
    discountedPrice: "₱1,200/night",
    image: CANOPY_IMAGE,
    tag: "New",
  },
];

export default function OffersScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const badgeColor = (variant: string) => {
    if (variant === "gold") return colors.brand.warmGold;
    if (variant === "terracotta") return colors.brand.terracotta;
    return colors.primary;
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Special Offers</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
            Exclusive deals for your stay
          </Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 16 }}
      >
        {OFFERS.map((offer, i) => (
          <Animated.View key={offer.id} entering={FadeInDown.delay(i * 75).duration(400)}>
            <Card style={styles.offerCard}>
              <ImageBackground
                source={offer.image}
                style={styles.offerImage}
                imageStyle={{ borderRadius: 10 }}
              >
                <LinearGradient
                  colors={["rgba(15,31,21,0.08)", "rgba(15,31,21,0.88)"]}
                  style={[StyleSheet.absoluteFill, { borderRadius: 10 }]}
                />
                <View style={styles.offerImageContent}>
                  <View style={styles.badgeRow}>
                    <View style={[styles.badge, { backgroundColor: badgeColor(offer.badgeVariant) }]}>
                      <Text style={styles.badgeText}>{offer.badge}</Text>
                    </View>
                    <View
                      style={[
                        styles.tagChip,
                        { backgroundColor: "rgba(15,31,21,0.72)", borderColor: "rgba(255,255,255,0.15)", borderWidth: 1 },
                      ]}
                    >
                      <Text style={[styles.tagText, { color: colors.brand.cream }]}>
                        {offer.tag}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.offerTitle, { color: colors.foreground }]}>
                    {offer.title}
                  </Text>
                </View>
              </ImageBackground>

              <View style={styles.offerBody}>
                <Text style={[styles.offerDesc, { color: colors.mutedForeground }]}>
                  {offer.desc}
                </Text>

                <View style={styles.priceRow}>
                  <View>
                    <Text style={[styles.discountedPrice, { color: colors.foreground }]}>
                      {offer.discountedPrice}
                    </Text>
                    {offer.discountedPrice !== offer.originalPrice && (
                      <Text style={[styles.originalPrice, { color: colors.mutedForeground }]}>
                        {offer.originalPrice}
                      </Text>
                    )}
                  </View>
                  <View style={[styles.validChip, { backgroundColor: colors.secondary }]}>
                    <Feather name="clock" size={10} color={colors.mutedForeground} />
                    <Text style={[styles.validText, { color: colors.mutedForeground }]}>
                      {offer.validUntil}
                    </Text>
                  </View>
                </View>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => router.push("/(guest)/booking")}
                  style={[styles.bookBtn, { backgroundColor: colors.primary }]}
                >
                  <Feather name="calendar" size={15} color={colors.primaryForeground} />
                  <Text style={[styles.bookBtnText, { color: colors.primaryForeground }]}>
                    Book Now
                  </Text>
                </TouchableOpacity>
              </View>
            </Card>
          </Animated.View>
        ))}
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
  offerCard: { padding: 0, overflow: "hidden" },
  offerImage: { height: 160, justifyContent: "flex-end" },
  offerImageContent: { padding: 14, gap: 8 },
  badgeRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  badgeText: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.5, color: "#fff" },
  tagChip: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  tagText: { fontSize: 10, fontFamily: "Inter_500Medium" },
  offerTitle: { fontSize: 20, fontFamily: "Inter_700Bold", letterSpacing: -0.3 },
  offerBody: { padding: 16, gap: 14 },
  offerDesc: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  priceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  discountedPrice: { fontSize: 18, fontFamily: "Inter_700Bold" },
  originalPrice: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    textDecorationLine: "line-through",
    marginTop: 3,
  },
  validChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 7,
    borderRadius: 8,
  },
  validText: { fontSize: 10, fontFamily: "Inter_500Medium" },
  bookBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  bookBtnText: { fontSize: 15, fontFamily: "Inter_700Bold" },
});
