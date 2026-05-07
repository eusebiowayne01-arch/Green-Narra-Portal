import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Animated,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";
import { HERO_IMAGE } from "@/data/mockData";

const TAGLINE = "Tadiangan, Tuba, Benguet, Philippines";

export default function WelcomeScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [displayedText, setDisplayedText] = useState("");
  const blinkAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= TAGLINE.length) {
        setDisplayedText(TAGLINE.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 55);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnim, { toValue: 0, duration: 520, useNativeDriver: true }),
        Animated.timing(blinkAnim, { toValue: 1, duration: 520, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <ImageBackground source={HERO_IMAGE} style={styles.root}>
      <LinearGradient
        colors={["rgba(15,31,21,0.65)", "rgba(15,31,21,0.98)"]}
        style={StyleSheet.absoluteFill}
      />
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            paddingTop: insets.top + (Platform.OS === "web" ? 80 : 60),
            paddingBottom: insets.bottom + 32,
          },
        ]}
      >
        <View style={styles.logoSection}>
          <View style={[styles.logoRing, { borderColor: colors.primary + "40" }]}>
            <View style={[styles.logoMark, { backgroundColor: colors.primary }]}>
              <Feather name="triangle" size={26} color={colors.primaryForeground} />
            </View>
          </View>
          <Text style={[styles.brand, { color: colors.foreground }]}>GREEN NARRA</Text>
          <Text style={[styles.brandSub, { color: colors.primary }]}>CAMPSITE TERMINAL</Text>

          <View style={[styles.prompt, { borderColor: colors.border, backgroundColor: colors.card }]}>
            <Text style={[styles.promptSymbol, { color: colors.primary }]}>{">"}</Text>
            <Text style={[styles.promptText, { color: colors.brand.cream }]} numberOfLines={1}>
              {displayedText}
            </Text>
            <Animated.Text style={[styles.cursor, { color: colors.primary, opacity: blinkAnim }]}>
              |
            </Animated.Text>
          </View>
        </View>

        <View style={styles.divider}>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
          <Text style={[styles.dividerText, { color: colors.mutedForeground }]}>ACCESS PORTAL</Text>
          <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.push("/login")}
            style={[styles.loginBtn, { backgroundColor: colors.primary }]}
          >
            <Feather name="log-in" size={18} color={colors.primaryForeground} />
            <Text style={[styles.loginBtnText, { color: colors.primaryForeground }]}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.push("/register")}
            style={[styles.registerBtn, { borderColor: colors.primary }]}
          >
            <Feather name="user-plus" size={18} color={colors.primary} />
            <Text style={[styles.registerBtnText, { color: colors.primary }]}>Create Account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.tosText, { color: colors.mutedForeground }]}>
            By continuing, you agree to our{" "}
          </Text>
          <TouchableOpacity onPress={() => router.push("/legal")}>
            <Text style={[styles.tosLink, { color: colors.primary }]}>Terms of Service</Text>
          </TouchableOpacity>
          <Text style={[styles.tosText, { color: colors.mutedForeground }]}> and </Text>
          <TouchableOpacity onPress={() => router.push({ pathname: "/legal", params: { tab: "privacy" } })}>
            <Text style={[styles.tosLink, { color: colors.primary }]}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.version, { color: colors.mutedForeground }]}>
          Green Narra Campsite Terminal · v1.0
        </Text>
      </Animated.View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0F1F15" },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: "space-between",
  },
  logoSection: { alignItems: "center", gap: 10 },
  logoRing: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  logoMark: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: "center",
    justifyContent: "center",
  },
  brand: { fontSize: 28, fontFamily: "Inter_700Bold", letterSpacing: 6 },
  brandSub: { fontSize: 11, fontFamily: "Inter_600SemiBold", letterSpacing: 3.5, marginTop: -2 },
  prompt: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 24,
    alignSelf: "stretch",
    gap: 6,
  },
  promptSymbol: { fontSize: 14, fontFamily: "Inter_700Bold" },
  promptText: { fontSize: 13, fontFamily: "Inter_400Regular", flex: 1 },
  cursor: { fontSize: 16, fontFamily: "Inter_700Bold" },
  divider: { flexDirection: "row", alignItems: "center", gap: 12 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 2 },
  buttons: { gap: 14 },
  loginBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 17,
    borderRadius: 14,
  },
  loginBtnText: { fontSize: 16, fontFamily: "Inter_700Bold" },
  registerBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 17,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  registerBtnText: { fontSize: 16, fontFamily: "Inter_700Bold" },
  footer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 0,
  },
  tosText: { fontSize: 11, fontFamily: "Inter_400Regular" },
  tosLink: { fontSize: 11, fontFamily: "Inter_600SemiBold" },
  version: { textAlign: "center", fontSize: 11, fontFamily: "Inter_400Regular" },
});
