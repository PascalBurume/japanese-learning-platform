import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// ─── Server client ────────────────────────────────────────────────────────────
// Use in Server Components, API Routes, and Server Actions
export async function createServerComponentClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          // In Server Components cookies are read-only. Session refresh is
          // handled by middleware.ts — silently swallow all set attempts here.
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              const result = cookieStore.set(name, value, options);
              // Next.js 15+ may return a rejected Promise instead of throwing
              if (result instanceof Promise) result.catch(() => {});
            });
          } catch {
            // synchronous throw from read-only context — safe to ignore
          }
        },
      },
    }
  );
}

// ─── Get authenticated user (server-side) ────────────────────────────────────
// Returns the user or null. Use in API routes to verify auth.
export async function getAuthUser() {
  const supabase = await createServerComponentClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}
