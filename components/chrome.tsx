"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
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

export function Header({ home = false }: { home?: boolean }) {
  const { c } = useContent();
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
          <span className="addr"><b>📍</b><span data-edit-text="company.address">{c.company.address}</span></span>
          <span><b>📞</b><span data-edit-text="company.phone">{c.company.phone}</span></span>
          <span className="mail"><b>✉</b><span data-edit-text="company.email">{c.company.email}</span></span>
        </div>
        <div className="lang"><span>繁體中文</span> ▾
          <div className="lang-menu"><a href="#">繁體中文</a><a href="#">简体中文</a><a href="#">English</a></div>
        </div>
      </div></div>
      <header className={`main${home ? "" : " solid"}${scrolled ? " scrolled" : ""}`}>
        <div className="bar">
          <Link className="logo" href="/"><span data-edit-text="ui.logo">{c.ui.logo}</span><small data-edit-text="ui.logoSub">{c.ui.logoSub}</small></Link>
          <nav className="menu" aria-label="主選單">
            {menu.map((m: any) => (
              <div className="item" key={m.id || m.name}>
                <Link href={routeHref(m.href)}><span data-edit-text={`menu.${m._idx}.name`}>{m.name}</span>{m.children?.length ? <span className="tri">▼</span> : null}</Link>
                {m.children?.length ? (
                  <div className="drop">{m.children.map((ch: any, i: number) => (
                    <Link key={i} href={routeHref(ch.href)}><span data-edit-text={`menu.${m._idx}.children.${i}.name`}>{ch.name}</span></Link>))}
                    <button type="button" className="visual-add-btn" data-add-dropdown={m._idx}>＋ 新增下拉項目</button>
                  </div>) : null}
              </div>
            ))}
            <div className="hicons">
              <button aria-label="搜尋" onClick={() => setSearch(!search)}>🔍</button>
              <button aria-label="詢價清單" onClick={() => alert(`詢價清單目前 ${badge} 項，請用頁尾表單送出詢價。`)}>🧾<span className="badge">{badge}</span></button>
            </div>
          </nav>
          <button className="burger" aria-label="開啟選單" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </header>
      {search && (
        <div className="searchbar" style={{ display: "block" }}>
          <button className="x" aria-label="關閉搜尋" onClick={() => setSearch(false)}>×</button>
          <form onSubmit={(e) => { e.preventDefault(); const q = (e.target as any).q.value; window.location.href = `/products/?q=${encodeURIComponent(q)}`; }}>
            <input type="search" name="q" placeholder={c.ui.searchPlaceholder} aria-label="搜尋" />
            <button className="go" aria-label="送出搜尋">🔍</button>
          </form>
        </div>
      )}
      {open && (
        <nav className="mobile-menu" style={{ display: "block" }} aria-label="手機選單">
          {menu.map((m: any) => (
            <span key={m.id || m.name}>
              <Link href={routeHref(m.href)} onClick={() => setOpen(false)}>{m.name}</Link>
              {(m.children || []).map((ch: any, i: number) => (
                <Link className="sub" key={i} href={routeHref(ch.href)} onClick={() => setOpen(false)}>— {ch.name}</Link>
              ))}
            </span>
          ))}
          <Link href="/admin/">網站管理</Link>
        </nav>
      )}
    </>
  );
}

export function ContactForm() {
  const { c } = useContent();
  const [msg, setMsg] = useState("");
  async function submit(e: any) {
    e.preventDefault();
    const f = new FormData(e.target);
    const row = { name: String(f.get("name") || ""), email: String(f.get("email") || ""), message: String(f.get("message") || "") };
    if (!row.name || !row.email.includes("@") || !row.message) { setMsg("請務必填寫完成，再點選送出。"); return; }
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
      <div className="map-pin">📍</div>
      <div className="loc-panel">
        {(c.locations || []).map((l: any, i: number) => (
          <div className={`row${open === i ? " open" : ""}`} key={i}>
            <button onClick={() => setOpen(open === i ? -1 : i)}>📍 <span data-edit-text={`locations.${i}.name`}>{l.name}</span><span>▾</span></button>
            {open === i && <div className="body"><span data-edit-text={`locations.${i}.address`}>{l.address || l.addr}</span>{l.phone ? <><br /><span data-edit-text={`locations.${i}.phone`}>{l.phone}</span></> : null}{l.email ? <><br /><span data-edit-text={`locations.${i}.email`}>{l.email}</span></> : null}</div>}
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
      <footer id="contact-form"><div className="cols">
        <div><div className="logo" data-edit-text="ui.logo">{c.ui.logo}</div><hr />
          <div className="info"><b data-edit-text="company.name">{c.company.name}</b><br />
            {c.ui.footerPhoneLabel}<span data-edit-text="company.phone">{c.company.phone}</span><br />
            {c.ui.footerFaxLabel}<span data-edit-text="company.fax">{c.company.fax}</span><br />
            {c.ui.footerEmailLabel}<span data-edit-text="company.email">{c.company.email}</span><br />
            {c.ui.footerHoursLabel}<span data-edit-text="company.hours">{c.company.hours}</span><br />
            {c.ui.footerAddressLabel}<span data-edit-text="company.address">{c.company.address}</span>
          </div></div>
        <div><ContactForm /></div>
      </div></footer>
      <div className="copy"><span data-edit-text="company.copyright">{c.company.copyright}</span>　<Link href="/admin/" style={{ color: "inherit" }}>網站管理</Link></div>
      <button className="scrolltop" aria-label="回到頂部" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{c.ui.scrollTop}</button>
    </>
  );
}

export function Banner({ en, title, crumb, img, imgPath, enPath, titlePath }: { en: string; title: string; crumb?: string; img?: string; imgPath?: string; enPath?: string; titlePath?: string }) {
  return (
    <section className="banner" data-edit-img={imgPath} style={img ? { backgroundImage: `linear-gradient(rgba(4,42,56,.55),rgba(4,42,56,.55)),url(${imgSrc(img)})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}><div className="wrap">
      <div className="serif eyebrow" data-edit-text={enPath}>{en}</div><h1 data-edit-text={titlePath}>{title}</h1>
      {crumb ? <p className="crumb">{crumb}</p> : null}
    </div></section>
  );
}
export { imgSrc };
