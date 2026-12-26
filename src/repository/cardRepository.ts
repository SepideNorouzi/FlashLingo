// src/repository/cardRepository.ts
import { useModeStore } from "../store/modeStore";
import { demoCardRepo } from "./flashCard/demoCardRepo";
import { adminCardRepo } from "./flashCard/adminCardRepo";
import type { FlashcardFilters } from "../types/cardFilter";

export const cardRepository = {
  useCards(filters: FlashcardFilters = {}) {
    const mode = useModeStore((state) => state.mode);
    const demoCards = demoCardRepo.useCards(filters);
    const adminCards = adminCardRepo.useCards(filters, mode === "admin");

    return mode === "demo" ? demoCards : adminCards;
  },

  useCreateCard() {
    const mode = useModeStore((s) => s.mode);
    const demoMutation = demoCardRepo.useCreateCard();
    const adminMutation = adminCardRepo.useCreateCard();

    return mode === "demo" ? demoMutation : adminMutation;
  },

  useUpdateCard() {
    const mode = useModeStore((s) => s.mode);
    const demoMutation = demoCardRepo.useUpdateCard();
    const adminMutation = adminCardRepo.useUpdateCard();

    return mode === "demo" ? demoMutation : adminMutation;
  },
};
