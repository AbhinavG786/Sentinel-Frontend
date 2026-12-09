"use client";

import { useState } from "react";
import { useAcknowledgeAlert, useAlerts } from "@/lib/hooks/useAlerts";
import { formatRelativeTime } from "@/lib/utils/formatters";
import { toast } from "@/components/toaster";
import { LoadError } from "./LoadError";
import { SeverityBadge } from "./SeverityBadge";

export function RelatedAlerts({ incidentId }: { incidentId: string }) {
  const [page, setPage] = useState(1);
  const alerts = useAlerts({ incident_id: incidentId, limit: 5, page });
  const acknowledge = useAcknowledgeAlert();
  const button = "rounded border border-border px-2 py-1 text-xs text-text-secondary hover:text-text disabled:opacity-50";

  async function acknowledgeAlert(id: string) {
    try {
      await acknowledge.mutateAsync(id);
    } catch {
      toast.error("Could not acknowledge alert");
    }
  }

  return (
    <section className="space-y-3 rounded-xl border border-border bg-surface p-5">
      <h3 className="text-sm font-semibold text-text">Related Alerts</h3>
      {alerts.isLoading && <p role="status" className="text-xs text-text-secondary">Loading alerts…</p>}
      {alerts.isError && !alerts.data && <LoadError resource="related alerts" retry={alerts.refetch} />}
      {alerts.data?.data.length === 0 && <p className="text-xs text-text-secondary">No related alerts.</p>}
      {alerts.data?.data.map((alert) => (
        <article key={alert.id} className="space-y-2 rounded-lg border border-border p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <SeverityBadge severity={alert.severity} />
            <span className="text-xs text-text-secondary">{formatRelativeTime(alert.created_at)}</span>
          </div>
          <p className="text-sm text-text">{alert.message}</p>
          {alert.acknowledged ? (
            <p className="text-xs text-text-secondary">Acknowledged</p>
          ) : (
            <button type="button" disabled={acknowledge.isPending} onClick={() => void acknowledgeAlert(alert.id)} className={button}>Acknowledge</button>
          )}
        </article>
      ))}
      {alerts.data && (alerts.data.totalPages > 1 || page > 1) && (
        <div className="flex items-center justify-between gap-2 text-xs text-text-secondary">
          <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className={button}>Previous</button>
          <span>Page {page}</span>
          <button type="button" disabled={page >= alerts.data.totalPages} onClick={() => setPage(page + 1)} className={button}>Next</button>
        </div>
      )}
    </section>
  );
}
