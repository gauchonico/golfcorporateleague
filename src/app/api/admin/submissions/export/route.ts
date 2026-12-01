import { NextResponse, type NextRequest } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { formLabels } from "@/lib/forms/schemas";
import { getRepository } from "@/lib/services";
import type { FormType } from "@/lib/types";
import { toCsv } from "@/lib/utils";

export const dynamic = "force-dynamic";

/** GET /api/admin/submissions/export?type=team_interest → CSV download (admins only). */
export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.allowed) return NextResponse.json({ error: "Not authorised" }, { status: 401 });

  const type = req.nextUrl.searchParams.get("type") as FormType | null;
  const valid = type && type in formLabels ? type : null;
  const rows = (await getRepository().listSubmissions()).filter((s) => !valid || s.type === valid);

  const csv = toCsv(
    rows.map((s) => ({
      id: s.id,
      created_at: s.createdAt,
      form: formLabels[s.type],
      name: s.name,
      email: s.email,
      phone: s.phone,
      organisation: s.organisation,
      message: s.message,
      routed_to: s.routedTo,
      status: s.status,
      details: s.payload,
    })),
    ["id", "created_at", "form", "name", "email", "phone", "organisation", "message", "routed_to", "status", "details"]
  );

  const stamp = new Date().toISOString().slice(0, 10);
  return new NextResponse("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="gcl-submissions-${valid ?? "all"}-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
