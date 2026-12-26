import { useMemo } from "react";
import { useAnalyticsStore, type LearningEvent } from "../store/analyticsStore";
import { useModeStore } from "../store/modeStore";
import { useAuthStore } from "../store/authStore";

export interface DailyProgress {
  date: string;
  accuracy: number;
  attempts: number;
}

function toLocalDateKey(value: Date | string) {
  const date = typeof value === "string" ? new Date(value) : value;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateFromOffset(daysAgo: number, hour = 12) {
  const date = new Date();
  date.setHours(hour, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  return date;
}

function createDemoEvents(): LearningEvent[] {
  const activity = [
    [0, 5, 4],
    [1, 4, 3],
    [2, 6, 5],
    [4, 3, 2],
    [5, 5, 4],
    [8, 4, 3],
    [9, 6, 4],
    [12, 3, 3],
    [15, 5, 4],
    [18, 4, 2],
    [21, 6, 5],
    [22, 3, 2],
    [27, 5, 4],
    [31, 4, 3],
    [35, 6, 4],
    [42, 4, 4],
    [48, 5, 3],
    [55, 3, 2],
    [62, 6, 5],
    [69, 4, 3],
    [76, 5, 4],
  ] as const;

  return activity.flatMap(([daysAgo, attempts, correct]) => {
    const date = dateFromOffset(daysAgo);
    const answers: LearningEvent[] = Array.from({ length: attempts }, (_, index) => ({
      id: `demo-answer-${daysAgo}-${index}`,
      type: "answer",
      timestamp: new Date(date.getTime() + index * 60_000).toISOString(),
      correct: index < correct,
      scope: "demo",
    }));

    if (daysAgo % 3 === 0) {
      answers.push({
        id: `demo-card-${daysAgo}`,
        type: "card-added",
        timestamp: new Date(date.getTime() + 8 * 60_000).toISOString(),
        scope: "demo",
      });
    }
    return answers;
  });
}

const demoEvents = createDemoEvents();

function calculateStreak(activeDays: Set<string>) {
  if (!activeDays.size) return 0;

  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  if (!activeDays.has(toLocalDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);

  let streak = 0;
  while (activeDays.has(toLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function useLearningAnalytics() {
  const storedEvents = useAnalyticsStore((state) => state.events);
  const mode = useModeStore((state) => state.mode);
  const userId = useAuthStore((state) => state.user?.id);

  return useMemo(() => {
    const scope = mode === "admin" ? `user:${userId ?? "anonymous"}` : "demo";
    const scopedEvents = storedEvents.filter((event) => event.scope === scope);
    const events = mode === "demo" ? [...demoEvents, ...scopedEvents] : scopedEvents;
    const activityByDate: Record<string, number> = {};
    const answersByDate = new Map<string, { correct: number; attempts: number }>();

    for (const event of events) {
      const date = toLocalDateKey(event.timestamp);
      activityByDate[date] = (activityByDate[date] ?? 0) + 1;

      if (event.type === "answer") {
        const current = answersByDate.get(date) ?? { correct: 0, attempts: 0 };
        current.attempts += 1;
        if (event.correct) current.correct += 1;
        answersByDate.set(date, current);
      }
    }

    const progress = [...answersByDate.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-7)
      .map<DailyProgress>(([date, result]) => ({
        date,
        attempts: result.attempts,
        accuracy: Math.round((result.correct / result.attempts) * 100),
      }));

    const recentAttempts = progress.reduce((sum, day) => sum + day.attempts, 0);
    const weightedAccuracy = recentAttempts
      ? Math.round(
          progress.reduce((sum, day) => sum + day.accuracy * day.attempts, 0) /
            recentAttempts,
        )
      : 0;

    return {
      activityByDate,
      currentStreak: calculateStreak(new Set(Object.keys(activityByDate))),
      activeDays: Object.keys(activityByDate).length,
      progress,
      recentAccuracy: weightedAccuracy,
      recentAttempts,
    };
  }, [mode, storedEvents, userId]);
}

export type LearningAnalytics = ReturnType<typeof useLearningAnalytics>;
