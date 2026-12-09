"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  LayoutDashboard,
  AlertTriangle,
  Bell,
  BookOpen,
  FileText,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/lib/store/uiStore";
import { useAuthStore } from "@/lib/store/authStore";
import { useUnacknowledgedAlertCount } from "@/lib/hooks/useAlerts";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/incidents", label: "Incidents", icon: AlertTriangle },
  { href: "/alerts", label: "Alerts", icon: Bell, badge: true },
  { href: "/policies", label: "Policies", icon: BookOpen },
  { href: "/audit", label: "Audit Trail", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUiStore();
  const unacknowledgedAlerts = useUnacknowledgedAlertCount();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    window.location.replace("/login");
  };

  return (
    <aside
      className={cn(
        "flex flex-col h-full shrink-0 w-16 bg-surface border-r border-border transition-all duration-300 ease-in-out relative z-20",
        sidebarCollapsed ? "sm:w-16" : "sm:w-60"
      )}
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center h-16 px-4 border-b border-border flex-shrink-0",
        sidebarCollapsed ? "justify-center" : "gap-3"
      )}>
        <div className="flex-shrink-0 w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
          <Shield className="w-4 h-4 text-text" />
        </div>
        {!sidebarCollapsed && (
          <span className="hidden sm:inline font-bold text-text text-lg tracking-tight">Sentinel</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative",
                isActive
                  ? "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20"
                  : "text-gray-400 hover:text-text hover:bg-tint/5"
              )}
            >
              <Icon className={cn("w-4 h-4 flex-shrink-0", isActive ? "text-indigo-400" : "")} />
              {!sidebarCollapsed && <span className="hidden sm:inline flex-1">{label}</span>}

              {/* Alert badge */}
              {badge && unacknowledgedAlerts > 0 && (
                <span className={cn(
                  "flex-shrink-0 rounded-full text-xs font-bold text-white gradient-primary",
                  sidebarCollapsed
                    ? "absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center text-[9px]"
                    : "absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center text-[9px] sm:static sm:w-5 sm:h-5 sm:text-xs"
                )}>
                  {unacknowledgedAlerts > 9 ? "9+" : unacknowledgedAlerts}
                </span>
              )}

              {/* Tooltip on collapsed */}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-surface2 text-text text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-border z-50">
                  {label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className={cn(
        "flex items-center border-t border-border p-3 gap-3",
        sidebarCollapsed ? "justify-center flex-col" : ""
      )}>
        {!sidebarCollapsed && user && (
          <div className="hidden sm:block flex-1 min-w-0">
            <p className="text-sm font-medium text-text truncate">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          title="Logout"
          className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="hidden sm:flex absolute -right-3 top-20 w-6 h-6 rounded-full bg-surface2 border border-border items-center justify-center text-gray-400 hover:text-text hover:bg-indigo-500/20 transition-all z-30"
      >
        {sidebarCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </aside>
  );
}
