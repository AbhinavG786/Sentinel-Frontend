import type { Severity } from "./incident";

export interface Alert {
  id: string;
  incident_id: string | null;
  traceId?: string;
  severity: Severity;
  message: string;
  acknowledged: boolean;
  created_at: string;
  updated_at: string;
}
