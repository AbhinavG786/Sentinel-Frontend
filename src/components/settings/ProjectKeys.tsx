"use client";

import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { projectsApi } from "@/lib/api/projects";
import { useAuthStore } from "@/lib/store/authStore";
import { API_URL } from "@/lib/utils/constants";
import { toast } from "@/components/toaster";

export function ProjectKeys() {
  const userId = useAuthStore((state) => state.user?.id);
  const queryClient = useQueryClient();
  const queryKey = ["projects", userId];
  const [name, setName] = useState("");
  const [confirmRotation, setConfirmRotation] = useState<string | null>(null);
  const projects = useQuery({
    queryKey,
    queryFn: ({ signal }) => projectsApi.list(signal),
    enabled: Boolean(userId),
    gcTime: 0,
  });
  const create = useMutation({ mutationFn: projectsApi.create, gcTime: 0 });
  const rotate = useMutation({ mutationFn: projectsApi.rotateKey, gcTime: 0 });
  const busy = create.isPending || rotate.isPending;

  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!userId || !name.trim()) return;
    try {
      await create.mutateAsync(name.trim());
      setName("");
      await queryClient.invalidateQueries({ queryKey });
      toast.success("Project created");
    } catch {
      toast.error("Failed to create project");
    } finally {
      create.reset();
    }
  }

  async function rotateKey(id: string) {
    try {
      await rotate.mutateAsync(id);
      setConfirmRotation(null);
      await queryClient.invalidateQueries({ queryKey });
      toast.success("API key rotated");
    } catch {
      toast.error("Failed to rotate API key");
    } finally {
      rotate.reset();
    }
  }

  async function copyKey(key: string) {
    try {
      await navigator.clipboard.writeText(key);
      toast.success("API key copied");
    } catch {
      toast.error("Clipboard unavailable", "Open Settings over HTTPS or localhost and try again.");
    }
  }

  const button = "px-3 py-2 rounded-lg border border-white/10 text-sm text-gray-300 hover:bg-white/5 disabled:opacity-50";

  return (
    <section className="bg-[#111827] border border-[#2D3748] rounded-xl p-6 space-y-4">
      <h3 className="text-base font-semibold text-white">Project API Keys</h3>
      <p className="text-sm text-gray-400">
        Configure the SDK on your server using a project key and the gateway endpoint <code>{API_URL}</code>.
      </p>

      <form onSubmit={createProject} className="flex flex-wrap items-end gap-2">
        <label className="flex-1 min-w-40 text-xs text-gray-400">
          Project name
          <input value={name} onChange={(event) => setName(event.target.value)} required maxLength={255}
            className="mt-1 block w-full px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-sm text-white" />
        </label>
        <button type="submit" disabled={busy || !userId || !name.trim()} className={button}>
          {create.isPending ? "Creating…" : "Create project"}
        </button>
      </form>

      {projects.isLoading && <p role="status" className="text-sm text-gray-400">Loading projects…</p>}
      {projects.isError && (
        <div role="alert" className="flex flex-wrap items-center gap-2 text-sm text-red-400">
          Could not load projects.
          <button type="button" onClick={() => void projects.refetch()} className={button}>Retry</button>
        </div>
      )}
      {projects.isSuccess && projects.data.length === 0 && <p className="text-sm text-gray-400">Create your first project to get an API key.</p>}
      {projects.data?.map((project) => (
        <div key={project.id} className="rounded-lg border border-[#2D3748] p-3 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex-1 min-w-32">
              <p className="text-sm font-medium text-white break-all">{project.name}</p>
              <code className="text-xs text-gray-400">••••{project.api_key.slice(-6)}</code>
            </div>
            <button type="button" disabled={busy || projects.isError} onClick={() => void copyKey(project.api_key)} className={button}>Copy key</button>
            <button type="button" disabled={busy} onClick={() => setConfirmRotation(project.id)} className={button}>Rotate key</button>
          </div>
          {confirmRotation === project.id && (
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs text-yellow-400">The previous key will stop accepting new requests. Update any SDKs using it.</p>
              <button type="button" disabled={busy} onClick={() => void rotateKey(project.id)} className={button}>
                {rotate.isPending ? "Rotating…" : "Confirm rotation"}
              </button>
              <button type="button" disabled={busy} onClick={() => setConfirmRotation(null)} className={button}>Cancel</button>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
