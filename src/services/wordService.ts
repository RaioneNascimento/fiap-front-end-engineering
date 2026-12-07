import { api, ASK_ENDPOINT } from "@/services/api";
import type { VocabularyWord } from "@/types/word";

function isValidWord(item: unknown): item is VocabularyWord {
  if (!item || typeof item !== "object") return false;
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.word === "string" &&
    candidate.word.trim().length > 0 &&
    typeof candidate.description === "string" &&
    candidate.description.trim().length > 0 &&
    typeof candidate.useCase === "string" &&
    candidate.useCase.trim().length > 0
  );
}

function normalizeWord(item: VocabularyWord): VocabularyWord {
  return {
    word: item.word.trim(),
    description: item.description.trim(),
    useCase: item.useCase.trim(),
  };
}

/**
 * Busca a lista de palavras em inglês gerada pelo BFF.
 */
export const wordService = {
  async list(signal?: AbortSignal): Promise<VocabularyWord[]> {
    const { data } = await api.get<unknown>(ASK_ENDPOINT, { signal });
    const rawList = Array.isArray(data)
      ? data
      : data && typeof data === "object" && Array.isArray((data as { words?: unknown }).words)
        ? (data as { words: unknown[] }).words
        : [];

    const validWords = rawList.filter(isValidWord).map(normalizeWord);

    if (!validWords.length) {
      throw new Error("A API retornou uma lista vazia ou em formato inesperado.");
    }

    return validWords;
  },
};
