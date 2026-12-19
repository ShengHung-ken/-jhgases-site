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

// 文章區塊遷移：舊自訂頁（img+intro+sections）與舊消息（body）自動轉成 blocks，內容不遺失。
// blocks 已存在（包含空陣列＝使用者刪光）就不再轉，避免刪掉的內容復活。
export function legacyToBlocks(page: any): any[] {
  const blocks: any[] = [];
  if (page?.img) blocks.push({ type: "img", img: page.img, caption: "" });
  if (page?.intro) blocks.push({ type: "p", text: page.intro });
  for (const sec of page?.sections || []) {
    if (sec.title) blocks.push({ type: "h2", text: sec.title });
    if (sec.img) blocks.push({ type: "img", img: sec.img, caption: "" });
    if (sec.text) blocks.push({ type: "p", text: sec.text });
    if (sec.href) blocks.push({ type: "button", btn: sec.btn || "了解更多", href: sec.href });
  }
  return blocks;
}
export function migrateContent(c: any): any {
  if (!c || typeof c !== "object") return c;
  for (const page of c.customPages || []) if (page) {
    if (page.blocks === undefined) page.blocks = legacyToBlocks(page);
    if (!page.mode) page.mode = (page.sections || []).length ? "article" : "simple";
    if (page.sideTitle === undefined) page.sideTitle = page.sections?.[0]?.title || "";
    if (page.intro === undefined) page.intro = "";
    if (page.img === undefined) page.img = "";
  }
  for (const n of c.news || []) if (n) {
    if (n.blocks === undefined) n.blocks = n.body ? [{ type: "p", text: n.body }] : [];
    if (!n.mode) n.mode = "article";
  }
  for (const sec of c.pages?.about?.extraSections || []) if (sec && sec.blocks === undefined) sec.blocks = [];
  return c;
}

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
          setState({ c: migrateContent(deepMerge(DEFAULT_CONTENT, data.content)), source: "supabase" });
          return;
        }
      }
      // 未接 Supabase（本機預覽）：讀後台示範模式存的本機內容，讓編輯→前台可驗證
      try {
        const local = localStorage.getItem("jhs_content_demo");
        if (local) setState({ c: migrateContent(deepMerge(DEFAULT_CONTENT, JSON.parse(local))), source: "local-demo" });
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
