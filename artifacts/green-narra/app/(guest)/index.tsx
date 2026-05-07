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
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Card } from "@/components/Card";
import { IconCircle } from "@/components/IconCircle";
import { Pill } from "@/components/Pill";
import { Avatar } from "@/components/Avatar";
import { Stars } from "@/components/Stars";
import { useAuth } from "@/contexts/AuthContext";
import {
  HERO_IMAGE,
  PROMOTIONS,
  TENT_IMAGE,
  STAFF_PICKS,
  REVIEWS,
  NATURE_QUOTES,
} from "@/data/mockData";
import { useBookings } from "@/contexts/BookingsContext";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getFirstName(fullName: string) {
  return fullName.split(" ")[0];
}

export default function GuestHome() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { bookings } = useBookings();
  const { user } = useAuth();
  const upcoming = bookings.find((b) => b.status === "Confirmed" || b.status === "Pending");

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  const firstName = user ? getFirstName(user.fullName) : "Guest";
  const greeting = getGreeting();
  const quote = NATURE_QUOTES[0];

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {/* Hero */}
        <ImageBackground
          source={HERO_IMAGE}
          style={[styles.hero, { paddingTop: topPad + 20 }]}
          imageStyle={{ resizeMode: "cover" }}
        >
          <LinearGradient
            colors={["rgba(15,31,21,0.4)", "rgba(15,31,21,0.95)"]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroContent}>
            <View style={styles.heroTopRow}>
              <View style={styles.brandRow}>
                <View style={[styles.logoMark, { backgroundColor: colors.primary }]}>
                  <Feather name="triangle" size={14} color={colors.primaryForeground} />
                </View>
                <Text style={[styles.brandText, { color: colors.foreground }]}>GREEN NARRA</Text>
              </View>
              <View style={{ flexDirection: "row", gap: 10 }}>
                <IconCircle name="bell" variant="moss" size={38} iconSize={16} />
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => router.push("/(guest)/account")}
                >
                  <IconCircle name="user" variant="leaf" size={38} iconSize={16} />
                </TouchableOpacity>
              </View>
            </View>

            <Animated.View entering={FadeInDown.delay(50).duration(500)}>
              <Text style={[styles.greeting, { color: colors.foreground }]}>
                {greeting}, {firstName}
              </Text>
              <Text style={[styles.subGreeting, { color: colors.mutedForeground }]}>
                Ready for another unforgettable adventure?
              </Text>
            </Animated.View>
          </View>
        </ImageBackground>

        <View style={styles.section}>
          {/* Weather */}
          <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.weatherCardWrap}>
            <Card style={styles.weatherCard}>
              <View style={styles.weatherLeft}>
                <View style={styles.weatherIconRow}>
                  <Feather name="cloud" size={28} color={colors.brand.cream} />
                  <Feather
                    name="sun"
                    size={18}
                    color={colors.brand.warmGold}
                    style={{ marginLeft: -8, marginTop: -8 }}
                  />
                </View>
                <View>
                  <Text style={[styles.tempLabel, { color: colors.mutedForeground }]}>
                    Tadiangan, Tuba
                  </Text>
                  <View style={styles.tempRow}>
                    <Text style={[styles.tempValue, { color: colors.foreground }]}>18°</Text>
                    <Text style={[styles.tempUnit, { color: colors.mutedForeground }]}>C</Text>
                  </View>
                </View>
              </View>
              <View style={styles.weatherRight}>
                <Text style={[styles.weatherDesc, { color: colors.foreground }]}>
                  Partly Cloudy
                </Text>
                <Text style={[styles.weatherFeel, { color: colors.mutedForeground }]}>
                  Feels like 17°C
                </Text>
                <View style={[styles.windRow, { borderColor: colors.border }]}>
                  <Feather name="wind" size={11} color={colors.mutedForeground} />
                  <Text style={[styles.windText, { color: colors.mutedForeground }]}>
                    8 km/h NE
                  </Text>
                </View>
              </View>
            </Card>
          </Animated.View>

          {/* Quick search */}
          <Animated.View entering={FadeInDown.delay(150).duration(500)}>
            <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Quick Search</Text>
            <Card style={{ padding: 0 }}>
              <View style={styles.searchRow}>
                <View style={styles.searchCell}>
                  <Text style={[styles.searchLabel, { color: colors.mutedForeground }]}>
                    Check-in
                  </Text>
                  <View style={styles.searchValueRow}>
                    <Feather name="calendar" size={14} color={colors.primary} />
                    <Text style={[styles.searchValue, { color: colors.foreground }]}>
                      May 15, 2026
                    </Text>
                  </View>
                </View>
                <View style={[styles.searchDivider, { backgroundColor: colors.border }]} />
                <View style={styles.searchCell}>
                  <Text style={[styles.searchLabel, { color: colors.mutedForeground }]}>
                    Check-out
                  </Text>
                  <View style={styles.searchValueRow}>
                    <Feather name="calendar" size={14} color={colors.primary} />
                    <Text style={[styles.searchValue, { color: colors.foreground }]}>
                      May 17, 2026
                    </Text>
                  </View>
                </View>
              </View>
              <View style={[styles.searchBottomRow, { borderTopColor: colors.border }]}>
                <View style={styles.guestsCell}>
                  <Feather name="users" size={14} color={colors.mutedForeground} />
                  <Text style={[styles.searchValue, { color: colors.foreground, marginLeft: 8 }]}>
                    4 Guests
                  </Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => router.push("/(guest)/booking")}
                  style={[styles.searchBtn, { backgroundColor: colors.primary }]}
                >
                  <Feather name="search" size={16} color={colors.primaryForeground} />
                </TouchableOpacity>
              </View>
            </Card>
          </Animated.View>

          {/* Promotions */}
          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionLabel, { color: colors.foreground, marginBottom: 0 }]}>
                Promotions
              </Text>
              <TouchableOpacity onPress={() => router.push("/(guest)/offers")}>
                <Text style={[styles.viewAll, { color: colors.primary }]}>View all</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 20 }}
            >
              {PROMOTIONS.map((p) => (
                <TouchableOpacity
                  key={p.id}
                  activeOpacity={0.9}
                  style={styles.promoCard}
                  onPress={() => router.push("/(guest)/offers")}
                >
                  <ImageBackground
                    source={p.image}
                    style={styles.promoBg}
                    imageStyle={{ borderRadius: colors.radius }}
                  >
                    <LinearGradient
                      colors={["rgba(15,31,21,0.1)", "rgba(15,31,21,0.92)"]}
                      style={[StyleSheet.absoluteFill, { borderRadius: colors.radius }]}
                    />
                    <View style={styles.promoContent}>
                      <View style={[styles.promoBadge, { backgroundColor: colors.primary }]}>
                        <Text style={[styles.promoBadgeText, { color: colors.primaryForeground }]}>
                          {p.discount}
                        </Text>
                      </View>
                      <Text style={[styles.promoTitle, { color: colors.foreground }]}>
                        {p.title}
                      </Text>
                      <Text style={[styles.promoDesc, { color: colors.brand.cream }]}>
                        {p.description}
                      </Text>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Next trip */}
          {upcoming && (
            <Animated.View entering={FadeInDown.delay(250).duration(500)}>
              <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Your Next Trip</Text>
              <Card style={{ padding: 0, overflow: "hidden" }}>
                <View style={styles.tripRow}>
                  <Image source={TENT_IMAGE} style={styles.tripImage} contentFit="cover" />
                  <View style={styles.tripContent}>
                    <Pill
                      label={upcoming.status}
                      status={upcoming.status === "Confirmed" ? "success" : "warning"}
                    />
                    <Text style={[styles.tripDates, { color: colors.foreground }]}>
                      {upcoming.dateRange}
                    </Text>
                    <Text style={[styles.tripSpot, { color: colors.mutedForeground }]}>
                      {upcoming.spotType} · {upcoming.guestCount} guests
                    </Text>
                    <TouchableOpacity
                      onPress={() => router.push("/(guest)/bookings")}
                      style={[styles.tripBtn, { borderColor: colors.border }]}
                    >
                      <Text style={[styles.tripBtnText, { color: colors.primary }]}>
                        View Details
                      </Text>
                      <Feather name="arrow-right" size={14} color={colors.primary} />
                    </TouchableOpacity>
                  </View>
                </View>
              </Card>
            </Animated.View>
          )}

          {/* Why Green Narra — Quote */}
          <Animated.View entering={FadeInDown.delay(300).duration(500)}>
            <Text style={[styles.sectionLabel, { color: colors.foreground }]}>Why Green Narra</Text>
            <Card style={[styles.quoteCard, { backgroundColor: colors.secondary }]}>
              <Feather name="message-square" size={20} color={colors.primary} />
              <Text style={[styles.quoteText, { color: colors.brand.cream }]}>
                "{quote.text}"
              </Text>
              <Text style={[styles.quoteAuthor, { color: colors.mutedForeground }]}>
                — {quote.author}
              </Text>
            </Card>
          </Animated.View>

          {/* Best Spots */}
          <Animated.View entering={FadeInDown.delay(340).duration(500)}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionLabel, { color: colors.foreground, marginBottom: 0 }]}>
                Best Spots
              </Text>
              <TouchableOpacity onPress={() => router.push("/(guest)/reviews")}>
                <Text style={[styles.viewAll, { color: colors.primary }]}>See all</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 20 }}
            >
              {STAFF_PICKS.map((pick) => (
                <TouchableOpacity
                  key={pick.id}
                  activeOpacity={0.9}
                  style={styles.spotCard}
                  onPress={() => router.push("/(guest)/booking")}
                >
                  <ImageBackground
                    source={pick.image}
                    style={styles.spotBg}
                    imageStyle={{ borderRadius: colors.radius }}
                  >
                    <LinearGradient
                      colors={["rgba(15,31,21,0.05)", "rgba(15,31,21,0.9)"]}
                      style={[StyleSheet.absoluteFill, { borderRadius: colors.radius }]}
                    />
                    <View style={styles.spotContent}>
                      <View
                        style={[
                          styles.spotBadge,
                          { backgroundColor: "rgba(15,31,21,0.6)", borderColor: colors.primary + "50", borderWidth: 1 },
                        ]}
                      >
                        <Feather name="star" size={10} color={colors.brand.warmGold} />
                        <Text style={[styles.spotBadgeText, { color: colors.brand.cream }]}>
                          Staff Pick
                        </Text>
                      </View>
                      <Text style={[styles.spotTitle, { color: colors.foreground }]}>
                        {pick.title}
                      </Text>
                      <Text
                        style={[styles.spotDesc, { color: colors.brand.cream }]}
                        numberOfLines={2}
                      >
                        {pick.description}
                      </Text>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Top Reviews */}
          <Animated.View entering={FadeInDown.delay(380).duration(500)}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionLabel, { color: colors.foreground, marginBottom: 0 }]}>
                Top Reviews
              </Text>
              <TouchableOpacity onPress={() => router.push("/(guest)/reviews")}>
                <Text style={[styles.viewAll, { color: colors.primary }]}>View all</Text>
              </TouchableOpacity>
            </View>
            {REVIEWS.slice(0, 2).map((review) => (
              <Card key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Avatar initials={review.initials} size={36} variant="moss" />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={[styles.reviewName, { color: colors.foreground }]}>
                      {review.name}
                    </Text>
                    <View style={styles.reviewMeta}>
                      <Stars rating={review.rating} size={12} />
                      <Text style={[styles.reviewDate, { color: colors.mutedForeground }]}>
                        {review.date}
                      </Text>
                    </View>
                  </View>
                </View>
                <Text
                  style={[styles.reviewText, { color: colors.mutedForeground }]}
                  numberOfLines={3}
                >
                  {review.text}
                </Text>
              </Card>
            ))}
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: {
    height: 280,
    paddingHorizontal: 20,
    paddingBottom: 70,
    justifyContent: "space-between",
  },
  heroContent: { gap: 24 },
  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  brandText: { fontSize: 12, fontFamily: "Inter_700Bold", letterSpacing: 2 },
  greeting: {
    fontSize: 30,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.8,
    lineHeight: 36,
  },
  subGreeting: { fontSize: 14, fontFamily: "Inter_400Regular", marginTop: 6 },
  section: { paddingHorizontal: 20, marginTop: -50 },
  weatherCardWrap: { marginBottom: 24 },
  weatherCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
  },
  weatherLeft: { flexDirection: "row", alignItems: "center", gap: 14 },
  weatherIconRow: { flexDirection: "row", alignItems: "flex-start" },
  tempLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  tempRow: { flexDirection: "row", alignItems: "flex-start" },
  tempValue: {
    fontSize: 36,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1.5,
    lineHeight: 40,
  },
  tempUnit: { fontSize: 16, fontFamily: "Inter_500Medium", marginTop: 4, marginLeft: 2 },
  weatherRight: { alignItems: "flex-end", gap: 4 },
  weatherDesc: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  weatherFeel: { fontSize: 11, fontFamily: "Inter_400Regular" },
  windRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 4,
  },
  windText: { fontSize: 10, fontFamily: "Inter_500Medium" },
  sectionLabel: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.3,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    marginTop: 24,
  },
  viewAll: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  searchRow: {
    flexDirection: "row",
    paddingTop: 14,
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  searchCell: { flex: 1, paddingHorizontal: 6 },
  searchDivider: { width: 1, marginVertical: 4 },
  searchLabel: {
    fontSize: 10,
    fontFamily: "Inter_500Medium",
    letterSpacing: 0.6,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  searchValueRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  searchValue: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  searchBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderTopWidth: 1,
  },
  guestsCell: { flexDirection: "row", alignItems: "center" },
  searchBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  promoCard: { width: 220, height: 130, marginRight: 12 },
  promoBg: { flex: 1 },
  promoContent: { flex: 1, padding: 14, justifyContent: "flex-end" },
  promoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  promoBadgeText: { fontSize: 9, fontFamily: "Inter_700Bold", letterSpacing: 0.6 },
  promoTitle: { fontSize: 16, fontFamily: "Inter_700Bold", marginTop: 6 },
  promoDesc: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2, opacity: 0.85 },
  tripRow: { flexDirection: "row" },
  tripImage: { width: 110, height: 130 },
  tripContent: { flex: 1, padding: 14, gap: 6 },
  tripDates: { fontSize: 15, fontFamily: "Inter_700Bold", marginTop: 4 },
  tripSpot: { fontSize: 12, fontFamily: "Inter_400Regular" },
  tripBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    alignSelf: "flex-start",
    marginTop: 4,
  },
  tripBtnText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  quoteCard: {
    padding: 20,
    gap: 12,
  },
  quoteText: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    fontStyle: "italic",
    lineHeight: 24,
  },
  quoteAuthor: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.3,
  },
  spotCard: { width: 190, height: 140, marginRight: 12 },
  spotBg: { flex: 1 },
  spotContent: { flex: 1, padding: 14, justifyContent: "flex-end", gap: 6 },
  spotBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  spotBadgeText: { fontSize: 9, fontFamily: "Inter_600SemiBold" },
  spotTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  spotDesc: { fontSize: 11, fontFamily: "Inter_400Regular", opacity: 0.85 },
  reviewCard: { gap: 12, marginBottom: 10 },
  reviewHeader: { flexDirection: "row", alignItems: "center" },
  reviewName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  reviewMeta: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 3 },
  reviewDate: { fontSize: 11, fontFamily: "Inter_400Regular" },
  reviewText: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
});
