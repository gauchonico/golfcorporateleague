"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getAdminApi } from "@/lib/auth/server";

export type UserActionResult =
  | { ok: true; message: string; tempPassword?: string }
  | { ok: false; message: string };

/** Readable temporary password, e.g. "gcl-Kq7f-x2Pm-9rTa" */
function tempPassword() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = randomBytes(12);
  const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `gcl-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
}

/** Every action requires a signed-in user with the Better Auth "admin" role. */
async function requireUserAdmin() {
  const session = await getAdminSession();
  if (session.mode === "demo") throw new Error("User management needs Neon Auth to be configured.");
  if (!session.isAdmin) throw new Error("Only administrators can manage users.");
  const admin = getAdminApi();
  if (!admin) throw new Error("Neon Auth is not configured.");
  return { session, auth: { admin } };
}

function fail(e: unknown): UserActionResult {
  const message = e instanceof z.ZodError ? e.issues[0]?.message ?? "Invalid input" : (e as Error).message;
  return { ok: false, message };
}

const createSchema = z.object({
  name: z.string().trim().min(2, "Enter the person's name").max(120),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
});

export async function createUserAction(input: { name: string; email: string }): Promise<UserActionResult> {
  try {
    const { auth } = await requireUserAdmin();
    const { name, email } = createSchema.parse(input);
    const password = tempPassword();
    const { data, error } = await auth.admin.createUser({
      name,
      email,
      password,
      role: "admin",
      // Created by an admin → trusted address, so they never need an email code
      data: { emailVerified: true },
    });
    if (error) throw new Error(error.message ?? "Could not create the user");
    const userId = (data as { user?: { id?: string } } | null)?.user?.id;
    if (userId) await auth.admin.updateUser({ userId, data: { emailVerified: true } });
    revalidatePath("/admin/users");
    return { ok: true, message: `${email} added.`, tempPassword: password };
  } catch (e) {
    return fail(e);
  }
}

export async function resetPasswordAction(userId: string): Promise<UserActionResult> {
  try {
    const { auth } = await requireUserAdmin();
    const newPassword = tempPassword();
    const { error } = await auth.admin.setUserPassword({ userId: z.string().min(1).parse(userId), newPassword });
    if (error) throw new Error(error.message ?? "Could not reset the password");
    await auth.admin.revokeUserSessions({ userId });
    return { ok: true, message: "Password reset. They've been signed out everywhere.", tempPassword: newPassword };
  } catch (e) {
    return fail(e);
  }
}

export async function changeOwnPasswordAction(newPassword: string): Promise<UserActionResult> {
  try {
    const { auth, session } = await requireUserAdmin();
    const pwd = z.string().min(10, "Use at least 10 characters").max(128).parse(newPassword);
    const { error } = await auth.admin.setUserPassword({ userId: session.userId!, newPassword: pwd });
    if (error) throw new Error(error.message ?? "Could not change your password");
    return { ok: true, message: "Your password has been changed." };
  } catch (e) {
    return fail(e);
  }
}

export async function setDisabledAction(userId: string, disabled: boolean): Promise<UserActionResult> {
  try {
    const { auth, session } = await requireUserAdmin();
    if (userId === session.userId) throw new Error("You can't disable your own account.");
    const { error } = disabled
      ? await auth.admin.banUser({ userId, banReason: "Disabled by an administrator" })
      : await auth.admin.unbanUser({ userId });
    if (error) throw new Error(error.message ?? "Could not update the user");
    revalidatePath("/admin/users");
    return { ok: true, message: disabled ? "Account disabled." : "Account re-enabled." };
  } catch (e) {
    return fail(e);
  }
}

export async function removeUserAction(userId: string): Promise<UserActionResult> {
  try {
    const { auth, session } = await requireUserAdmin();
    if (userId === session.userId) throw new Error("You can't remove your own account.");
    const { error } = await auth.admin.removeUser({ userId });
    if (error) throw new Error(error.message ?? "Could not remove the user");
    revalidatePath("/admin/users");
    return { ok: true, message: "User removed." };
  } catch (e) {
    return fail(e);
  }
}
