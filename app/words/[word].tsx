import { Link, useLocalSearchParams } from "expo-router";
import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useVocabulary } from "@/context/VocabularyContext";

function speakWordOnWeb(word: string) {
  if (Platform.OS !== "web" || typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

export default function WordDetailsScreen() {
  const params = useLocalSearchParams<{ word?: string | string[] }>();
  const rawWord = Array.isArray(params.word) ? params.word[0] : params.word;
  const { findWord } = useVocabulary();
  const entry = rawWord ? findWord(rawWord) : undefined;

  const canSpeakOnWeb =
    Platform.OS === "web" && typeof window !== "undefined" && "speechSynthesis" in window;

  if (!entry) {
    return (
      <SafeAreaView className="flex-1 bg-fiap-paper" edges={["bottom"]}>
        <View className="w-full max-w-3xl self-center p-6">
          <View className="mb-6 h-1 w-12 rounded-full bg-fiap-red" />
          <Text className="text-2xl font-extrabold text-fiap-navy">
            Palavra não encontrada
          </Text>
          <Text className="mt-2 text-base leading-6 text-slate-500">
            Volte para a lista de vocabulário para escolher ou gerar novas palavras.
          </Text>
          <Link href="/(tabs)/words" asChild>
            <Pressable
              accessibilityRole="button"
              className="mt-6 self-start rounded-full bg-fiap-navy px-5 py-3 active:opacity-85"
            >
              <Text className="text-sm font-bold text-white">Ir para Vocabulário</Text>
            </Pressable>
          </Link>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-fiap-paper" edges={["bottom"]}>
      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 36 }}>
        <View className="w-full max-w-3xl self-center">
          <View className="mb-6 h-1 w-12 rounded-full bg-fiap-red" />

          <View className="flex-row flex-wrap items-center justify-between gap-3">
            <View className="flex-1">
              <Text className="text-xs font-bold uppercase tracking-widest text-fiap-red">
                Vocabulário • Inglês
              </Text>
              <Text className="mt-2 text-4xl font-extrabold tracking-tight text-fiap-navy">
                {entry.word}
              </Text>
            </View>

            {canSpeakOnWeb ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Ouvir pronúncia de ${entry.word}`}
                onPress={() => speakWordOnWeb(entry.word)}
                className="flex-row items-center gap-2 rounded-full border border-fiap-mist bg-white px-4 py-2.5 active:opacity-80"
              >
                <Ionicons name="volume-high-outline" size={18} color="#3D7BFF" />
                <Text className="text-xs font-bold text-fiap-navy">Ouvir</Text>
              </Pressable>
            ) : null}
          </View>

          <View className="mt-8 rounded-2xl border border-fiap-mist bg-white p-6">
            <View className="mb-3 flex-row items-center gap-2">
              <Ionicons name="book-outline" size={18} color="#ED1C24" />
              <Text className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Explicação
              </Text>
            </View>
            <Text className="text-base leading-7 text-fiap-navy">{entry.description}</Text>
          </View>

          <View className="mt-4 rounded-2xl bg-fiap-navy p-6">
            <View className="mb-3 flex-row items-center gap-2">
              <Ionicons name="chatbubble-ellipses-outline" size={18} color="#3D7BFF" />
              <Text className="text-xs font-bold uppercase tracking-wider text-blue-200">
                Caso de uso
              </Text>
            </View>
            <Text className="text-lg font-medium leading-7 text-white">“{entry.useCase}”</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
