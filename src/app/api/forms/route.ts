import { NextResponse, type NextRequest } from "next/server";
import { contactRouting } from "@/lib/config/site";
import { rateLimit } from "@/lib/forms/rate-limit";
import { MIN_FILL_MS, anyFormSchema, routeFor } from "@/lib/forms/schemas";
import { getRepository } from "@/lib/services";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_000;

/**
 * POST /api/forms: one endpoint for all public forms.
 * 1. size + rate limit  2. zod validation  3. spam checks  4. store privately
 */
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (!rateLimit(`forms:${ip}`, 5, 60_000)) {
    return NextResponse.json({ error: "Too many submissions. Please wait a minute and try again." }, { status: 429 });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Submission too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = anyFormSchema.safeParse(body);

  // Spam: honeypot filled or submitted faster than a human could. Pretend success, store nothing.
  const b = body as Record<string, unknown>;
  const tooFast = typeof b?.startedAt === "number" && Date.now() - b.startedAt < MIN_FILL_MS;
  if ((typeof b?.website === "string" && b.website.length > 0) || tooFast) {
    return NextResponse.json({ ok: true, id: "received" });
  }

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const d = parsed.data;
  const route = routeFor[d.formType];

  if (d.formType === "newsletter") {
    try {
      const { id } = await getRepository().createSubmission({
        type: "newsletter",
        name: "Newsletter subscriber",
        email: d.email,
        phone: null,
        organisation: null,
        message: null,
        payload: { source: "footer", consent: "implied-by-submit" },
        routedTo: route,
      });
      return NextResponse.json({ ok: true, id });
    } catch (err) {
      console.error("[forms] newsletter store failed", err);
      return NextResponse.json({ error: "We couldn't subscribe you right now. Please try again shortly." }, { status: 500 });
    }
  }

  // Everything not stored in a dedicated column goes into payload
  const { name, email, phone, organisation, message, formType, consent, website, startedAt, ...rest } = d;
  void website; void startedAt;

  try {
    const { id } = await getRepository().createSubmission({
      type: formType,
      name,
      email,
      phone: phone || null,
      organisation: organisation || null,
      message: message || null,
      payload: { ...rest, consent, userAgent: req.headers.get("user-agent")?.slice(0, 200) ?? null },
      routedTo: route,
    });

    // Hook point: send a notification to contactRouting[route] (Resend, Postmark,
    // a Neon Function, or a Laravel queue job). Kept out of the demo on purpose.
    void contactRouting[route];

    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[forms] store failed", err);
    return NextResponse.json({ error: "We couldn't save your submission. Please try again shortly." }, { status: 500 });
  }
}
