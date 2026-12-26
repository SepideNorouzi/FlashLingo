import BaseModal from "./BaseModal";
import type { ModalProps } from "../../types/modal";
import { useState } from "react";
import { useProjects } from "../../hooks/useProjects";
import { cardRepository } from "../../repository/cardRepository";
import { toast } from "sonner";
import { useAnalyticsStore } from "../../store/analyticsStore";

function AddCardModal(props: ModalProps) {
  const [word, setWord] = useState("");
  const [pronunciation, setPronunciation] = useState("");
  const [meaning, setMeaning] = useState("");
  const [projectId, setProjectId] = useState("");

  const { projects, isLoading, isError } = useProjects();

  const createCard = cardRepository.useCreateCard();

  const resetForm = () => {
    setWord("");
    setPronunciation("");
    setMeaning("");
    setProjectId("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!word.trim() || !meaning.trim() || !projectId) return;

    createCard.mutate(
      {
        word: word.trim(),
        pronunciation: pronunciation.trim(),
        meaning: meaning.trim(),
        projectId,
        learned: false,
        mistake: false,
      },
      {
        onSuccess: () => {
          useAnalyticsStore.getState().recordCardAdded();
          resetForm();
          toast.success("Flashcard added.");
          props.onClose();
        },
        onError: () => toast.error("We couldn't add that flashcard."),
      },
    );
  };
  return (
    <BaseModal {...props} title="Add Flashcard">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Project */}

        <div className="space-y-2">
          <label
            htmlFor="card-project"
            className="input-label"
            style={{ color: "var(--text)" }}
          >
            Project
          </label>

          <select
            id="card-project"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="
          w-full
          rounded-2xl
          border
          px-4
          py-3
          outline-none
          transition-all
          duration-200
          focus:ring-2
        "
            style={{
              background: "var(--surface-soft)",
              borderColor: "var(--border)",
            }}
          >
            <option value="">
              {isLoading
                ? "Loading projects..."
                : projects.length
                  ? "Choose a project..."
                  : "Create a project first"}
            </option>

            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
          {isError && (
            <p role="alert" className="text-sm text-red-600">
              Projects couldn't be loaded. Please try again.
            </p>
          )}
        </div>

        {/* Word */}

        <div>
          <label htmlFor="card-word" className="input-label">
            Word
          </label>

          <input
            id="card-word"
            value={word}
            onChange={(e) => setWord(e.target.value)}
            placeholder="es. buongiorno"
            className="input-field"
          />
        </div>

        {/* Pronunciation */}

        <div>
          <label htmlFor="card-pronunciation" className="input-label">
            Pronunciation
          </label>

          <input
            id="card-pronunciation"
            value={pronunciation}
            onChange={(e) => setPronunciation(e.target.value)}
            placeholder="Optional"
            className="input-field"
          />
        </div>

        {/* Meaning */}

        <div>
          <label htmlFor="card-meaning" className="input-label">
            Meaning
          </label>

          <textarea
            id="card-meaning"
            rows={2}
            value={meaning}
            onChange={(e) => setMeaning(e.target.value)}
            placeholder="English meaning..."
            className="input-field resize-none"
          />
        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              resetForm();
              props.onClose();
            }}
            className="rounded-xl px-4 py-2.5 font-medium text-[var(--text-light)] transition hover:bg-[var(--surface-soft)]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={
              createCard.isPending ||
              !word.trim() ||
              !meaning.trim() ||
              !projectId ||
              isLoading ||
              isError
            }
            className="
          rounded-xl
          px-6
          py-2.5
          font-semibold
          text-white
          transition-all
          duration-200
          hover:-translate-y-0.5
          hover:shadow-lg
          active:scale-95
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
            style={{
              background: "var(--button-gradient)",
            }}
          >
            {createCard.isPending ? "Adding..." : "Add Card 🌸"}
          </button>
        </div>
      </form>
    </BaseModal>
  );
}

export default AddCardModal;
