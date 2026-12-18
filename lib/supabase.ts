import { createClient, SupabaseClient } from "@supabase/supabase-js";

// 比照鈦鼎官網 lib/supabase.ts：未設定環境變數時回傳 null，前台改用內建預設內容。
let client: SupabaseClient | null = null;
export function getSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!client) client = createClient(url, key);
  return client;
}
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
// 內容裡的 /img/... 是站內圖片，GitHub Pages 專案站需補 basePath；外部網址不動。
export function imgSrc(src?: string): string {
  if (!src) return "";
  if (src.startsWith("/img/")) return BASE_PATH + src;
  return src;
}
