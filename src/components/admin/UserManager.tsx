"use client";

import { Ban, Check, Copy, KeyRound, Loader2, Trash2, UserPlus, UserRoundCheck } from "lucide-react";
import { useState, useTransition, type FormEvent } from "react";
import {
  changeOwnPasswordAction,
  createUserAction,
  removeUserAction,
  resetPasswordAction,
  setDisabledAction,
  type UserActionResult,
} from "@/app/admin/(panel)/users/actions";
import { Badge } from "@/components/ui";
import { cn, formatDateTime, initials } from "@/lib/utils";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  banned: boolean;
  emailVerified: boolean;
  createdAt: string;
};

/** Shows a one-time temporary password with a copy button. */
function SecretBox({ email, password, onClose }: { email: string; password: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  return (
    <div role="status" className="rounded-2xl border border-gold/40 bg-gold-100/60 p-4">
      <p className="text-sm font-semibold text-forest">Temporary password for {email}</p>
      <p className="mt-1 text-xs text-stone">Shown once. Share it privately; they can change it after signing in.</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <code className="rounded-xl bg-white px-3 py-2 font-mono text-base text-forest">{password}</code>
        <button
          type="button"
          className="btn-ghost !py-2"
          onClick={async () => {
            await navigator.clipboard.writeText(`Sign in at ${window.location.origin}/admin/login\nEmail: ${email}\nTemporary password: ${password}`);
            setCopied(true);
          }}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : "Copy sign-in details"}
        </button>
        <button type="button" className="text-sm font-medium text-stone underline-offset-2 hover:underline" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}

export function UserManager({ users, currentUserId }: { users: AdminUser[]; currentUserId: string | null }) {
  const [pending, start] = useTransition();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [flash, setFlash] = useState<{ ok: boolean; message: string } | null>(null);
  const [secret, setSecret] = useState<{ email: string; password: string } | null>(null);

  function run(id: string | null, fn: () => Promise<UserActionResult>, email?: string) {
    setBusyId(id);
    start(async () => {
      const res = await fn();
      setFlash({ ok: res.ok, message: res.message });
      if (res.ok && res.tempPassword && email) setSecret({ email, password: res.tempPassword });
      setBusyId(null);
    });
  }

  function onCreate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const email = String(fd.get("email")).trim().toLowerCase();
    run("new", () => createUserAction({ name: String(fd.get("name")), email }), email);
    form.reset();
  }

  function onChangeOwn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const pwd = String(new FormData(form).get("password"));
    run("self", () => changeOwnPasswordAction(pwd));
    form.reset();
  }

  return (
    <div className="space-y-5">
      {flash && (
        <p role="status" className={cn("rounded-2xl px-4 py-3 text-sm", flash.ok ? "bg-fairway-100 text-forest" : "bg-red-50 text-red-800")}>
          {flash.message}
        </p>
      )}
      {secret && <SecretBox email={secret.email} password={secret.password} onClose={() => setSecret(null)} />}

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        {/* User list */}
        <section className="overflow-hidden rounded-[1.5rem] bg-white shadow-card" aria-label="Users">
          <ul className="divide-y divide-line/60">
            {users.map((u) => {
              const self = u.id === currentUserId;
              const busy = pending && busyId === u.id;
              return (
                <li key={u.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-fairway to-forest font-display text-sm font-bold text-gold-300">
                      {initials(u.name || u.email)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-charcoal">
                        {u.name || u.email} {self && <span className="text-xs font-normal text-stone">(you)</span>}
                      </p>
                      <p className="truncate text-xs text-stone">{u.email} · added {formatDateTime(u.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {u.role.split(",").includes("admin") ? <Badge tone="dark">Admin</Badge> : <Badge>No dashboard access</Badge>}
                    {u.banned && <Badge tone="red">Disabled</Badge>}
                    {busy && <Loader2 size={16} className="animate-spin text-stone" />}
                    {!self && (
                      <>
                        <button
                          className="inline-flex items-center gap-1 rounded-full bg-ivory px-3 py-1.5 text-xs font-semibold text-forest hover:bg-ivory-200 disabled:opacity-50"
                          disabled={pending}
                          onClick={() => run(u.id, () => resetPasswordAction(u.id), u.email)}
                        >
                          <KeyRound size={13} /> Reset password
                        </button>
                        <button
                          className="inline-flex items-center gap-1 rounded-full bg-ivory px-3 py-1.5 text-xs font-semibold text-forest hover:bg-ivory-200 disabled:opacity-50"
                          disabled={pending}
                          onClick={() => run(u.id, () => setDisabledAction(u.id, !u.banned))}
                        >
                          {u.banned ? <UserRoundCheck size={13} /> : <Ban size={13} />} {u.banned ? "Enable" : "Disable"}
                        </button>
                        <button
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                          disabled={pending}
                          onClick={() => {
                            if (confirm(`Remove ${u.email}? They will no longer be able to sign in.`)) run(u.id, () => removeUserAction(u.id));
                          }}
                        >
                          <Trash2 size={13} /> Remove
                        </button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
            {users.length === 0 && <li className="p-6 text-center text-sm text-stone">No users yet.</li>}
          </ul>
        </section>

        <div className="space-y-5">
          {/* Add user */}
          <form onSubmit={onCreate} className="rounded-[1.5rem] bg-white p-5 shadow-card">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-forest"><UserPlus size={18} /> Add a team member</h2>
            <p className="mt-1 text-xs text-stone">They get full dashboard access and a temporary password.</p>
            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="nu-name" className="field-label">Full name</label>
                <input id="nu-name" name="name" required minLength={2} className="field" autoComplete="off" />
              </div>
              <div>
                <label htmlFor="nu-email" className="field-label">Email</label>
                <input id="nu-email" name="email" type="email" required className="field" autoComplete="off" />
              </div>
              <button className="btn-forest w-full" disabled={pending}>
                {pending && busyId === "new" && <Loader2 size={16} className="animate-spin" />} Add user
              </button>
            </div>
          </form>

          {/* Own password */}
          <form onSubmit={onChangeOwn} className="rounded-[1.5rem] bg-white p-5 shadow-card">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-forest"><KeyRound size={18} /> Change my password</h2>
            <div className="mt-3 space-y-3">
              <label htmlFor="own-pwd" className="field-label">New password (10+ characters)</label>
              <input id="own-pwd" name="password" type="password" required minLength={10} autoComplete="new-password" className="field" />
              <button className="btn-ghost w-full" disabled={pending}>Update password</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
