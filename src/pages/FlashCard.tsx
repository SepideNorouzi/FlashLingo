import { useState } from "react";
import { useSearchParams } from "react-router";

import { useFlashcards } from "../hooks/useCards";
import { useProjects } from "../hooks/useProjects";

import CardHeader from "../components/flashCard/CardHeader";
import CardViewer from "../components/flashCard/CardViewer";
import SessionComplete from "../components/flashCard/SessionComplete";
import { useCardSession } from "../hooks/useCardsSession";
import NoFlashcards from "../components/flashCard/NoFlashcards";
import Loading from "../components/Loading"; // same one ProtectedRoutes uses
import type { FlashCard } from "../types/flashcard";

interface FlashcardSessionProps {
  initialCards: FlashCard[];
  projectName: string;
}

function FlashcardSession({
  initialCards,
  projectName,
}: FlashcardSessionProps) {
  const [cards] = useState(initialCards);
  const {
    currentCard,
    currentIndex,
    isFinished,
    correctCount,
    wrongCount,
    onCorrect,
    onWrong,
    isUpdating,
  } = useCardSession(cards);

  if (!cards.length) return <NoFlashcards />;

  if (isFinished || !currentCard) {
    return <SessionComplete correct={correctCount} wrong={wrongCount} />;
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-6xl flex-col px-4 py-5 sm:px-6 md:px-10">
      <CardHeader current={currentIndex + 1} total={cards.length} />
      <div className="flex flex-1 items-center justify-center py-4">
        <CardViewer
          card={currentCard}
          onCorrect={onCorrect}
          onWrong={onWrong}
          projectName={projectName}
          disabled={isUpdating}
        />
      </div>
    </main>
  );
}

function FlashcardPage() {
  const [searchParams] = useSearchParams();

  const projectId = searchParams.get("projectId") ?? undefined;
  const mode = searchParams.get("mode") ?? undefined;

  const { cards, isLoading, isError } = useFlashcards({
    projectId,
    mistakeOnly: mode === "mistakes",
  });

  const { getProject } = useProjects();
  const project = projectId ? getProject(projectId) : undefined;

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <main className="flex min-h-dvh items-center justify-center p-6 text-center">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text)]">
            We couldn't load these flashcards
          </h1>
          <p className="mt-2 text-[var(--text-light)]">
            Check your connection and refresh the page to try again.
          </p>
        </div>
      </main>
    );
  }

  return (
    <FlashcardSession
      key={`${projectId ?? "all"}:${mode ?? "all"}`}
      initialCards={cards}
      projectName={project?.name ?? "Mixed Review"}
    />
  );
}

export default FlashcardPage;
