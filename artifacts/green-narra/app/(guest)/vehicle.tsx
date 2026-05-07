import React, { useState, useEffect } from "react";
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

const VEHICLE_TYPES = ["Car", "SUV", "Motorcycle", "Van", "Truck", "Other"];

export default function VehicleScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();

  const [plateNumber, setPlateNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("Car");
  const [color, setColor] = useState("");
  const [makeModel, setMakeModel] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const storageKey = `@green-narra/vehicle-${user?.id ?? "guest"}`;
  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  useEffect(() => {
    AsyncStorage.getItem(storageKey).then((raw) => {
      if (raw) {
        const data = JSON.parse(raw);
        setPlateNumber(data.plateNumber ?? "");
        setVehicleType(data.vehicleType ?? "Car");
        setColor(data.color ?? "");
        setMakeModel(data.makeModel ?? "");
      }
    });
  }, [storageKey]);

  const handleSave = async () => {
    setLoading(true);
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify({ plateNumber, vehicleType, color, makeModel }));
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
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
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>Vehicle Information</Text>
        <View style={{ width: 28 }} />
      </View>

      <Animated.View entering={FadeInDown.duration(400)}>
        <View style={[styles.infoBanner, { backgroundColor: colors.secondary, borderColor: colors.border }]}>
          <Feather name="info" size={14} color={colors.primary} />
          <Text style={[styles.infoText, { color: colors.mutedForeground }]}>
            Vehicle details are required for overnight car camping and moto camping bookings. A parking fee is included in your booking rate.
          </Text>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(80).duration(400)} style={styles.form}>
        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>VEHICLE TYPE</Text>
          <View style={styles.typeGrid}>
            {VEHICLE_TYPES.map((t) => (
              <TouchableOpacity
                key={t}
                activeOpacity={0.8}
                onPress={() => setVehicleType(t)}
                style={[
                  styles.typeChip,
                  {
                    backgroundColor: vehicleType === t ? colors.primary : colors.card,
                    borderColor: vehicleType === t ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text style={[styles.typeChipText, { color: vehicleType === t ? colors.primaryForeground : colors.foreground }]}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {[
          { label: "PLATE NUMBER", value: plateNumber, onChange: setPlateNumber, placeholder: "ABC 1234", icon: "credit-card", caps: "characters" as const, keyboard: "default" as const },
          { label: "MAKE & MODEL", value: makeModel, onChange: setMakeModel, placeholder: "Toyota Fortuner", icon: "truck", caps: "words" as const, keyboard: "default" as const },
          { label: "COLOR", value: color, onChange: setColor, placeholder: "Silver", icon: "droplet", caps: "words" as const, keyboard: "default" as const },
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

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleSave}
          disabled={loading}
          style={[styles.saveBtn, { backgroundColor: saved ? colors.secondary : colors.primary, opacity: loading ? 0.7 : 1 }]}
        >
          <Feather name={saved ? "check" : "save"} size={16} color={saved ? colors.primary : colors.primaryForeground} />
          <Text style={[styles.saveBtnText, { color: saved ? colors.primary : colors.primaryForeground }]}>
            {loading ? "Saving..." : saved ? "Saved" : "Save Vehicle Info"}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 17, fontFamily: "Inter_700Bold" },
  infoBanner: { flexDirection: "row", alignItems: "flex-start", gap: 10, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 24 },
  infoText: { flex: 1, fontSize: 12, fontFamily: "Inter_400Regular", lineHeight: 19 },
  form: { gap: 18 },
  fieldGroup: { gap: 8 },
  label: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 1 },
  typeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  typeChip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, borderWidth: 1 },
  typeChipText: { fontSize: 13, fontFamily: "Inter_500Medium" },
  inputWrap: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, height: 52 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 14, fontFamily: "Inter_500Medium" },
  saveBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 16, borderRadius: 14, marginTop: 8 },
  saveBtnText: { fontSize: 16, fontFamily: "Inter_700Bold" },
});
