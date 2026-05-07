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
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

import { useColors } from "@/hooks/useColors";
import { Card } from "@/components/Card";
import { Avatar } from "@/components/Avatar";
import { IconCircle } from "@/components/IconCircle";
import { useRole } from "@/contexts/RoleContext";
import { useAuth } from "@/contexts/AuthContext";

const MENU_ITEMS = [
  {
    id: "profile",
    icon: "user",
    title: "Profile",
    subtitle: "Personal information and contact details",
    route: "/(guest)/profile",
  },
  {
    id: "vehicle",
    icon: "truck",
    title: "Vehicle Information",
    subtitle: "Add or update your vehicle details",
    route: "/(guest)/vehicle",
  },
  {
    id: "security",
    icon: "shield",
    title: "Security",
    subtitle: "Password and login settings",
    route: "/(guest)/security",
  },
  {
    id: "support",
    icon: "help-circle",
    title: "Support",
    subtitle: "FAQs and get help",
    route: "/(guest)/support",
  },
  {
    id: "about",
    icon: "info",
    title: "About",
    subtitle: "Campsite info, amenities, and legal",
    route: "/(guest)/about",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function AccountScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { setRole } = useRole();
  const { user, logout } = useAuth();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 110 : 100;

  const switchToAdmin = () => {
    if (Platform.OS !== "web") {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setRole("admin");
    router.replace("/(admin)");
  };

  const handleLogout = () => {
    logout();
    setRole("guest");
    router.replace("/welcome");
  };

  const displayName = user?.fullName ?? "Guest";
  const displayEmail = user?.email ?? "";
  const initials = getInitials(displayName);

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: topPad + 16,
        paddingHorizontal: 20,
        paddingBottom: bottomPad,
      }}
    >
      <View style={styles.headerRow}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Account & Settings
        </Text>
        <IconCircle name="more-horizontal" variant="moss" size={36} iconSize={15} />
      </View>

      <Card style={styles.profileCard}>
        <Avatar initials={initials} size={56} variant="leaf" />
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={[styles.profileName, { color: colors.foreground }]}>
            {displayName}
          </Text>
          <Text style={[styles.profileEmail, { color: colors.mutedForeground }]}>
            {displayEmail}
          </Text>
          <View style={[styles.memberBadge, { backgroundColor: colors.secondary }]}>
            <Feather name="award" size={10} color={colors.brand.warmGold} />
            <Text style={[styles.memberText, { color: colors.brand.cream }]}>
              Forest Member · 4 stays
            </Text>
          </View>
        </View>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => router.push("/(guest)/profile")}
          style={[styles.editBtn, { borderColor: colors.border }]}
        >
          <Feather name="edit-2" size={14} color={colors.primary} />
        </TouchableOpacity>
      </Card>

      <View style={{ marginTop: 8 }}>
        {MENU_ITEMS.map((item, i) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.85}
            onPress={() => router.push(item.route as any)}
            style={[
              styles.menuRow,
              i !== MENU_ITEMS.length - 1 && {
                borderBottomColor: colors.border,
                borderBottomWidth: 1,
              },
            ]}
          >
            <View style={[styles.menuIcon, { backgroundColor: colors.muted }]}>
              <Feather name={item.icon as any} size={16} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.menuTitle, { color: colors.foreground }]}>
                {item.title}
              </Text>
              <Text style={[styles.menuSub, { color: colors.mutedForeground }]}>
                {item.subtitle}
              </Text>
            </View>
            <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.dividerLabel, { borderTopColor: colors.border }]}>
        <Text style={[styles.dividerText, { color: colors.mutedForeground }]}>STAFF</Text>
      </View>

      <TouchableOpacity activeOpacity={0.85} onPress={switchToAdmin}>
        <Card
          style={{
            backgroundColor: colors.secondary,
            borderColor: colors.primary,
          }}
        >
          <View style={styles.adminRow}>
            <View style={[styles.menuIcon, { backgroundColor: colors.primary }]}>
              <Feather name="shield" size={16} color={colors.primaryForeground} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.menuTitle, { color: colors.foreground }]}>
                Switch to Admin View
              </Text>
              <Text style={[styles.menuSub, { color: colors.brand.cream }]}>
                Access the operations dashboard
              </Text>
            </View>
            <Feather name="arrow-right" size={18} color={colors.primary} />
          </View>
        </Card>
      </TouchableOpacity>

      <TouchableOpacity activeOpacity={0.85} onPress={handleLogout} style={styles.logoutBtn}>
        <Feather name="log-out" size={16} color={colors.destructive} />
        <Text style={[styles.logoutText, { color: colors.destructive }]}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerTitle: { fontSize: 24, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginBottom: 20,
  },
  profileName: { fontSize: 18, fontFamily: "Inter_700Bold" },
  profileEmail: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 6,
    alignSelf: "flex-start",
  },
  memberText: { fontSize: 10, fontFamily: "Inter_600SemiBold" },
  editBtn: { width: 34, height: 34, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  menuTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  menuSub: { fontSize: 11, fontFamily: "Inter_400Regular", marginTop: 2 },
  dividerLabel: {
    paddingTop: 24,
    paddingBottom: 12,
    borderTopWidth: 1,
    marginTop: 16,
  },
  dividerText: { fontSize: 11, fontFamily: "Inter_700Bold", letterSpacing: 1.5 },
  adminRow: { flexDirection: "row", alignItems: "center" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    marginTop: 20,
  },
  logoutText: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
