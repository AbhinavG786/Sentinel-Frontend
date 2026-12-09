"use client";

import { useState } from "react";
import { isAxiosError } from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { LoadError } from "@/components/common/LoadError";
import { toast } from "@/components/toaster";
import { teamsApi, type TeamRole } from "@/lib/api/teams";

const input = "min-w-0 rounded-lg border border-border bg-surface2 px-3 py-2 text-sm text-text";
const button = "rounded-lg border border-border px-3 py-2 text-sm text-text hover:bg-surface2 disabled:opacity-50";

export function Teams({ userId, admin }: { userId: string; admin: boolean }) {
  const queryClient = useQueryClient();
  const queryKey = ["teams", userId];
  const teams = useQuery({ queryKey, queryFn: teamsApi.list });
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selection, setSelection] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<TeamRole>("member");
  const selected = teams.data?.find((team) => team.id === selection) ?? teams.data?.[0];
  const save = useMutation({
    mutationFn: (action: () => Promise<unknown>) => action(),
    onSuccess: () => queryClient.invalidateQueries({ queryKey }),
    onError: (error) => {
      toast.error(isAxiosError<{ error?: string }>(error)
        ? error.response?.data?.error ?? "Could not update the team"
        : "Could not update the team");
    },
  });

  return (
    <section className="space-y-4 rounded-xl border border-border bg-surface p-6">
      <h3 className="text-base font-semibold text-text">Teams</h3>
      {admin && (
        <form className="flex flex-wrap items-end gap-2" onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim()) return;
          save.mutate(() => teamsApi.create(name.trim(), description.trim()), {
            onSuccess: () => { setName(""); setDescription(""); },
          });
        }}>
          <label className="flex min-w-32 flex-col gap-1 text-xs text-text-secondary">
            Team name
            <input required maxLength={255} value={name} onChange={(event) => setName(event.target.value)} className={input} />
          </label>
          <label className="flex min-w-32 flex-1 flex-col gap-1 text-xs text-text-secondary">
            Description
            <input maxLength={1000} value={description} onChange={(event) => setDescription(event.target.value)} className={input} />
          </label>
          <button disabled={save.isPending} className={button}>Create team</button>
        </form>
      )}
      {teams.isLoading && <p role="status" className="text-sm text-text-secondary">Loading teams…</p>}
      {teams.isError && <LoadError resource="teams" retry={teams.refetch} />}
      {teams.isSuccess && !selected && <p className="text-sm text-text-secondary">No teams to display.</p>}
      {selected && (
        <div className="space-y-3">
          <label className="flex flex-col gap-1 text-xs text-text-secondary">
            Team
            <select value={selected.id} onChange={(event) => { setSelection(event.target.value); setEmail(""); setRole("member"); }} className={input}>
              {teams.data?.map((team) => <option key={team.id} value={team.id}>{team.name}</option>)}
            </select>
          </label>
          {selected.description && <p className="text-sm text-text-secondary">{selected.description}</p>}
          <ul className="divide-y divide-border rounded-lg border border-border">
            {selected.members.map((member) => (
              <li key={member.id} className="flex flex-wrap items-center gap-3 p-3">
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm text-text">{member.name}</p>
                  <p className="break-all text-xs text-text-secondary">{member.email}</p>
                </div>
                <span className="text-sm capitalize text-text-secondary">{member.role_in_team}</span>
                {admin && (
                  <button type="button" disabled={save.isPending} className={button}
                    onClick={() => { setEmail(member.email); setRole(member.role_in_team === "owner" ? "owner" : "member"); }}>
                    Edit role
                  </button>
                )}
                {admin && (
                  <button type="button" disabled={save.isPending} className={button} onClick={() => {
                    if (confirm(`Remove ${member.name} from ${selected.name}?`)) {
                      save.mutate(() => teamsApi.removeMember(selected.id, member.id));
                    }
                  }}>Remove</button>
                )}
              </li>
            ))}
            {!selected.members.length && <li className="p-3 text-sm text-text-secondary">No members yet.</li>}
          </ul>
          {admin && (
            <form className="flex flex-wrap items-end gap-2" onSubmit={(event) => {
              event.preventDefault();
              save.mutate(() => teamsApi.saveMember(selected.id, email.trim(), role), {
                onSuccess: () => { setEmail(""); setRole("member"); },
              });
            }}>
              <label className="flex min-w-40 flex-1 flex-col gap-1 text-xs text-text-secondary">
                Existing account email
                <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={input} />
              </label>
              <label className="flex flex-col gap-1 text-xs text-text-secondary">
                Team role
                <select value={role} onChange={(event) => setRole(event.target.value === "owner" ? "owner" : "member")} className={input}>
                  <option value="member">Member</option>
                  <option value="owner">Owner</option>
                </select>
              </label>
              <button disabled={save.isPending} className={button}>Save member</button>
            </form>
          )}
        </div>
      )}
    </section>
  );
}
