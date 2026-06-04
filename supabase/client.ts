import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/env";

export function createSupabaseBrowserClient() {
  const env = getSupabaseEnv();
  if (!env) {
    throw new Error("Missing Supabase environment variables.");
  }

  return createBrowserClient(env.url, env.anonKey);
}
