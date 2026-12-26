import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockFlashcards } from "../data/mockCards";
import { type FlashCard } from "../types/flashcard";

interface CardStore {
  cards: FlashCard[];

  addCard: (card: FlashCard) => void;

  updateCard: (id: string, changes: Partial<FlashCard>) => void;

  deleteCardsByProject: (projectId: string) => void;

  resetCards: () => void;
}

export const useCardStore = create<CardStore>()(
  persist(
    (set) => ({
      cards: mockFlashcards.map((card) => ({ ...card })),

      addCard: (card) =>
        set((state) => ({
          cards: [...state.cards, card],
        })),

      updateCard: (id, changes) =>
        set((state) => ({
          cards: state.cards.map((card) =>
            card.id === id ? { ...card, ...changes } : card,
          ),
        })),

      deleteCardsByProject: (projectId) =>
        set((state) => ({
          cards: state.cards.filter((card) => card.projectId !== projectId),
        })),

      resetCards: () =>
        set({
          cards: mockFlashcards.map((card) => ({ ...card })),
        }),
    }),
    { name: "flashlingo:demo-cards" },
  ),
);
