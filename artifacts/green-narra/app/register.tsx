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
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";
import { useAuth } from "@/contexts/AuthContext";
import { useRole } from "@/contexts/RoleContext";

export default function RegisterScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { register } = useAuth();
  const { setRole } = useRole();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTos, setAgreedToTos] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const handleRegister = async () => {
    if (!fullName.trim() || !email.trim() || !contact.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (contact.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit contact number.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!agreedToTos) {
      setError("Please agree to the Terms of Service and Privacy Policy to continue.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const result = await register(fullName.trim(), email.trim(), contact.trim(), password);
      if (result.success) {
        setRole("guest");
        router.replace("/(guest)");
      } else {
        setError(result.error || "Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={[styles.root, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingTop: topPad + 20, paddingHorizontal: 24, paddingBottom: 60 }}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Feather name="arrow-left" size={20} color={colors.foreground} />
      </TouchableOpacity>

      <Animated.View entering={FadeInDown.duration(500)} style={styles.header}>
        <View style={[styles.logoMark, { backgroundColor: colors.primary }]}>
          <Feather name="triangle" size={16} color={colors.primaryForeground} />
        </View>
        <Text style={[styles.title, { color: colors.foreground }]}>Create account</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Join the Green Narra community
        </Text>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.form}>
        {[
          { label: "FULL NAME", value: fullName, onChange: setFullName, placeholder: "Juan Dela Cruz", icon: "user", keyboard: "default" as const, caps: "words" as const },
          { label: "EMAIL ADDRESS", value: email, onChange: setEmail, placeholder: "juan@example.com", icon: "mail", keyboard: "email-address" as const, caps: "none" as const },
          { label: "CONTACT NUMBER", value: contact, onChange: setContact, placeholder: "09XXXXXXXXX", icon: "phone", keyboard: "phone-pad" as const, caps: "none" as const },
        ].map((f) => (
          <View key={f.label} style={styles.fieldGroup}>
            <Text style={[styles.label, { color: colors.mutedForeground }]}>{f.label}</Text>
            <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Feather name={f.icon as any} size={16} color={colors.mutedForeground} style={styles.inputIcon} />
              <TextInput
                value={f.value}
                onChangeText={f.onChange}
                placeholder={f.placeholder}
                placeholderTextColor={colors.mutedForeground}
                autoCapitalize={f.caps}
                keyboardType={f.keyboard}
                style={[styles.input, { color: colors.foreground }]}
              />
            </View>
          </View>
        ))}

        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>PASSWORD</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Feather name="lock" size={16} color={colors.mutedForeground} style={styles.inputIcon} />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Min. 6 characters"
              placeholderTextColor={colors.mutedForeground}
              secureTextEntry={!showPassword}
              style={[styles.input, { color: colors.foreground, flex: 1 }]}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
              <Feather name={showPassword ? "eye-off" : "eye"} size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Terms checkbox */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => setAgreedToTos(!agreedToTos)}
          style={styles.tosRow}
        >
          <View
            style={[
              styles.checkbox,
              {
                backgroundColor: agreedToTos ? colors.primary : colors.card,
                borderColor: agreedToTos ? colors.primary : colors.border,
              },
            ]}
          >
            {agreedToTos && <Feather name="check" size={12} color={colors.primaryForeground} />}
          </View>
          <Text style={[styles.tosText, { color: colors.mutedForeground }]}>
            I agree to the{" "}
            <Text
              style={[styles.tosLink, { color: colors.primary }]}
              onPress={() => router.push("/legal")}
            >
              Terms of Service
            </Text>
            {" "}and{" "}
            <Text
              style={[styles.tosLink, { color: colors.primary }]}
              onPress={() => router.push({ pathname: "/legal", params: { tab: "privacy" } })}
            >
              Privacy Policy
            </Text>
          </Text>
        </TouchableOpacity>

        {error ? (
          <View style={[styles.errorBox, { backgroundColor: colors.destructive + "18", borderColor: colors.destructive + "50" }]}>
            <Feather name="alert-circle" size={14} color={colors.destructive} />
            <Text style={[styles.errorText, { color: colors.destructive }]}>{error}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleRegister}
          disabled={loading}
          style={[styles.submitBtn, { backgroundColor: colors.primary, opacity: loading ? 0.7 : 1 }]}
        >
          <Text style={[styles.submitText, { color: colors.primaryForeground }]}>
            {loading ? "Creating account..." : "Create Account"}
          </Text>
        </TouchableOpacity>
      </Animated.View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: colors.mutedForeground }]}>
          Already have an account?
        </Text>
        <TouchableOpacity onPress={() => router.replace("/login")}>
          <Text style={[styles.footerLink, { color: colors.primary }]}> Sign in</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  backBtn: { marginBottom: 24, padding: 4, alignSelf: "flex-start" },
  header: { marginBottom: 32, gap: 10 },
  logoMark: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  title: { fontSize: 28, fontFamily: "Inter_700Bold", letterSpacing: -0.5 },
  subtitle: { fontSize: 14, fontFamily: "Inter_400Regular" },
  form: { gap: 20 },
  fieldGroup: { gap: 8 },
  label: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 1 },
  inputWrap: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, height: 52 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  eyeBtn: { padding: 4 },
  tosRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 },
  tosText: { flex: 1, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 21 },
  tosLink: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  errorBox: { flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 12, borderRadius: 10, borderWidth: 1 },
  errorText: { fontSize: 12, fontFamily: "Inter_500Medium", flex: 1 },
  submitBtn: { paddingVertical: 16, borderRadius: 14, alignItems: "center", marginTop: 4 },
  submitText: { fontSize: 16, fontFamily: "Inter_700Bold" },
  footer: { flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 40 },
  footerText: { fontSize: 14, fontFamily: "Inter_400Regular" },
  footerLink: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
});
