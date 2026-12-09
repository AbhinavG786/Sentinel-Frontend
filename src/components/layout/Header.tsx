"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Bell, RefreshCw, Moon, Sun, LogOut, Settings } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store/authStore";
import { useUiStore } from "@/lib/store/uiStore";
import { useUnacknowledgedAlertCount } from "@/lib/hooks/useAlerts";

const pageTitles: Record<string, { title: string; description: string }> = {
  "/": { title: "Dashboard", description: "Real-time observability overview" },
  "/incidents": { title: "Incidents", description: "Manage and track security incidents" },
  "/alerts": { title: "Alerts", description: "Monitor and acknowledge active alerts" },
  "/policies": { title: "Knowledge Policies", description: "AI firewall sanitization rules" },
  "/audit": { title: "Audit Trail", description: "Compliance log of all system events" },
  "/settings": { title: "Settings", description: "Profile, team, and preferences" },
};

export function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const { setTheme } = useTheme();
  const realtimeConnected = useUiStore((state) => state.realtimeConnected);
  const unacknowledgedAlerts = useUnacknowledgedAlertCount();

  // Match nested routes too
  const matchedKey = Object.keys(pageTitles)
    .filter((k) => (k === "/" ? pathname === "/" : pathname.startsWith(k)))
    .sort((a, b) => b.length - a.length)[0];

  const page = pageTitles[matchedKey] ?? { title: "Sentinel", description: "" };

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-surface/80 backdrop-blur-sm border-b border-border flex-shrink-0 sticky top-0 z-10">
      {/* Page title */}
      <div>
        <h1 className="text-lg font-semibold text-text leading-tight">{page.title}</h1>
        {page.description && (
          <p className="text-xs text-gray-500 leading-none mt-0.5">{page.description}</p>
        )}
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {/* Alert bell */}
        <Link
          href="/alerts"
          className={cn(
            "relative p-2 rounded-lg transition-all",
            unacknowledgedAlerts > 0
              ? "text-red-400 bg-red-500/10 hover:bg-red-500/20"
              : "text-gray-500 hover:text-gray-300 hover:bg-tint/5"
          )}
          title="Alerts"
          aria-label={`Alerts, ${unacknowledgedAlerts} unacknowledged`}
        >
          <Bell className="w-4 h-4" />
          {unacknowledgedAlerts > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center">
              {unacknowledgedAlerts > 9 ? "9+" : unacknowledgedAlerts}
            </span>
          )}
        </Link>

        {/* Refresh indicator */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <RefreshCw className={cn("w-3 h-3", realtimeConnected && "text-emerald-400")} />
          <span className="hidden sm:inline">{realtimeConnected ? "Live" : "Offline"}</span>
        </div>

        <button type="button" onClick={() => setTheme(document.documentElement.classList.contains("light") ? "dark" : "light")}
          aria-label="Toggle color theme" title="Toggle color theme" className="rounded-lg p-2 text-text-secondary hover:bg-tint/5">
          <Sun className="size-4 dark:hidden" />
          <Moon className="hidden size-4 dark:block" />
        </button>
        <details className="relative">
          <summary aria-label="Account menu" className="flex size-8 cursor-pointer list-none items-center justify-center rounded-full gradient-primary text-xs font-bold text-white">
            {user?.name?.charAt(0).toUpperCase() ?? "U"}
          </summary>
          <div className="absolute right-0 z-20 mt-2 min-w-40 rounded-lg border border-border bg-surface p-2 shadow-lg">
            <Link href="/settings" className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-text hover:bg-tint/5">
              <Settings className="size-4" /> Settings
            </Link>
            <button type="button" onClick={() => { logout(); window.location.replace("/login"); }}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-text hover:bg-tint/5">
              <LogOut className="size-4" /> Sign out
            </button>
          </div>
        </details>
      </div>
    </header>
  );
}
