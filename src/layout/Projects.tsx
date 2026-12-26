import { useMemo } from "react";
import { useNavigate } from "react-router";
import AddProjectCard from "../components/dashboard/AddProjectCard";
import ProjectCard from "../components/dashboard/ProjectCard";

import { useProjects } from "../hooks/useProjects";
import { useFlashcards } from "../hooks/useCards";
import { projectRepository } from "../repository/projectRepository";
import { toast } from "sonner";
import { FolderKanban } from "lucide-react";

function Projects() {
  const navigate = useNavigate();

  const { projects, totalProjects, isLoading, isError } = useProjects();

  const createProject = projectRepository.useCreateProject();
  const deleteProject = projectRepository.useDeleteProject();

  const { cards } = useFlashcards();
  const projectStats = useMemo(() => {
    const stats = new Map<string, { total: number; learned: number }>();
    for (const card of cards) {
      const current = stats.get(card.projectId) ?? { total: 0, learned: 0 };
      current.total += 1;
      if (card.learned) current.learned += 1;
      stats.set(card.projectId, current);
    }
    return stats;
  }, [cards]);

  async function handleCreate(name: string) {
    try {
      await createProject.mutateAsync(name);
      toast.success("Project created.");
    } catch {
      toast.error("We couldn't create that project.");
      throw new Error("Project creation failed");
    }
  }

  function handleDelete(id: string, name: string) {
    if (!window.confirm(`Delete “${name}” and all of its flashcards?`)) return;

    deleteProject.mutate(id, {
      onSuccess: () => toast.success("Project deleted."),
      onError: () => toast.error("We couldn't delete that project."),
    });
  }

  return (
    <section
      className="premium-panel mt-5 p-5 sm:p-6"
      style={{
        background: "var(--surface-gradient)",
      }}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--primary-light)] text-[var(--primary)]">
            <FolderKanban size={18} />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[var(--text)]">
              Your projects
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-light)]">
              Pick a collection and continue learning.
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--primary)] ring-1 ring-[var(--border)]">
          {totalProjects} {totalProjects === 1 ? "project" : "projects"}
        </span>
      </div>

      <div className="custom-scrollbar grid max-h-[30rem] gap-3 overflow-y-auto pr-1 lg:grid-cols-2">
        {isLoading && (
          <p className="py-6 text-center text-sm text-[var(--text-light)]">
            Loading projects…
          </p>
        )}
        {isError && (
          <p role="alert" className="py-6 text-center text-sm text-red-600">
            Projects couldn't be loaded. Check your connection and try again.
          </p>
        )}
        {projects.map((project) => {
          const stats = projectStats.get(project.id) ?? {
            total: 0,
            learned: 0,
          };
          return (
            <ProjectCard
              key={project.id}
              name={project.name}
              flashcardCount={stats.total}
              learnedCount={stats.learned}
              onClick={() =>
                navigate(`/flashcards?projectId=${project.id}`, { replace: true })
              }
              onDelete={() => handleDelete(project.id, project.name)}
              isDeleting={
                deleteProject.isPending && deleteProject.variables === project.id
              }
            />
          );
        })}

        <AddProjectCard
          onAdd={handleCreate}
          isAdding={createProject.isPending}
          disabled={isLoading || isError}
        />
      </div>
    </section>
  );
}

export default Projects;
