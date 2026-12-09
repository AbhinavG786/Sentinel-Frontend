import apiClient from "./client";
import type { Alert } from "../types/alert";
import { flattenPage, type Paginated } from "./pagination";

export interface AlertFilters {
  severity?: string;
  acknowledged?: boolean;
  incident_id?: string;
  page?: number;
  limit?: number;
}

export const alertsApi = {
  list: (filters: AlertFilters = {}) =>
    apiClient.get<Paginated<Alert>>("/alerts", { params: filters }).then((r) => flattenPage(r.data)),

  get: (id: string) =>
    apiClient.get<Alert>(`/alerts/${id}`).then((r) => r.data),

  acknowledge: (id: string) =>
    apiClient.patch<{ alert: Alert }>(`/alerts/${id}/ack`).then((r) => r.data.alert),
};
