import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/env";

export async function createSupabaseServerClient() {
  const env = getSupabaseEnv();
  if (!env) {
    return {
      auth: {
        getUser: async () => ({ data: { user: null }, error: null }),
        signInWithPassword: async () => ({ data: null, error: new Error("Supabase env not configured.") }),
        signUp: async () => ({ data: null, error: new Error("Supabase env not configured.") }),
        resetPasswordForEmail: async () => ({ data: null, error: new Error("Supabase env not configured.") }),
        updateUser: async () => ({ data: null, error: new Error("Supabase env not configured.") }),
        signOut: async () => ({ error: null }),
      },
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({ data: null, error: null }),
          }),
          order: () => ({
            eq: () => ({
              maybeSingle: async () => ({ data: null, error: null }),
            }),
          }),
          upsert: async () => ({ error: null }),
          insert: async () => ({ error: null }),
        }),
      }),
    } as any;
  }

  const { url, anonKey } = env;
  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options: Record<string, unknown> }>) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Server Components cannot always set cookies; middleware handles refresh.
        }
      },
    },
  });
}
