import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = (() => {
  if (!supabaseUrl || !supabaseAnonKey) {
    return new Proxy({} as any, {
      get(_, prop) {
        throw new Error(
          `Supabase client was accessed but is not initialized. NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be defined in your environment variables. Attempted to access property: ${String(prop)}`
        );
      }
    });
  }
  return createClient(supabaseUrl, supabaseAnonKey);
})();