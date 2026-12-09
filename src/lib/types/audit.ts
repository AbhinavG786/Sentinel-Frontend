export interface AuditLog {
  id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  user_id?: string;
  user_name?: string | null;
  user?: { id: string; name: string; email: string };
  details?: Record<string, unknown>;
  created_at: string;
}

export interface PolicyLog {
  id: string;
  incident_id?: string;
  trace_id?: string | null;
  policy_name?: string | null;
  detected_violation?: string | null;
  action_taken: "blocked" | "redacted" | "warned";
  created_at: string;
}
