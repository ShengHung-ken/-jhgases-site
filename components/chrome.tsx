"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useContent } from "@/lib/content";
import { getSupabaseClient, imgSrc } from "@/lib/supabase";

// 舊靜態站 href（about.html#intro）→ Next 路由（/about/#intro）
export function routeHref(href: string): string {
  if (!href) return "/";
  if (/^https?:\/\//.test(href)) return href;
  const [path, hash] = href.split("#");
  const map: Record<string, string> = {
    "index.html": "/", "about.html": "/about/", "products.html": "/products/",
    "product-n2o.html": "/products/n2o/", "services.html": "/services/",
    "partners.html": "/partners/", "news.html": "/news/", "contact.html": "/contact/",
    "admin.html": "/admin/", "page.html": "/page/",
  };
  let p = map[path] ?? (path.startsWith("/") ? path : "/" + path.replace(/\.html$/, "/"));
  if (path.startsWith("page.html") && href.includes("?")) p = "/page/" + href.slice(href.indexOf("?"));
  return hash ? `${p}#${hash}` : p;
}

export const extProps = (href?: string) => (/^https?:\/\//.test(href || "") ? { target: "_blank", rel: "noreferrer" } : {});
export const telHref = (v?: string) => "tel:" + String(v || "").replace(/[^+\d]/g, "");
// 後台視覺編輯專用「設定連到哪」按鈕（前台隱藏），統一開連結設定彈窗
export function SetLinkBtn({ path, hrefKey = "href", nameKey = "name", def = "", label = "設定連到哪" }: { path: string; hrefKey?: string; nameKey?: string; def?: string; label?: string }) {
  return <button type="button" className="visual-set-btn small" data-link-setting={path} data-link-href-key={hrefKey} data-link-name-key={nameKey} data-link-default={def}>{label}</button>;
}

export function Header({ home = false }: { home?: boolean }) {
  const { c, lang, setLang } = useContent();
  const router = useRouter();
  const [langOpen, setLangOpen] = useState(false);
  const langs = (c.ui.languages || []).filter((l: any) => l.enabled !== false && String(l.label || "").trim());
  const curLang = langs.find((l: any) => l.code === lang) || langs[0];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [badge, setBadge] = useState(0);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on);
    try { setBadge(JSON.parse(localStorage.getItem("jhs_inquiry") || "[]").length); } catch {}
    return () => window.removeEventListener("scroll", on);
  }, []);
  const menu = (c.menu || []).map((m: any, idx: number) => ({ ...m, _idx: idx })).filter((m: any) => m.on !== false);
  return (
    <>
      <div className="topbar"><div className="wrap">
        <div className="info">
          <span className="addr"><b data-edit-text="ui.topAddrIcon">{c.ui.topAddrIcon}</b><span data-edit-text="company.address">{c.company.address}</span></span>
          <span><b data-edit-text="ui.topPhoneIcon">{c.ui.topPhoneIcon}</b><a href={telHref(c.company.phone)} style={{color:"inherit"}}><span data-edit-text="company.phone">{c.company.phone}</span></a></span>
          <span className="mail"><b data-edit-text="ui.topMailIcon">{c.ui.topMailIcon}</b><a href={`mailto:${c.company.email}`} style={{color:"inherit"}}><span data-edit-text="company.email">{c.company.email}</span></a></span>
        </div>
        <div className={`lang${langOpen ? " open" : ""}`} onClick={() => setLangOpen(!langOpen)}><span>{curLang?.label || "繁體中文"}</span> ▾
          <div className="lang-menu">{langs.map((l: any) => <button type="button" key={l.code} onClick={() => { setLang(l.code); setLangOpen(false); }}>{l.label}</button>)}</div>
        </div>
      </div></div>
      <header className={`main${home ? "" : " solid"}${scrolled ? " scrolled" : ""}`}>
        <div className="bar">
          <Link className="logo" href={routeHref(c.ui.logoHref || "index.html")} {...extProps(c.ui.logoHref)} data-edit-img="ui.logoImg">{c.ui.logoImg ? <img className="logo-img" src={imgSrc(c.ui.logoImg)} alt={c.ui.logo} /> : <><span>{c.ui.logo}</span><small>{c.ui.logoSub}</small></>}</Link>
          <nav className="menu" aria-label="主選單">
            {menu.map((m: any) => {
              const kids = (m.children || []).map((ch: any, i: number) => ({ ...ch, _i: i })).filter((ch: any) => String(ch.name || "").trim());
              return (
              <div className="item" key={m.id || m.name}>
                <Link href={routeHref(m.href)} {...extProps(m.href)}><span data-edit-text={`menu.${m._idx}.name`}>{m.name}</span>{kids.length ? <span className="tri">▼</span> : null}</Link>
                <div className="drop">{kids.map((ch: any) => (
                    <span className="drop-row" key={ch._i}><Link href={routeHref(ch.href)} {...extProps(ch.href)}><span data-edit-text={`menu.${m._idx}.children.${ch._i}.name`}>{ch.name}</span></Link><button type="button" className="visual-set-btn small" data-link-setting={`menu.${m._idx}.children.${ch._i}`}>設定</button><button type="button" className="visual-del-btn small" data-del={`menu.${m._idx}.children.${ch._i}`}>刪除</button></span>))}
                    <button type="button" className="visual-add-btn" data-add-dropdown={m._idx}>＋ 新增下拉項目</button>
                    <button type="button" className="visual-set-btn" data-link-setting={`menu.${m._idx}`}>設定這個分類連到哪</button>
                    <button type="button" className="visual-del-btn" data-del={`menu.${m._idx}`}>刪除這個分類</button>
                  </div>
              </div>
              );
            })}
            <div className="hicons">
              <button aria-label="搜尋" onClick={() => setSearch(!search)}><span data-edit-text="ui.searchIcon">{c.ui.searchIcon}</span></button>
              <a href="#contact-form" aria-label="詢價清單（去頁尾表單送出）" title={`詢價清單 ${badge} 項，點了去頁尾表單`}><span data-edit-text="ui.inquiryIcon">{c.ui.inquiryIcon}</span><span className="badge">{badge}</span></a>
            </div>
          </nav>
          <button className="burger" aria-label="開啟選單" onClick={() => setOpen(!open)}><span data-edit-text="ui.burgerIcon">{c.ui.burgerIcon}</span></button>
        </div>
      </header>
      {search && (
        <div className="searchbar" style={{ display: "block" }}>
          <button className="x" aria-label="關閉搜尋" onClick={() => setSearch(false)}>×</button>
          <form onSubmit={(e) => { e.preventDefault(); const q = (e.target as any).q.value; router.push(`/products/?q=${encodeURIComponent(q)}`); }}>
            <input type="search" name="q" placeholder={c.ui.searchPlaceholder} aria-label="搜尋" />
            <button className="go" aria-label="送出搜尋"><span data-edit-text="ui.searchIcon">{c.ui.searchIcon}</span></button>
          </form>
        </div>
      )}
      {open && (
        <nav className="mobile-menu" style={{ display: "block" }} aria-label="手機選單">
          {menu.map((m: any) => (
            <span key={m.id || m.name}>
              <Link href={routeHref(m.href)} {...extProps(m.href)} onClick={() => setOpen(false)}>{m.name}</Link>
              {(m.children || []).filter((ch: any) => String(ch.name || "").trim()).map((ch: any, i: number) => (
                <Link className="sub" key={i} href={routeHref(ch.href)} {...extProps(ch.href)} onClick={() => setOpen(false)}>— {ch.name}</Link>
              ))}
            </span>
          ))}
          <Link href="/admin/"><span data-edit-text="ui.adminLinkText">{c.ui.adminLinkText}</span></Link>
        </nav>
      )}
    </>
  );
}

export function safeFormLink(raw: string): string {
  const url = String(raw || "").trim();
  if (!url) return "";
  try {
    const u = new URL(url);
    return ["http:", "https:", "mailto:"].includes(u.protocol) ? u.href : "";
  } catch { return ""; }
}

export function ContactForm() {
  const { c } = useContent();
  const [msg, setMsg] = useState("");
  async function submit(e: any) {
    e.preventDefault();
    const mode = c.ui.formMode || "inbox";
    if (mode === "link") {
      const url = safeFormLink(c.ui.formLink || "");
      if (!url) { setMsg("連結尚未設定，請直接來電或寄信聯絡我們。"); return; }
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    const f = new FormData(e.target);
    const row = { name: String(f.get("name") || ""), email: String(f.get("email") || ""), message: String(f.get("message") || "") };
    if (!row.name || !row.email.includes("@") || !row.message) { setMsg("請務必填寫完成，再點選送出。"); return; }
    if (mode === "email") {
      const to = String(c.ui.formEmail || c.ui.formNotifyEmail || "").trim();
      if (!to.includes("@")) { setMsg("收件信箱尚未設定，請直接來電聯絡我們。"); return; }
      const subject = encodeURIComponent(`網站詢價：${row.name}`);
      const body = encodeURIComponent(`姓名：${row.name}\n電子信箱：${row.email}\n\n訊息內容：\n${row.message}`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      setMsg("已開啟您的郵件程式，請確認後寄出。");
      return;
    }
    const sb = getSupabaseClient();
    if (sb) {
      const { error } = await sb.from("jhs_inquiries").insert(row);
      setMsg(error ? "送出失敗，請直接來電或寄信聯絡我們。" : "已送出，謝謝您，我們會盡快回覆。");
      if (!error) e.target.reset();
    } else {
      try {
        const list = JSON.parse(localStorage.getItem("jhs_inquiries_demo") || "[]");
        list.unshift({ ...row, created_at: new Date().toISOString() });
        localStorage.setItem("jhs_inquiries_demo", JSON.stringify(list));
      } catch {}
      setMsg("已送出（示範模式：存在本機，正式版存入雲端並可寄信通知）。");
      e.target.reset();
    }
  }
  return (
    <form className="fform" onSubmit={submit} noValidate>
      <label><span data-edit-text="ui.formNameLabel">{c.ui.formNameLabel}</span><input name="name" autoComplete="name" required /></label>
      <label><span data-edit-text="ui.formEmailLabel">{c.ui.formEmailLabel}</span><input name="email" type="email" autoComplete="email" required /></label>
      <label className="full"><span data-edit-text="ui.formMessageLabel">{c.ui.formMessageLabel}</span><textarea name="message" required /></label>
      <div className="form-msg" role="status">{msg}</div>
      <button type="submit"><span data-edit-text="ui.formBtn">{c.ui.formBtn}</span></button>
    </form>
  );
}

export function Locations() {
  const { c } = useContent();
  const [open, setOpen] = useState(0);
  return (
    <section className="map-sec" data-edit-img="mapImg" aria-label="公司據點地圖" style={c.mapImg ? { backgroundImage: `url(${imgSrc(c.mapImg)})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
      <div className="map-pin" data-edit-text="ui.mapPinIcon">{c.ui.mapPinIcon}</div>
      <div className="loc-panel">
        {(c.locations || []).map((l: any, i: number) => (
          <div className={`row${open === i ? " open" : ""}`} key={i}>
            <button onClick={() => setOpen(open === i ? -1 : i)}><span data-edit-text="ui.mapPinIcon">{c.ui.mapPinIcon}</span> <span data-edit-text={`locations.${i}.name`}>{l.name}</span><span>▾</span></button>
            <button type="button" className="visual-del-btn" data-del={`locations.${i}`}>刪除這個據點</button>
            {open === i && <div className="body"><span data-edit-text={`locations.${i}.address`}>{l.address || l.addr}</span>{l.phone ? <><br /><a href={telHref(l.phone)}><span data-edit-text={`locations.${i}.phone`}>{l.phone}</span></a></> : <span className="edit-text-empty" data-edit-text={`locations.${i}.phone`}>＋ 點我加電話</span>}{l.email ? <><br /><a href={`mailto:${l.email}`}><span data-edit-text={`locations.${i}.email`}>{l.email}</span></a></> : <span className="edit-text-empty" data-edit-text={`locations.${i}.email`}>＋ 點我加信箱</span>}</div>}
          </div>
        ))}
        <button type="button" className="visual-add-btn" data-add="location">＋ 新增據點</button>
      </div>
    </section>
  );
}

export function Footer() {
  const { c } = useContent();
  return (
    <>
      <footer id="contact-form" data-edit-img="ui.footerBgImg" style={c.ui.footerBgImg ? { backgroundImage: `linear-gradient(rgba(10,14,18,.86),rgba(10,14,18,.86)),url(${imgSrc(c.ui.footerBgImg)})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}><div className="cols">
        <div><Link className="logo" href={routeHref(c.ui.logoHref || "index.html")} {...extProps(c.ui.logoHref)} data-edit-img="ui.logoImg">{c.ui.logoImg ? <img className="logo-img" src={imgSrc(c.ui.logoImg)} alt={c.ui.logo} /> : c.ui.logo}</Link><SetLinkBtn path="ui" hrefKey="logoHref" nameKey="logo" def="index.html" label="設定 Logo 連到哪" /><hr />
          <div className="info"><b data-edit-text="company.name">{c.company.name}</b><br />
            <span data-edit-text="ui.footerPhoneLabel">{c.ui.footerPhoneLabel}</span><a href={telHref(c.company.phone)} style={{color:"inherit"}}><span data-edit-text="company.phone">{c.company.phone}</span></a><br />
            <span data-edit-text="ui.footerFaxLabel">{c.ui.footerFaxLabel}</span><span data-edit-text="company.fax">{c.company.fax}</span><br />
            <span data-edit-text="ui.footerEmailLabel">{c.ui.footerEmailLabel}</span><a href={`mailto:${c.company.email}`} style={{color:"inherit"}}><span data-edit-text="company.email">{c.company.email}</span></a><br />
            <span data-edit-text="ui.footerHoursLabel">{c.ui.footerHoursLabel}</span><span data-edit-text="company.hours">{c.company.hours}</span><br />
            <span data-edit-text="ui.footerAddressLabel">{c.ui.footerAddressLabel}</span><span data-edit-text="company.address">{c.company.address}</span>
          </div></div>
        <div><ContactForm /></div>
      </div></footer>
      <div className="copy"><span data-edit-text="company.copyright">{c.company.copyright}</span>　<Link href="/admin/" style={{ color: "inherit" }}><span data-edit-text="ui.adminLinkText">{c.ui.adminLinkText}</span></Link></div>
      <button className="scrolltop" aria-label="回到頂部" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><span data-edit-text="ui.scrollTop">{c.ui.scrollTop}</span></button>
    </>
  );
}

export function Banner({ en, title, crumb, img, imgPath, enPath, titlePath }: { en: string; title: string; crumb?: any; img?: string; imgPath?: string; enPath?: string; titlePath?: string }) {
  return (
    <section className="banner" data-edit-img={imgPath} style={img ? { backgroundImage: `linear-gradient(rgba(4,42,56,.55),rgba(4,42,56,.55)),url(${imgSrc(img)})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}><div className="wrap">
      <div className="serif eyebrow" data-edit-text={enPath}>{en}</div><h1 data-edit-text={titlePath}>{title}</h1>
      {crumb ? <p className="crumb">{crumb}</p> : null}
    </div></section>
  );
}
export { imgSrc };
