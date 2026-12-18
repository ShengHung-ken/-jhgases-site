"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useContent } from "@/lib/content";
import { Header, Footer, Banner, Locations, ContactForm, imgSrc } from "./chrome";

const rich = (t: string) => ({ __html: (t || "").replace(/\n/g, "<br>") });

export function HomePage() {
  const { c } = useContent();
  const [cert, setCert] = useState(0);
  const certs = c.certificates.items || [];
  return (
    <div className="home-page">
      <Header home />
      <main>
        <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(4,42,56,.55),rgba(4,42,56,.35)),url(${imgSrc(c.heroImg)})` }}>
          <button className="hero-arrow l" aria-label="上一張主視覺">‹</button>
          <div className="wrap"><div className="hero-copy">
            <p className="hero-kicker">{c.hero.kicker}</p>
            <h1>{c.hero.title}</h1>
            <p className="en">{c.hero.en1}<br />{c.hero.en2}</p>
            <p className="sub">{c.hero.sub}</p>
          </div></div>
          <button className="hero-arrow r" aria-label="下一張主視覺">›</button>
        </section>
        <section className="svcbar"><div className="wrap">
          <div className="lead"><div className="serif">{c.home.svcbar.en}</div><h2>{c.home.svcbar.title}</h2></div>
          <div className="cols">{c.home.svcbar.items.map((i: any, k: number) => (
            <div className="col" key={k}><span className="ic">{i.icon}</span>{i.text}</div>))}</div>
        </div></section>
        <section className="blk prod-sec"><div className="wrap center">
          <div className="serif eyebrow">{c.home.prodSec.en}</div><h2 className="sec">{c.home.prodSec.title}</h2>
          <div className="cards3" style={{ textAlign: "left" }}>
            {c.categories.slice(0, 3).map((cat: any) => (
              <Link className="pcard" key={cat.id} href={`/products/#${cat.id}`}>
                {cat.img && <img src={imgSrc(cat.img)} alt={cat.name} />}
                <div className="tx"><h3>{cat.name}</h3><p>{cat.sub}</p></div>
              </Link>))}
          </div>
        </div></section>
        <section className="safety" style={c.home.safety.img ? { backgroundImage: `url(${imgSrc(c.home.safety.img)})` } : undefined}>
          <div className="wrap">
            <div className="circles">{c.home.safety.words.map((w: string, i: number) => <div key={i}>{w}</div>)}</div>
            <p className="en">{c.home.safety.en1}<br />{c.home.safety.en2}</p>
          </div>
        </section>
        <section className="blk about-sec"><div className="wrap"><div className="about-grid">
          <div className="about-img"><img src={imgSrc(c.home.about.img)} alt="京和科技合作夥伴握手示意圖" /></div>
          <div className="about-panel">
            <div className="serif eyebrow">{c.home.about.en}</div><h2>{c.home.about.title}</h2>
            <p dangerouslySetInnerHTML={rich(c.home.about.text)} />
            <Link className="readmore" href="/about/">{c.home.about.btn} <i>›</i></Link>
          </div>
        </div></div></section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow">{c.home.svcSec.en}</div><h2 className="sec">{c.home.svcSec.title}</h2>
          <div className="svc-grid">{c.services.map((s: any) => (
            <div className="svc-item" key={s.id}><div className="ic">{s.icon}</div>
              <div><h3>{s.name}</h3><p>{s.desc}</p>
                <Link className="arrowline" href={`/services/#${s.id}`} aria-label={`${s.name} 詳細`} /></div>
            </div>))}</div>
        </div></section>
        <section className="why">
          <div className="pic" role="img" aria-label="合作握手示意圖" style={c.home.why.img ? { backgroundImage: `url(${imgSrc(c.home.why.img)})` } : undefined} />
          <div className="tx"><div className="serif">{c.home.why.en1}</div><h2>{c.home.why.en2}</h2>
            <p className="big"><span>{c.home.why.bigPre}<b>{c.home.why.bigBold}</b>{c.home.why.bigPost}</span></p>
            <p>{c.home.why.text}</p></div>
        </section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow">{c.certificates.en}</div><h2 className="sec">{c.certificates.title}</h2>
          {c.certificates.note && <span className="placeholder-tag">{c.certificates.note}</span>}
          <div className="iso-wrap">
            <button className="iso-arr" aria-label="上一張證書" onClick={() => setCert(Math.max(0, cert - 1))}>‹</button>
            <div className="iso-track">{certs.slice(cert, cert + 2).map((it: any, i: number) => (
              <div className="cert" key={i}>
                <div className="doc">{it.img ? <img src={imgSrc(it.img)} alt={it.name} /> : <><span>🏅</span><b>{it.name}</b><span>{c.certificates.placeholder}</span></>}</div>
                <h3>{it.name}<br />{it.sub}</h3>
              </div>))}</div>
            <button className="iso-arr" aria-label="下一張證書" onClick={() => setCert(Math.min(Math.max(0, certs.length - 2), cert + 1))}>›</button>
          </div>
        </div></section>
        <section className="cta"><div className="wrap">
          <div><div className="serif">{c.home.cta.en}</div>
            <h2>{c.home.cta.title1}<br />{c.home.cta.title2}</h2></div>
          <Link className="btn" href="/contact/">{c.home.cta.btn}</Link>
        </div></section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow">{c.home.newsSec.en}</div><h2 className="sec">{c.home.newsSec.title}</h2>
          <div className="news-grid">{c.news.slice(0, 3).map((n: any) => (
            <article className="ncard" key={n.id}>
              {n.img && <img src={imgSrc(n.img)} alt="最新消息示意圖" loading="lazy" />}
              <h3>{n.title}</h3><div className="date">{n.date}</div>
              <Link className="readmore" href="/news/">Read More <i>›</i></Link>
            </article>))}</div>
        </div></section>
        <Locations />
      </main>
      <Footer />
    </div>
  );
}

function Shell({ en, title, crumb, img, children }: any) {
  return (<div><Header /><main><Banner en={en} title={title} crumb={crumb} img={img} />{children}</main><Footer /></div>);
}

export function AboutPage() {
  const { c } = useContent(); const p = c.pages.about;
  const sec = (id: string, s: any) => (
    <section className="blk" id={id}><div className="wrap">
      <div className="serif eyebrow">{s.en}</div><h2 className="sec">{s.title}</h2>
      {s.img && <img src={imgSrc(s.img)} alt={s.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} />}
      <p style={{ lineHeight: 1.9, color: "#445" }}>{s.text}</p>
      {s.note && <span className="placeholder-tag">{s.note}</span>}
    </div></section>
  );
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg}>
      {sec("intro", p.intro)}
      <section className="blk" id="timeline"><div className="wrap center">
        <h2 className="sec">{p.timelineTitle}</h2>
        {p.timelineNote && <span className="placeholder-tag">{p.timelineNote}</span>}
        <div style={{ textAlign: "left", maxWidth: 760, margin: "24px auto" }}>
          {(p.timeline || []).map((t: any, i: number) => (
            <div key={i} style={{ display: "flex", gap: 18, padding: "12px 0", borderBottom: "1px solid #e6eef2" }}>
              <b style={{ minWidth: 90, color: "var(--cyan)" }}>{t.year}</b><span>{t.text}</span>
            </div>))}
        </div>
      </div></section>
      {sec("glory", p.glory)}{sec("safety", p.safety)}
      <section className="blk" id="iso"><div className="wrap">
        <div className="serif eyebrow">{c.certificates.en}</div><h2 className="sec">{c.certificates.title}</h2>
        {c.certificates.note && <span className="placeholder-tag">{c.certificates.note}</span>}
        <div className="news-grid">{(c.certificates.items || []).map((it: any, i: number) => (
          <div className="cert" key={i}><div className="doc">{it.img ? <img src={imgSrc(it.img)} alt={it.name} /> : <><span>🏅</span><b>{it.name}</b><span>{c.certificates.placeholder}</span></>}</div><h3>{it.name}<br />{it.sub}</h3></div>))}
        </div>
      </div></section>
      {sec("join", p.join)}
    </Shell>
  );
}

export function ProductsPage() {
  const { c } = useContent(); const p = c.pages.products;
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg}>
      {c.categories.map((cat: any) => (
        <section className="blk" id={cat.id} key={cat.id}><div className="wrap">
          <div className="serif eyebrow">{cat.en}</div><h2 className="sec">{cat.name}</h2>
          <p style={{ color: "#667" }}>{cat.sub}</p>
          {cat.tag && <span className="placeholder-tag">{cat.tag}</span>}
          {cat.note && <p>{cat.note}<Link href="/contact/">{cat.noteLink}</Link>{cat.noteEnd}</p>}
          <div className="news-grid" style={{ marginTop: 22 }}>
            {c.products.filter((x: any) => x.cat === cat.id && x.on !== false).map((x: any) => (
              <article className="ncard" key={x.id}>
                <Link href={`/products/${x.id}/`}>{x.img && <img src={imgSrc(x.img)} alt={x.name} loading="lazy" />}</Link>
                <h3><Link href={`/products/${x.id}/`}>{x.name}</Link></h3>
                <p style={{ color: "#667" }}>{x.desc}</p>
                <button className="small-btn" onClick={() => {
                  try { const l = JSON.parse(localStorage.getItem("jhs_inquiry") || "[]"); l.push(x.name); localStorage.setItem("jhs_inquiry", JSON.stringify(l)); } catch {}
                  alert(`已加入詢價：${x.name}，請用頁尾表單送出。`);
                }}>＋ 加入詢價</button>
              </article>))}
          </div>
        </div></section>
      ))}
    </Shell>
  );
}

export function ProductDetail({ slug }: { slug: string }) {
  const { c } = useContent();
  const x = c.products.find((p: any) => p.id === slug) || c.products[0];
  const cat = c.categories.find((k: any) => k.id === x.cat);
  const isN2o = slug === "n2o";
  return (
    <Shell en={c.n2oPage.bannerEn} img={c.n2oPage.bannerImg} title={x.name} crumb={`${c.ui.crumbHome} / ${c.n2oPage.crumbMid} ${x.name}`}>
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow">{cat?.en || c.n2oPage.en}</div>
        <h2 className="sec">{x.name}</h2>
        {(isN2o ? c.n2oPage.img : x.img) && <img src={imgSrc(isN2o ? c.n2oPage.img : x.img)} alt={x.name} style={{ maxWidth: 640, width: "100%", margin: "16px 0" }} />}
        <p style={{ lineHeight: 1.9, color: "#445" }}>{x.desc}</p>
        {x.warn && <p className="notice">⚠ {x.warn}</p>}
        {(x.specs || []).length > 0 && (
          <div style={{ overflowX: "auto" }}><table style={{ borderCollapse: "collapse", minWidth: 560, width: "100%" }}>
            <thead><tr>{c.n2oPage.specHeads.map((h: string, i: number) => <th key={i} style={{ background: "var(--cyan)", color: "#fff", padding: 12, textAlign: "left" }}>{h}</th>)}</tr></thead>
            <tbody>{x.specs.map((r: any, i: number) => (
              <tr key={i}>{[r.a, r.b, r.c].map((v: any, j: number) => <td key={j} style={{ borderBottom: "1px solid #e2ebef", padding: 12 }}>{v}</td>)}</tr>))}
            </tbody></table></div>
        )}
        <div className="row-btns" style={{ marginTop: 22 }}>
          <Link className="btn" href="/contact/">{c.n2oPage.inquiryBtn}</Link>
          <Link className="small-btn" href="/products/">{c.n2oPage.contactBtn}／回產品資訊</Link>
        </div>
      </div></section>
    </Shell>
  );
}

export function ServicesPage() {
  const { c } = useContent(); const p = c.pages.services;
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg}>
      {c.services.map((s: any) => (
        <section className="blk" id={s.id} key={s.id}><div className="wrap">
          <div className="serif eyebrow">{p.en}</div><h2 className="sec">{s.icon} {s.name}</h2>
          {s.img && <img src={imgSrc(s.img)} alt={s.name} style={{ maxWidth: 720, width: "100%", margin: "16px 0" }} />}
          <p style={{ lineHeight: 1.9, color: "#445" }}>{s.desc}</p>
          <Link className="btn" href="/contact/">{c.ui.serviceBtn}</Link>
        </div></section>
      ))}
    </Shell>
  );
}

export function PartnersPage() {
  const { c } = useContent(); const p = c.pages.partners;
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg}>
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow">{p.en}</div><h2 className="sec">{p.title}</h2>
        {p.img && <img src={imgSrc(p.img)} alt={p.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} />}
        <p style={{ lineHeight: 1.9, color: "#445" }}>{p.text}</p>
        {p.note && <span className="placeholder-tag">{p.note}</span>}
        <div className="news-grid" style={{ marginTop: 22 }}>
          {(p.logos || []).map((l: any, i: number) => (
            <div className="cert" key={i}><div className="doc">{l.img ? <img src={imgSrc(l.img)} alt={l.name} /> : <b>{l.name}</b>}</div><h3>{l.name}</h3></div>))}
        </div>
      </div></section>
    </Shell>
  );
}

export function NewsPage() {
  const { c } = useContent(); const p = c.pages.news;
  const [cat, setCat] = useState("all");
  const list = c.news.filter((n: any) => cat === "all" || n.cat === cat);
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg}>
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow">{p.en}</div><h2 className="sec">{p.title}</h2>
        {p.img && <img src={imgSrc(p.img)} alt={p.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} />}
        {p.note && <span className="placeholder-tag">{p.note}</span>}
        <div className="row-btns" id="company">
          <button className="small-btn" onClick={() => setCat("all")}>{p.filterAll}</button>
          <button className="small-btn" onClick={() => setCat("company")}>{p.filterCompany}</button>
          <button className="small-btn" id="industry" onClick={() => setCat("industry")}>{p.filterIndustry}</button>
        </div>
        <div className="news-grid">{list.map((n: any) => (
          <article className="ncard" key={n.id}>
            {n.img && <img src={imgSrc(n.img)} alt="最新消息示意圖" loading="lazy" />}
            <h3>{n.title}</h3><div className="date">{n.date}</div>
            {n.body && <p style={{ color: "#556", lineHeight: 1.8 }}>{n.body}</p>}
          </article>))}</div>
        <div id="recruit" style={{ marginTop: 36 }}>
          <h2 className="sec">{p.recruit?.title || "人才招募"}</h2>
          {p.recruit?.img && <img src={imgSrc(p.recruit.img)} alt={p.recruit.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} />}
          <p style={{ color: "#445", lineHeight: 1.9 }}>{p.recruit?.text}</p>
          {(p.recruit as any)?.url && <a className="btn" href={(p.recruit as any).url} target="_blank" rel="noreferrer">{p.recruit.btn || "前往 104"}</a>}
        </div>
      </div></section>
    </Shell>
  );
}

export function ContactPage() {
  const { c } = useContent(); const p = c.pages.contact;
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg}>
      <Locations />
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow">{p.formEn}</div><h2 className="sec">{p.formTitle}</h2>
        <p style={{ color: "#445" }}>{p.formLead1}{c.company.phone}{p.formLead2}{c.company.email}{p.formLead3}</p>
        <p style={{ color: "#445" }}>{c.company.name}・{c.company.address}・{c.company.hours}</p>
      </div></section>
    </Shell>
  );
}

function CustomInner() {
  const { c } = useContent();
  const id = useSearchParams().get("id") || "";
  const page = (c.customPages || []).find((p: any) => p.id === id);
  if (!page) return (
    <Shell en="Page" title={c.ui.notFoundTitle}>
      <section className="blk"><div className="wrap"><p>{c.ui.notFoundText}<Link href="/">回首頁</Link></p></div></section>
    </Shell>
  );
  return (
    <Shell en={page.en || "Page"} title={page.title}>
      <section className="blk"><div className="wrap">
        {page.img && <img src={imgSrc(page.img)} alt={page.title} style={{ maxWidth: 760, width: "100%", marginBottom: 18 }} />}
        <p style={{ lineHeight: 1.9, color: "#445" }}>{page.intro}</p>
        {(page.sections || []).map((s: any, i: number) => (
          <div key={i} id={s.id || undefined} style={{ marginTop: 30 }}>
            <h2 className="sec">{s.title}</h2>
            {s.img && <img src={imgSrc(s.img)} alt={s.title} style={{ maxWidth: 720, width: "100%", margin: "12px 0" }} />}
            <p style={{ lineHeight: 1.9, color: "#445" }}>{s.text}</p>
          </div>))}
      </div></section>
    </Shell>
  );
}
export function CustomPage() {
  return <Suspense fallback={null}><CustomInner /></Suspense>;
}
