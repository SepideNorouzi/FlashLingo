import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import BaseModal from "./BaseModal";
import type { ModalProps } from "../../types/modal";
import { useProjects } from "../../hooks/useProjects";
import { useFlashcards } from "../../hooks/useCards";

function SearchModal({ onClose, ...props }: ModalProps) {
  const [query, setQuery] = useState("");

  const navigate = useNavigate();

  const { projects } = useProjects();
  const { cards } = useFlashcards();

  const hasQuery = query.trim().length > 0;

  const filteredProjects = useMemo(() => {
    const value = query.trim().toLowerCase();

    if (!value) return [];

    return projects.filter((project) =>
      project.name.toLowerCase().includes(value),
    );
  }, [projects, query]);

  const filteredCards = useMemo(() => {
    const value = query.trim().toLocaleLowerCase();
    if (!value) return [];

    return cards.filter(
      (card) =>
        card.word.toLocaleLowerCase().includes(value) ||
        card.meaning.toLocaleLowerCase().includes(value),
    );
  }, [cards, query]);

  const closeModal = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  function openProject(projectId: string) {
    navigate(`/flashcards?projectId=${projectId}`);
    closeModal();
  }

  return (
    <BaseModal {...props} onClose={closeModal} title="Search">
      <div className="space-y-5">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or flashcards..."
          aria-label="Search projects or flashcards"
          className="
            w-full
            rounded-xl
            border
            p-3
            outline-none
            transition
            focus:ring-2
          "
          style={{
            borderColor: "var(--border)",
            background: "var(--surface)",
          }}
        />

        {!hasQuery && (
          <p
            className="py-8 text-center text-sm"
            style={{ color: "var(--text-light)" }}
          >
            Start typing a project, word, or meaning.
          </p>
        )}

        {hasQuery && (
          <div className="max-h-72 space-y-2 overflow-y-auto">
            {filteredProjects.length === 0 && filteredCards.length === 0 ? (
              <p
                className="py-6 text-center text-sm"
                style={{ color: "var(--text-light)" }}
              >
                No matching projects or flashcards.
              </p>
            ) : (
              <>
                {filteredProjects.map((project) => (
                  <button
                    key={`project-${project.id}`}
                    type="button"
                    onClick={() => openProject(project.id)}
                    className="
                    w-full
                    rounded-xl
                    border
                    p-4
                    text-left
                    transition
                    hover:-translate-y-0.5
                  "
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--surface-soft)",
                    }}
                  >
                    <h3
                      className="font-semibold"
                      style={{ color: "var(--text)" }}
                    >
                      {project.name}
                    </h3>

                    <p
                      className="mt-1 text-sm"
                      style={{ color: "var(--text-light)" }}
                    >
                      Open study session →
                    </p>
                  </button>
                ))}
                {filteredCards.map((card) => (
                  <button
                    type="button"
                    key={`card-${card.id}`}
                    onClick={() => openProject(card.projectId)}
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-4 text-left transition hover:-translate-y-0.5"
                  >
                    <h3 className="font-semibold text-[var(--text)]">
                      {card.word}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-light)]">
                      {card.meaning} · Study this deck →
                    </p>
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </div>
    </BaseModal>
  );
}

export default SearchModal;
