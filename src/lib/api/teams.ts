import apiClient from "./client";

export type TeamRole = "member" | "owner";

export interface Team {
  id: string;
  name: string;
  description: string | null;
  members: { id: string; name: string; email: string; role_in_team: string }[];
}

export const teamsApi = {
  list: () => apiClient.get<Team[]>("/teams").then((response) => response.data),
  create: (name: string, description: string) => apiClient.post("/teams", { name, description }),
  saveMember: (teamId: string, email: string, role: TeamRole) => apiClient.put(`/teams/${teamId}/members`, { email, role }),
  removeMember: (teamId: string, memberId: string) => apiClient.delete(`/teams/${teamId}/members/${memberId}`),
};
