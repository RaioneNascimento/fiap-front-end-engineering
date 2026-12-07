import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { BrandHeader } from "@/components/BrandHeader";
import { WordCard } from "@/components/WordCard";
import { useVocabulary } from "@/context/VocabularyContext";

export default function WordsScreen() {
  const { words, loading, error, isDemoData, refreshWords } = useVocabulary();
  const [search, setSearch] = useState("");

  const filteredWords = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return words;
    return words.filter(
      (item) =>
        item.word.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.useCase.toLowerCase().includes(term),
    );
  }, [words, search]);

  return (
    <SafeAreaView className="flex-1 bg-fiap-paper" edges={["top"]}>
      <FlatList
        data={filteredWords}
        keyExtractor={(item, index) => `${item.word}-${index}`}
        contentContainerStyle={{ padding: 24, paddingBottom: 36 }}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => {
              void refreshWords();
            }}
            tintColor="#ED1C24"
          />
        }
        ListHeaderComponent={
          <View className="mb-6 w-full max-w-3xl self-center">
            <View className="mb-8">
              <BrandHeader badge={isDemoData ? "Exemplo local" : "Live BFF"} />
            </View>

            <View className="flex-row flex-wrap items-center justify-between gap-3">
              <View className="flex-1">
                <Text className="text-3xl font-extrabold tracking-tight text-fiap-navy">
                  Vocabulário
                </Text>
                <Text className="mt-1 text-base leading-6 text-slate-500">
                  Palavras, explicações e casos de uso para praticar inglês.
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Buscar novas palavras na API"
                disabled={loading}
                onPress={() => {
                  void refreshWords();
                }}
                className="flex-row items-center gap-2 rounded-full bg-fiap-navy px-4 py-2.5 active:opacity-85 disabled:opacity-60"
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#FFFFFF" />
                ) : (
                  <Ionicons name="refresh-outline" size={16} color="#FFFFFF" />
                )}
                <Text className="text-xs font-bold text-white">
                  {loading ? "Gerando..." : "Novas palavras"}
                </Text>
              </Pressable>
            </View>

            <View className="mt-5 flex-row items-center rounded-2xl border border-fiap-mist bg-white px-4 py-3">
              <Ionicons name="search-outline" size={18} color="#94A3B8" />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Filtrar por palavra, explicação ou exemplo..."
                placeholderTextColor="#94A3B8"
                className="ml-3 flex-1 text-sm text-fiap-navy"
                accessibilityLabel="Filtrar palavras"
              />
              {search.length > 0 ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Limpar busca"
                  onPress={() => setSearch("")}
                >
                  <Ionicons name="close-circle" size={18} color="#94A3B8" />
                </Pressable>
              ) : null}
            </View>

            {loading ? (
              <View className="mt-4 flex-row items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3">
                <ActivityIndicator size="small" color="#3D7BFF" />
                <Text className="flex-1 text-xs leading-5 text-slate-600">
                  Consultando o BFF de vocabulário (o primeiro acesso no Render pode levar alguns segundos).
                </Text>
              </View>
            ) : null}

            {error ? (
              <View className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4">
                <Text className="text-sm font-bold text-fiap-red">
                  Não foi possível atualizar pelo BFF
                </Text>
                <Text className="mt-1 text-xs leading-5 text-slate-600">
                  {error} Exibindo exemplos locais para você continuar estudando.
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    void refreshWords();
                  }}
                  className="mt-3 self-start rounded-full bg-fiap-red px-4 py-2 active:opacity-85"
                >
                  <Text className="text-xs font-bold text-white">Tentar novamente</Text>
                </Pressable>
              </View>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <View className="w-full max-w-3xl self-center">
            <WordCard item={item} />
          </View>
        )}
        ListEmptyComponent={
          <View className="w-full max-w-3xl self-center rounded-2xl border border-fiap-mist bg-white p-6">
            <Text className="text-base font-bold text-fiap-navy">
              Nenhuma palavra encontrada
            </Text>
            <Text className="mt-1 text-sm text-slate-500">
              Tente limpar o filtro de busca ou gerar um novo conjunto de palavras.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
