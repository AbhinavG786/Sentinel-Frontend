"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { io } from "socket.io-client";
import { useAuthStore } from "@/lib/store/authStore";
import { useUiStore } from "@/lib/store/uiStore";
import { SOCKET_URL } from "@/lib/utils/constants";
import { browserAlerts } from "@/lib/utils/browserAlerts";
import type { AiSummary, Incident } from "@/lib/types/incident";

export const RealtimeEvents = createContext<EventTarget | null>(null);
const rooms = ["incidents", "alerts", "policies"];

export function RealtimeProvider({ children }: { children: ReactNode }) {
  const token = useAuthStore((state) => state.token);
  const setConnected = useUiStore((state) => state.setRealtimeConnected);
  const queryClient = useQueryClient();
  const [events] = useState(() => new EventTarget());

  useEffect(() => {
    if (!token) {
      const auth = useAuthStore.getState();
      if (!auth.token) {
        auth.logout();
        const from = location.pathname + location.search;
        window.location.replace(`/login?${new URLSearchParams({ from })}`);
      }
      return;
    }
    const socket = io(SOCKET_URL, { auth: { token }, autoConnect: false });
    const notify = (event: string, payload: unknown) =>
      events.dispatchEvent(new CustomEvent(event, { detail: payload }));
    const refresh = (key: string) => void queryClient.invalidateQueries({ queryKey: [key] });

    socket.on("connect", () => {
      setConnected(true);
      rooms.forEach((room) => socket.emit(`subscribe:${room}`));
      for (const key of ["incidents", "alerts", "stats", "audit-logs", "policy-logs"]) refresh(key);
    });
    socket.on("disconnect", () => setConnected(false));
    socket.on("connect_error", () => setConnected(false));
    socket.on("incident:created", (payload) => {
      refresh("incidents");
      refresh("stats");
      notify("incident:created", payload);
    });
    socket.on("incident:analyzed", (payload: AiSummary & { incidentId: string }) => {
      queryClient.setQueryData<Incident>(["incidents", payload.incidentId], (incident) =>
        incident ? { ...incident, ai_summary: payload } : incident
      );
      refresh("stats");
      refresh("audit-logs");
      notify("incident:analyzed", payload);
    });
    socket.on("alert:created", (payload) => {
      refresh("alerts");
      refresh("stats");
      browserAlerts.notify(typeof payload?.message === "string" ? payload.message : "A new alert was created.");
      notify("alert:created", payload);
    });
    socket.on("policy:violation", (payload) => {
      refresh("policy-logs");
      refresh("stats");
      notify("policy:violation", payload);
    });
    socket.connect();

    return () => {
      socket.disconnect();
      setConnected(false);
    };
  }, [token, events, queryClient, setConnected]);

  return <RealtimeEvents.Provider value={events}>{children}</RealtimeEvents.Provider>;
}
