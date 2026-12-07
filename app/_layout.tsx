import "../global.css";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { VocabularyProvider } from "@/context/VocabularyContext";

function HeaderBackButton({ tintColor, canGoBack }: { tintColor?: string; canGoBack?: boolean }) {
  const router = useRouter();
  const color = tintColor ?? "#071426";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Voltar"
      hitSlop={8}
      onPress={() => {
        if (canGoBack) {
          router.back();
        } else {
          router.replace("/(tabs)/words");
        }
      }}
      style={{ flexDirection: "row", alignItems: "center", paddingRight: 8 }}
    >
      <Ionicons name="chevron-back" size={20} color={color} />
      <Text style={{ color, fontSize: 16, fontWeight: "700", marginLeft: 2 }}>
        Voltar
      </Text>
    </Pressable>
  );
}

export default function RootLayout() {
  return (
    <VocabularyProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          headerBackTitle: "Voltar",
          headerTintColor: "#071426",
          headerTitleStyle: { fontFamily: "Poppins_600SemiBold" },
          contentStyle: { backgroundColor: "#F7F8FA" },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ title: "Voltar" }} />
        <Stack.Screen
          name="words/[word]"
          options={{
            headerShown: true,
            title: "Detalhes",
            headerTintColor: "#071426",
            headerStyle: { backgroundColor: "#F7F8FA" },
            headerLeft: ({ tintColor, canGoBack }) => (
              <HeaderBackButton tintColor={tintColor} canGoBack={canGoBack} />
            ),
          }}
        />
      </Stack>
    </VocabularyProvider>
  );
}
