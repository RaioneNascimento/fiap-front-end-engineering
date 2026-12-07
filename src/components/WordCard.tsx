import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { VocabularyWord } from "@/types/word";

type WordCardProps = {
  item: VocabularyWord;
};

/**
 * Card clicável que exibe um resumo da palavra e navega para os detalhes.
 */
export function WordCard({ item }: WordCardProps) {
  return (
    <Link
      href={{
        pathname: "/words/[word]",
        params: { word: encodeURIComponent(item.word) },
      }}
      asChild
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Abrir detalhes da palavra ${item.word}`}
        className="mb-3 flex-row items-center rounded-2xl border border-fiap-mist bg-white p-5 active:opacity-80"
      >
        <View className="mr-4 h-12 w-12 items-center justify-center rounded-xl bg-red-50">
          <Text className="text-lg font-extrabold uppercase text-fiap-red">
            {item.word.charAt(0)}
          </Text>
        </View>

        <View className="flex-1 pr-2">
          <Text className="text-xs font-semibold uppercase tracking-wider text-fiap-red">
            Vocabulário
          </Text>
          <Text className="mt-0.5 text-lg font-bold text-fiap-navy">{item.word}</Text>
          <Text numberOfLines={2} className="mt-1 text-sm leading-5 text-slate-500">
            {item.description}
          </Text>
          <View className="mt-2.5 rounded-lg bg-fiap-paper px-3 py-2">
            <Text numberOfLines={1} className="text-xs italic text-slate-600">
              “{item.useCase}”
            </Text>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
      </Pressable>
    </Link>
  );
}
