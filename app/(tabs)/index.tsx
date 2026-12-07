import { Link } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { BrandHeader } from "@/components/BrandHeader";
import { useVocabulary } from "@/context/VocabularyContext";

export default function HomeScreen() {
  const { words, loading, isDemoData } = useVocabulary();
  const featuredWord = words[0];

  return (
    <SafeAreaView className="flex-1 bg-fiap-paper" edges={["top"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 24, paddingBottom: 36 }}
      >
        <View className="w-full max-w-3xl self-center">
          <View className="mb-10">
            <BrandHeader badge={loading ? "Sincronizando..." : isDemoData ? "Modo demo" : "BFF ativo"} />
          </View>

          <Text className="mb-2 text-sm font-medium text-slate-500">
            Estudo diário de inglês
          </Text>
          <Text className="max-w-md text-4xl font-extrabold leading-tight tracking-tight text-fiap-navy">
            Expanda seu vocabulário uma palavra por vez.
          </Text>

          <View className="mt-8 overflow-hidden rounded-3xl bg-fiap-navy p-6">
            <View className="mb-8 h-1 w-12 rounded-full bg-fiap-red" />
            <Text className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-200">
              Conectado ao BFF OpenAI
            </Text>
            <Text className="mb-6 max-w-md text-2xl font-bold leading-8 text-white">
              Descubra palavras em inglês, significados e exemplos reais de uso.
            </Text>

            <Link href="/(tabs)/words" asChild>
              <Pressable
                accessibilityRole="button"
                className="self-start rounded-full bg-fiap-blue px-5 py-3 active:opacity-85"
              >
                <Text className="text-sm font-bold text-white">Explorar vocabulário</Text>
              </Pressable>
            </Link>

            <View className="pointer-events-none absolute bottom-5 right-5 opacity-20">
              <Ionicons name="language-outline" size={72} color="white" />
            </View>
          </View>

          {featuredWord ? (
            <>
              <View className="mb-4 mt-10 flex-row items-end justify-between">
                <Text className="text-xl font-bold text-fiap-navy">Palavra em destaque</Text>
                <Text className="text-sm text-slate-500">{words.length} disponíveis</Text>
              </View>

              <Link
                href={{
                  pathname: "/words/[word]",
                  params: { word: encodeURIComponent(featuredWord.word) },
                }}
                asChild
              >
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Ver detalhes de ${featuredWord.word}`}
                  className="flex-row items-center rounded-2xl border border-fiap-mist bg-white p-5 active:opacity-80"
                >
                  <View className="mr-4 h-12 w-12 items-center justify-center rounded-xl bg-red-50">
                    <Ionicons name="sparkles-outline" size={22} color="#ED1C24" />
                  </View>
                  <View className="flex-1 pr-2">
                    <Text className="text-base font-bold text-fiap-navy">
                      {featuredWord.word}
                    </Text>
                    <Text numberOfLines={2} className="mt-1 text-sm leading-5 text-slate-500">
                      {featuredWord.description}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
                </Pressable>
              </Link>
            </>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
