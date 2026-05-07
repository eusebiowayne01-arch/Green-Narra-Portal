import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Linking,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Card } from "@/components/Card";

const FAQS = [
  {
    q: "How do I make a reservation?",
    a: "For convenience and spot availability, we do not encourage walk-ins. Please message us through our official Facebook or Instagram page, or use this app to request a booking. We will confirm your reservation and provide payment instructions.",
  },
  {
    q: "What is included in the camping rate?",
    a: "All rates include: entrance fees, parking fee (park and pitch), garbage fee, free-flowing GNC Blend Brewed Coffee, complimentary lemon grass tea, one wood stack for bonfire (first cycle), and use of all campsite amenities.",
  },
  {
    q: "Are walk-ins allowed?",
    a: "We do not encourage walk-ins to ensure spot availability and a quality experience for all guests. Please reserve in advance through our official social media pages or this app.",
  },
  {
    q: "What are the additional camper charges?",
    a: "The base rate covers 1–4 campers per spot. Additional campers are charged as follows:\n• Regular Adult: ₱500/pax\n• PWD / Senior Citizen: ₱450/pax (valid ID required upon check-in)\n• Children (5–11 yrs): ₱400/pax\nMaximum of 6 paying campers per spot.",
  },
  {
    q: "Is Grab Food delivery available?",
    a: "Yes! Grab Food delivery is available at the campsite. You can order from your tent.",
  },
  {
    q: "Are pets allowed?",
    a: "Pets may be brought to the campsite. Please ensure they are leashed at all times and do not disturb other campers. Owners are fully responsible for their pets.",
  },
  {
    q: "What are the bonfire rules?",
    a: "One wood stack for bonfire is included for the first cycle. Exceeding cycles are charged ₱250 each. Bonfires are only allowed in designated bonfire areas. Please do not leave your bonfire unattended.",
  },
  {
    q: "Is there Wi-Fi at the campsite?",
    a: "Yes, Wi-Fi is available at the campsite. However, we recommend embracing the forest experience. Signal strength may vary due to the mountainous terrain.",
  },
];

export default function SupportScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [expanded, setExpanded] = useState<number | null>(null);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const toggle = (i: number) => setExpanded((prev) => (prev === i ? null : i));

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Support</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>FAQs and help</Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 48, paddingTop: 20 }}
      >
        <Animated.View entering={FadeInDown.duration(400)}>
          <Card style={styles.contactCard}>
            <Text style={[styles.contactTitle, { color: colors.foreground }]}>Get in Touch</Text>
            <Text style={[styles.contactSub, { color: colors.mutedForeground }]}>
              For reservations and inquiries, message us on our official pages.
            </Text>
            <View style={styles.contactBtns}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.contactBtn, { backgroundColor: colors.primary }]}
                onPress={() => Linking.openURL("https://www.facebook.com/greennarray campsite")}
              >
                <Feather name="facebook" size={16} color={colors.primaryForeground} />
                <Text style={[styles.contactBtnText, { color: colors.primaryForeground }]}>Facebook</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.contactBtn, { backgroundColor: colors.secondary, borderColor: colors.border, borderWidth: 1 }]}
                onPress={() => Linking.openURL("https://www.instagram.com/greennarray campsite")}
              >
                <Feather name="instagram" size={16} color={colors.foreground} />
                <Text style={[styles.contactBtnText, { color: colors.foreground }]}>Instagram</Text>
              </TouchableOpacity>
            </View>
          </Card>
        </Animated.View>

        <Text style={[styles.faqTitle, { color: colors.foreground }]}>Frequently Asked Questions</Text>

        <View style={{ gap: 8 }}>
          {FAQS.map((faq, i) => (
            <Animated.View key={i} entering={FadeInDown.delay(i * 40).duration(350)}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => toggle(i)}
              >
                <Card style={[styles.faqCard, expanded === i && { borderColor: colors.primary, borderWidth: 1.5 }]}>
                  <View style={styles.faqRow}>
                    <Text style={[styles.faqQ, { color: colors.foreground, flex: 1 }]}>{faq.q}</Text>
                    <Feather
                      name={expanded === i ? "chevron-up" : "chevron-down"}
                      size={18}
                      color={expanded === i ? colors.primary : colors.mutedForeground}
                    />
                  </View>
                  {expanded === i && (
                    <Text style={[styles.faqA, { color: colors.mutedForeground }]}>{faq.a}</Text>
                  )}
                </Card>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        <View style={[styles.locationCard, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
          <Feather name="map-pin" size={16} color={colors.primary} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.locationTitle, { color: colors.foreground }]}>Green Narra Campsite</Text>
            <Text style={[styles.locationSub, { color: colors.mutedForeground }]}>
              Tadiangan, Tuba, Benguet, Philippines
            </Text>
          </View>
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
  contactCard: { gap: 14, marginBottom: 24 },
  contactTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  contactSub: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 },
  contactBtns: { flexDirection: "row", gap: 10 },
  contactBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 12, borderRadius: 12 },
  contactBtnText: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  faqTitle: { fontSize: 16, fontFamily: "Inter_700Bold", marginBottom: 12 },
  faqCard: { gap: 0 },
  faqRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  faqQ: { fontSize: 13, fontFamily: "Inter_600SemiBold", lineHeight: 20 },
  faqA: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21, marginTop: 12 },
  locationCard: { flexDirection: "row", alignItems: "flex-start", gap: 12, padding: 16, borderRadius: 12, borderWidth: 1, marginTop: 20 },
  locationTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  locationSub: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 3 },
});
