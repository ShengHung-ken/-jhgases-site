"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useContent } from "@/lib/content";
import { Header, Footer, Banner, Locations, ContactForm, imgSrc } from "./chrome";

const rich = (t: string) => ({ __html: (t || "").replace(/\n/g, "<br>") });

export function HomePage({ bare = false }: { bare?: boolean } = {}) {
  const { c, lang } = useContent();
  const heroT = (lang !== "zh-tw" && c.heroI18n?.[lang]) || {};
  const [cert, setCert] = useState(0);
  const certs = c.certificates.items || [];
  return (
    <div className="home-page">
      {!bare && <Header home />}
      <main>
        <section className="hero" data-edit-img="heroImg" style={{ backgroundImage: `linear-gradient(rgba(4,42,56,.55),rgba(4,42,56,.35)),url(${imgSrc(c.heroImg)})` }}>
          <button className="hero-arrow l" aria-label="上一張主視覺">‹</button>
          <div className="wrap"><div className="hero-copy">
            <p className="hero-kicker" data-edit-text="hero.kicker">{heroT.kicker || c.hero.kicker}</p>
            <h1 data-edit-text="hero.title">{heroT.title || c.hero.title}</h1>
            <p className="en"><span data-edit-text="hero.en1">{c.hero.en1}</span><br /><span data-edit-text="hero.en2">{c.hero.en2}</span></p>
            <p className="sub" data-edit-text="hero.sub">{c.hero.sub}</p>
          </div></div>
          <button className="hero-arrow r" aria-label="下一張主視覺">›</button>
        </section>
        <section className="svcbar" data-edit-img="home.svcbar.bgImg" style={c.home.svcbar.bgImg ? { backgroundImage: `linear-gradient(rgba(10,12,16,.78),rgba(10,12,16,.78)),url(${imgSrc(c.home.svcbar.bgImg)})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}><div className="wrap">
          <div className="lead"><div className="serif" data-edit-text="home.svcbar.en">{c.home.svcbar.en}</div><h2 data-edit-text="home.svcbar.title">{c.home.svcbar.title}</h2></div>
          <div className="cols">{c.home.svcbar.items.map((i: any, k: number) => (
            <div className="col" key={k}><span className="ic" data-edit-img={`home.svcbar.items.${k}.iconImg`}>{i.iconImg ? <img className="icon-img" src={imgSrc(i.iconImg)} alt="" /> : i.icon}</span><span data-edit-text={`home.svcbar.items.${k}.text`}>{i.text}</span></div>))}</div>
        </div></section>
        <section className="blk prod-sec"><div className="wrap center">
          <div className="serif eyebrow" data-edit-text="home.prodSec.en">{c.home.prodSec.en}</div><h2 className="sec" data-edit-text="home.prodSec.title">{c.home.prodSec.title}</h2>
          <div className="cards3" style={{ textAlign: "left" }}>
            {c.categories.slice(0, 3).map((cat: any, ci: number) => (
              <Link className="pcard" key={cat.id} href={`/products/#${cat.id}`}>
                {cat.img ? <img data-edit-img={`categories.${ci}.img`} src={imgSrc(cat.img)} alt={cat.name} /> : <EmptyImg path={`categories.${ci}.img`} />}
                <div className="tx"><h3 data-edit-text={`categories.${ci}.name`}>{cat.name}</h3><p data-edit-text={`categories.${ci}.sub`}>{cat.sub}</p></div>
              </Link>))}
          </div>
        </div></section>
        <section className="safety" data-edit-img="home.safety.img" style={c.home.safety.img ? { backgroundImage: `url(${imgSrc(c.home.safety.img)})` } : undefined}>
          <div className="wrap">
            <div className="circles">{c.home.safety.words.map((w: string, i: number) => <div key={i} data-edit-text={`home.safety.words.${i}`}>{w}</div>)}</div>
            <p className="en"><span data-edit-text="home.safety.en1">{c.home.safety.en1}</span><br /><span data-edit-text="home.safety.en2">{c.home.safety.en2}</span></p>
          </div>
        </section>
        <section className="blk about-sec"><div className="wrap"><div className="about-grid">
          <div className="about-img">{c.home.about.img ? <img data-edit-img="home.about.img" src={imgSrc(c.home.about.img)} alt="京和科技合作夥伴握手示意圖" /> : <EmptyImg path="home.about.img" />}</div>
          <div className="about-panel">
            <div className="serif eyebrow" data-edit-text="home.about.en">{c.home.about.en}</div><h2 data-edit-text="home.about.title">{c.home.about.title}</h2>
            <p data-edit-text="home.about.text" dangerouslySetInnerHTML={rich(c.home.about.text)} />
            <Link className="readmore" href="/about/">{c.home.about.btn} <i>›</i></Link>
          </div>
        </div></div></section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow" data-edit-text="home.svcSec.en">{c.home.svcSec.en}</div><h2 className="sec" data-edit-text="home.svcSec.title">{c.home.svcSec.title}</h2>
          <div className="svc-grid">{c.services.map((s: any, si: number) => (
            <div className="svc-item" key={s.id}><div className="ic" data-edit-img={`services.${si}.iconImg`}>{s.iconImg ? <img className="icon-img" src={imgSrc(s.iconImg)} alt="" /> : s.icon}</div>
              <div><h3 data-edit-text={`services.${si}.name`}>{s.name}</h3><p data-edit-text={`services.${si}.desc`}>{s.desc}</p>
                <Link className="arrowline" href={`/services/#${s.id}`} aria-label={`${s.name} 詳細`} /></div>
            </div>))}</div>
        </div></section>
        <section className="why">
          <div className="pic" data-edit-img="home.why.img" role="img" aria-label="合作握手示意圖" style={c.home.why.img ? { backgroundImage: `url(${imgSrc(c.home.why.img)})` } : undefined} />
          <div className="tx"><div className="serif" data-edit-text="home.why.en1">{c.home.why.en1}</div><h2 data-edit-text="home.why.en2">{c.home.why.en2}</h2>
            <p className="big"><span><span data-edit-text="home.why.bigPre">{c.home.why.bigPre}</span><b data-edit-text="home.why.bigBold">{c.home.why.bigBold}</b><span data-edit-text="home.why.bigPost">{c.home.why.bigPost}</span></span></p>
            <p data-edit-text="home.why.text">{c.home.why.text}</p></div>
        </section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow" data-edit-text="certificates.en">{c.certificates.en}</div><h2 className="sec" data-edit-text="certificates.title">{c.certificates.title}</h2>
          <div className="iso-wrap">
            <button className="iso-arr" aria-label="上一張證書" onClick={() => setCert(Math.max(0, cert - 1))}>‹</button>
            <div className="iso-track">{certs.slice(cert, cert + 2).map((it: any, i: number) => (
              <div className="cert" key={i}>
                <div className="doc" data-edit-img={`certificates.items.${cert + i}.img`}>{it.img ? <img src={imgSrc(it.img)} alt={it.name} /> : <><span>🏅</span><b>{it.name}</b></>}</div>
                <h3><span data-edit-text={`certificates.items.${cert + i}.name`}>{it.name}</span><br /><span data-edit-text={`certificates.items.${cert + i}.sub`}>{it.sub}</span></h3>
              </div>))}</div>
            <button className="iso-arr" aria-label="下一張證書" onClick={() => setCert(Math.min(Math.max(0, certs.length - 2), cert + 1))}>›</button>
          </div>
        </div></section>
        <section className="cta" data-edit-img="home.cta.bgImg" style={c.home.cta.bgImg ? { backgroundImage: `linear-gradient(rgba(10,12,16,.78),rgba(10,12,16,.78)),url(${imgSrc(c.home.cta.bgImg)})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}><div className="wrap">
          <div><div className="serif" data-edit-text="home.cta.en">{c.home.cta.en}</div>
            <h2><span data-edit-text="home.cta.title1">{c.home.cta.title1}</span><br /><span data-edit-text="home.cta.title2">{c.home.cta.title2}</span></h2></div>
          <Link className="btn" href="/contact/">{c.home.cta.btn}</Link>
        </div></section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow" data-edit-text="home.newsSec.en">{c.home.newsSec.en}</div><h2 className="sec" data-edit-text="home.newsSec.title">{c.home.newsSec.title}</h2>
          <div className="news-grid">{c.news.slice(0, 3).map((n: any, ni: number) => (
            <article className="ncard" key={n.id}>
              {n.img ? <img data-edit-img={`news.${ni}.img`} src={imgSrc(n.img)} alt="最新消息示意圖" loading="lazy" /> : <EmptyImg path={`news.${ni}.img`} />}
              <h3 data-edit-text={`news.${ni}.title`}>{n.title}</h3><div className="date" data-edit-text={`news.${ni}.date`}>{n.date}</div>
              <Link className="readmore" href="/news/">Read More <i>›</i></Link>
            </article>))}</div>
        </div></section>
        <Locations />
      </main>
      {!bare && <Footer />}
    </div>
  );
}

function Shell({ en, title, crumb, img, pageKey, imgPath, enPath, titlePath, bare, children }: any) {
  return (<div>{!bare && <Header />}<main><Banner en={en} title={title} crumb={crumb} img={img}
    imgPath={imgPath || (pageKey ? `pages.${pageKey}.bannerImg` : undefined)}
    enPath={enPath || (pageKey ? `pages.${pageKey}.bannerEn` : undefined)}
    titlePath={titlePath || (pageKey ? `pages.${pageKey}.bannerTitle` : undefined)} />{children}</main>{!bare && <Footer />}</div>);
}
// 無圖時前台不顯示、後台視覺編輯顯示可點的「加照片」框
const EmptyImg = ({ path, label = "＋ 點我加照片" }: { path: string; label?: string }) => (
  <div className="edit-img-empty" data-edit-img={path}>{label}</div>);

export function AboutPage({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.about;
  const sec = (id: string, s: any, path: string) => (
    <section className="blk" id={id}><div className="wrap">
      <div className="serif eyebrow" data-edit-text={`${path}.en`}>{s.en}</div><h2 className="sec" data-edit-text={`${path}.title`}>{s.title}</h2>
      {s.img ? <img data-edit-img={`${path}.img`} src={imgSrc(s.img)} alt={s.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} /> : <EmptyImg path={`${path}.img`} />}
      <p data-edit-text={`${path}.text`} style={{ lineHeight: 1.9, color: "#445" }}>{s.text}</p>
    </div></section>
  );
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg} pageKey="about" bare={bare}>
      {sec("intro", p.intro, "pages.about.intro")}
      <section className="blk" id="timeline"><div className="wrap center">
        <h2 className="sec" data-edit-text="pages.about.timelineTitle">{p.timelineTitle}</h2>
        <div style={{ textAlign: "left", maxWidth: 760, margin: "24px auto" }}>
          {(p.timeline || []).map((t: any, i: number) => (
            <div key={i} style={{ display: "flex", gap: 18, padding: "12px 0", borderBottom: "1px solid #e6eef2" }}>
              <b data-edit-text={`pages.about.timeline.${i}.year`} style={{ minWidth: 90, color: "var(--cyan)" }}>{t.year}</b><span data-edit-text={`pages.about.timeline.${i}.text`}>{t.text}</span>
            </div>))}
        </div>
      </div></section>
      {sec("glory", p.glory, "pages.about.glory")}{sec("safety", p.safety, "pages.about.safety")}
      <section className="blk" id="iso"><div className="wrap">
        <div className="serif eyebrow" data-edit-text="certificates.en">{c.certificates.en}</div><h2 className="sec" data-edit-text="certificates.title">{c.certificates.title}</h2>
        <div className="news-grid">{(c.certificates.items || []).map((it: any, i: number) => (
          <div className="cert" key={i}><div className="doc" data-edit-img={`certificates.items.${i}.img`}>{it.img ? <img src={imgSrc(it.img)} alt={it.name} /> : <><span>🏅</span><b>{it.name}</b></>}</div><h3><span data-edit-text={`certificates.items.${i}.name`}>{it.name}</span><br /><span data-edit-text={`certificates.items.${i}.sub`}>{it.sub}</span></h3></div>))}
        </div>
      </div></section>
      {sec("join", p.join, "pages.about.join")}
      {(p.extraSections || []).map((s: any, i: number) => <div key={i}>{sec(`extra-${i}`, s, `pages.about.extraSections.${i}`)}</div>)}
      <div className="wrap"><button type="button" className="visual-add-btn" data-add="about-section">＋ 新增段落（標題＋照片＋說明）</button></div>
    </Shell>
  );
}

export function ProductsPage({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.products;
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg} pageKey="products" bare={bare}>
      {c.categories.map((cat: any, ci: number) => (
        <section className="blk" id={cat.id} key={cat.id}><div className="wrap">
          <div className="serif eyebrow" data-edit-text={`categories.${ci}.en`}>{cat.en}</div><h2 className="sec" data-edit-text={`categories.${ci}.name`}>{cat.name}</h2>
          {cat.img ? <img className="visual-only-img" data-edit-img={`categories.${ci}.img`} src={imgSrc(cat.img)} alt={cat.name} style={{ maxWidth: 720, width: "100%", margin: "14px 0" }} /> : <EmptyImg path={`categories.${ci}.img`} label="＋ 點我加分類照片" />}
          <p data-edit-text={`categories.${ci}.sub`} style={{ color: "#667" }}>{cat.sub}</p>
          {cat.note && <p>{cat.note}<Link href="/contact/">{cat.noteLink}</Link>{cat.noteEnd}</p>}
          <div className="news-grid" style={{ marginTop: 22 }}>
            {c.products.map((x: any, xi: number) => ({ x, xi })).filter(({ x }: any) => x.cat === cat.id && x.on !== false).map(({ x, xi }: any) => (
              <article className="ncard" key={x.id}>
                <Link href={`/products/${x.id}/`}>{x.img ? <img data-edit-img={`products.${xi}.img`} src={imgSrc(x.img)} alt={x.name} loading="lazy" /> : <EmptyImg path={`products.${xi}.img`} />}</Link>
                <h3><Link href={`/products/${x.id}/`}><span data-edit-text={`products.${xi}.name`}>{x.name}</span></Link></h3>
                <p data-edit-text={`products.${xi}.desc`} style={{ color: "#667" }}>{x.desc}</p>
                <button className="small-btn" onClick={() => {
                  try { const l = JSON.parse(localStorage.getItem("jhs_inquiry") || "[]"); l.push(x.name); localStorage.setItem("jhs_inquiry", JSON.stringify(l)); } catch {}
                  alert(`已加入詢價：${x.name}，請用頁尾表單送出。`);
                }}>＋ 加入詢價</button>
              </article>))}
          </div>
          <button type="button" className="visual-add-btn" data-add-product={cat.id}>＋ 在「{cat.name}」新增產品（照片＋名稱＋說明）</button>
        </div></section>
      ))}
      <div className="wrap" style={{ paddingBottom: 40 }}><button type="button" className="visual-add-btn big" data-add="category">＋ 新增產品分類（大項目）</button></div>
    </Shell>
  );
}

export function ProductDetail({ slug }: { slug: string }) {
  const { c } = useContent();
  const xi = Math.max(0, c.products.findIndex((p: any) => p.id === slug));
  const x = c.products[xi] || c.products[0];
  const cat = c.categories.find((k: any) => k.id === x.cat);
  const isN2o = slug === "n2o";
  return (
    <Shell en={c.n2oPage.bannerEn} img={c.n2oPage.bannerImg} imgPath="n2oPage.bannerImg" enPath="n2oPage.bannerEn" titlePath={`products.${xi}.name`} title={x.name} crumb={`${c.ui.crumbHome} / ${c.n2oPage.crumbMid} ${x.name}`}>
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow">{cat?.en || c.n2oPage.en}</div>
        <h2 className="sec" data-edit-text={`products.${xi}.name`}>{x.name}</h2>
        {(isN2o ? c.n2oPage.img : x.img) ? <img data-edit-img={isN2o ? "n2oPage.img" : `products.${xi}.img`} src={imgSrc(isN2o ? c.n2oPage.img : x.img)} alt={x.name} style={{ maxWidth: 640, width: "100%", margin: "16px 0" }} /> : <EmptyImg path={isN2o ? "n2oPage.img" : `products.${xi}.img`} />}
        <p data-edit-text={`products.${xi}.desc`} style={{ lineHeight: 1.9, color: "#445" }}>{x.desc}</p>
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

export function ServicesPage({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.services;
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg} pageKey="services" bare={bare}>
      {c.services.map((s: any, si: number) => (
        <section className="blk" id={s.id} key={s.id}><div className="wrap">
          <div className="serif eyebrow" data-edit-text="pages.services.en">{p.en}</div><h2 className="sec"><span data-edit-img={`services.${si}.iconImg`}>{s.iconImg ? <img className="icon-img inline" src={imgSrc(s.iconImg)} alt="" /> : s.icon}</span> <span data-edit-text={`services.${si}.name`}>{s.name}</span></h2>
          {s.img ? <img data-edit-img={`services.${si}.img`} src={imgSrc(s.img)} alt={s.name} style={{ maxWidth: 720, width: "100%", margin: "16px 0" }} /> : <EmptyImg path={`services.${si}.img`} />}
          <p data-edit-text={`services.${si}.desc`} style={{ lineHeight: 1.9, color: "#445" }}>{s.desc}</p>
          <Link className="btn" href="/contact/">{c.ui.serviceBtn}</Link>
        </div></section>
      ))}
      <div className="wrap" style={{ paddingBottom: 40 }}><button type="button" className="visual-add-btn big" data-add="service">＋ 新增服務項目（照片＋名稱＋說明）</button></div>
    </Shell>
  );
}

export function PartnersPage({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.partners;
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg} pageKey="partners" bare={bare}>
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow" data-edit-text="pages.partners.en">{p.en}</div><h2 className="sec" data-edit-text="pages.partners.title">{p.title}</h2>
        {p.img ? <img data-edit-img="pages.partners.img" src={imgSrc(p.img)} alt={p.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} /> : <EmptyImg path="pages.partners.img" />}
        <p data-edit-text="pages.partners.text" style={{ lineHeight: 1.9, color: "#445" }}>{p.text}</p>
        <div className="news-grid" style={{ marginTop: 22 }}>
          {(p.logos || []).map((l: any, i: number) => (
            <div className="cert" key={i}><div className="doc" data-edit-img={`pages.partners.logos.${i}.img`}>{l.img ? <img src={imgSrc(l.img)} alt={l.name} /> : <b>{l.name}</b>}</div><h3 data-edit-text={`pages.partners.logos.${i}.name`}>{l.name}</h3></div>))}
        </div>
        <button type="button" className="visual-add-btn" data-add="partner-logo">＋ 新增客戶標誌（照片＋名稱）</button>
      </div></section>
    </Shell>
  );
}

export function NewsPage({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.news;
  const [cat, setCat] = useState("all");
  const list = c.news.map((n: any, ni: number) => ({ n, ni })).filter(({ n }: any) => cat === "all" || n.cat === cat);
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg} pageKey="news" bare={bare}>
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow" data-edit-text="pages.news.en">{p.en}</div><h2 className="sec" data-edit-text="pages.news.title">{p.title}</h2>
        {p.img ? <img data-edit-img="pages.news.img" src={imgSrc(p.img)} alt={p.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} /> : <EmptyImg path="pages.news.img" />}
        <div className="row-btns" id="company">
          <button className="small-btn" onClick={() => setCat("all")}>{p.filterAll}</button>
          <button className="small-btn" onClick={() => setCat("company")}>{p.filterCompany}</button>
          <button className="small-btn" id="industry" onClick={() => setCat("industry")}>{p.filterIndustry}</button>
        </div>
        <button type="button" className="visual-add-btn big" data-add="news">＋ 新增消息（照片＋標題＋內文）</button>
        <div className="news-grid">{list.map(({ n, ni }: any) => (
          <article className="ncard" key={n.id}>
            {n.img ? <img data-edit-img={`news.${ni}.img`} src={imgSrc(n.img)} alt="最新消息示意圖" loading="lazy" /> : <EmptyImg path={`news.${ni}.img`} />}
            <h3 data-edit-text={`news.${ni}.title`}>{n.title}</h3><div className="date" data-edit-text={`news.${ni}.date`}>{n.date}</div>
            {n.body ? <p data-edit-text={`news.${ni}.body`} style={{ color: "#556", lineHeight: 1.8 }}>{n.body}</p> : <p data-edit-text={`news.${ni}.body`} className="edit-text-empty">＋ 點我加內文</p>}
          </article>))}</div>
        <div id="recruit" style={{ marginTop: 36 }}>
          <h2 className="sec" data-edit-text="pages.news.recruit.title">{p.recruit?.title || "人才招募"}</h2>
          {p.recruit?.img ? <img data-edit-img="pages.news.recruit.img" src={imgSrc(p.recruit.img)} alt={p.recruit.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} /> : <EmptyImg path="pages.news.recruit.img" />}
          <p data-edit-text="pages.news.recruit.text" style={{ color: "#445", lineHeight: 1.9 }}>{p.recruit?.text}</p>
          {(p.recruit as any)?.url && <a className="btn" href={(p.recruit as any).url} target="_blank" rel="noreferrer">{p.recruit.btn || "前往 104"}</a>}
        </div>
      </div></section>
    </Shell>
  );
}

export function ContactPage({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.contact;
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg} pageKey="contact" bare={bare}>
      <Locations />
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow" data-edit-text="pages.contact.formEn">{p.formEn}</div><h2 className="sec" data-edit-text="pages.contact.formTitle">{p.formTitle}</h2>
        <p style={{ color: "#445" }}><span data-edit-text="pages.contact.formLead1">{p.formLead1}</span><span data-edit-text="company.phone">{c.company.phone}</span><span data-edit-text="pages.contact.formLead2">{p.formLead2}</span><span data-edit-text="company.email">{c.company.email}</span><span data-edit-text="pages.contact.formLead3">{p.formLead3}</span></p>
        <p style={{ color: "#445" }}><span data-edit-text="company.name">{c.company.name}</span>・<span data-edit-text="company.address">{c.company.address}</span>・<span data-edit-text="company.hours">{c.company.hours}</span></p>
      </div></section>
    </Shell>
  );
}

function CustomInner() {
  const { c } = useContent();
  const id = useSearchParams().get("id") || "";
  const pi = (c.customPages || []).findIndex((p: any) => p.id === id);
  const page = (c.customPages || [])[pi];
  if (!page) return (
    <Shell en="Page" title={c.ui.notFoundTitle}>
      <section className="blk"><div className="wrap"><p>{c.ui.notFoundText}<Link href="/">回首頁</Link></p></div></section>
    </Shell>
  );
  return (
    <Shell en={page.en || "Page"} title={page.title} enPath={`customPages.${pi}.en`} titlePath={`customPages.${pi}.title`}>
      <section className="blk"><div className="wrap">
        {page.img ? <img data-edit-img={`customPages.${pi}.img`} src={imgSrc(page.img)} alt={page.title} style={{ maxWidth: 760, width: "100%", marginBottom: 18 }} /> : <EmptyImg path={`customPages.${pi}.img`} />}
        <p data-edit-text={`customPages.${pi}.intro`} style={{ lineHeight: 1.9, color: "#445" }}>{page.intro}</p>
        {(page.sections || []).map((s: any, i: number) => (
          <div key={i} id={s.id || undefined} style={{ marginTop: 30 }}>
            <h2 className="sec" data-edit-text={`customPages.${pi}.sections.${i}.title`}>{s.title}</h2>
            {s.img ? <img data-edit-img={`customPages.${pi}.sections.${i}.img`} src={imgSrc(s.img)} alt={s.title} style={{ maxWidth: 720, width: "100%", margin: "12px 0" }} /> : <EmptyImg path={`customPages.${pi}.sections.${i}.img`} />}
            <p data-edit-text={`customPages.${pi}.sections.${i}.text`} style={{ lineHeight: 1.9, color: "#445" }}>{s.text}</p>
          </div>))}
        <button type="button" className="visual-add-btn big" data-add-custom-section={pi}>＋ 新增段落（標題＋照片＋說明）</button>
      </div></section>
    </Shell>
  );
}
export function CustomPage() {
  return <Suspense fallback={null}><CustomInner /></Suspense>;
}
