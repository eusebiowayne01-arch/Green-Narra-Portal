import { Redirect } from "expo-router";
import { useRole } from "@/contexts/RoleContext";
import { View, ActivityIndicator } from "react-native";
import { useColors } from "@/hooks/useColors";

export default function Index() {
  const { role, isLoading } = useRole();
  const colors = useColors();

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (role === "admin") {
    return <Redirect href="/(admin)" />;
  }

  return <Redirect href="/(guest)" />;
}
