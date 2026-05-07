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
import { useRouter, useLocalSearchParams } from "expo-router";

import { useColors } from "@/hooks/useColors";
import { SegmentedTabs } from "@/components/SegmentedTabs";
import { Card } from "@/components/Card";

const TABS = ["Terms of Service", "Privacy Policy"];

const TERMS_SECTIONS = [
  {
    title: "1. Booking & Reservations",
    body: "For convenience and spot availability, we do not encourage walk-ins. Please message us through our official Facebook and Instagram page, or use this app to reserve your spot.\n\nAll bookings are subject to spot availability. A reservation is only confirmed upon receipt of confirmation from Green Narra Campsite management.",
  },
  {
    title: "2. Rates & Payment",
    body: "Published rates are all-in fees per spot per night for the indicated number of campers. Additional campers beyond the inclusions are charged separately:\n\n• Regular Adult: ₱500/pax\n• PWD / Senior Citizen: ₱450/pax (valid ID required)\n• Children (5–11 yrs): ₱400/pax\n\nRates are subject to change without prior notice. Payment terms will be communicated upon booking confirmation.",
  },
  {
    title: "3. Inclusions",
    body: "The following are included in your booking:\n\n• Entrance fees to Green Narra Campsite and The Forest Creek Cabins\n• Parking fee (park and pitch)\n• Garbage fee\n• Free-flowing GNC Blend Brewed Coffee\n• Complimentary lemon grass tea\n• Wood stack for bonfire (first cycle only — ₱250 per exceeding cycle)\n• Use of all campsite amenities",
  },
  {
    title: "4. Campsite Rules",
    body: "• Maximum capacity per spot must be strictly observed.\n• Proper waste segregation is required (biodegradable and non-biodegradable).\n• Quiet hours are observed. Please be considerate of other campers.\n• Open fires are only allowed in designated bonfire areas.\n• Guests are responsible for their personal belongings.\n• Green Narra Campsite is not liable for loss or damage to property.",
  },
  {
    title: "5. Cancellation & Refund",
    body: "Cancellation and refund policies will be communicated upon booking confirmation. Green Narra Campsite reserves the right to modify rates, inclusions, and policies at any time.",
  },
];

const PRIVACY_SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you create an account, we collect your full name, email address, and contact number. Booking details — including dates, spot type, guest count, and vehicle information — are stored to manage your reservations.",
  },
  {
    title: "2. How We Use Your Information",
    body: "Your information is used to:\n\n• Process and manage your campsite reservations.\n• Communicate booking confirmations and updates.\n• Provide a personalized experience in the app.\n• Maintain campsite records and guest history.",
  },
  {
    title: "3. Data Storage",
    body: "Your information is stored locally on your device using secure storage. This app operates primarily offline. We do not transmit your personal data to external servers without your explicit consent.",
  },
  {
    title: "4. Information Sharing",
    body: "We do not sell, trade, or share your personal information with third parties. Your information may only be accessed by authorized campsite staff for the sole purpose of managing your reservation.",
  },
  {
    title: "5. Your Rights",
    body: "You have the right to view, update, or delete your personal information at any time through the Account settings. To request full data deletion, please contact us through our official social media pages.",
  },
  {
    title: "6. Contact",
    body: "For privacy concerns or data requests, please reach us through:\n\n• Facebook: Green Narra Campsite\n• Instagram: Green Narra Campsite\n\nWe will respond to your inquiry within 3–5 business days.",
  },
];

export default function LegalScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ tab?: string }>();
  const [tab, setTab] = useState(params.tab === "privacy" ? "Privacy Policy" : "Terms of Service");

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const sections = tab === "Terms of Service" ? TERMS_SECTIONS : PRIVACY_SECTIONS;

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>Legal</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
            Green Narra Campsite Terminal
          </Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 48, paddingTop: 16 }}
      >
        <SegmentedTabs tabs={TABS} activeTab={tab} onChange={setTab} />

        <View style={{ gap: 12, marginTop: 4 }}>
          {sections.map((s) => (
            <Card key={s.title} style={styles.sectionCard}>
              <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{s.title}</Text>
              <Text style={[styles.sectionBody, { color: colors.mutedForeground }]}>{s.body}</Text>
            </Card>
          ))}
        </View>

        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
            Last updated: May 2026 · Green Narra Campsite, Tadiangan, Tuba, Benguet
          </Text>
        </View>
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
  sectionCard: { gap: 10 },
  sectionTitle: { fontSize: 14, fontFamily: "Inter_700Bold" },
  sectionBody: { fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21 },
  footer: {
    paddingTop: 20,
    marginTop: 8,
    borderTopWidth: 1,
  },
  footerText: { fontSize: 11, fontFamily: "Inter_400Regular", textAlign: "center" },
});
