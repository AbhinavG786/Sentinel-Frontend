import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function LoadingSpinner({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizeClasses = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-10 h-10" };
  return (
    <Loader2
      className={cn("animate-spin text-indigo-400", sizeClasses[size], className)}
    />
  );
}

export function PageLoader() {
  return (
    <div role="status" className="space-y-3 p-5">
      <span className="sr-only">Loading…</span>
      <div aria-hidden="true" className="space-y-3 motion-safe:animate-pulse">
        <div className="h-4 w-32 rounded bg-surface2" />
        <div className="h-12 rounded-lg bg-surface2" />
        <div className="h-12 rounded-lg bg-surface2" />
        <div className="h-12 rounded-lg bg-surface2" />
      </div>
    </div>
  );
}
