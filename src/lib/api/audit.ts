import apiClient from "./client";
import type { AuditLog, PolicyLog } from "../types/audit";
import { flattenPage, type Paginated } from "./pagination";

export interface AuditFilters {
  entity_type?: string;
  action?: string;
  from?: string;
  before?: string;
  page?: number;
  limit?: number;
}

export const auditApi = {
  list: (filters: AuditFilters = {}) =>
    apiClient.get<Paginated<AuditLog>>("/audit-logs", { params: filters }).then((r) => flattenPage(r.data)),

  getByEntity: (entityId: string) =>
    apiClient.get<AuditLog[]>(`/audit-logs/entity/${entityId}`).then((r) => r.data),

  policyLogs: (filters: { incident_id?: string; page?: number; limit?: number } = {}) =>
    apiClient.get<Paginated<PolicyLog>>("/policy-logs", { params: filters }).then((r) => flattenPage(r.data)),
};
