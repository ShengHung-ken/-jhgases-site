"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import defaults from "./default-content.json";
import { getSupabaseClient } from "./supabase";

export type Content = typeof defaults & Record<string, any>;
export const DEFAULT_CONTENT = defaults as Content;
const Ctx = createContext<{ c: Content; source: string }>({ c: DEFAULT_CONTENT, source: "default" });
export const useContent = () => useContext(Ctx);

function deepMerge(base: any, over: any): any {
  if (Array.isArray(over)) return over;
  if (over && typeof over === "object") {
    const out = { ...(base || {}) };
    for (const k of Object.keys(over)) out[k] = deepMerge(base?.[k], over[k]);
    return out;
  }
  return over === undefined ? base : over;
}
export { deepMerge };

export function ContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ c: Content; source: string }>({ c: DEFAULT_CONTENT, source: "default" });
  useEffect(() => {
    (async () => {
      const sb = getSupabaseClient();
      if (sb) {
        const { data, error } = await sb.from("jhs_site_content").select("content").eq("id", 1).maybeSingle();
        if (!error && data?.content) {
          setState({ c: deepMerge(DEFAULT_CONTENT, data.content), source: "supabase" });
          return;
        }
      }
      // 未接 Supabase（本機預覽）：讀後台示範模式存的本機內容，讓編輯→前台可驗證
      try {
        const local = localStorage.getItem("jhs_content_demo");
        if (local) setState({ c: deepMerge(DEFAULT_CONTENT, JSON.parse(local)), source: "local-demo" });
      } catch {}
    })();
  }, []);
  return <Ctx.Provider value={state}>{children}</Ctx.Provider>;
}
