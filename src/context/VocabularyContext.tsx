import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { SAMPLE_WORDS } from "@/data/sampleWords";
import { wordService } from "@/services/wordService";
import type { VocabularyWord } from "@/types/word";

type VocabularyContextValue = {
  words: VocabularyWord[];
  loading: boolean;
  error: string | null;
  isDemoData: boolean;
  refreshWords: () => Promise<void>;
  findWord: (wordSlug: string) => VocabularyWord | undefined;
};

const VocabularyContext = createContext<VocabularyContextValue | null>(null);

/**
 * Compartilha as palavras carregadas do BFF entre a lista e a tela de detalhes.
 */
export function VocabularyProvider({ children }: { children: ReactNode }) {
  const [words, setWords] = useState<VocabularyWord[]>(SAMPLE_WORDS);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemoData, setIsDemoData] = useState<boolean>(true);
  const activeControllerRef = useRef<AbortController | null>(null);

  const refreshWords = useCallback(async () => {
    activeControllerRef.current?.abort();
    const controller = new AbortController();
    activeControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const remoteWords = await wordService.list(controller.signal);
      if (controller.signal.aborted) return;
      setWords(remoteWords);
      setIsDemoData(false);
    } catch (err) {
      if (controller.signal.aborted) return;
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Não foi possível carregar as palavras do BFF.";
      setError(message);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void refreshWords();
    return () => {
      activeControllerRef.current?.abort();
    };
  }, [refreshWords]);

  const findWord = useCallback(
    (wordSlug: string) => {
      let decoded = wordSlug;
      try {
        decoded = decodeURIComponent(wordSlug);
      } catch {
        decoded = wordSlug;
      }
      const normalized = decoded.trim().toLowerCase();
      return words.find((item) => item.word.trim().toLowerCase() === normalized);
    },
    [words],
  );

  const value = useMemo(
    () => ({
      words,
      loading,
      error,
      isDemoData,
      refreshWords,
      findWord,
    }),
    [words, loading, error, isDemoData, refreshWords, findWord],
  );

  return <VocabularyContext.Provider value={value}>{children}</VocabularyContext.Provider>;
}

/**
 * Hook de acesso ao estado global de vocabulário.
 */
export function useVocabulary(): VocabularyContextValue {
  const ctx = useContext(VocabularyContext);
  if (!ctx) {
    throw new Error("useVocabulary deve ser usado dentro de VocabularyProvider.");
  }
  return ctx;
}
