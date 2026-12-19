"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ContentProvider, DEFAULT_CONTENT, deepMerge, migrateContent } from "@/lib/content";
import { HomePage, AboutPage, ProductsPage, ProductDetail, ServicesPage, PartnersPage, NewsPage, NewsArticleView, ContactPage, CustomPageView } from "@/components/pages";
import { Header, Footer, Locations } from "@/components/chrome";
import { getSupabaseClient, imgSrc } from "@/lib/supabase";

// 後台順序照前台由上往下（使用者定案）：選單→首頁→產品→服務→關於→實績→消息→聯絡→據點→留言
const GROUPS: { id: string; name: string; desc: string; paths: string[] }[] = [
  { id: "menu", name: "改選單分類", desc: "網站最上面：新增／改名／排序選單與下拉", paths: ["menu", "customPages"] },
  { id: "home", name: "改首頁", desc: "大圖標題、黑服務列、關於我們、選擇京和、ISO、聯絡橫幅", paths: ["heroImg", "hero", "home", "certificates"] },
  { id: "products", name: "改產品", desc: "產品分類、名稱、照片、規格、上下架", paths: ["categories", "products", "n2oPage"] },
  { id: "services", name: "改服務", desc: "六項服務的名稱、說明、照片", paths: ["services", "pages.services"] },
  { id: "about", name: "改關於京和", desc: "公司簡介、沿革、榮譽、工安環保、加入我們", paths: ["pages.about"] },
  { id: "partners", name: "改合作實績", desc: "實績文字與客戶標誌", paths: ["pages.partners"] },
  { id: "news", name: "發最新消息", desc: "公司消息、產業消息、人才招募", paths: ["news", "pages.news"] },
  { id: "contact", name: "改聯絡我們", desc: "聯絡頁文字與表單標籤", paths: ["pages.contact", "ui"] },
  { id: "locations", name: "改據點與電話地址", desc: "五據點、電話、信箱、地址、營業時間（改一次全站同步）", paths: ["mapImg", "locations", "company"] },
  { id: "inbox", name: "看詢價留言", desc: "客人從網站送來的留言", paths: [] },
  { id: "advanced", name: "進階設定", desc: "平常不用打開：搜尋顯示文字、三語標題", paths: ["seo", "heroI18n"] },
];
const LABELS: Record<string, string> = {
  name: "名稱", title: "標題", text: "文字", desc: "說明", img: "圖片", href: "連結", on: "顯示",
  children: "下拉項目", en: "英文小標", sub: "副標", icon: "圖示", id: "代號（英文，勿隨意改）",
  cat: "所屬分類", specs: "規格表", a: "欄位一", b: "欄位二", c: "欄位三", date: "日期", body: "內文",
  addr: "地址", phone: "電話", email: "信箱", fax: "傳真", hours: "營業時間", copyright: "版權文字",
  kicker: "小標", en1: "英文第一行", en2: "英文第二行", heroImg: "首頁大圖", intro: "說明文字",
  sections: "舊段落（已轉文章區塊）", blocks: "文章區塊", caption: "圖片說明", sideTitle: "標題（左圖右文／右圖左文）", items: "項目", words: "文字", note: "備註標籤", placeholder: "佔位文字",
  bannerEn: "橫幅英文", bannerTitle: "橫幅標題", bannerImg: "橫幅背景圖（清空還原預設圖）", mapImg: "地圖圖片（清空還原預設圖）", logoImg: "Logo 圖片（清空還原文字字標）", bgImg: "區塊底圖（清空還原黑底）", iconImg: "小圖示圖片（清空還原原本圖示）", footerBgImg: "頁尾底圖（清空還原預設）", svcbar: "黑底服務列", cta: "聯絡我們橫幅", logo: "Logo 文字", logoSub: "Logo 小字", timeline: "沿革", year: "年份", logos: "標誌",
  type: "類型", warn: "警示文字", tag: "標籤", menu: "選單項目", customPages: "自訂頁面", categories: "產品分類", products: "產品列表", services: "服務列表", news: "消息列表", locations: "據點列表", company: "公司資訊", hero: "首頁大圖文字", home: "首頁各區塊", certificates: "ISO 證書", pages: "頁面", about: "關於京和頁", partners: "合作實績頁", contact: "聯絡我們頁", n2oPage: "產品詳細頁", ui: "介面文字", seo: "搜尋顯示", heroI18n: "三語標題", languages: "語系清單", url: "連結網址", noteLink: "備註連結文字", noteEnd: "備註結尾", backBtn: "回產品資訊按鈕",
  adminLinkText: "網站管理連結文字", addInquiryBtn: "加入詢價按鈕", backHomeText: "回首頁文字", readMore: "Read More 文字",
  topAddrIcon: "上方地址小圖示", topPhoneIcon: "上方電話小圖示", topMailIcon: "上方信箱小圖示", searchIcon: "搜尋小圖示",
  inquiryIcon: "詢價清單小圖示", burgerIcon: "手機選單小圖示", mapPinIcon: "地圖圖釘小圖示", certIcon: "證書獎牌小圖示",
  heroPrev: "大圖左箭頭", heroNext: "大圖右箭頭", isoPrev: "證書左箭頭", isoNext: "證書右箭頭",
  searchPlaceholder: "搜尋框提示文字", scrollTop: "回頂部文字", crumbHome: "麵包屑首頁文字", crumbMid: "麵包屑中段文字",
  serviceBtn: "服務按鈕文字", inquiryBtn: "產品詢價按鈕", contactBtn: "產品聯絡按鈕", specHeads: "規格表表頭",
  filterAll: "全部篩選按鈕", filterCompany: "公司消息篩選按鈕", filterIndustry: "產業消息篩選按鈕", recruit: "人才招募",
  footerPhoneLabel: "頁尾電話標籤", footerFaxLabel: "頁尾傳真標籤", footerEmailLabel: "頁尾信箱標籤",
  footerHoursLabel: "頁尾營業時間標籤", footerAddressLabel: "頁尾地址標籤", btn: "按鈕文字",
  notFoundTitle: "找不到頁面標題", notFoundText: "找不到頁面文字", formNameLabel: "表單姓名標籤",
  formEmailLabel: "表單信箱標籤", formMessageLabel: "表單訊息標籤", formBtn: "表單送出按鈕",
};
const label = (k: string) => LABELS[k] || k;
// 代號等技術欄位是程式內部對應用的，不顯示給管理者，避免誤改（資料仍保留）
const HIDDEN_KEYS = new Set(["id", "key", "type", "mode", "formNote", "formMode", "formEmail", "formLink", "formNotifyEmail", "note", "timelineNote", "placeholder", "tag", "longDesc", "detail", "tags", "specNote"]);
const HIDDEN_PATHS = [/^customPages\.\d+\.sections$/, /^ui\.adminLink$/, /^pages\.about\.join\.(btn|cards)$/, /^pages\.partners\.logos\.\d+\.sub$/, /^pages\.news\.recruit\.en$/];
const isHidden = (path: string, k: string) => HIDDEN_KEYS.has(k) || HIDDEN_PATHS.some((r) => r.test(path));
const isImg = (k: string, v: any) => k === "img" || k === "heroImg" || k === "bannerImg" || k === "mapImg" || k === "logoImg" || k === "bgImg" || k === "iconImg" || k === "footerBgImg" || (typeof v === "string" && v.startsWith("/img/"));

function getPath(o: any, path: string) { return path.split(".").reduce((a, k) => a?.[k], o); }
function setPath(o: any, path: string, v: any) {
  const ks = path.split("."); let cur = o;
  ks.slice(0, -1).forEach((k) => (cur = cur[k]));
  cur[ks[ks.length - 1]] = v;
}


// 選單連結設定：站內頁面/區塊清單（href 沿用既有格式，routeHref 轉前台路由）
function linkOptions(c: any): { group: string; items: { label: string; href: string }[] }[] {
  const about = c.pages?.about || {};
  return [
    { group: "主要頁面", items: [
      { label: "首頁", href: "index.html" },
      { label: "關於京和（整頁）", href: "about.html" },
      { label: "產品資訊（整頁）", href: "products.html" },
      { label: "服務項目（整頁）", href: "services.html" },
      { label: "合作實績（整頁）", href: "partners.html" },
      { label: "最新消息（整頁）", href: "news.html" },
      { label: "聯絡我們（整頁）", href: "contact.html" },
    ]},
    { group: "關於京和的區塊", items: [
      { label: `關於京和－${about.intro?.title || "公司簡介"}`, href: "about.html#intro" },
      { label: `關於京和－${about.timelineTitle || "公司沿革"}`, href: "about.html#timeline" },
      { label: `關於京和－${about.glory?.title || "榮譽事蹟"}`, href: "about.html#glory" },
      { label: `關於京和－${about.safety?.title || "工安環保"}`, href: "about.html#safety" },
      { label: `關於京和－${c.certificates?.title || "ISO證書"}`, href: "about.html#iso" },
      { label: `關於京和－${about.join?.title || "加入我們"}`, href: "about.html#join" },
      ...(about.extraSections || []).map((x: any, i: number) => ({ label: `關於京和－${x.title || `段落${i + 1}`}`, href: `about.html#extra-${i}` })),
    ]},
    { group: "產品資訊的分類", items: (c.categories || []).filter((x: any) => x.on !== false).map((x: any) => ({ label: `產品資訊－${x.name}`, href: `products.html#${x.id}` })) },
    { group: "產品詳細頁", items: (c.products || []).filter((x: any) => x.on !== false).map((x: any) => ({ label: `產品－${x.name}`, href: (DEFAULT_CONTENT.products || []).some((d: any) => d.id === x.id) ? `/products/${x.id}/` : `/products/detail/?id=${encodeURIComponent(x.id)}` })) },
    { group: "服務項目的區塊", items: (c.services || []).map((x: any) => ({ label: `服務項目－${x.name}`, href: `services.html#${x.id}` })) },
    { group: "最新消息的區塊", items: [
      { label: `最新消息－${c.pages?.news?.filterCompany || "公司消息"}`, href: "news.html#company" },
      { label: `最新消息－${c.pages?.news?.filterIndustry || "產業消息"}`, href: "news.html#industry" },
      { label: `最新消息－${c.pages?.news?.recruit?.title || "人才招募"}`, href: "news.html#recruit" },
    ]},
    { group: "自己新增的頁面", items: (c.customPages || []).map((x: any) => ({ label: `自訂頁面－${x.title}`, href: `page.html?id=${x.id}` })) },
  ].filter((g) => g.items.length);
}
function describeHref(c: any, href: string): string {
  if (!href) return "尚未設定";
  if (/^https?:\/\//.test(href)) return `外部網站：${href}`;
  for (const g of linkOptions(c)) for (const it of g.items) if (it.href === href) return it.label;
  return href;
}

export default function AdminPage() {
  const [content, setContent] = useState<any>(null);
  const [group, setGroup] = useState("dashboard");
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState("");
  const [demo, setDemo] = useState(false);
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [inbox, setInbox] = useState<any[]>([]);
  const [editing, setEditing] = useState<{ path: string; value: string } | null>(null);
  const [imgAction, setImgAction] = useState<string | null>(null);
  const [linkSet, setLinkSet] = useState<{ path: string; name: string; mode: string; target: string; url: string; err: string; hrefKey: string; nameKey: string; pageMode: string } | null>(null);
  const [detailSlug, setDetailSlug] = useState("n2o");
  const [newsIdx, setNewsIdx] = useState(0);
  const fileRef = useRef<HTMLInputElement>(null);
  const imgPathRef = useRef<string>("");

  useEffect(() => {
    (async () => {
      const sb = getSupabaseClient();
      if (!sb) {
        setDemo(true); setAuthed(true);
        let local = null;
        try { local = localStorage.getItem("jhs_content_demo"); } catch {}
        setContent(migrateContent(local ? deepMerge(DEFAULT_CONTENT, JSON.parse(local)) : structuredClone(DEFAULT_CONTENT)));
        try { setInbox(JSON.parse(localStorage.getItem("jhs_inquiries_demo") || "[]")); } catch {}
        return;
      }
      const { data: { user } } = await sb.auth.getUser();
      if (!user) { setAuthed(false); return; }
      setAuthed(true);
      const { data } = await sb.from("jhs_site_content").select("content").eq("id", 1).maybeSingle();
      setContent(migrateContent(data?.content ? deepMerge(DEFAULT_CONTENT, data.content) : structuredClone(DEFAULT_CONTENT)));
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

  // ---- 視覺編輯：點照片換照片、點文字改文字、＋新增大項目 ----

  function newCustomPage(id: string, title: string, mode: string) {
    return { id, title, en: "Page", bannerImg: "", mode, img: "", sideTitle: "標題，點我修改",
      intro: "說明文字，點我修改。可以寫這頁要介紹的內容。",
      blocks: [{ type: "h2", text: "文章標題，點我修改" }, { type: "p", text: "這是新頁面的第一段，點文字就能改，點照片就能換照片。下面按「＋ 新增區塊」可以加小標題、段落、圖片、清單，寫成一整篇文章。" }] };
  }
  function addItem(kind: string, arg?: string) {
    const uid = (p: string) => `${p}-${Date.now().toString(36)}`;
    setContent((prev: any) => {
      const next = structuredClone(prev);
      if (kind === "category") next.categories = [...next.categories, { id: uid("cat"), name: "新產品分類", en: "New Category", sub: "分類說明，點我修改", img: "", on: true }];
      else if (kind === "product") next.products = [...next.products, { id: uid("prod"), cat: arg, name: "新產品", desc: "產品說明，點我修改", img: "", on: true, warn: "", specs: [] }];
      else if (kind === "service") next.services = [...next.services, { id: uid("svc"), icon: "🛠", name: "新服務項目", desc: "服務說明，點我修改", img: "" }];
      else if (kind === "news") next.news = [{ id: Date.now(), cat: "company", title: "新消息標題", date: new Date().toISOString().slice(0, 10), img: "", body: "消息摘要，點我修改", mode: "article", blocks: [{ type: "p", text: "文章第一段，點我修改。下面可以新增標題、段落、圖片、清單，寫成一整篇文章。" }] }, ...next.news];
      else if (kind === "about-section") next.pages.about.extraSections = [...(next.pages.about.extraSections || []), { en: "Section", title: "新段落標題", img: "", text: "段落說明，點我修改", blocks: [] }];
      else if (kind === "partner-logo") next.pages.partners.logos = [...(next.pages.partners.logos || []), { name: "新客戶", img: "" }];
      else if (kind === "location") next.locations = [...next.locations, { name: "新據點", address: "地址，點我修改", phone: "", email: "" }];
      else if (kind === "menu-category") { const id = uid("page"); next.customPages = [...(next.customPages || []), newCustomPage(id, "新分類", arg || "article")]; next.menu = [...next.menu, { id, key: id, name: "新分類", href: `page.html?id=${id}`, type: "custom", on: true, children: [] }]; }
      else if (kind === "dropdown") { const mi = Number(arg); next.menu[mi].children = [...(next.menu[mi].children || []), { name: "新下拉項目", href: next.menu[mi].href || "index.html" }]; }
      else if (kind === "certificate") next.certificates.items = [...(next.certificates.items || []), { name: "新證書名稱", sub: "證書說明，點我修改", img: "" }];
      else if (kind === "timeline") next.pages.about.timeline = [...(next.pages.about.timeline || []), { year: "年份", text: "沿革說明，點我修改" }];
      else if (kind === "svcbar-item") next.home.svcbar.items = [...next.home.svcbar.items, { icon: "🛠", text: "新小項目，點我修改", iconImg: "" }];
      else if (kind === "safety-word") next.home.safety.words = [...next.home.safety.words, "新字"];
      else if (kind === "spec") { const xi = Number(arg); next.products[xi].specs = [...(next.products[xi].specs || []), ["規格，點我修改", "包裝，點我修改", "備註，點我修改"]]; }
      return next;
    });
    setDirty(true); setSaved("");
  }

  const BLOCK_SAMPLE: Record<string, any> = {
    h2: { type: "h2", text: "大標題，點我修改" },
    h3: { type: "h3", text: "小標題，點我修改" },
    p: { type: "p", text: "段落文字，點我修改。可以寫一整段，換行也會保留。" },
    img: { type: "img", img: "", caption: "" },
    list: { type: "list", items: ["清單項目一，點我修改", "清單項目二，點我修改"] },
    button: { type: "button", btn: "按鈕文字", href: "" },
  };
  function addBlock(basePath: string, type: string) {
    setContent((prev: any) => {
      const next = structuredClone(prev);
      const ks = basePath.split("."); let cur = next;
      ks.slice(0, -1).forEach((k) => (cur = cur[k]));
      const last = ks[ks.length - 1];
      if (!Array.isArray(cur[last])) cur[last] = [];
      cur[last] = [...cur[last], structuredClone(BLOCK_SAMPLE[type] || BLOCK_SAMPLE.p)];
      return next;
    });
    setDirty(true); setSaved("");
  }
  function moveBlock(path: string, dir: number) {
    const ks = path.split("."); const idx = Number(ks[ks.length - 1]);
    const arrPath = ks.slice(0, -1).join(".");
    const arr = getPath(content, arrPath) || [];
    const j = idx + dir;
    if (j < 0 || j >= arr.length) return;
    const nextArr = [...arr]; [nextArr[idx], nextArr[j]] = [nextArr[j], nextArr[idx]];
    update(arrPath, nextArr);
  }
  function addListItem(blockPath: string) {
    const items = getPath(content, `${blockPath}.items`) || [];
    update(`${blockPath}.items`, [...items, "新清單項目，點我修改"]);
  }
  function deleteItem(path: string) {
    const ks = path.split("."); const idx = Number(ks[ks.length - 1]);
    const arrPath = ks.slice(0, -1).join(".");
    const item = getPath(content, path);
    const name = item?.name || item?.title || item?.text || item?.btn || (item?.type === "img" ? "圖片區塊" : item?.type === "list" ? "清單區塊" : undefined) || (typeof item === "string" ? item : `第 ${idx + 1} 項`);
    let msg = `確定刪除「${name}」整個項目？標題、說明和照片會一起刪掉。只想刪照片請點照片選「刪除照片」。`;
    if (/^menu\.\d+$/.test(path)) {
      const kids = (item?.children || []).length;
      msg = `確定刪除選單分類「${name}」？前台選單就不再顯示${kids ? `，底下 ${kids} 個下拉項目會一起移除` : ""}${item?.type === "custom" ? "，這個分類的自訂頁面內容也會一併刪除" : ""}。`;
    } else if (/^menu\.\d+\.children\.\d+$/.test(path)) {
      msg = `確定刪除下拉項目「${name}」？前台選單就不再顯示這個下拉。`;
    } else if (/^categories\.\d+$/.test(path)) {
      const n = (content.products || []).filter((x: any) => x.cat === item?.id).length;
      msg = `確定刪除產品分類「${name}」？${n ? `底下 ${n} 個產品會一起刪除，` : ""}前台就不再顯示這個分類。`;
    }
    if (!confirm(msg)) return;
    setContent((prev: any) => {
      const next = structuredClone(prev);
      const arr = getPath(next, arrPath);
      const removed = arr[idx];
      arr.splice(idx, 1);
      if (/^menu\.\d+$/.test(path) && removed?.type === "custom")
        next.customPages = (next.customPages || []).filter((cp: any) => cp.id !== removed.id);
      if (/^categories\.\d+$/.test(path))
        next.products = (next.products || []).filter((x: any) => x.cat !== removed?.id);
      return next;
    });
    setDirty(true); setSaved("");
  }

  function openLinkSetting(path: string, hrefKey = "href", nameKey = "name", def = "") {
    const item = getPath(content, path) || {};
    const href = String(item[hrefKey] || def || "");
    const isExt = /^https?:\/\//.test(href);
    const isCustom = href.startsWith("page.html?id=");
    setLinkSet({ path, name: item[nameKey] || "", mode: isExt ? "external" : isCustom ? "custom" : "internal",
      target: isExt ? "index.html" : href || "index.html", url: isExt ? href : "", err: "", hrefKey, nameKey, pageMode: "article" });
  }
  function scrollToCustomPage(pageId: string) {
    setTimeout(() => document.getElementById(`custom-edit-${pageId}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }
  function applyLink(href: string) {
    if (!linkSet) return;
    const { path, name } = linkSet;
    setContent((prev: any) => {
      const next = structuredClone(prev);
      const item = getPath(next, path);
      if (item) {
        item[linkSet.hrefKey] = href;
        if (name.trim()) item[linkSet.nameKey] = name.trim();
        if (linkSet.nameKey === "btn" && !item.btn) item.btn = "了解更多";
        if (/^menu\.\d+$/.test(path)) item.type = href.startsWith("page.html?id=") ? "custom" : /^https?:\/\//.test(href) ? "external" : "page";
      }
      return next;
    });
    setDirty(true); setSaved("");
  }
  function createCustomForLink() {
    if (!linkSet) return;
    const id = `page-${Date.now().toString(36)}`;
    const title = linkSet.name.trim() || "新頁面";
    setContent((prev: any) => {
      const next = structuredClone(prev);
      next.customPages = [...(next.customPages || []), newCustomPage(id, title, linkSet.pageMode || "article")];
      const item = getPath(next, linkSet.path);
      if (item) { item[linkSet.hrefKey] = `page.html?id=${id}`; if (linkSet.nameKey === "name" && title) item.name = title; if (/^menu\.\d+$/.test(linkSet.path)) item.type = "custom"; }
      return next;
    });
    setDirty(true); setSaved(""); setLinkSet(null);
    scrollToCustomPage(id);
  }
  function onVisualClick(e: any) {
    const t = e.target as HTMLElement;
    const setBtn = t.closest("[data-link-setting]") as HTMLElement | null;
    if (setBtn?.dataset.linkSetting) { e.preventDefault(); e.stopPropagation(); openLinkSetting(setBtn.dataset.linkSetting, setBtn.dataset.linkHrefKey || "href", setBtn.dataset.linkNameKey || "name", setBtn.dataset.linkDefault || ""); return; }
    const addBlockBtn = t.closest("[data-add-block]") as HTMLElement | null;
    if (addBlockBtn?.dataset.addBlock) { e.preventDefault(); e.stopPropagation(); const [bp, bt] = addBlockBtn.dataset.addBlock.split("|"); addBlock(bp, bt); return; }
    const moveBtn = t.closest("[data-block-move]") as HTMLElement | null;
    if (moveBtn?.dataset.blockMove) { e.preventDefault(); e.stopPropagation(); const [bp, dir] = moveBtn.dataset.blockMove.split("|"); moveBlock(bp, Number(dir)); return; }
    const addListBtn = t.closest("[data-add-list-item]") as HTMLElement | null;
    if (addListBtn?.dataset.addListItem) { e.preventDefault(); e.stopPropagation(); addListItem(addListBtn.dataset.addListItem); return; }
    const delBtn = t.closest("[data-del]") as HTMLElement | null;
    if (delBtn?.dataset.del) { e.preventDefault(); e.stopPropagation(); deleteItem(delBtn.dataset.del); return; }
    const addBtn = t.closest("[data-add],[data-add-product],[data-add-dropdown],[data-add-spec]") as HTMLElement | null;
    if (addBtn) {
      e.preventDefault(); e.stopPropagation();
      if (addBtn.dataset.addSpec !== undefined) addItem("spec", addBtn.dataset.addSpec);
      else if (addBtn.dataset.addProduct) addItem("product", addBtn.dataset.addProduct);
      else if (addBtn.dataset.addDropdown !== undefined) addItem("dropdown", addBtn.dataset.addDropdown);
      else addItem(addBtn.dataset.add || "", addBtn.dataset.addArg || undefined);
      return;
    }
    const textEl = t.closest("[data-edit-text]") as HTMLElement | null;
    if (textEl?.dataset.editText) {
      e.preventDefault(); e.stopPropagation();
      const path = textEl.dataset.editText;
      setEditing({ path, value: String(getPath(content, path) ?? "") });
      return;
    }
    if (t.closest("input,textarea,select,label")) return; // 表單欄位照常點，不誤觸頁尾底圖
    const btn0 = t.closest("button");
    if (btn0) { // 按鈕不誤觸外層區塊換圖；只放行證書切換、據點展開、消息篩選
      if (!btn0.closest(".iso-arr,.loc-panel,.row-btns,.mode-row")) { e.preventDefault(); e.stopPropagation(); }
      return;
    }
    const imgEl = t.closest("[data-edit-img]") as HTMLElement | null;
    if (imgEl?.dataset.editImg) {
      e.preventDefault(); e.stopPropagation();
      const path = imgEl.dataset.editImg;
      if (getPath(content, path)) setImgAction(path);
      else { imgPathRef.current = path; fileRef.current?.click(); }
      return;
    }
    // 其餘連結一律擋下不跳頁
    if (t.closest("a")) { e.preventDefault(); return; }
  }
  const VISUAL: Record<string, any> = {
    menu: <><Header /><div className="wrap" style={{ padding: "18px 20px" }}><div className="mode-row" style={{ padding: 0 }}><span>＋ 新增選單分類（自動建新頁面），選版型：</span>
          <button type="button" data-add="menu-category" data-add-arg="article">寫文章</button>
          <button type="button" data-add="menu-category" data-add-arg="simple">圖片＋說明</button>
          <button type="button" data-add="menu-category" data-add-arg="leftright">左圖右文</button>
          <button type="button" data-add="menu-category" data-add-arg="rightleft">右圖左文</button></div><p style={{ color: "#667" }}>選單名稱點了就能改；每個分類底下平鋪它的下拉項目，點名稱改字、按「設定」決定點下去連到哪裡（站內頁面／自己建新頁面／外部網站）、按「＋ 新增下拉項目」新增。分類本身點下去連到哪，用分類底下的「設定這個分類連到哪」。Logo 點了換圖片，Logo 文字在下方「Logo 文字」欄位改。每個分類底下有「刪除這個分類」、下拉項目旁有「刪除」；排序在下方進階完整欄位。</p></div>
      {(content?.customPages || []).map((cp: any, pi: number) => (
        <div key={cp.id || pi} id={`custom-edit-${cp.id}`}><h3 style={{ padding: "10px 20px 0" }}>自訂頁面：{cp.title}（前台同款，點照片／文字直接改）</h3>
          <div className="mode-row"><span>版型：</span>
            {[["article", "寫文章"], ["simple", "圖片＋說明"], ["leftright", "左圖右文"], ["rightleft", "右圖左文"]].map(([m, label]) => (
              <button key={m} type="button" className={(cp.mode || "article") === m ? "on" : ""} onClick={() => update(`customPages.${pi}.mode`, m)}>{label}</button>))}
            <span style={{ fontWeight: 400, color: "#667" }}>切換版型不會刪掉已填的內容，切回來還在。</span></div>
          <CustomPageView pi={pi} bare /></div>))}</>,
    home: <HomePage bare />,
    products: <><ProductsPage bare />
      <div className="wrap" style={{ padding: "18px 20px" }}><h3>產品詳細頁（客人點產品進去看到的頁面）</h3>
        <label>選產品：<select value={detailSlug} onChange={(e) => setDetailSlug(e.target.value)}>
          {(content?.products || []).map((x: any) => <option key={x.id} value={x.id}>{x.name}</option>)}
        </select></label>
        <p style={{ color: "#667" }}>下面就是該產品的詳細頁，標題、照片、說明、警示、規格表、按鈕都能點著改。</p></div>
      <ProductDetail slug={detailSlug} bare /></>,
    services: <ServicesPage bare />,
    about: <AboutPage bare />, partners: <PartnersPage bare />,
    news: <><NewsPage bare />
      <div className="wrap" style={{ padding: "18px 20px" }}><h3>消息文章內文（客人點消息標題進去看到的整篇文章）</h3>
        <label>選消息：<select value={Math.min(newsIdx, Math.max(0, (content?.news || []).length - 1))} onChange={(e) => setNewsIdx(Number(e.target.value))}>
          {(content?.news || []).map((n: any, i: number) => <option key={n.id} value={i}>{n.title}</option>)}
        </select></label>
        <p style={{ color: "#667" }}>下面就是這則消息的文章頁：標題、日期、主圖點著改，內文用「＋ 新增區塊」加標題、段落、圖片、清單，寫成一整篇文章。</p>
        <div className="mode-row" style={{ padding: "4px 0" }}><span>版型：</span>
          {[["article", "寫文章"], ["simple", "圖片＋說明"], ["leftright", "左圖右文"], ["rightleft", "右圖左文"]].map(([m, label]) => (
            <button key={m} type="button" className={(((content?.news || [])[Math.min(newsIdx, Math.max(0, (content?.news || []).length - 1))]?.mode) || "article") === m ? "on" : ""}
              onClick={() => update(`news.${Math.min(newsIdx, content.news.length - 1)}.mode`, m)}>{label}</button>))}
          <span style={{ fontWeight: 400, color: "#667" }}>切換版型不會刪掉已填的內容。</span></div></div>
      {(content?.news || []).length > 0 && <NewsArticleView ni={Math.min(newsIdx, content.news.length - 1)} bare />}</>,
    contact: <><ContactPage bare /><Footer /></>, locations: <Locations />,
  };

  if (authed === false) return (
    <div className="login-shell"><div className="login-box"><h1>請先登入</h1><p>後台需要管理員登入。</p><Link className="btn" href="/login/">前往登入</Link></div></div>);
  if (!content) return <div className="login-shell"><div className="login-box">載入中…</div></div>;
  const g = GROUPS.find((x) => x.id === group);

  return (
    <div className="admin-shell">
      <div className="admin-top">
        <div><b>JHG∧SES 京和網站管理</b> {demo && <span className="tag">示範模式</span>}</div>
        <div style={{ fontSize: 14 }}>{demo ? "尚未接雲端：修改存在這台裝置，正式版同步所有客人" : "雲端已連線：儲存後客人即時看到"}　<Link href="/" style={{ color: "#7fd4e8", fontWeight: 700 }}>回前台</Link></div>
      </div>
      <div className="admin-layout">
        <aside className="admin-side">
          <button className={group === "dashboard" ? "on" : ""} onClick={() => setGroup("dashboard")}>總覽</button>
          {GROUPS.map((x) => (
            <button key={x.id} className={group === x.id ? "on" : ""} onClick={() => setGroup(x.id)}>{x.name}</button>
          ))}
        </aside>
        <main className="admin-main">
          {group === "dashboard" ? (
            <>
              <h1>網站內容總覽</h1>
              <p className="notice">後台順序照前台由上往下排：選單在最上面，往下依序是首頁、產品、服務、關於、實績、消息、聯絡、據點。不用懂電腦，改完按「儲存」就好。</p>
              <div className="cards3">
                {GROUPS.map((x) => (
                  <button key={x.id} className="pcard" style={{ textAlign: "left", cursor: "pointer", background: "#fff" }} onClick={() => setGroup(x.id)}>
                    <div className="tx"><h3>{x.name}</h3><p>{x.desc}</p></div>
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
              <h1>{g?.name}</h1>
              <p>{g?.desc}。改完按最下面「儲存」。</p>
              {VISUAL[group] && (
                <div className="group-box visual-box">
                  <h3>前台同款畫面（直接點著改）</h3>
                  <p className="notice">點照片換照片、點文字改文字；「＋ 新增」按鈕可以新增大項目，新增後下面就有照片和說明可以點著改。改完記得按最下面「儲存」。</p>
                  <div className="visual-edit" onClickCapture={onVisualClick} onSubmitCapture={(e) => e.preventDefault()}>
                    <div className="visual-edit-inner"><ContentProvider override={content}>{VISUAL[group]}</ContentProvider></div>
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f && imgPathRef.current) upload(f, imgPathRef.current); e.target.value = ""; }} />
                </div>
              )}
              {group === "menu" && (
                <div className="group-box">
                  <h3>Logo 文字（還沒換 Logo 圖片時顯示的字）</h3>
                  <div className="field"><label>Logo 文字</label>
                    <input type="text" value={content.ui?.logo || ""} onChange={(e) => update("ui.logo", e.target.value)} /></div>
                  <div className="field"><label>Logo 小字</label>
                    <input type="text" value={content.ui?.logoSub || ""} onChange={(e) => update("ui.logoSub", e.target.value)} /></div>
                  <p style={{ color: "#556", lineHeight: 1.8 }}>想換成圖片 Logo：點上面畫面裡的 Logo 就能換圖；刪掉 Logo 圖片會還原成這裡的文字。</p>
                </div>
              )}
              {group === "menu" && (
                <div className="group-box">
                  <h3>語系（右上角繁體中文切換）</h3>
                  <p className="notice">新增語系後，會先出現在網站右上角的切換選單裡；各頁全文翻譯之後逐頁補，沒翻譯的地方先顯示繁體中文，不會空白。改完按最下面「儲存」。</p>
                  {(content.ui?.languages || []).map((l: any, i: number) => (
                    <div className="lang-row" key={i}>
                      <input type="text" value={l.label || ""} placeholder="語系名稱，如 日本語" onChange={(e) => update(`ui.languages.${i}.label`, e.target.value)} />
                      <input type="text" value={l.code || ""} placeholder="代號，如 ja" style={{ width: 110 }} onChange={(e) => update(`ui.languages.${i}.code`, e.target.value.trim())} />
                      <label><input type="checkbox" checked={l.enabled !== false} onChange={(e) => update(`ui.languages.${i}.enabled`, e.target.checked)} /> 顯示在網站上</label>
                      <button type="button" onClick={() => { if (confirm(`刪除語系「${l.label}」？網站右上角就不再出現這個選項。`)) update("ui.languages", (content.ui.languages || []).filter((_: any, k: number) => k !== i)); }}>刪除這個語系</button>
                    </div>))}
                  <button type="button" className="lang-add-btn" onClick={() => update("ui.languages", [...(content.ui?.languages || []), { code: `lang-${Date.now().toString(36)}`, label: "新語系", enabled: true }])}>＋ 新增語系</button>
                </div>
              )}
              {group === "contact" && (
                <div className="group-box">
                  <h3>送出按鈕傳送到哪裡？</h3>
                  <p className="notice">選一種方式，客人按「{content.ui?.formBtn || "送出"}」就會照這個方式送。按鈕文字在上面畫面點了就能改。</p>
                  <div className="form-mode-grid">
                    {[
                      { id: "inbox", title: "送到後台收件匣", desc: "留言存在網站後台，點左邊「看詢價留言」查看（目前的方式）" },
                      { id: "email", title: "寄到信箱", desc: "開客人自己的郵件程式，寄到你填的信箱" },
                      { id: "link", title: "連到外部連結", desc: "按送出直接開你填的網址，例如 LINE、Google 表單" },
                    ].map((m) => (
                      <button key={m.id} type="button" className={`form-mode-btn${(content.ui?.formMode || "inbox") === m.id ? " on" : ""}`}
                        onClick={() => update("ui.formMode", m.id)}>
                        <b>{m.title}</b><span>{m.desc}</span>
                      </button>
                    ))}
                  </div>
                  {(content.ui?.formMode || "inbox") === "inbox" && (
                    <p style={{ color: "#556", lineHeight: 1.8 }}>客人填的姓名、信箱、訊息會進後台「看詢價留言」，不會不見。寄信通知尚未啟用，請定期進後台查看。</p>
                  )}
                  {content.ui?.formMode === "email" && (
                    <>
                      <div className="field"><label>寄到哪個信箱</label>
                        <input type="text" value={content.ui?.formEmail || content.ui?.formNotifyEmail || ""} onChange={(e) => update("ui.formEmail", e.target.value)} placeholder="sd@jhgases.com.tw" /></div>
                      <p style={{ color: "#556", lineHeight: 1.8 }}>客人按送出後，會開啟客人自己電腦/手機的郵件程式，內容自動帶好，客人再按寄出。這不是網站自動寄信；客人沒有郵件程式時可能寄不了。</p>
                    </>
                  )}
                  {content.ui?.formMode === "link" && (
                    <>
                      <div className="field"><label>外部連結網址</label>
                        <input type="text" value={content.ui?.formLink || ""} onChange={(e) => update("ui.formLink", e.target.value)} placeholder="https://lin.ee/xxxx 或 Google 表單網址" /></div>
                      <p style={{ color: "#556", lineHeight: 1.8 }}>客人按送出按鈕，會在新分頁開啟這個網址（表單欄位內容不會帶過去）。只接受 https://、http:// 開頭的網址。</p>
                    </>
                  )}
                </div>
              )}
              <details className="group-box fold advanced-fields">
                <summary><b>進階完整欄位（平常不用打開）</b><span className="fold-hint">排序／顯示開關在這裡</span></summary>
                {g?.paths.map((p) => <Editor key={p} path={p} k={p.split(".").pop() || p} content={content} update={update} upload={upload} />)}
              </details>
              <div className="save-bar">
                <button className="big-save" onClick={save}>儲存{dirty ? " ●" : ""}</button>
                <span>{saved || (dirty ? "有修改還沒儲存" : "")}</span>
              </div>
            </>
          )}
        </main>
      </div>
      {editing && (
        <div className="edit-modal-bg" onClick={() => setEditing(null)}>
          <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
            <h3>修改文字</h3>
            {editing.value.length > 60 || editing.value.includes("\n")
              ? <textarea autoFocus rows={6} value={editing.value} onChange={(e) => setEditing({ ...editing, value: e.target.value })} />
              : <input autoFocus type="text" value={editing.value} onChange={(e) => setEditing({ ...editing, value: e.target.value })}
                  onKeyDown={(e) => { if (e.key === "Enter") { update(editing.path, editing.value); setEditing(null); } }} />}
            <div className="row-btns" style={{ justifyContent: "flex-end" }}>
              <button className="small-btn" onClick={() => setEditing(null)}>取消</button>
              <button className="big-save" onClick={() => { update(editing.path, editing.value); setEditing(null); }}>確定</button>
            </div>
          </div>
        </div>
      )}

      {linkSet && (() => {
        const cur = getPath(content, linkSet.path) || {};
        const curHref = String(cur[linkSet.hrefKey] || "");
        const customId = curHref.startsWith("page.html?id=") ? curHref.slice("page.html?id=".length) : "";
        const customPage = customId ? (content.customPages || []).find((x: any) => x.id === customId) : null;
        const isCat = /^menu\.\d+$/.test(linkSet.path);
        return (
        <div className="edit-modal-bg" onClick={() => setLinkSet(null)}>
          <div className="edit-modal wide" onClick={(e) => e.stopPropagation()}>
            <h3>設定點下去連到哪{linkSet.name ? `：「${linkSet.name}」` : ""}</h3>
            <p className="link-cur">目前連到：<b>{curHref ? describeHref(content, curHref) : "尚未設定（前台這個按鈕/標誌目前不能點或用預設連結）"}</b>。改完按「確定」，再按最下面「儲存」，客人點了就會去新的地方。</p>
            <div className="field"><label>{linkSet.nameKey === "btn" ? "按鈕文字" : "名稱"}</label>
              <input type="text" value={linkSet.name} onChange={(e) => setLinkSet({ ...linkSet, name: e.target.value, err: "" })} /></div>
            <div className="link-mode-grid">
              {[
                { id: "internal", title: "連到網站裡的頁面", desc: "選現有的頁面或區塊，例如產品資訊－特殊氣體" },
                { id: "custom", title: "建立新頁面自己編輯", desc: "自動建一頁，標題、段落、照片自己點著改" },
                { id: "external", title: "連到外部網站", desc: "填網址，例如 LINE、Google 表單、104" },
              ].map((m) => (
                <button key={m.id} type="button" className={`link-mode-btn${linkSet.mode === m.id ? " on" : ""}`}
                  onClick={() => setLinkSet({ ...linkSet, mode: m.id, err: "" })}>
                  <b>{m.title}</b><span>{m.desc}</span>
                </button>
              ))}
            </div>
            {linkSet.mode === "internal" && (
              <div className="field"><label>點下去要去哪一頁／哪個區塊</label>
                <select value={linkSet.target} onChange={(e) => setLinkSet({ ...linkSet, target: e.target.value, err: "" })}>
                  {linkOptions(content).map((g) => (
                    <optgroup key={g.group} label={g.group}>
                      {g.items.map((it) => <option key={it.href} value={it.href}>{it.label}</option>)}
                    </optgroup>
                  ))}
                  {!linkOptions(content).some((g) => g.items.some((it) => it.href === linkSet.target)) && linkSet.target && <option value={linkSet.target}>目前的連結（{linkSet.target}）</option>}
                </select></div>
            )}
            {linkSet.mode === "custom" && (
              customPage ? (
                <div>
                  <p style={{ color: "#445", lineHeight: 1.8 }}>已經連到自己新增的頁面「<b>{customPage.title}</b>」。內容在這個分組下方就能點著改（標題、段落、照片）。</p>
                  <button type="button" className="big-save" onClick={() => { setLinkSet(null); scrollToCustomPage(customPage.id); }}>編輯這個頁面內容</button>
                </div>
              ) : (
                <div>
                  <p style={{ color: "#445", lineHeight: 1.8 }}>先選版型，按下面按鈕會自動建立一個新頁面（用上面的名稱當標題），並直接跳到編輯區讓你改內容。記得最後按「儲存」。</p>
                  <div className="mode-row" style={{ padding: "4px 0 12px" }}><span>版型：</span>
                    {[["article", "寫文章"], ["simple", "圖片＋說明"], ["leftright", "左圖右文"], ["rightleft", "右圖左文"]].map(([m, label]) => (
                      <button key={m} type="button" className={linkSet.pageMode === m ? "on" : ""} onClick={() => setLinkSet({ ...linkSet, pageMode: m })}>{label}</button>))}
                  </div>
                  <button type="button" className="big-save" onClick={createCustomForLink}>建立新頁面並編輯內容</button>
                </div>
              )
            )}
            {linkSet.mode === "external" && (
              <div className="field"><label>外部網站網址</label>
                <input type="text" value={linkSet.url} placeholder="https://lin.ee/xxxx" onChange={(e) => setLinkSet({ ...linkSet, url: e.target.value, err: "" })} />
                <p style={{ color: "#667", lineHeight: 1.7 }}>只接受 https:// 或 http:// 開頭的網址，客人點了會在新分頁開啟。</p></div>
            )}
            {linkSet.err && <p className="link-err">{linkSet.err}</p>}
            <div className="row-btns" style={{ justifyContent: "flex-end", marginTop: 16 }}>
              <button className="small-btn" onClick={() => setLinkSet(null)}>取消</button>
              {linkSet.mode !== "custom" && <button className="big-save" onClick={() => {
                if (!linkSet.name.trim()) { setLinkSet({ ...linkSet, err: "名稱不能空白。" }); return; }
                if (linkSet.mode === "external") {
                  const url = linkSet.url.trim();
                  let ok = false;
                  try { const u = new URL(url); ok = u.protocol === "https:" || u.protocol === "http:"; } catch {}
                  if (!ok) { setLinkSet({ ...linkSet, err: "網址格式不對，請填 https:// 或 http:// 開頭的完整網址。" }); return; }
                  applyLink(url);
                } else applyLink(linkSet.target);
                setLinkSet(null);
              }}>確定</button>}
            </div>
          </div>
        </div>);
      })()}
      {imgAction && (
        <div className="edit-modal-bg" onClick={() => setImgAction(null)}>
          <div className="edit-modal" onClick={(e) => e.stopPropagation()}>
            <h3>這張照片要怎麼處理？</h3>
            <div className="row-btns" style={{ flexDirection: "column", alignItems: "stretch" }}>
              <button className="big-save" onClick={() => { imgPathRef.current = imgAction; setImgAction(null); fileRef.current?.click(); }}>更換照片（上傳）</button>
              <button className="small-btn" style={{ minHeight: 48 }} onClick={() => { const url = prompt("貼上圖片網址（https:// 開頭）", String(getPath(content, imgAction) || "")); if (url !== null && url.trim()) update(imgAction, url.trim()); setImgAction(null); }}>貼圖片網址</button>
              <button className="small-btn" style={{ color: "#b3261e", borderColor: "#e0a49e", minHeight: 48 }}
                onClick={() => { update(imgAction, ""); setImgAction(null); }}>刪除照片（只清照片，標題和說明保留）</button>
              <button className="small-btn" style={{ minHeight: 48 }} onClick={() => setImgAction(null)}>取消</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Editor({ path, k, content, update, upload, depth = 0 }: { path: string; k: string; content: any; update: (p: string, v: any) => void; upload: (f: File, p: string) => void; depth?: number }) {
  const v = getPath(content, path);
  if (k === "cat" && typeof v === "string") {
    const opts = path.startsWith("news.")
      ? [{ id: "company", name: content.pages?.news?.filterCompany || "公司消息" }, { id: "industry", name: content.pages?.news?.filterIndustry || "產業消息" }]
      : (content.categories || []);
    return (<div className="field"><label>{label(k)}</label>
      <select value={v} onChange={(e) => update(path, e.target.value)}>
        {opts.map((o: any) => <option key={o.id} value={o.id}>{o.name}</option>)}
        {!opts.some((o: any) => o.id === v) && <option value={v}>{v}</option>}
      </select></div>);
  }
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
          {v ? <button type="button" className="small-btn" style={{ color: "#b3261e", borderColor: "#e0a49e" }} onClick={() => update(path, "")}>只刪除照片</button> : null}
          <span style={{ color: "#778" }}>或把圖片網址貼在上面欄位；刪照片不會刪標題</span>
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
            <button className="small-btn" style={{ color: "#b3261e", borderColor: "#e0a49e" }} onClick={() => { if (confirm(`確定刪除「${item?.name || item?.title || `第 ${i + 1} 項`}」整個項目？標題、說明和照片會一起刪掉。只想刪照片請用照片旁的「只刪除照片」。`)) update(path, v.filter((_: any, j: number) => j !== i)); }}>刪除這個項目</button>
          </div>
          {typeof item === "object" && item !== null
            ? Object.keys(item).filter((kk) => !isHidden(`${path}.${i}.${kk}`, kk)).map((kk) => <Editor key={kk} path={`${path}.${i}.${kk}`} k={kk} content={content} update={update} upload={upload} depth={depth + 1} />)
            : <Editor path={`${path}.${i}`} k={k} content={content} update={update} upload={upload} depth={depth + 1} />}
        </details>))}
      <button className="small-btn" onClick={() => {
        const sample = v.length ? structuredClone(v[v.length - 1]) : "";
        if (sample && typeof sample === "object") { if ("name" in sample) sample.name = "新項目"; if ("title" in sample) sample.title = "新標題"; if ("id" in sample) sample.id = "item-" + Date.now(); }
        update(path, [...v, sample]);
      }}>＋ 新增一項</button>
    </div>);
  if (v && typeof v === "object") {
    const inner = Object.keys(v).filter((kk) => !isHidden(`${path}.${kk}`, kk)).map((kk) => <Editor key={kk} path={`${path}.${kk}`} k={kk} content={content} update={update} upload={upload} depth={depth + 1} />);
    if (depth === 0) return <div className="group-box"><h3>{label(k)}</h3>{inner}</div>;
    return (
      <details className="group-box fold">
        <summary><b>{v.title || v.name || label(k)}</b><span className="fold-hint">點開編輯</span></summary>
        {inner}
      </details>);
  }
  return null;
}

