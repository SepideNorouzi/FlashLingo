import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { flashcardService } from "../../services/FlashCard";
import type { FlashCard } from "../../types/flashcard";
import type { FlashcardFilters } from "../../types/cardFilter";

const FLASHCARDS_KEY = ["flashcards"];

export const adminCardRepo = {
  useCards(filters: FlashcardFilters = {}, enabled = true) {
    const query = useQuery({
      queryKey: [
        ...FLASHCARDS_KEY,
        filters.projectId ?? null,
        filters.mistakeOnly ?? false,
        filters.random ?? false,
      ],
      queryFn: () => flashcardService.getCards(filters),
      enabled,
    });

    return {
      data: query.data ?? [],
      isLoading: query.isLoading,
      isError: query.isError,
      error: query.error,
    };
  },

  useCreateCard() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: flashcardService.create,
      onSuccess: () =>
        queryClient.invalidateQueries({ queryKey: FLASHCARDS_KEY }),
    });
  },

  useUpdateCard() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: ({
        id,
        changes,
      }: {
        id: string;
        changes: Partial<FlashCard>;
      }) => flashcardService.update(id, changes),
      onSuccess: () =>
        queryClient.invalidateQueries({ queryKey: FLASHCARDS_KEY }),
    });
  },

};
