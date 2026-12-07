import type { VocabularyWord } from "@/types/word";

/**
 * Exemplos locais usados apenas como fallback caso o BFF esteja indisponível.
 */
export const SAMPLE_WORDS: VocabularyWord[] = [
  {
    word: "Resilient",
    description:
      "Capaz de se recuperar rapidamente de dificuldades ou falhas; muito usado em engenharia de software para sistemas tolerantes a falhas.",
    useCase: "Our cloud architecture is resilient enough to handle traffic spikes without downtime.",
  },
  {
    word: "Trade-off",
    description:
      "Situação de escolha em que você abre mão de uma vantagem para ganhar outra característica importante.",
    useCase: "Choosing eventual consistency over strong consistency was a deliberate performance trade-off.",
  },
  {
    word: "Seamless",
    description:
      "Algo contínuo, fluido e sem atritos perceptíveis na experiência do usuário ou integração entre sistemas.",
    useCase: "The new checkout flow provides a seamless experience across mobile and desktop.",
  },
  {
    word: "Scalable",
    description:
      "Capacidade de um sistema, processo ou produto crescer e atender mais demanda mantendo desempenho e estabilidade.",
    useCase: "We refactored the API to make the word recommendation service more scalable.",
  },
];
