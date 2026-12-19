"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import defaults from "./default-content.json";
import { getSupabaseClient } from "./supabase";

export type Content = typeof defaults & Record<string, any>;
export const DEFAULT_CONTENT = defaults as Content;
const Ctx = createContext<{ c: Content; source: string; lang: string; setLang: (l: string) => void }>({ c: DEFAULT_CONTENT, source: "default", lang: "zh-tw", setLang: () => {} });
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

export function ContentProvider({ children, override }: { children: ReactNode; override?: Content }) {
  const [state, setState] = useState<{ c: Content; source: string }>({ c: DEFAULT_CONTENT, source: "default" });
  const [lang, setLangState] = useState("zh-tw");
  useEffect(() => { try { const l = localStorage.getItem("jhs_lang"); if (l) setLangState(l); } catch {} }, []);
  const setLang = (l: string) => { setLangState(l); try { localStorage.setItem("jhs_lang", l); } catch {} };
  useEffect(() => {
    if (override) return;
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
  }, [override]);
  // 進階設定的搜尋標題/說明在首頁生效（靜態 metadata 是預設值，載入後以內容為準）
  const eff = override || state.c;
  useEffect(() => {
    if (override) return;
    const path = window.location.pathname.replace(/\/+$/, "");
    if (path !== "" && !path.endsWith("/jhgases-site")) return; // 只套首頁，不蓋各頁標題
    const apply = () => {
      if (eff.seo?.title && document.title !== eff.seo.title) document.title = eff.seo.title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && eff.seo?.description && meta.getAttribute("content") !== eff.seo.description) meta.setAttribute("content", eff.seo.description);
    };
    apply();
    // Next 的 metadata 會在 hydration 後把標題寫回預設值，盯著 head 再套一次
    const mo = new MutationObserver(apply);
    mo.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true });
    const t = setTimeout(() => mo.disconnect(), 5000);
    return () => { mo.disconnect(); clearTimeout(t); };
  }, [eff, override]);
  // 後台視覺編輯：override 為正在編輯的 content，改了即時反映，不另外抓雲端
  return <Ctx.Provider value={override ? { c: override, source: "admin-edit", lang, setLang } : { ...state, lang, setLang }}>{children}</Ctx.Provider>;
}
