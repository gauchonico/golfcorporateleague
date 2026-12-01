import { ShieldAlert } from "lucide-react";
import { UserManager, type AdminUser } from "@/components/admin/UserManager";
import { getAdminSession } from "@/lib/auth";
import { getAdminApi } from "@/lib/auth/server";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const session = await getAdminSession();

  if (session.mode === "demo") {
    return (
      <Notice title="User management needs Neon Auth">
        Demo mode has no accounts. Configure NEON_AUTH_BASE_URL and NEON_AUTH_COOKIE_SECRET to manage users.
      </Notice>
    );
  }
  if (!session.isAdmin) {
    return (
      <Notice title="Administrators only">
        Your account can use the dashboard but can&apos;t manage users. Ask an administrator to give you the admin role.
      </Notice>
    );
  }

  const { data, error } = await getAdminApi()!.listUsers({ query: { limit: 200, sortBy: "createdAt", sortDirection: "desc" } });
  const users = ((data?.users ?? []) as unknown as AdminUser[]).map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role ?? "user",
    banned: Boolean(u.banned),
    emailVerified: Boolean(u.emailVerified),
    createdAt: String(u.createdAt),
  }));

  return (
    <div className="space-y-4 px-1">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-forest">Users</h1>
        <p className="text-sm text-stone">
          Add team members who can sign in to this dashboard. New people get a temporary password to share with them
          privately. No email codes needed.
        </p>
      </div>
      {error ? (
        <Notice title="Couldn't load users">{error.message ?? "Neon Auth returned an error."}</Notice>
      ) : (
        <UserManager users={users} currentUserId={session.userId} />
      )}
    </div>
  );
}

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-[1.5rem] bg-white/80 p-6 shadow-card">
      <ShieldAlert className="mt-0.5 shrink-0 text-gold-700" size={20} />
      <div>
        <p className="font-display text-lg font-bold text-forest">{title}</p>
        <p className="mt-1 text-sm text-stone">{children}</p>
      </div>
    </div>
  );
}
