export type Severity = "critical" | "high" | "medium" | "low";
export type IncidentStatus = "open" | "in_progress" | "resolved" | "closed";

export interface AiSummary {
  summary: string;
  root_cause: string;
  resolution: string;
  confidence: number;
  analyzedAt?: string;
  model?: string;
}

export interface Incident {
  id: string;
  temp_id: string;
  trace_id: string;
  title: string | null;
  source: string;
  severity: Severity;
  status: IncidentStatus;
  ai_summary?: AiSummary | null;
  sanitized_snippet: string;
  team_id?: string;
  assigned_to?: string;
  project_id?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateIncidentDto {
  title: string;
  source: string;
  severity: Severity;
  description: string;
}

export interface UpdateIncidentDto {
  status?: IncidentStatus;
  title?: string;
  assigned_to?: string;
  team_id?: string;
}
