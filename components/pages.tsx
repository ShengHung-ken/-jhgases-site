"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useContent } from "@/lib/content";
import { Header, Footer, Banner, Locations, ContactForm, imgSrc, routeHref, extProps, telHref, SetLinkBtn } from "./chrome";
import defaults from "@/lib/default-content.json";
const BUILT_SLUGS = new Set((defaults as any).products.map((x: any) => x.id));
export const productHref = (id: string) => BUILT_SLUGS.has(id) ? `/products/${id}/` : `/products/detail/?id=${encodeURIComponent(id)}`;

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
        <section className="hero" data-edit-img="heroImg" style={{ backgroundImage: c.heroImg ? `linear-gradient(rgba(4,42,56,.55),rgba(4,42,56,.35)),url(${imgSrc(c.heroImg)})` : "linear-gradient(rgba(4,42,56,.55),rgba(4,42,56,.35))" }}>
          <div className="wrap"><div className="hero-copy">
            <p className="hero-kicker" data-edit-text={heroT.kicker ? `heroI18n.${lang}.kicker` : "hero.kicker"}>{heroT.kicker || c.hero.kicker}</p>
            <h1 data-edit-text={heroT.title ? `heroI18n.${lang}.title` : "hero.title"}>{heroT.title || c.hero.title}</h1>
            <p className="en"><span data-edit-text="hero.en1">{c.hero.en1}</span><br /><span data-edit-text="hero.en2">{c.hero.en2}</span></p>
            <p className="sub" data-edit-text="hero.sub">{c.hero.sub}</p>
          </div></div>
        </section>
        <section className="svcbar" data-edit-img="home.svcbar.bgImg" style={c.home.svcbar.bgImg ? { backgroundImage: `linear-gradient(rgba(10,12,16,.78),rgba(10,12,16,.78)),url(${imgSrc(c.home.svcbar.bgImg)})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}><div className="wrap">
          <div className="lead"><div className="serif" data-edit-text="home.svcbar.en">{c.home.svcbar.en}</div><h2 data-edit-text="home.svcbar.title">{c.home.svcbar.title}</h2></div>
          <div className="cols">{c.home.svcbar.items.map((i: any, k: number) => (
            <div className="col" key={k}><Link href={routeHref(i.href || "services.html")} {...extProps(i.href)} style={{color:"inherit"}}><span className="ic" data-edit-img={`home.svcbar.items.${k}.iconImg`}>{i.iconImg ? <img className="icon-img" src={imgSrc(i.iconImg)} alt="" /> : i.icon}</span><span data-edit-text={`home.svcbar.items.${k}.text`}>{i.text}</span></Link><SetLinkBtn path={`home.svcbar.items.${k}`} nameKey="text" def="services.html" /><button type="button" className="visual-del-btn small" data-del={`home.svcbar.items.${k}`}>刪除</button></div>))}</div>
          <button type="button" className="visual-add-btn" data-add="svcbar-item">＋ 新增服務列小項目（小圖＋文字）</button>
        </div></section>
        <section className="blk prod-sec"><div className="wrap center">
          <div className="serif eyebrow" data-edit-text="home.prodSec.en">{c.home.prodSec.en}</div><h2 className="sec" data-edit-text="home.prodSec.title">{c.home.prodSec.title}</h2>
          <div className="cards3" style={{ textAlign: "left" }}>
            {c.categories.map((cat: any, ci: number) => ({ cat, ci })).filter(({ cat }: any) => cat.on !== false).slice(0, 3).map(({ cat, ci }: any) => (
              <Link className="pcard" key={cat.id} href={`/products/#${cat.id}`}>
                {cat.img ? <img data-edit-img={`categories.${ci}.img`} src={imgSrc(cat.img)} alt={cat.name} /> : <EmptyImg path={`categories.${ci}.img`} />}
                <div className="tx"><h3 data-edit-text={`categories.${ci}.name`}>{cat.name}</h3><p data-edit-text={`categories.${ci}.sub`}>{cat.sub}</p></div>
              </Link>))}
          </div>
        </div></section>
        <section className="safety" data-edit-img="home.safety.img" style={c.home.safety.img ? { backgroundImage: `url(${imgSrc(c.home.safety.img)})` } : { backgroundImage: "none", backgroundColor: "#3c342c" }}>
          <div className="wrap">
            <div className="circles">{c.home.safety.words.map((w: string, i: number) => <div key={i}><span data-edit-text={`home.safety.words.${i}`}>{w}</span><button type="button" className="visual-del-btn small" data-del={`home.safety.words.${i}`}>刪除</button></div>)}</div>
            <button type="button" className="visual-add-btn" data-add="safety-word">＋ 新增圈圈文字</button>
            <p className="en"><span data-edit-text="home.safety.en1">{c.home.safety.en1}</span><br /><span data-edit-text="home.safety.en2">{c.home.safety.en2}</span></p>
          </div>
        </section>
        <section className="blk about-sec"><div className="wrap"><div className="about-grid">
          <div className="about-img">{c.home.about.img ? <img data-edit-img="home.about.img" src={imgSrc(c.home.about.img)} alt="京和科技合作夥伴握手示意圖" /> : <EmptyImg path="home.about.img" />}</div>
          <div className="about-panel">
            <div className="serif eyebrow" data-edit-text="home.about.en">{c.home.about.en}</div><h2 data-edit-text="home.about.title">{c.home.about.title}</h2>
            <p data-edit-text="home.about.text" dangerouslySetInnerHTML={rich(c.home.about.text)} />
            <Link className="readmore" href={routeHref(c.home.about.href || "about.html")} {...extProps(c.home.about.href)}><span data-edit-text="home.about.btn">{c.home.about.btn}</span> <i>›</i></Link><SetLinkBtn path="home.about" nameKey="btn" def="about.html" />
          </div>
        </div></div></section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow" data-edit-text="home.svcSec.en">{c.home.svcSec.en}</div><h2 className="sec" data-edit-text="home.svcSec.title">{c.home.svcSec.title}</h2>
          <div className="svc-grid">{c.services.map((s: any, si: number) => (
            <div className="svc-item" key={s.id}><div className="ic" data-edit-img={`services.${si}.iconImg`}>{s.iconImg ? <img className="icon-img" src={imgSrc(s.iconImg)} alt="" /> : s.icon}</div>
              <div><h3 data-edit-text={`services.${si}.name`}>{s.name}</h3><p data-edit-text={`services.${si}.desc`}>{s.desc}</p>
                <Link className="arrowline" href={`/services/#${s.id}`} aria-label={`${s.name} 詳細`} /><button type="button" className="visual-del-btn" data-del={`services.${si}`}>刪除這個服務</button></div>
            </div>))}</div>
          <button type="button" className="visual-add-btn" data-add="service">＋ 新增服務項目（照片＋名稱＋說明）</button>
        </div></section>
        <section className="why">
          <div className="pic" data-edit-img="home.why.img" role="img" aria-label="合作握手示意圖" style={{ backgroundImage: c.home.why.img ? `url(${imgSrc(c.home.why.img)})` : "none" }} />
          <div className="tx"><div className="serif" data-edit-text="home.why.en1">{c.home.why.en1}</div><h2 data-edit-text="home.why.en2">{c.home.why.en2}</h2>
            <p className="big"><span><span data-edit-text="home.why.bigPre">{c.home.why.bigPre}</span><b data-edit-text="home.why.bigBold">{c.home.why.bigBold}</b><span data-edit-text="home.why.bigPost">{c.home.why.bigPost}</span></span></p>
            <p data-edit-text="home.why.text">{c.home.why.text}</p></div>
        </section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow" data-edit-text="certificates.en">{c.certificates.en}</div><h2 className="sec" data-edit-text="certificates.title">{c.certificates.title}</h2>
          <div className="iso-wrap">
            <button className="iso-arr" aria-label="上一張證書" onClick={() => setCert(Math.max(0, cert - 1))}><span data-edit-text="ui.isoPrev">{c.ui.isoPrev}</span></button>
            <div className="iso-track">{certs.slice(cert, cert + 2).map((it: any, i: number) => (
              <div className="cert" key={i}>
                <div className="doc" data-edit-img={`certificates.items.${cert + i}.img`}>{it.img ? <img src={imgSrc(it.img)} alt={it.name} /> : <><span data-edit-text="ui.certIcon">{c.ui.certIcon}</span><b>{it.name}</b></>}</div>
                <h3><span data-edit-text={`certificates.items.${cert + i}.name`}>{it.name}</span><br /><span data-edit-text={`certificates.items.${cert + i}.sub`}>{it.sub}</span></h3>
                <button type="button" className="visual-del-btn" data-del={`certificates.items.${cert + i}`}>刪除這張證書</button>
              </div>))}</div>
            <button className="iso-arr" aria-label="下一張證書" onClick={() => setCert(Math.min(Math.max(0, certs.length - 2), cert + 1))}><span data-edit-text="ui.isoNext">{c.ui.isoNext}</span></button>
          </div>
          <button type="button" className="visual-add-btn" data-add="certificate">＋ 新增證書（照片＋名稱＋說明）</button>
        </div></section>
        <section className="cta" data-edit-img="home.cta.bgImg" style={c.home.cta.bgImg ? { backgroundImage: `linear-gradient(rgba(10,12,16,.78),rgba(10,12,16,.78)),url(${imgSrc(c.home.cta.bgImg)})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}><div className="wrap">
          <div><div className="serif" data-edit-text="home.cta.en">{c.home.cta.en}</div>
            <h2><span data-edit-text="home.cta.title1">{c.home.cta.title1}</span><br /><span data-edit-text="home.cta.title2">{c.home.cta.title2}</span></h2></div>
          <Link className="btn" href={routeHref(c.home.cta.href || "contact.html")} {...extProps(c.home.cta.href)}><span data-edit-text="home.cta.btn">{c.home.cta.btn}</span></Link><SetLinkBtn path="home.cta" nameKey="btn" def="contact.html" />
        </div></section>
        <section className="blk"><div className="wrap">
          <div className="serif eyebrow" data-edit-text="home.newsSec.en">{c.home.newsSec.en}</div><h2 className="sec" data-edit-text="home.newsSec.title">{c.home.newsSec.title}</h2>
          <div className="news-grid">{c.news.slice(0, 3).map((n: any, ni: number) => (
            <article className="ncard" key={n.id}>
              {n.img ? <img data-edit-img={`news.${ni}.img`} src={imgSrc(n.img)} alt="最新消息示意圖" loading="lazy" /> : <EmptyImg path={`news.${ni}.img`} />}
              <h3 data-edit-text={`news.${ni}.title`}>{n.title}</h3><div className="date" data-edit-text={`news.${ni}.date`}>{n.date}</div>
              <Link className="readmore" href={routeHref(c.ui.readMoreHref || "news.html")} {...extProps(c.ui.readMoreHref)}><span data-edit-text="ui.readMore">{c.ui.readMore}</span> <i>›</i></Link><SetLinkBtn path="ui" hrefKey="readMoreHref" nameKey="readMore" def="news.html" />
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

// 文章區塊：自訂頁面／消息內文／關於新增段落共用。後台可新增大標題、小標題、段落、
// 圖片、條列清單、按鈕連結，逐塊刪除與上下移動；前台只顯示內容本身。
const BLOCK_TYPES: [string, string][] = [["h2", "大標題"], ["h3", "小標題"], ["p", "段落文字"], ["img", "圖片"], ["list", "條列清單"], ["button", "按鈕連結"]];
export function ArticleBlocks({ basePath, blocks }: { basePath: string; blocks: any[] }) {
  return (
    <div className="article">
      {(blocks || []).map((b: any, i: number) => {
        const bp = `${basePath}.${i}`;
        return (
          <div className="article-block" key={i}>
            {b.type === "h2" && <h2 className="article-h2" data-edit-text={`${bp}.text`}>{b.text}</h2>}
            {b.type === "h3" && <h3 className="article-h3" data-edit-text={`${bp}.text`}>{b.text}</h3>}
            {b.type === "p" && <p className="article-p" data-edit-text={`${bp}.text`} dangerouslySetInnerHTML={rich(b.text || "")} />}
            {b.type === "img" && (<figure className="article-fig">
              {b.img ? <img data-edit-img={`${bp}.img`} src={imgSrc(b.img)} alt={b.caption || ""} loading="lazy" /> : <EmptyImg path={`${bp}.img`} />}
              {b.caption ? <figcaption data-edit-text={`${bp}.caption`}>{b.caption}</figcaption>
                : <figcaption className="edit-text-empty" data-edit-text={`${bp}.caption`}>＋ 點我加圖片說明（可留空）</figcaption>}
            </figure>)}
            {b.type === "list" && (<div>
              <ul className="article-list">{(b.items || []).map((it: string, j: number) => (
                <li key={j}><span data-edit-text={`${bp}.items.${j}`}>{it}</span>
                  <button type="button" className="visual-del-btn small" data-del={`${bp}.items.${j}`}>刪除這一項</button></li>))}
              </ul>
              <button type="button" className="visual-add-btn" data-add-list-item={bp}>＋ 新增清單項目</button>
            </div>)}
            {b.type === "button" && (<p className="article-btn">
              {b.href ? <Link className="btn" href={routeHref(b.href)} {...extProps(b.href)}><span data-edit-text={`${bp}.btn`}>{b.btn || "了解更多"}</span></Link>
                : <span className="btn article-btn-unset"><span data-edit-text={`${bp}.btn`}>{b.btn || "按鈕文字"}</span></span>}
              <SetLinkBtn path={bp} nameKey="btn" label="設定這個按鈕連到哪" />
            </p>)}
            <div className="block-tools">
              <button type="button" data-block-move={`${bp}|-1`}>↑ 上移</button>
              <button type="button" data-block-move={`${bp}|1`}>↓ 下移</button>
              <button type="button" className="danger" data-del={bp}>刪除這個區塊</button>
            </div>
          </div>
        );
      })}
      <div className="block-add">
        <span>＋ 新增區塊：</span>
        {BLOCK_TYPES.map(([t, label]) => (
          <button key={t} type="button" data-add-block={`${basePath}|${t}`}>{label}</button>
        ))}
      </div>
    </div>
  );
}

export function AboutPage({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.about;
  const sec = (id: string, s: any, path: string, delPath?: string) => (
    <section className="blk" id={id}><div className="wrap">
      <div className="serif eyebrow" data-edit-text={`${path}.en`}>{s.en}</div><h2 className="sec" data-edit-text={`${path}.title`}>{s.title}</h2>
      {s.img ? <img data-edit-img={`${path}.img`} src={imgSrc(s.img)} alt={s.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} /> : <EmptyImg path={`${path}.img`} />}
      <p data-edit-text={`${path}.text`} style={{ lineHeight: 1.9, color: "#445" }}>{s.text}</p>
      {s.href ? <p><Link className="btn" href={routeHref(s.href)} {...extProps(s.href)}><span data-edit-text={`${path}.btn`}>{s.btn || "了解更多"}</span></Link></p> : null}
      <SetLinkBtn path={path} nameKey="btn" label="設定這段的按鈕連到哪（沒設定就不顯示按鈕）" />
      {delPath && <button type="button" className="visual-del-btn" data-del={delPath}>刪除這個段落</button>}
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
              <b data-edit-text={`pages.about.timeline.${i}.year`} style={{ minWidth: 90, color: "var(--cyan)" }}>{t.year}</b><span data-edit-text={`pages.about.timeline.${i}.text`} style={{ flex: 1 }}>{t.text}</span><button type="button" className="visual-del-btn small" data-del={`pages.about.timeline.${i}`}>刪除</button>
            </div>))}
          <button type="button" className="visual-add-btn" data-add="timeline">＋ 新增沿革（年份＋說明）</button>
        </div>
      </div></section>
      {sec("glory", p.glory, "pages.about.glory")}{sec("safety", p.safety, "pages.about.safety")}
      <section className="blk" id="iso"><div className="wrap">
        <div className="serif eyebrow" data-edit-text="certificates.en">{c.certificates.en}</div><h2 className="sec" data-edit-text="certificates.title">{c.certificates.title}</h2>
        <div className="news-grid">{(c.certificates.items || []).map((it: any, i: number) => (
          <div className="cert" key={i}><div className="doc" data-edit-img={`certificates.items.${i}.img`}>{it.img ? <img src={imgSrc(it.img)} alt={it.name} /> : <><span data-edit-text="ui.certIcon">{c.ui.certIcon}</span><b>{it.name}</b></>}</div><h3><span data-edit-text={`certificates.items.${i}.name`}>{it.name}</span><br /><span data-edit-text={`certificates.items.${i}.sub`}>{it.sub}</span></h3><button type="button" className="visual-del-btn" data-del={`certificates.items.${i}`}>刪除這張證書</button></div>))}
        </div>
        <button type="button" className="visual-add-btn" data-add="certificate">＋ 新增證書（照片＋名稱＋說明）</button>
      </div></section>
      {sec("join", p.join, "pages.about.join")}
      {(p.extraSections || []).map((s: any, i: number) => <div key={i}>{sec(`extra-${i}`, s, `pages.about.extraSections.${i}`, `pages.about.extraSections.${i}`)}
        <section className="blk article-sec"><div className="wrap"><ArticleBlocks basePath={`pages.about.extraSections.${i}.blocks`} blocks={s.blocks || []} /></div></section></div>)}
      <div className="wrap"><button type="button" className="visual-add-btn" data-add="about-section">＋ 新增段落（標題＋照片＋說明）</button></div>
    </Shell>
  );
}

export function ProductsPage({ bare = false }: { bare?: boolean } = {}) {
  return <Suspense fallback={null}><ProductsInner bare={bare} /></Suspense>;
}
function ProductsInner({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.products;
  const q = (useSearchParams().get("q") || "").trim().toLowerCase();
  const match = (x: any) => !q || `${x.name} ${x.desc || ""}`.toLowerCase().includes(q);
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg} pageKey="products" bare={bare}>
      {q && <section className="blk"><div className="wrap"><p>搜尋「{q}」的結果（找不到時請換關鍵字，或直接聯絡我們）。</p></div></section>}
      {c.categories.map((cat: any, ci: number) => ({ cat, ci })).filter(({ cat }: any) => cat.on !== false && (!q || c.products.some((x: any) => x.cat === cat.id && x.on !== false && match(x)))).map(({ cat, ci }: any) => (
        <section className="blk" id={cat.id} key={cat.id}><div className="wrap">
          <div className="serif eyebrow" data-edit-text={`categories.${ci}.en`}>{cat.en}</div><h2 className="sec" data-edit-text={`categories.${ci}.name`}>{cat.name}</h2>
          {cat.img ? <img className="visual-only-img" data-edit-img={`categories.${ci}.img`} src={imgSrc(cat.img)} alt={cat.name} style={{ maxWidth: 720, width: "100%", margin: "14px 0" }} /> : <EmptyImg path={`categories.${ci}.img`} label="＋ 點我加分類照片" />}
          <p data-edit-text={`categories.${ci}.sub`} style={{ color: "#667" }}>{cat.sub}</p>
          {cat.note && <p><span data-edit-text={`categories.${ci}.note`}>{cat.note}</span><Link href={routeHref(cat.noteHref || "contact.html")} {...extProps(cat.noteHref)}><span data-edit-text={`categories.${ci}.noteLink`}>{cat.noteLink}</span></Link><SetLinkBtn path={`categories.${ci}`} hrefKey="noteHref" nameKey="noteLink" def="contact.html" /><span data-edit-text={`categories.${ci}.noteEnd`}>{cat.noteEnd}</span></p>}
          <div className="news-grid" style={{ marginTop: 22 }}>
            {c.products.map((x: any, xi: number) => ({ x, xi })).filter(({ x }: any) => x.cat === cat.id && x.on !== false && match(x)).map(({ x, xi }: any) => (
              <article className="ncard" key={x.id}>
                <Link href={productHref(x.id)}>{x.img ? <img data-edit-img={`products.${xi}.img`} src={imgSrc(x.img)} alt={x.name} loading="lazy" /> : <EmptyImg path={`products.${xi}.img`} />}</Link>
                <h3><Link href={productHref(x.id)}><span data-edit-text={`products.${xi}.name`}>{x.name}</span></Link></h3>
                <p data-edit-text={`products.${xi}.desc`} style={{ color: "#667" }}>{x.desc}</p>
                <button className="small-btn" onClick={() => {
                  try { const l = JSON.parse(localStorage.getItem("jhs_inquiry") || "[]"); l.push(x.name); localStorage.setItem("jhs_inquiry", JSON.stringify(l)); } catch {}
                  document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
                }}><span data-edit-text="ui.addInquiryBtn">{c.ui.addInquiryBtn}</span></button>
                <button type="button" className="visual-del-btn" data-del={`products.${xi}`}>刪除這個產品</button>
              </article>))}
          </div>
          <button type="button" className="visual-add-btn" data-add-product={cat.id}>＋ 在「{cat.name}」新增產品（照片＋名稱＋說明）</button>
          <button type="button" className="visual-del-btn" data-del={`categories.${ci}`}>刪除「{cat.name}」這個分類</button>
        </div></section>
      ))}
      <div className="wrap" style={{ paddingBottom: 40 }}><button type="button" className="visual-add-btn big" data-add="category">＋ 新增產品分類（大項目）</button></div>
    </Shell>
  );
}

export function ProductDetail({ slug, bare = false }: { slug: string; bare?: boolean }) {
  const { c } = useContent();
  const xi = c.products.findIndex((p: any) => p.id === slug);
  if (xi < 0) return (
    <Shell en="Products" title={c.ui.notFoundTitle} titlePath="ui.notFoundTitle" bare={bare}>
      <section className="blk"><div className="wrap"><p><span data-edit-text="ui.notFoundText">{c.ui.notFoundText}</span><Link href="/products/"><span data-edit-text="ui.backHomeText">{c.ui.backHomeText}</span></Link></p></div></section>
    </Shell>
  );
  const x = c.products[xi];
  const ci = c.categories.findIndex((k: any) => k.id === x.cat);
  const cat = c.categories[ci];
  const isN2o = slug === "n2o";
  return (
    <Shell en={c.n2oPage.bannerEn} img={c.n2oPage.bannerImg} imgPath="n2oPage.bannerImg" enPath="n2oPage.bannerEn" titlePath={`products.${xi}.name`} title={x.name} bare={bare}
      crumb={<><Link href="/" style={{color:"inherit"}}><span data-edit-text="ui.crumbHome">{c.ui.crumbHome}</span></Link> / <span data-edit-text="n2oPage.crumbMid">{c.n2oPage.crumbMid}</span> <span data-edit-text={`products.${xi}.name`}>{x.name}</span></>}>
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow" data-edit-text={cat ? `categories.${ci}.en` : "n2oPage.en"}>{cat?.en || c.n2oPage.en}</div>
        <h2 className="sec" data-edit-text={`products.${xi}.name`}>{x.name}</h2>
        {(isN2o ? c.n2oPage.img : x.img) ? <img data-edit-img={isN2o ? "n2oPage.img" : `products.${xi}.img`} src={imgSrc(isN2o ? c.n2oPage.img : x.img)} alt={x.name} style={{ maxWidth: 640, width: "100%", margin: "16px 0" }} /> : <EmptyImg path={isN2o ? "n2oPage.img" : `products.${xi}.img`} />}
        <p data-edit-text={`products.${xi}.desc`} style={{ lineHeight: 1.9, color: "#445" }}>{x.desc}</p>
        {x.warn ? <p className="notice">⚠ <span data-edit-text={`products.${xi}.warn`}>{String(x.warn).replace(/^⚠\s*/, "")}</span></p> : <p className="edit-text-empty" data-edit-text={`products.${xi}.warn`}>＋ 點我加警示文字</p>}
        {(x.specs || []).length > 0 && (
          <div style={{ overflowX: "auto" }}><table style={{ borderCollapse: "collapse", minWidth: 560, width: "100%" }}>
            <thead><tr>{c.n2oPage.specHeads.map((h: string, i: number) => <th key={i} style={{ background: "var(--cyan)", color: "#fff", padding: 12, textAlign: "left" }}><span data-edit-text={`n2oPage.specHeads.${i}`}>{h}</span></th>)}</tr></thead>
            <tbody>{x.specs.map((r: any, i: number) => {
              const cells = Array.isArray(r) ? r : [r.a, r.b, r.c];
              const keys = Array.isArray(r) ? ["0", "1", "2"] : ["a", "b", "c"];
              return <tr key={i}>{cells.map((v: any, j: number) => <td key={j} style={{ borderBottom: "1px solid #e2ebef", padding: 12 }}><span data-edit-text={`products.${xi}.specs.${i}.${keys[j]}`}>{v}</span></td>)}<td className="visual-del-cell"><button type="button" className="visual-del-btn small" data-del={`products.${xi}.specs.${i}`}>刪除這列</button></td></tr>;
            })}
            </tbody></table></div>
        )}
        <button type="button" className="visual-add-btn" data-add-spec={xi}>＋ 新增規格列</button>
        <div className="row-btns" style={{ marginTop: 22 }}>
          <Link className="btn" href={routeHref(c.n2oPage.inquiryHref || "contact.html")} {...extProps(c.n2oPage.inquiryHref)}><span data-edit-text="n2oPage.inquiryBtn">{c.n2oPage.inquiryBtn}</span></Link><SetLinkBtn path="n2oPage" hrefKey="inquiryHref" nameKey="inquiryBtn" def="contact.html" />
          <Link className="small-btn" href={routeHref(c.n2oPage.contactHref || "products.html")} {...extProps(c.n2oPage.contactHref)}><span data-edit-text="n2oPage.contactBtn">{c.n2oPage.contactBtn}</span>／<span data-edit-text="n2oPage.backBtn">{c.n2oPage.backBtn || "回產品資訊"}</span></Link><SetLinkBtn path="n2oPage" hrefKey="contactHref" nameKey="contactBtn" def="products.html" />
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
          <Link className="btn" href={routeHref(s.btnHref || "contact.html")} {...extProps(s.btnHref)}><span data-edit-text="ui.serviceBtn">{c.ui.serviceBtn}</span></Link><SetLinkBtn path={`services.${si}`} hrefKey="btnHref" nameKey="name" def="contact.html" />
          <button type="button" className="visual-del-btn" data-del={`services.${si}`}>刪除這個服務</button>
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
            <div className="cert" key={i}>{l.href ? <Link href={routeHref(l.href)} {...extProps(l.href)}><div className="doc" data-edit-img={`pages.partners.logos.${i}.img`}>{l.img ? <img src={imgSrc(l.img)} alt={l.name} /> : <b>{l.name}</b>}</div></Link> : <div className="doc" data-edit-img={`pages.partners.logos.${i}.img`}>{l.img ? <img src={imgSrc(l.img)} alt={l.name} /> : <b>{l.name}</b>}</div>}<h3 data-edit-text={`pages.partners.logos.${i}.name`}>{l.name}</h3><SetLinkBtn path={`pages.partners.logos.${i}`} label="設定這個標誌連到哪（沒設定就不能點）" /><button type="button" className="visual-del-btn" data-del={`pages.partners.logos.${i}`}>刪除這個標誌</button></div>))}
        </div>
        <button type="button" className="visual-add-btn" data-add="partner-logo">＋ 新增客戶標誌（照片＋名稱）</button>
      </div></section>
    </Shell>
  );
}

export function NewsPage({ bare = false }: { bare?: boolean } = {}) {
  return <Suspense fallback={null}><NewsInner bare={bare} /></Suspense>;
}
function NewsInner({ bare = false }: { bare?: boolean } = {}) {
  const { c } = useContent(); const p = c.pages.news;
  const nid = useSearchParams().get("id");
  if (nid) {
    const ni = (c.news || []).findIndex((n: any) => String(n.id) === nid);
    if (ni >= 0) return <NewsArticleView ni={ni} bare={bare} />;
  }
  const [cat, setCat] = useState("all");
  const list = c.news.map((n: any, ni: number) => ({ n, ni })).filter(({ n }: any) => cat === "all" || n.cat === cat);
  return (
    <Shell en={p.bannerEn} title={p.bannerTitle} img={p.bannerImg} pageKey="news" bare={bare}>
      <section className="blk"><div className="wrap">
        <div className="serif eyebrow" data-edit-text="pages.news.en">{p.en}</div><h2 className="sec" data-edit-text="pages.news.title">{p.title}</h2>
        {p.img ? <img data-edit-img="pages.news.img" src={imgSrc(p.img)} alt={p.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} /> : <EmptyImg path="pages.news.img" />}
        <div className="row-btns" id="company">
          <button className="small-btn" onClick={() => setCat("all")}><span data-edit-text="pages.news.filterAll">{p.filterAll}</span></button>
          <button className="small-btn" onClick={() => setCat("company")}><span data-edit-text="pages.news.filterCompany">{p.filterCompany}</span></button>
          <button className="small-btn" id="industry" onClick={() => setCat("industry")}><span data-edit-text="pages.news.filterIndustry">{p.filterIndustry}</span></button>
        </div>
        <button type="button" className="visual-add-btn big" data-add="news">＋ 新增消息（照片＋標題＋內文）</button>
        <div className="news-grid">{list.map(({ n, ni }: any) => (
          <article className="ncard" key={n.id}>
            <Link href={`/news/?id=${n.id}`}>{n.img ? <img data-edit-img={`news.${ni}.img`} src={imgSrc(n.img)} alt="最新消息示意圖" loading="lazy" /> : <EmptyImg path={`news.${ni}.img`} />}</Link>
            <h3><Link href={`/news/?id=${n.id}`}><span data-edit-text={`news.${ni}.title`}>{n.title}</span></Link></h3><div className="date" data-edit-text={`news.${ni}.date`}>{n.date}</div>
            {n.body ? <p data-edit-text={`news.${ni}.body`} style={{ color: "#556", lineHeight: 1.8 }}>{n.body}</p> : <p data-edit-text={`news.${ni}.body`} className="edit-text-empty">＋ 點我加摘要（顯示在列表；完整文章在下方選這則消息編輯）</p>}
            <p><Link className="readmore" href={`/news/?id=${n.id}`}><span data-edit-text="ui.readMore">{c.ui.readMore}</span> <i>›</i></Link></p>
            <button type="button" className="visual-del-btn" data-del={`news.${ni}`}>刪除這則消息</button>
          </article>))}</div>
        <div id="recruit" style={{ marginTop: 36 }}>
          <h2 className="sec" data-edit-text="pages.news.recruit.title">{p.recruit?.title || "人才招募"}</h2>
          {p.recruit?.img ? <img data-edit-img="pages.news.recruit.img" src={imgSrc(p.recruit.img)} alt={p.recruit.title} style={{ maxWidth: 720, width: "100%", margin: "18px 0" }} /> : <EmptyImg path="pages.news.recruit.img" />}
          <p data-edit-text="pages.news.recruit.text" style={{ color: "#445", lineHeight: 1.9 }}>{p.recruit?.text}</p>
          {(p.recruit as any)?.url
            ? <a className="btn" href={(p.recruit as any).url} target="_blank" rel="noreferrer"><span data-edit-text="pages.news.recruit.btn">{p.recruit.btn || "前往 104"}</span></a>
            : <p className="edit-text-empty" data-edit-text="pages.news.recruit.btn">＋ 招募按鈕文字：{p.recruit?.btn}（按下面「設定」填連結後，按鈕才會出現在前台；點我改按鈕文字）</p>}
          <SetLinkBtn path="pages.news.recruit" hrefKey="url" nameKey="btn" label="設定招募按鈕連到哪" />
        </div>
      </div></section>
    </Shell>
  );
}

export function NewsArticleView({ ni, bare = false }: { ni: number; bare?: boolean }) {
  const { c } = useContent(); const p = c.pages.news;
  const n = (c.news || [])[ni];
  if (!n) return null;
  return (
    <Shell en={p.bannerEn} title={n.title} img={p.bannerImg} pageKey="news" titlePath={`news.${ni}.title`} bare={bare}>
      <section className="blk article-sec"><div className="wrap">
        {((n.mode || "article") === "leftright" || n.mode === "rightleft") ? (
          <div className={`leftright${n.mode === "rightleft" ? " reverse" : ""}`}>
            <div>{n.img ? <img data-edit-img={`news.${ni}.img`} src={imgSrc(n.img)} alt={n.title} /> : <EmptyImg path={`news.${ni}.img`} />}</div>
            <div>
              <h2 className="article-h2" data-edit-text={`news.${ni}.title`}>{n.title}</h2>
              <div className="date article-date" data-edit-text={`news.${ni}.date`}>{n.date}</div>
              <p className="article-p" data-edit-text={`news.${ni}.body`} dangerouslySetInnerHTML={rich(n.body || "")} />
            </div>
          </div>
        ) : (n.mode || "article") === "simple" ? (
          <div className="article">
            <div className="date article-date" data-edit-text={`news.${ni}.date`}>{n.date}</div>
            {n.img ? <figure className="article-fig"><img data-edit-img={`news.${ni}.img`} src={imgSrc(n.img)} alt={n.title} /></figure> : <EmptyImg path={`news.${ni}.img`} />}
            <p className="article-p" data-edit-text={`news.${ni}.body`} dangerouslySetInnerHTML={rich(n.body || "")} />
          </div>
        ) : (<>
          <div className="article">
            <div className="date article-date" data-edit-text={`news.${ni}.date`}>{n.date}</div>
            {n.img ? <figure className="article-fig"><img data-edit-img={`news.${ni}.img`} src={imgSrc(n.img)} alt={n.title} /></figure> : <EmptyImg path={`news.${ni}.img`} />}
          </div>
          <ArticleBlocks basePath={`news.${ni}.blocks`} blocks={n.blocks || []} />
        </>)}
        <p className="article-back"><Link href="/news/">← 回最新消息列表</Link></p>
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
        <p style={{ color: "#445" }}><span data-edit-text="pages.contact.formLead1">{p.formLead1}</span><a href={telHref(c.company.phone)}><span data-edit-text="company.phone">{c.company.phone}</span></a><span data-edit-text="pages.contact.formLead2">{p.formLead2}</span><a href={`mailto:${c.company.email}`}><span data-edit-text="company.email">{c.company.email}</span></a><span data-edit-text="pages.contact.formLead3">{p.formLead3}</span></p>
        <p style={{ color: "#445" }}><span data-edit-text="company.name">{c.company.name}</span>・<span data-edit-text="company.address">{c.company.address}</span>・<span data-edit-text="company.hours">{c.company.hours}</span></p>
      </div></section>
    </Shell>
  );
}

function CustomInner() {
  const { c } = useContent();
  const id = useSearchParams().get("id") || "";
  const pi = (c.customPages || []).findIndex((p: any) => p.id === id);
  if (pi < 0) return (
    <Shell en="Page" title={c.ui.notFoundTitle} titlePath="ui.notFoundTitle">
      <section className="blk"><div className="wrap"><p><span data-edit-text="ui.notFoundText">{c.ui.notFoundText}</span><Link href="/"><span data-edit-text="ui.backHomeText">{c.ui.backHomeText}</span></Link></p></div></section>
    </Shell>
  );
  return <CustomPageView pi={pi} />;
}
export function CustomPageView({ pi, bare = false }: { pi: number; bare?: boolean }) {
  const { c } = useContent();
  const page = (c.customPages || [])[pi];
  if (!page) return null;
  return (
    <Shell en={page.en || "Page"} title={page.title} img={page.bannerImg} imgPath={`customPages.${pi}.bannerImg`} enPath={`customPages.${pi}.en`} titlePath={`customPages.${pi}.title`} bare={bare}>
      <section className="blk article-sec"><div className="wrap">
        {((page.mode || "article") === "leftright" || page.mode === "rightleft") ? (
          <div className={`leftright${page.mode === "rightleft" ? " reverse" : ""}`}>
            <div>{page.img ? <img data-edit-img={`customPages.${pi}.img`} src={imgSrc(page.img)} alt={page.title} /> : <EmptyImg path={`customPages.${pi}.img`} />}</div>
            <div>
              {page.sideTitle ? <h2 className="article-h2" data-edit-text={`customPages.${pi}.sideTitle`}>{page.sideTitle}</h2>
                : <h2 className="article-h2 edit-text-empty" data-edit-text={`customPages.${pi}.sideTitle`}>＋ 點我加標題</h2>}
              <p className="article-p" data-edit-text={`customPages.${pi}.intro`} dangerouslySetInnerHTML={rich(page.intro || "")} />
            </div>
          </div>
        ) : (page.mode || "article") === "simple" ? (
          <div className="article">
            {page.img ? <figure className="article-fig"><img data-edit-img={`customPages.${pi}.img`} src={imgSrc(page.img)} alt={page.title} /></figure> : <EmptyImg path={`customPages.${pi}.img`} />}
            <p className="article-p" data-edit-text={`customPages.${pi}.intro`} dangerouslySetInnerHTML={rich(page.intro || "")} />
          </div>
        ) : (
          <ArticleBlocks basePath={`customPages.${pi}.blocks`} blocks={page.blocks || []} />
        )}
      </div></section>
    </Shell>
  );
}
export function CustomPage() {
  return <Suspense fallback={null}><CustomInner /></Suspense>;
}
