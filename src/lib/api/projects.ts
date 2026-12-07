import apiClient from "./client";

export interface Project {
  id: string;
  name: string;
  api_key: string;
}

export const projectsApi = {
  list: (signal: AbortSignal) =>
    apiClient.get<Project[]>("/projects", { signal }).then((response) => response.data),
  create: (name: string) =>
    apiClient.post<Project>("/projects", { name }).then((response) => response.data),
  rotateKey: (id: string) =>
    apiClient.post<Project>(`/projects/${id}/revoke`).then((response) => response.data),
};
