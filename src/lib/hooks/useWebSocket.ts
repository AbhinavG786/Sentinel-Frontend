"use client";

import { useContext, useEffect, useEffectEvent } from "react";
import { RealtimeEvents } from "@/components/realtime/RealtimeProvider";

interface WebSocketOptions {
  onIncidentCreated?: (data: unknown) => void;
  onIncidentAnalyzed?: (data: unknown) => void;
  onAlertCreated?: (data: unknown) => void;
  onPolicyViolation?: (data: unknown) => void;
}

const handlers = {
  "incident:created": "onIncidentCreated",
  "incident:analyzed": "onIncidentAnalyzed",
  "alert:created": "onAlertCreated",
  "policy:violation": "onPolicyViolation",
} as const;

export function useWebSocket(options: WebSocketOptions) {
  const events = useContext(RealtimeEvents);
  const onEvent = useEffectEvent((event: Event) => {
    options[handlers[event.type as keyof typeof handlers]]?.((event as CustomEvent<unknown>).detail);
  });

  useEffect(() => {
    if (!events) return;
    const receive = (event: Event) => onEvent(event);
    const names = Object.keys(handlers);
    names.forEach((name) => events.addEventListener(name, receive));
    return () => names.forEach((name) => events.removeEventListener(name, receive));
  }, [events]);
}
