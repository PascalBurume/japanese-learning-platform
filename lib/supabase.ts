import { createBrowserClient } from "@supabase/ssr";

// ─── Browser client ──────────────────────────────────────────────────────────
// Use in "use client" components — lazy init to avoid SSR prerender errors
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""
  );
}
