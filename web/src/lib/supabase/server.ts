import { createServerClient } from "@supabase/ssr";
import { createClient as createAdmin, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export const MISSING_SERVICE_ROLE =
  "Thiếu SUPABASE_SERVICE_ROLE_KEY trong web/.env.local. Vào Supabase → Project Settings → API, copy khóa service_role (secret), dán vào biến này rồi khởi động lại npm run dev. Không thêm NEXT_PUBLIC_ và không dùng anon key.";

/** Client server-only, bỏ qua RLS. Không import từ component trình duyệt. */
export function createAdminClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key || key === anon) return null;
  return createAdmin(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: object }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            /* set from Server Component */
          }
        },
      },
    },
  );
}
