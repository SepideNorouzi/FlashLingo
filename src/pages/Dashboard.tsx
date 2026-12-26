import { useFlashcards } from "../hooks/useCards";
import { useAuthStore } from "../store/authStore";
import Header from "../layout/Header";
import Main from "../layout/Main";
import Projects from "../layout/Projects";
import Loading from "../components/Loading";
import LearningInsights from "../components/dashboard/LearningInsights";
import { useLearningAnalytics } from "../hooks/useLearningAnalytics";

export default function Dashboard() {
  const {
    totalCards,
    reviewCards,
    mistakeCards,
    isLoading,
    isError,
  } = useFlashcards();

  const user = useAuthStore((state) => state.user);
  const analytics = useLearningAnalytics();

  if (isLoading) return <Loading />;

  if (isError) {
    return (
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <h1 className="text-xl font-bold text-[var(--text)]">
          Your flashcards couldn't be loaded
        </h1>
        <p className="mt-2 text-sm text-[var(--text-light)]">
          Check your connection, then refresh the page.
        </p>
      </div>
    );
  }

  return (
    <>
      <Header
        username={user?.user_metadata?.username ?? "Learner"}
        reviewCards={reviewCards}
        totalCards={totalCards}
        currentStreak={analytics.currentStreak}
      />

      <Main
        totalCards={totalCards}
        mistakeCards={mistakeCards}
        reviewCards={reviewCards}
      />

      <LearningInsights analytics={analytics} />

      <Projects />
    </>
  );
}
