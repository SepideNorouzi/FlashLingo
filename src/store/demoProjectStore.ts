import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockProjects } from "../data/mockProjects";
import { type Project } from "../types/project";

interface ProjectStore {
  projects: Project[];

  addProject: (project: Project) => void;

  deleteProject: (id: string) => void;

  resetProjects: () => void;
}

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set) => ({
      projects: mockProjects.map((project) => ({ ...project })),

      addProject: (project) =>
        set((state) => ({
          projects: [...state.projects, project],
        })),

      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
        })),

      resetProjects: () =>
        set({
          projects: mockProjects.map((project) => ({ ...project })),
        }),
    }),
    { name: "flashlingo:demo-projects" },
  ),
);
