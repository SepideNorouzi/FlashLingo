import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { projectService } from "../../services/Project";

const PROJECTS_KEY = ["projects"];

export const adminProjectRepo = {
  useProjects(enabled = true) {
    const query = useQuery({
      queryKey: PROJECTS_KEY,
      queryFn: projectService.getAll,
      enabled,
    });

    return {
      data: query.data ?? [],
      isLoading: query.isLoading,
      isError: query.isError,
      error: query.error,
    };
  },

  useCreateProject() {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: projectService.create,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: PROJECTS_KEY,
        });
      },
    });
  },

  useDeleteProject() {
    const queryClient = useQueryClient();

    return useMutation({
      mutationFn: projectService.delete,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: PROJECTS_KEY,
        });
      },
    });
  },
};
