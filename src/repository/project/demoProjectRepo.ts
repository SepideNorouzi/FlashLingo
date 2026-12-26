import { useMutation } from "@tanstack/react-query";

import { useProjectStore } from "../../store/demoProjectStore";
import { useCardStore } from "../../store/demoCardStore";
import type { Project } from "../../types/project";
import { createId } from "../../lib/id";

export const demoProjectRepo = {
  useProjects() {
    const projects = useProjectStore((state) => state.projects);
    return {
      data: projects,
      isLoading: false,
      isError: false,
      error: null,
    };
  },

  useCreateProject() {
    return useMutation({
      mutationFn: async (name: string) => {
        const project: Project = {
          id: createId(),
          name,
          createdAt: new Date().toISOString(),
        };

        useProjectStore.getState().addProject(project);

        return project;
      },
    });
  },

  useDeleteProject() {
    return useMutation({
      mutationFn: async (id: string) => {
        useProjectStore.getState().deleteProject(id);
        useCardStore.getState().deleteCardsByProject(id);
      },
    });
  },
};
