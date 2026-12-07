"use client";

import { LoadError } from "@/components/common/LoadError";

export default function DashboardError({ reset }: { reset: () => void }) {
  return <LoadError resource="this page" retry={reset} />;
}
