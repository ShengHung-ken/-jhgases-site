"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { DEFAULT_CONTENT, deepMerge } from "@/lib/content";
import { getSupabaseClient, imgSrc } from "@/lib/supabase";

// 後台順序照前台由上往下（使用者定案）：選單→首頁→產品→服務→關於→實績→消息→聯絡→據點→留言
const GROUPS: { id: string; icon: string; name: string; desc: string; paths: string[] }[] = [
  { id: "menu", icon: "🧭", name: "改選單分類", desc: "網站最上面：新增／改名／排序選單與下拉", paths: ["menu", "customPages"] },
  { id: "home", icon: "✏️", name: "改首頁", desc: "大圖標題、黑服務列、關於我們、選擇京和、ISO、聯絡橫幅", paths: ["heroImg", "hero", "home", "certificates"] },
  { id: "products", icon: "🧪", name: "改產品", desc: "產品分類、名稱、照片、規格、上下架", paths: ["categories", "products", "n2oPage"] },
  { id: "services", icon: "🛠", name: "改服務", desc: "六項服務的名稱、說明、照片", paths: ["services", "pages.services"] },
  { id: "about", icon: "🏢", name: "改關於京和", desc: "公司簡介、沿革、榮譽、工安環保、加入我們", paths: ["pages.about"] },
  { id: "partners", icon: "🤝", name: "改合作實績", desc: "實績文字與客戶標誌", paths: ["pages.partners"] },
  { id: "news", icon: "📰", name: "發最新消息", desc: "公司消息、產業消息、人才招募", paths: ["news", "pages.news"] },
  { id: "contact", icon: "✉️", name: "改聯絡我們", desc: "聯絡頁文字與表單標籤", paths: ["pages.contact", "ui"] },
  { id: "locations", icon: "📍", name: "改據點與電話地址", desc: "五據點、電話、信箱、地址、營業時間（改一次全站同步）", paths: ["mapImg", "locations", "company"] },
  { id: "inbox", icon: "💬", name: "看詢價留言", desc: "客人從網站送來的留言", paths: [] },
  { id: "advanced", icon: "⚙️", name: "進階設定", desc: "平常不用打開：搜尋顯示文字、三語標題", paths: ["seo", "heroI18n"] },
];
const LABELS: Record<string, string> = {
  name: "名稱", title: "標題", text: "文字", desc: "說明", img: "圖片", href: "連結", on: "顯示",
  children: "下拉項目", en: "英文小標", sub: "副標", icon: "圖示", id: "代號（英文，勿隨意改）",
  cat: "分類代號", specs: "規格表", a: "欄位一", b: "欄位二", c: "欄位三", date: "日期", body: "內文",
  addr: "地址", phone: "電話", email: "信箱", fax: "傳真", hours: "營業時間", copyright: "版權文字",
  kicker: "小標", en1: "英文第一行", en2: "英文第二行", heroImg: "首頁大圖", intro: "介紹",
  sections: "段落", items: "項目", words: "文字", note: "備註標籤", placeholder: "佔位文字",
  bannerEn: "橫幅英文", bannerTitle: "橫幅標題", bannerImg: "橫幅背景圖", mapImg: "地圖圖片", timeline: "沿革", year: "年份", logos: "標誌",
  type: "類型", warn: "警示文字", tag: "標籤", menu: "選單項目", customPages: "自訂頁面", categories: "產品分類", products: "產品列表", services: "服務列表", news: "消息列表", locations: "據點列表", company: "公司資訊", hero: "首頁大圖文字", home: "首頁各區塊", certificates: "ISO 證書", pages: "頁面", about: "關於京和頁", partners: "合作實績頁", contact: "聯絡我們頁", n2oPage: "產品詳細頁", ui: "介面文字", seo: "搜尋顯示", heroI18n: "三語標題",
};
const label = (k: string) => LABELS[k] || k;
// 代號等技術欄位是程式內部對應用的，不顯示給管理者，避免誤改（資料仍保留）
const HIDDEN_KEYS = new Set(["id", "key", "cat", "type"]);
const isImg = (k: string, v: any) => k === "img" || k === "heroImg" || k === "bannerImg" || k === "mapImg" || (typeof v === "string" && v.startsWith("/img/"));

function getPath(o: any, path: string) { return path.split(".").reduce((a, k) => a?.[k], o); }
function setPath(o: any, path: string, v: any) {
  const ks = path.split("."); let cur = o;
  ks.slice(0, -1).forEach((k) => (cur = cur[k]));
  cur[ks[ks.length - 1]] = v;
}

export default function AdminPage() {
  const [content, setContent] = useState<any>(null);
  const [group, setGroup] = useState("dashboard");
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState("");
  const [demo, setDemo] = useState(false);
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [inbox, setInbox] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const sb = getSupabaseClient();
      if (!sb) {
        setDemo(true); setAuthed(true);
        let local = null;
        try { local = localStorage.getItem("jhs_content_demo"); } catch {}
        setContent(local ? deepMerge(DEFAULT_CONTENT, JSON.parse(local)) : structuredClone(DEFAULT_CONTENT));
        try { setInbox(JSON.parse(localStorage.getItem("jhs_inquiries_demo") || "[]")); } catch {}
        return;
      }
      const { data: { user } } = await sb.auth.getUser();
      if (!user) { setAuthed(false); return; }
      setAuthed(true);
      const { data } = await sb.from("jhs_site_content").select("content").eq("id", 1).maybeSingle();
      setContent(data?.content ? deepMerge(DEFAULT_CONTENT, data.content) : structuredClone(DEFAULT_CONTENT));
      const { data: rows } = await sb.from("jhs_inquiries").select("*").order("created_at", { ascending: false }).limit(100);
      setInbox(rows || []);
    })();
  }, []);

  function update(path: string, v: any) {
    setContent((prev: any) => { const next = structuredClone(prev); setPath(next, path, v); return next; });
    setDirty(true); setSaved("");
  }
  async function save() {
    const sb = getSupabaseClient();
    if (!sb) {
      try { localStorage.setItem("jhs_content_demo", JSON.stringify(content)); } catch {}
      setDirty(false); setSaved("已儲存 ✓（示範模式：存在這台裝置；正式版接雲端後同步所有客人）");
      return;
    }
    // upsert：第一次儲存自動建立 id=1 這列（RLS 已允許登入者 insert+update，修正鈦鼎首次儲存未測問題）
    const { error } = await sb.from("jhs_site_content").upsert({ id: 1, content, updated_at: new Date().toISOString() });
    if (error) setSaved("儲存失敗：" + error.message);
    else { setDirty(false); setSaved("已儲存 ✓ 客人重新整理網站就會看到新內容。"); }
  }
  async function upload(file: File, path: string) {
    const sb = getSupabaseClient();
    if (!sb) { // 示範模式：讀成本機預覽圖
      const r = new FileReader();
      r.onload = () => update(path, String(r.result));
      r.readAsDataURL(file); return;
    }
    const name = `uploads/${Date.now()}-${file.name.replace(/[^\w.\-]/g, "_")}`;
    const { error } = await sb.storage.from("jhs-images").upload(name, file, { upsert: true });
    if (error) { alert("上傳失敗：" + error.message + "（可改貼圖片網址）"); return; }
    const { data } = sb.storage.from("jhs-images").getPublicUrl(name);
    update(path, data.publicUrl);
  }

  if (authed === false) return (
    <div className="login-box"><h1>請先登入</h1><p>後台需要管理員登入。</p><Link className="btn" href="/login/">前往登入</Link></div>);
  if (!content) return <div className="login-box">載入中…</div>;
  const g = GROUPS.find((x) => x.id === group);

  return (
    <div>
      <div className="admin-top">
        <div><b>JHG∧SES 京和網站管理</b> {demo && <span className="tag">示範模式</span>}</div>
        <div style={{ fontSize: 14 }}>{demo ? "尚未接雲端：修改存在這台裝置，正式版同步所有客人" : "雲端已連線：儲存後客人即時看到"}　<Link href="/" style={{ color: "var(--mustard)", fontWeight: 800 }}>回前台</Link></div>
      </div>
      <div className="admin-layout">
        <aside className="admin-side">
          <button className={group === "dashboard" ? "on" : ""} onClick={() => setGroup("dashboard")}>🏠 總覽</button>
          {GROUPS.map((x) => (
            <button key={x.id} className={group === x.id ? "on" : ""} onClick={() => setGroup(x.id)}>{x.icon} {x.name}</button>
          ))}
        </aside>
        <main className="admin-main">
          {group === "dashboard" ? (
            <>
              <h1>想改什麼？點下面卡片就可以</h1>
              <p className="notice">後台順序照前台由上往下排：選單在最上面，往下依序是首頁、產品、服務、關於、實績、消息、聯絡、據點。不用懂電腦，改完按「儲存」就好。</p>
              <div className="cards3">
                {GROUPS.map((x) => (
                  <button key={x.id} className="pcard" style={{ textAlign: "left", cursor: "pointer", background: "#fff" }} onClick={() => setGroup(x.id)}>
                    <div className="tx"><div style={{ fontSize: 34 }}>{x.icon}</div><h3>{x.name}</h3><p>{x.desc}</p></div>
                  </button>))}
              </div>
            </>
          ) : group === "inbox" ? (
            <>
              <button className="back-link" onClick={() => setGroup("dashboard")}>← 回總覽</button>
              <h1>看詢價留言</h1>
              <p>客人從網站送來的留言都在這裡，可以直接回信。</p>
              {inbox.length === 0 && <p className="notice">目前沒有留言。</p>}
              {inbox.map((m: any, i: number) => (
                <div className="group-box" key={m.id || i}>
                  <b>{m.name}</b>　<a href={`mailto:${m.email}`}>{m.email}</a>
                  <div style={{ color: "#778", fontSize: 14 }}>{m.created_at ? new Date(m.created_at).toLocaleString("zh-TW") : ""}</div>
                  <p style={{ whiteSpace: "pre-wrap" }}>{m.message}</p>
                </div>))}
            </>
          ) : (
            <>
              <button className="back-link" onClick={() => setGroup("dashboard")}>← 回總覽</button>
              <h1>{g?.icon} {g?.name}</h1>
              <p>{g?.desc}。改完按最下面「儲存」。</p>
              {group === "menu" && (
                <div className="group-box"><h3>＋ 新增一欄選單</h3>
                  <p>填名稱按建立，會自動建一個新頁面，內容在下面「自訂頁面」編輯；下拉項目在該分類的 children 裡新增。</p>
                  <AddCategory onAdd={(name: string) => {
                    const id = "page-" + Date.now();
                    const next = structuredClone(content);
                    next.customPages = [...(next.customPages || []), { id, title: name, en: "Page", intro: `這是「${name}」頁面，內容可以在後台編輯。`, img: "", sections: [{ title: "段落標題", text: "段落內容", img: "" }] }];
                    next.menu = [...next.menu, { id, key: id, name, href: `page.html?id=${id}`, type: "custom", on: true, children: [] }];
                    setContent(next); setDirty(true); setSaved("");
                  }} />
                </div>
              )}
              {group === "home" && (
                <div className="group-box"><h3>首頁即時預覽</h3>
                  <div style={{ background: `linear-gradient(rgba(4,42,56,.55),rgba(4,42,56,.35)),url(${imgSrc(content.heroImg)}) center/cover`, color: "#fff", padding: "36px 28px", textAlign: "right" }}>
                    <p style={{ color: "var(--mustard)", fontWeight: 700 }}>{content.hero.kicker}</p>
                    <h2 style={{ fontSize: 34, margin: "6px 0" }}>{content.hero.title}</h2>
                    <p className="serif" style={{ color: "var(--mustard)" }}>{content.hero.en1}<br />{content.hero.en2}</p>
                    <p>{content.hero.sub}</p>
                  </div>
                </div>
              )}
              {g?.paths.map((p) => <Editor key={p} path={p} k={p.split(".").pop() || p} content={content} update={update} upload={upload} />)}
              <div className="save-bar">
                <button className="big-save" onClick={save}>儲存{dirty ? " ●" : ""}</button>
                <span>{saved || (dirty ? "有修改還沒儲存" : "")}</span>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function Editor({ path, k, content, update, upload, depth = 0 }: { path: string; k: string; content: any; update: (p: string, v: any) => void; upload: (f: File, p: string) => void; depth?: number }) {
  const v = getPath(content, path);
  if (typeof v === "boolean") return (
    <div className="field"><label><input type="checkbox" checked={v} onChange={(e) => update(path, e.target.checked)} /> {label(k)}</label></div>);
  if (typeof v === "string" || typeof v === "number") return (
    <div className="field"><label>{label(k)}</label>
      {isImg(k, v) && v ? <img className="img-prev" src={imgSrc(String(v))} alt="" /> : null}
      {String(v).length > 60
        ? <textarea value={v} onChange={(e) => update(path, typeof v === "number" ? Number(e.target.value) : e.target.value)} />
        : <input type="text" value={v} onChange={(e) => update(path, typeof v === "number" ? Number(e.target.value) : e.target.value)} />}
      {isImg(k, v) && (
        <div className="row-btns">
          <label className="small-btn">點我換圖片<input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], path)} /></label>
          <span style={{ color: "#778" }}>或把圖片網址貼在上面欄位</span>
        </div>)}
    </div>);
  if (Array.isArray(v)) return (
    <div className="group-box"><h3>{label(k)}</h3>
      {v.map((item: any, i: number) => (
        <details className="arr-item fold" key={i}>
          <summary>
            {item?.img ? <img className="fold-thumb" src={imgSrc(item.img)} alt="" /> : null}
            <b>{item?.name || item?.title || `第 ${i + 1} 項`}</b>
            <span className="fold-hint">點開編輯</span>
          </summary>
          <div className="row-btns">
            <button className="small-btn" onClick={() => { if (i > 0) { const a = [...v]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; update(path, a); } }}>↑ 上移</button>
            <button className="small-btn" onClick={() => { if (i < v.length - 1) { const a = [...v]; [a[i + 1], a[i]] = [a[i], a[i + 1]]; update(path, a); } }}>↓ 下移</button>
            <button className="small-btn" onClick={() => { const a = [...v]; a.splice(i + 1, 0, structuredClone(item)); update(path, a); }}>複製</button>
            <button className="small-btn" onClick={() => { if (confirm("確定刪除這一項？")) update(path, v.filter((_: any, j: number) => j !== i)); }}>刪除</button>
          </div>
          {typeof item === "object" && item !== null
            ? Object.keys(item).filter((kk) => !HIDDEN_KEYS.has(kk)).map((kk) => <Editor key={kk} path={`${path}.${i}.${kk}`} k={kk} content={content} update={update} upload={upload} depth={depth + 1} />)
            : <Editor path={`${path}.${i}`} k={k} content={content} update={update} upload={upload} depth={depth + 1} />}
        </details>))}
      <button className="small-btn" onClick={() => {
        const sample = v.length ? structuredClone(v[v.length - 1]) : "";
        if (sample && typeof sample === "object") { if ("name" in sample) sample.name = "新項目"; if ("title" in sample) sample.title = "新標題"; if ("id" in sample) sample.id = "item-" + Date.now(); }
        update(path, [...v, sample]);
      }}>＋ 新增一項</button>
    </div>);
  if (v && typeof v === "object") {
    const inner = Object.keys(v).filter((kk) => !HIDDEN_KEYS.has(kk)).map((kk) => <Editor key={kk} path={`${path}.${kk}`} k={kk} content={content} update={update} upload={upload} depth={depth + 1} />);
    if (depth === 0) return <div className="group-box"><h3>{label(k)}</h3>{inner}</div>;
    return (
      <details className="group-box fold">
        <summary><b>{v.title || v.name || label(k)}</b><span className="fold-hint">點開編輯</span></summary>
        {inner}
      </details>);
  }
  return null;
}

function AddCategory({ onAdd }: { onAdd: (name: string) => void }) {
  const [name, setName] = useState("");
  return (
    <div className="row-btns">
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="新分類名稱，例：下載專區"
        style={{ padding: "11px 12px", border: "1px solid #b9ccd4", fontSize: 16, minWidth: 240 }} />
      <button className="big-save" onClick={() => { if (name.trim()) { onAdd(name.trim()); setName(""); } }}>建立這個分類</button>
    </div>
  );
}
