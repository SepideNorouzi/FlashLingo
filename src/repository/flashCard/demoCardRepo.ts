import { useMemo } from "react";
import { useMutation } from "@tanstack/react-query";
import { useCardStore } from "../../store/demoCardStore";
import type { FlashCard } from "../../types/flashcard";
import type { FlashcardFilters } from "../../types/cardFilter";
import { shuffled } from "../../lib/collections";
import { createId } from "../../lib/id";

function filterCards(
  cards: FlashCard[],
  projectId?: string,
  mistakeOnly = false,
  random = false,
) {
  let result = cards;
  if (projectId) {
    result = result.filter((card) => card.projectId === projectId);
  }
  if (mistakeOnly) {
    result = result.filter((card) => card.mistake);
  }
  return random ? shuffled(result) : result;
}

export const demoCardRepo = {
  useCards(filters: FlashcardFilters = {}) {
    const storedCards = useCardStore((state) => state.cards);
    const cards = useMemo(
      () =>
        filterCards(
          storedCards,
          filters.projectId,
          filters.mistakeOnly,
          filters.random,
        ),
      [
        storedCards,
        filters.projectId,
        filters.mistakeOnly,
        filters.random,
      ],
    );

    // Same shape as adminCardRepo.useCards so the caller doesn't need to
    // know which mode it's in. Demo is Zustand — never actually "loading".
    return { data: cards, isLoading: false, isError: false, error: null };
  },

  useCreateCard() {
    return useMutation({
      mutationFn: async (card: Omit<FlashCard, "id" | "createdAt">) => {
        const newCard: FlashCard = {
          ...card,
          id: createId(),
          createdAt: new Date().toISOString(),
        };
        useCardStore.getState().addCard(newCard);
        return newCard;
      },
    });
  },

  useUpdateCard() {
    return useMutation({
      mutationFn: async ({
        id,
        changes,
      }: {
        id: string;
        changes: Partial<FlashCard>;
      }) => {
        useCardStore.getState().updateCard(id, changes);
      },
    });
  },

};
