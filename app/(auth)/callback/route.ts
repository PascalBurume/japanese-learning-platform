import { NextResponse } from "next/server";
import { createServerComponentClient } from "@/lib/supabase-server";
import { prisma } from "@/lib/prisma";
import type { EmailOtpType } from "@supabase/supabase-js";

// GET /callback — handles both PKCE (code) and OTP (token_hash) magic links
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const next = url.searchParams.get("next") ?? "/dashboard";

  const supabase = await createServerComponentClient();

  let authError: string | null = null;

  if (tokenHash && type) {
    // OTP / magic-link flow (no PKCE cookie needed)
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    if (error) authError = error.message;
  } else if (code) {
    // PKCE flow (requires code-verifier cookie from same browser session)
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) authError = error.message;
  } else {
    return NextResponse.redirect(new URL("/login?error=missing_code", req.url));
  }

  if (authError) {
    console.error("Auth callback error:", authError);
    return NextResponse.redirect(new URL("/login?error=auth_failed", req.url));
  }

  // Provision a Prisma User record on first login
  const { data: { user: authUser } } = await supabase.auth.getUser();
  if (authUser) {
    await prisma.user.upsert({
      where: { id: authUser.id },
      create: { id: authUser.id, email: authUser.email! },
      update: { email: authUser.email! },
    });
  }

  return NextResponse.redirect(new URL(next, req.url));
}
