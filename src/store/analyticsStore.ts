import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createId } from "../lib/id";
import { useAuthStore } from "./authStore";
import { useModeStore } from "./modeStore";

export type LearningEventType = "card-added" | "answer";

export interface LearningEvent {
  id: string;
  type: LearningEventType;
  timestamp: string;
  correct?: boolean;
  scope: string;
}

interface AnalyticsStore {
  events: LearningEvent[];
  recordCardAdded: () => void;
  recordAnswer: (correct: boolean) => void;
  resetAnalytics: () => void;
}

const MAX_EVENTS = 1_500;

export function getAnalyticsScope() {
  const mode = useModeStore.getState().mode;
  const userId = useAuthStore.getState().user?.id;
  return mode === "admin" ? `user:${userId ?? "anonymous"}` : "demo";
}

function appendEvent(events: LearningEvent[], event: LearningEvent) {
  return [...events, event].slice(-MAX_EVENTS);
}

export const useAnalyticsStore = create<AnalyticsStore>()(
  persist(
    (set) => ({
      events: [],
      recordCardAdded: () =>
        set((state) => ({
          events: appendEvent(state.events, {
            id: createId(),
            type: "card-added",
            timestamp: new Date().toISOString(),
            scope: getAnalyticsScope(),
          }),
        })),
      recordAnswer: (correct) =>
        set((state) => ({
          events: appendEvent(state.events, {
            id: createId(),
            type: "answer",
            timestamp: new Date().toISOString(),
            correct,
            scope: getAnalyticsScope(),
          }),
        })),
      resetAnalytics: () =>
        set((state) => {
          const scope = getAnalyticsScope();
          return { events: state.events.filter((event) => event.scope !== scope) };
        }),
    }),
    { name: "flashlingo:learning-analytics" },
  ),
);
