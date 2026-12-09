"use client";

import { useEffect, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { LoadError } from "@/components/common/LoadError";
import { PageLoader } from "@/components/common/LoadingSpinner";
import { usersApi } from "@/lib/api/users";
import { useAuthStore } from "@/lib/store/authStore";

export function DashboardSession({ children }: { children: ReactNode }) {
  const token = useAuthStore((state) => state.token);
  const userId = useAuthStore((state) => state.user?.id);
  const session = useQuery({
    queryKey: ["dashboard-session", userId],
    queryFn: ({ signal }) => usersApi.get(userId!, signal),
    enabled: Boolean(token && userId),
    retry: false,
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
  });

  const status = isAxiosError(session.error) ? session.error.response?.status : undefined;
  const expired = status === 401 || status === 403 || status === 404;
  const profile = session.data;

  useEffect(() => {
    // Read the current store so hydration and a newer login win over old requests.
    const current = useAuthStore.getState();
    if (!current.token || !current.user?.id || (expired && current.token === token && current.user.id === userId)) {
      current.logout();
      const from = window.location.pathname + window.location.search;
      window.location.replace(`/login?${new URLSearchParams({ from })}`);
    } else if (profile && current.token === token && current.user.id === profile.id) {
      current.updateUser(profile);
    }
  }, [expired, profile, token, userId]);

  if (!token || !userId || expired || session.isPending) return <PageLoader />;

  if (session.isError) {
    return (
      <div className="mx-auto max-w-lg p-6">
        <LoadError resource="your session" retry={session.refetch} />
      </div>
    );
  }

  return children;
}
