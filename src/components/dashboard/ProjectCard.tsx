import { Folder, Play, Trash2 } from "lucide-react";

interface ProjectCardProps {
  name: string;
  flashcardCount: number;
  learnedCount: number;
  onClick: () => void;
  onDelete: () => void;
  isDeleting?: boolean;
}

function ProjectCard({
  name,
  flashcardCount,
  learnedCount,
  onClick,
  onDelete,
  isDeleting = false,
}: ProjectCardProps) {
  const progress = flashcardCount ? Math.round((learnedCount / flashcardCount) * 100) : 0;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[var(--border-soft)] bg-[var(--surface)] p-4 shadow-[0_8px_24px_var(--panel-shadow)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-[0_14px_32px_var(--panel-hover-shadow)]">
      <div className="flex items-start gap-3">
        <button type="button" onClick={onClick} className="flex min-w-0 flex-1 items-start gap-3 text-left">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--primary-light)] text-[var(--primary)] shadow-inner">
            <Folder size={18} fill="currentColor" fillOpacity={0.12} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-[var(--text)]">{name}</span>
            <span className="mt-1 block text-[11px] text-[var(--text-light)]">
              {flashcardCount} cards · {learnedCount} learned
            </span>
          </span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onClick}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--primary-light)] text-[var(--primary)] transition hover:brightness-110"
            aria-label={`Study ${name}`}
          >
            <Play size={13} fill="currentColor" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={isDeleting}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-[var(--text-light)] opacity-60 transition hover:bg-[var(--danger-soft)] hover:text-[var(--danger)] group-hover:opacity-100 disabled:cursor-wait"
            aria-label={`Delete ${name}`}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--primary-light)]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 transition-[width] duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="w-8 text-right text-[10px] font-semibold text-[var(--text-light)]">{progress}%</span>
      </div>
    </article>
  );
}

export default ProjectCard;
