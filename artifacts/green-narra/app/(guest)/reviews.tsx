import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Header } from "@/components/Header";
import { Card } from "@/components/Card";
import { SegmentedTabs } from "@/components/SegmentedTabs";
import { Avatar } from "@/components/Avatar";
import { Stars } from "@/components/Stars";
import { IconCircle } from "@/components/IconCircle";
import { GALLERY_IMAGES, REVIEWS, STAFF_PICKS } from "@/data/mockData";

const TABS = ["Gallery", "Reviews", "Staff Picks"];

export default function ReviewsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState("Gallery");

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  // Pinterest-style staggered grid
  const HEIGHTS = [180, 240, 200, 280, 220, 180, 260, 200];
  const colA = GALLERY_IMAGES.filter((_, i) => i % 2 === 0);
  const colB = GALLERY_IMAGES.filter((_, i) => i % 2 === 1);
  const heightsA = HEIGHTS.filter((_, i) => i % 2 === 0);
  const heightsB = HEIGHTS.filter((_, i) => i % 2 === 1);

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <Header
        title="Discover"
        subtitle="Stories from the forest"
        rightAction={
          <View style={{ flexDirection: "row", gap: 10 }}>
            <IconCircle name="search" variant="moss" size={36} iconSize={15} />
            <IconCircle name="share-2" variant="moss" size={36} iconSize={15} />
          </View>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: bottomPad }}
      >
        <SegmentedTabs tabs={TABS} activeTab={tab} onChange={setTab} />

        {tab === "Gallery" && (
          <View style={styles.galleryRow}>
            <View style={styles.galleryCol}>
              {colA.map((img, i) => (
                <Animated.View
                  key={`a-${i}`}
                  entering={FadeInDown.delay(i * 60).duration(400)}
                  style={[styles.galleryItem, { height: heightsA[i] || 200 }]}
                >
                  <Image
                    source={img}
                    style={[styles.galleryImage, { borderRadius: colors.radius }]}
                    contentFit="cover"
                  />
                </Animated.View>
              ))}
            </View>
            <View style={styles.galleryCol}>
              {colB.map((img, i) => (
                <Animated.View
                  key={`b-${i}`}
                  entering={FadeInDown.delay(i * 60 + 30).duration(400)}
                  style={[styles.galleryItem, { height: heightsB[i] || 220 }]}
                >
                  <Image
                    source={img}
                    style={[styles.galleryImage, { borderRadius: colors.radius }]}
                    contentFit="cover"
                  />
                </Animated.View>
              ))}
            </View>
          </View>
        )}

        {tab === "Reviews" && (
          <View>
            <Card style={styles.summaryCard}>
              <View>
                <Text style={[styles.summaryRating, { color: colors.foreground }]}>
                  4.9
                </Text>
                <Stars rating={5} size={16} />
                <Text style={[styles.summaryCount, { color: colors.mutedForeground }]}>
                  Based on 142 reviews
                </Text>
              </View>
              <View style={styles.barsCol}>
                {[5, 4, 3, 2, 1].map((s) => {
                  const w = s === 5 ? 0.85 : s === 4 ? 0.12 : 0.01;
                  return (
                    <View key={s} style={styles.barRow}>
                      <Text style={[styles.barLabel, { color: colors.mutedForeground }]}>
                        {s}
                      </Text>
                      <View
                        style={[
                          styles.barTrack,
                          { backgroundColor: colors.muted },
                        ]}
                      >
                        <View
                          style={[
                            styles.barFill,
                            { backgroundColor: colors.primary, width: `${w * 100}%` },
                          ]}
                        />
                      </View>
                    </View>
                  );
                })}
              </View>
            </Card>

            {REVIEWS.map((r, i) => (
              <Animated.View
                key={r.id}
                entering={FadeInDown.delay(i * 60).duration(400)}
                style={{ marginBottom: 12 }}
              >
                <Card>
                  <View style={styles.reviewHeader}>
                    <Avatar initials={r.initials} size={40} variant="moss" />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={[styles.reviewName, { color: colors.foreground }]}>
                        {r.name}
                      </Text>
                      <Text style={[styles.reviewDate, { color: colors.mutedForeground }]}>
                        {r.date}
                      </Text>
                    </View>
                    <Stars rating={r.rating} size={14} />
                  </View>
                  <Text style={[styles.reviewText, { color: colors.foreground }]}>
                    {r.text}
                  </Text>
                </Card>
              </Animated.View>
            ))}
          </View>
        )}

        {tab === "Staff Picks" && (
          <View>
            {STAFF_PICKS.map((p, i) => (
              <Animated.View
                key={p.id}
                entering={FadeInDown.delay(i * 70).duration(400)}
                style={{ marginBottom: 12 }}
              >
                <Card style={{ padding: 0, overflow: "hidden" }}>
                  <Image
                    source={p.image}
                    style={styles.pickImage}
                    contentFit="cover"
                  />
                  <View style={{ padding: 16 }}>
                    <View style={styles.pickHeader}>
                      <Feather name="award" size={14} color={colors.brand.warmGold} />
                      <Text style={[styles.pickBadge, { color: colors.brand.warmGold }]}>
                        STAFF PICK
                      </Text>
                    </View>
                    <Text style={[styles.pickTitle, { color: colors.foreground }]}>
                      {p.title}
                    </Text>
                    <Text style={[styles.pickDesc, { color: colors.mutedForeground }]}>
                      {p.description}
                    </Text>
                  </View>
                </Card>
              </Animated.View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  galleryRow: {
    flexDirection: "row",
    gap: 8,
  },
  galleryCol: {
    flex: 1,
    gap: 8,
  },
  galleryItem: {
    width: "100%",
  },
  galleryImage: {
    width: "100%",
    height: "100%",
  },
  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginBottom: 16,
  },
  summaryRating: {
    fontSize: 36,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1,
  },
  summaryCount: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    marginTop: 6,
  },
  barsCol: {
    flex: 1,
    gap: 6,
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  barLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    width: 10,
  },
  barTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 3,
  },
  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  reviewName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  reviewDate: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  reviewText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    lineHeight: 20,
  },
  pickImage: {
    width: "100%",
    height: 160,
  },
  pickHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  pickBadge: {
    fontSize: 10,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
  },
  pickTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    marginBottom: 4,
  },
  pickDesc: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 18,
  },
});
