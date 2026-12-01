import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth/server";

/** Proxies Better Auth requests from the browser to Neon Auth. */
const auth = getAuth();
const notConfigured = () => NextResponse.json({ error: "Authentication is not configured" }, { status: 503 });
const handlers = auth?.handler();

export const GET = handlers?.GET ?? notConfigured;
export const POST = handlers?.POST ?? notConfigured;
export const PUT = handlers?.PUT ?? notConfigured;
export const DELETE = handlers?.DELETE ?? notConfigured;
export const PATCH = handlers?.PATCH ?? notConfigured;
