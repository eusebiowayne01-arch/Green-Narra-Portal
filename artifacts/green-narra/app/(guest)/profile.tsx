import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { Avatar } from "@/components/Avatar";
import { useAuth } from "@/contexts/AuthContext";

function getInitials(name: string) {
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
}

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [contact, setContact] = useState(user?.contact ?? "");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const handleSave = async () => {
    if (!fullName.trim() || !email.trim() || !contact.trim()) {
      return;
    }
    setLoading(true);
    try {
      await updateProfile({ fullName: fullName.trim(), email: email.trim(), contact: contact.trim() });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setLoading(false);
    }
  };

  const displayName = fullName || user?.fullName || "Guest";

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 16, paddingHorizontal: 24, paddingBottom: 60 }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={20} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Edit Profile</Text>
        <View style={{ width: 28 }} />
      </View>

      <Animated.View entering={FadeInDown.duration(400)} style={styles.avatarSection}>
        <Avatar initials={getInitials(displayName)} size={72} variant="leaf" />
        <Text style={[styles.avatarName, { color: colors.foreground }]}>{displayName}</Text>
        <View style={[styles.memberBadge, { backgroundColor: colors.secondary }]}>
          <Feather name="award" size={10} color={colors.brand.warmGold} />
          <Text style={[styles.memberText, { color: colors.brand.cream }]}>Forest Member</Text>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(80).duration(400)} style={styles.form}>
        {[
          { label: "FULL NAME", value: fullName, onChange: setFullName, icon: "user", caps: "words" as const, keyboard: "default" as const },
          { label: "EMAIL ADDRESS", value: email, onChange: setEmail, icon: "mail", caps: "none" as const, keyboard: "email-address" as const },
          { label: "CONTACT NUMBER", value: contact, onChange: setContact, icon: "phone", caps: "none" as const, keyboard: "phone-pad" as const },
        ].map((f) => (
          <View key={f.label} style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>{f.label}</Text>
            <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Feather name={f.icon as any} size={16} color={colors.mutedForeground} style={styles.inputIcon} />
              <TextInput
                value={f.value}
                onChangeText={f.onChange}
                autoCapitalize={f.caps}
                keyboardType={f.keyboard}
                style={[styles.input, { color: colors.foreground }]}
              />
            </View>
          </View>
        ))}

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          disabled={loading}
          style={[
            styles.saveBtn,
            { backgroundColor: saved ? colors.secondary : colors.primary, opacity: loading ? 0.7 : 1 },
          ]}
        >
          <Feather name={saved ? "check" : "save"} size={16} color={saved ? colors.primary : colors.primaryForeground} />
          <Text style={[styles.saveBtnText, { color: saved ? colors.primary : colors.primaryForeground }]}>
            {loading ? "Saving..." : saved ? "Saved" : "Save Changes"}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 28 },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  avatarSection: { alignItems: "center", gap: 10, marginBottom: 32 },
  avatarName: { fontSize: 20, fontFamily: "Inter_700Bold" },
  memberBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  memberText: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  form: { gap: 18 },
  fieldGroup: { gap: 8 },
  label: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 1 },
  inputWrap: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, height: 52 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  saveBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 16, borderRadius: 14, marginTop: 8 },
  saveBtnText: { fontSize: 16, fontFamily: "Inter_700Bold" },
});
