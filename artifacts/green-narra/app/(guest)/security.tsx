import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/contexts/AuthContext";

const USERS_KEY = "@green-narra/users";

export default function SecurityScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();

  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const handleUpdate = async () => {
    setError("");
    if (!currentPw || !newPw || !confirmPw) {
      setError("Please fill in all fields.");
      return;
    }
    if (newPw.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (newPw !== confirmPw) {
      setError("New passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem(USERS_KEY);
      const users = raw ? JSON.parse(raw) : [];
      const idx = users.findIndex((u: any) => u.id === user?.id);
      if (idx === -1 || users[idx].password !== currentPw) {
        setError("Current password is incorrect.");
        return;
      }
      users[idx].password = newPw;
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
      setSuccess(true);
      setCurrentPw("");
      setNewPw("");
      setConfirmPw("");
    } finally {
      setLoading(false);
    }
  };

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
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Security</Text>
        <View style={{ width: 28 }} />
      </View>

      <Animated.View entering={FadeInDown.duration(400)}>
        <View style={[styles.iconSection]}>
          <View style={[styles.iconCircle, { backgroundColor: colors.secondary }]}>
            <Feather name="shield" size={32} color={colors.primary} />
          </View>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Change Password</Text>
          <Text style={[styles.sectionSub, { color: colors.mutedForeground }]}>
            Update your password to keep your account secure.
          </Text>
        </View>
      </Animated.View>

      {success && (
        <View style={[styles.successBox, { backgroundColor: colors.primary + "18", borderColor: colors.primary }]}>
          <Feather name="check-circle" size={16} color={colors.primary} />
          <Text style={[styles.successText, { color: colors.primary }]}>Password updated successfully.</Text>
        </View>
      )}

      <Animated.View entering={FadeInDown.delay(80).duration(400)} style={styles.form}>
        {[
          { label: "CURRENT PASSWORD", value: currentPw, onChange: setCurrentPw, show: showCurrent, toggleShow: () => setShowCurrent(!showCurrent) },
          { label: "NEW PASSWORD", value: newPw, onChange: setNewPw, show: showNew, toggleShow: () => setShowNew(!showNew) },
          { label: "CONFIRM NEW PASSWORD", value: confirmPw, onChange: setConfirmPw, show: showConfirm, toggleShow: () => setShowConfirm(!showConfirm) },
        ].map((f) => (
          <View key={f.label} style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>{f.label}</Text>
            <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Feather name="lock" size={16} color={colors.mutedForeground} style={styles.inputIcon} />
              <TextInput
                value={f.value}
                onChangeText={f.onChange}
                secureTextEntry={!f.show}
                placeholder="••••••••"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.input, { color: colors.foreground, flex: 1 }]}
              />
              <TouchableOpacity onPress={f.toggleShow} style={styles.eyeBtn}>
                <Feather name={f.show ? "eye-off" : "eye"} size={16} color={colors.mutedForeground} />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.destructive + "18", borderColor: colors.destructive + "50" }]}>
            <Feather name="alert-circle" size={14} color={colors.destructive} />
            <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleUpdate}
          disabled={loading}
          style={[styles.saveBtn, { backgroundColor: colors.primary, opacity: loading ? 0.7 : 1 }]}
        >
          <Feather name="shield" size={16} color={colors.primaryForeground} />
          <Text style={[styles.saveBtnText, { color: colors.primaryForeground }]}>
            {loading ? "Updating..." : "Update Password"}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 24 },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  iconSection: { alignItems: "center", gap: 10, marginBottom: 28 },
  iconCircle: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center", marginBottom: 6 },
  sectionTitle: { fontSize: 20, fontFamily: "Inter_700Bold" },
  sectionSub: { fontSize: 13, fontFamily: "Inter_400Regular", textAlign: "center" },
  successBox: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderRadius: 10, borderWidth: 1, marginBottom: 20 },
  successText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  form: { gap: 18 },
  fieldGroup: { gap: 8 },
  label: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 1 },
  inputWrap: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, height: 52 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  eyeBtn: { padding: 4 },
  errorBox: { flexDirection: "row", alignItems: "center", gap: 8, padding: 12, borderRadius: 10, borderWidth: 1 },
  errorText: { fontSize: 12, fontFamily: "Inter_500Medium", flex: 1 },
  saveBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 16, borderRadius: 14, marginTop: 8 },
  saveBtnText: { fontSize: 16, fontFamily: "Inter_700Bold" },
});
