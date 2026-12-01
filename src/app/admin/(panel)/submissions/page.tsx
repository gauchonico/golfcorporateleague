import { Download, Lock } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { contactRouting } from "@/lib/config/site";
import { formLabels } from "@/lib/forms/schemas";
import { getRepository } from "@/lib/services";
import type { FormType } from "@/lib/types";
import { cn, formatDateTime } from "@/lib/utils";

type Props = { searchParams: Promise<{ type?: string }> };

const types = Object.keys(formLabels) as FormType[];

export default async function AdminSubmissionsPage({ searchParams }: Props) {
  const { type } = await searchParams;
  const active = types.includes(type as FormType) ? (type as FormType) : null;
  const all = await getRepository().listSubmissions();
  const rows = active ? all.filter((s) => s.type === active) : all;

  return (
    <div className="space-y-4 px-1">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-forest">Submissions</h1>
          <p className="flex items-center gap-1.5 text-sm text-stone">
            <Lock size={14} /> Private. Stored with no public read access. Export for follow-up in your CRM.
          </p>
        </div>
        <a href={`/api/admin/submissions/export${active ? `?type=${active}` : ""}`} className="btn-forest !py-2">
          <Download size={15} /> Export CSV
        </a>
      </div>

      <nav aria-label="Filter by form" className="flex flex-wrap gap-2">
        <Link href="/admin/submissions" className={cn("rounded-full px-4 py-1.5 text-sm font-medium", !active ? "bg-forest text-white" : "bg-white text-stone")}>
          All ({all.length})
        </Link>
        {types.map((t) => (
          <Link key={t} href={`/admin/submissions?type=${t}`} className={cn("rounded-full px-4 py-1.5 text-sm font-medium", active === t ? "bg-forest text-white" : "bg-white text-stone")}>
            {formLabels[t]} ({all.filter((s) => s.type === t).length})
          </Link>
        ))}
      </nav>

      <div className="overflow-x-auto rounded-[1.5rem] bg-white shadow-card">
        <table className="w-full min-w-[880px] text-sm">
          <thead className="bg-ivory/70 text-left text-[11px] uppercase tracking-wider text-stone">
            <tr>
              <th className="px-4 py-3 font-semibold">Received</th>
              <th className="px-4 py-3 font-semibold">Form</th>
              <th className="px-4 py-3 font-semibold">Contact</th>
              <th className="px-4 py-3 font-semibold">Organisation</th>
              <th className="px-4 py-3 font-semibold">Message</th>
              <th className="px-4 py-3 font-semibold">Routed to</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-t border-line/60 align-top">
                <td className="whitespace-nowrap px-4 py-3 text-stone">{formatDateTime(s.createdAt)}</td>
                <td className="px-4 py-3"><Badge tone={s.type === "team_interest" ? "green" : s.type === "general_contact" ? "neutral" : "gold"}>{formLabels[s.type]}</Badge></td>
                <td className="px-4 py-3">
                  <p className="font-semibold">{s.name}</p>
                  <a href={`mailto:${s.email}`} className="text-xs text-fairway underline-offset-2 hover:underline">{s.email}</a>
                  {s.phone && <p className="text-xs text-stone">{s.phone}</p>}
                </td>
                <td className="px-4 py-3">{s.organisation ?? "–"}</td>
                <td className="max-w-xs px-4 py-3 text-stone"><p className="line-clamp-3">{s.message ?? "–"}</p></td>
                <td className="px-4 py-3 text-xs">
                  <p className="font-medium capitalize">{s.routedTo}</p>
                  <p className="text-stone">{contactRouting[s.routedTo as keyof typeof contactRouting] ?? ""}</p>
                </td>
                <td className="px-4 py-3"><Badge tone={s.status === "new" ? "gold" : s.status === "contacted" ? "green" : "neutral"}>{s.status}</Badge></td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-10 text-center text-stone">No submissions yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
