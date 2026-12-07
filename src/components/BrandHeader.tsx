import { Text, View } from "react-native";

type BrandHeaderProps = {
  badge?: string;
};

/**
 * Cabeçalho compartilhado com a identidade visual da FIAP.
 */
export function BrandHeader({ badge }: BrandHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-2.5">
        <View className="h-7 w-1.5 rounded-full bg-fiap-red" />
        <Text className="text-lg font-extrabold tracking-tight text-fiap-navy">FIAP</Text>
        <Text className="text-sm font-semibold text-slate-400">English BFF</Text>
      </View>

      {badge ? (
        <View className="rounded-full border border-fiap-mist bg-white px-3 py-1">
          <Text className="text-xs font-semibold text-slate-600">{badge}</Text>
        </View>
      ) : null}
    </View>
  );
}
