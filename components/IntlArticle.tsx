import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import type { IntlArticle } from "@/lib/content-types";
import { intlArticles, getIntlArticle, type IntlLang } from "@/content/articles-intl";
import { areaText } from "@/content/areas-intl";
import { workCases } from "@/lib/work-cases";
import { caseText } from "@/content/cases-intl";
import { faqSchema, breadcrumbSchema, jsonLd, PERSON_ID } from "@/lib/schema";
import { clipDesc, clipTitle, share } from "@/lib/seo";
import ArticleBody, { TableOfContents } from "./ArticleBody";
import { IconClock, IconChevron, IconEngineer, IconLine, IconPin } from "./Icons";
import { intlDate } from "@/lib/intl";

/**
 * หน้าบทความแปลอังกฤษ/จีน และหน้ารวมบทความ (29 ก.ย. 2569)
 * ใช้ ArticleBody ตัวเดียวกับบทความไทย เพื่อให้หน้าตาเหมือนกันทุกภาษา
 * hreflang จับคู่ด้วย slug เดียวกัน: /blog/[slug] ↔ /en/blog/[slug] ↔ /zh/blog/[slug]
 */
const T = {
  en: {
    base: "/en/blog", home: "/en", homeName: "English", hub: "Guides",
    hubTitle: "Aircon & Washing Machine Guides from a Chiang Mai Technician",
    hubDesc: "Practical guides written by Arm, a working aircon technician in Chiang Mai: noises, tripping, refrigerant, ice, water leaks and more.",
    hubH1: "Aircon guides from a working technician",
    hubLead: "My guides on aircon and washing machine problems, prices and care, translated from Thai. Every price quoted is my current published rate.",
    by: "Written by", read: (n: number) => `${n} min read`, updated: "Updated",
    faq: "Frequently asked questions", more: "More guides", intent: "Want a technician to check this?",
    line: "Send a photo or clip on LINE", locale: "en_US", inLang: "en",
    svc: { "som-air": ["/en/repair", "AC repair in Chiang Mai"], "lang-air": ["/en/cleaning", "Aircon cleaning in Chiang Mai"], "lang-air-khwaen-cassette": ["/en/pricing", "Cassette and suspended aircon cleaning prices"], "lang-washing-machine": ["/en/washing-machine", "Washing machine cleaning"], "tid-tang-air": ["/en/installation", "Aircon installation"], "yai-air": ["/en/installation", "Installation and relocation"] } as Record<string, [string, string]>,
    areaBase: "/en/areas", caseBase: "/en/case-study",
    areasH: "Service areas covered",
    areasLead: "Same published prices across these areas in Chiang Mai, with no travel fee.",
    casesH: "Real jobs related to this guide",
    casesLead: "Reports from real jobs in Chiang Mai with before and after photos.",
    read_more: "Read the guide",
  },
  "zh-CN": {
    base: "/zh/blog", home: "/zh", homeName: "中文", hub: "空调知识",
    hubTitle: "清迈空调与洗衣机知识 | 技师 Arm 实战指南",
    hubDesc: "清迈在职空调技师 Arm 撰写的实用指南：异响、跳闸、冷媒、结冰、漏水等常见问题。",
    hubH1: "一线技师写的空调知识",
    hubLead: "关于空调和洗衣机的故障、价格与保养，由我的泰文文章翻译而来。文中价格均为我目前公开的价格。",
    by: "作者", read: (n: number) => `阅读约 ${n} 分钟`, updated: "更新于",
    faq: "常见问题", more: "更多文章", intent: "需要技师上门检查？",
    line: "用 LINE 发照片或视频", locale: "zh_CN", inLang: "zh-CN",
    svc: { "som-air": ["/zh/repair", "清迈空调维修"], "lang-air": ["/zh/cleaning", "清迈空调清洗"], "lang-air-khwaen-cassette": ["/zh/pricing", "嵌入式与吊顶式空调清洗价格"], "lang-washing-machine": ["/zh/washing-machine", "洗衣机清洗"], "tid-tang-air": ["/zh/installation", "空调安装"], "yai-air": ["/zh/installation", "安装与移机"] } as Record<string, [string, string]>,
    areaBase: "/zh/areas", caseBase: "/zh/case-study",
    areasH: "相关服务区域",
    areasLead: "以下清迈服务区域采用统一公开价格，不另收路费。",
    casesH: "与本指南相关的真实案例",
    casesLead: "清迈现场实拍案例报告，附施工前后照片。",
    read_more: "阅读全文",
  },
} as const;

const langs = (slug?: string) => ({
  "th-TH": slug ? `/blog/${slug}` : "/blog",
  "en-US": slug ? `/en/blog/${slug}` : "/en/blog",
  "zh-CN": slug ? `/zh/blog/${slug}` : "/zh/blog",
  "x-default": slug ? `/blog/${slug}` : "/blog",
});

export function intlBlogCover(lang: IntlLang, slug: string): string {
  return lang === "en" ? `/blog-covers-en/${slug}.webp` : `/blog-covers-zh/${slug}.webp`;
}

export function intlBlogHubMetadata(lang: IntlLang): Metadata {
  const t = T[lang];
  const title = clipTitle(t.hubTitle, 64);
  const description = clipDesc(t.hubDesc);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: t.base, languages: langs() },
    ...share({ title, description, path: t.base, locale: t.locale }),
  };
}

export function IntlBlogHub({ lang }: { lang: IntlLang }) {
  const t = T[lang];
  const list = intlArticles(lang);
  const trail = [
    { name: lang === "en" ? "Home" : "首页", path: "/" },
    { name: t.homeName, path: t.home },
    { name: t.hub, path: t.base },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <section className="hero-navy relative overflow-hidden text-white" lang={lang}>
        <div className="wrap relative py-12 sm:py-16">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-100 backdrop-blur-md">
              {t.hub} · {list.length} {lang === "en" ? "articles" : "篇指南"}
            </p>
            <h1 className="mt-5 text-[clamp(2rem,1.35rem+2.5vw,3rem)] leading-[1.28] font-extrabold text-white text-balance">
              {t.hubH1}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.8] text-slate-200 sm:text-lg">{t.hubLead}</p>
          </div>
        </div>
      </section>
      <section className="section bg-sand" lang={lang}>
        <div className="wrap">
          <div className="grid-auto-cards">
            {list.map((a) => (
              <Link
                key={a.slug}
                href={`${t.base}/${a.slug}`}
                className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <Image
                  src={intlBlogCover(lang, a.slug)}
                  alt={a.image?.alt ?? a.h1}
                  width={1200}
                  height={630}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-[1200/630] w-full bg-slate-900 object-cover"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-xs font-bold text-accent">{a.category}</p>
                  <h2 className="mt-2 text-lg leading-[1.45] font-bold text-ink group-hover:text-brand-700">{a.h1}</h2>
                  <p className="mt-2 flex-1 text-[15px] leading-7 text-ink-soft">{a.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700">
                    {t.read_more}
                    <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const PRICE_PATH_MAP: Record<IntlLang, Record<string, string>> = {
  en: {
    "/price": "/en/pricing",
    "/price/repair": "/en/repair",
    "/price/air-install": "/en/installation",
    "/price/washing-machine": "/en/washing-machine",
    "/pm25": "/en/pricing",
  },
  "zh-CN": {
    "/price": "/zh/pricing",
    "/price/repair": "/zh/repair",
    "/price/air-install": "/zh/installation",
    "/price/washing-machine": "/zh/washing-machine",
    "/pm25": "/zh/pricing",
  },
};

export function intlArticleMetadata(a: IntlArticle, lang: IntlLang): Metadata {
  const t = T[lang];
  const title = clipTitle(a.title, 64);
  const description = clipDesc(a.description);
  const coverSrc = intlBlogCover(lang, a.slug);
  return {
    title: { absolute: title },
    description,
    keywords: a.keywords,
    alternates: { canonical: `${t.base}/${a.slug}`, languages: langs(a.slug) },
    ...share({
      title,
      description,
      path: `${t.base}/${a.slug}`,
      locale: t.locale,
      publishedTime: a.updated,
      modifiedTime: a.updated,
      image: { src: coverSrc, alt: a.image?.alt ?? a.h1 },
    }),
  };
}

export function IntlArticleView({ a, lang }: { a: IntlArticle; lang: IntlLang }) {
  const t = T[lang];
  const allLang = intlArticles(lang);
  const selfIdx = allLang.findIndex((x) => x.slug === a.slug);
  const neighbors =
    selfIdx >= 0 && allLang.length > 2
      ? [allLang[(selfIdx + 1) % allLang.length], allLang[(selfIdx - 1 + allLang.length) % allLang.length]]
      : [];
  const matchedRelated = (a.related ?? [])
    .map((s) => getIntlArticle(lang, s))
    .filter((x): x is IntlArticle => Boolean(x))
    .filter((x) => x.slug !== a.slug);
  const seen = new Set<string>([a.slug]);
  const others: IntlArticle[] = [];
  for (const cand of [...matchedRelated, ...neighbors, ...allLang]) {
    if (seen.has(cand.slug)) continue;
    seen.add(cand.slug);
    others.push(cand);
    if (others.length >= 6) break;
  }
  const svc = a.relatedService ? t.svc[a.relatedService] : undefined;
  const priceLink = a.relatedPrice
    ? {
        href:
          a.relatedPrice.href.startsWith("/en") || a.relatedPrice.href.startsWith("/zh")
            ? a.relatedPrice.href
            : PRICE_PATH_MAP[lang][a.relatedPrice.href] ?? (lang === "en" ? "/en/pricing" : "/zh/pricing"),
        label: a.relatedPrice.label,
      }
    : undefined;
  const relatedCases = (a.relatedCases ?? [])
    .map((s) => {
      const item = workCases.find((w) => w.slug === s);
      const ct = item ? caseText(lang, item.slug) : undefined;
      return item && ct ? { item, ct } : undefined;
    })
    .filter((x): x is { item: (typeof workCases)[number]; ct: NonNullable<ReturnType<typeof caseText>> } => Boolean(x));
  const relatedDistricts = (a.relatedDistricts ?? [])
    .map((s) => {
      const at = areaText(lang, s);
      return at ? { slug: s, name: at.name } : undefined;
    })
    .filter((x): x is { slug: string; name: string } => Boolean(x));
  const isWasher = a.relatedService === "lang-washing-machine";
  const coverSrc = intlBlogCover(lang, a.slug);
  const trail = [
    { name: lang === "en" ? "Home" : "首页", path: "/" },
    { name: t.homeName, path: t.home },
    { name: t.hub, path: t.base },
    { name: a.h1, path: `${t.base}/${a.slug}` },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      {a.faqs.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(a.faqs))} />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.title,
          description: clipDesc(a.description),
          url: `${site.url}${t.base}/${a.slug}`,
          mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}${t.base}/${a.slug}` },
          datePublished: a.updated,
          dateModified: a.updated,
          inLanguage: t.inLang,
          keywords: a.keywords.join(", "),
          articleSection: a.category,
          image: `${site.url}${coverSrc}`,
          author: { "@id": PERSON_ID },
          publisher: { "@id": `${site.url}/#business` },
        })}
      />
      <div className="bg-gradient-to-b from-brand-50 to-white" lang={lang}>
        <header className="wrap max-w-3xl pt-12 pb-10">
          <p className="eyebrow">{a.category}</p>
          <h1 className="mt-5 text-[clamp(1.95rem,1.3rem+2.4vw,2.85rem)] leading-[1.32] font-extrabold">{a.h1}</h1>
          <p className="lead mt-5">{a.excerpt}</p>
          <figure className="mt-7 overflow-hidden rounded-2xl shadow-lift ring-1 ring-slate-200">
            <Image
              src={coverSrc}
              alt={a.image?.alt ?? a.h1}
              width={1200}
              height={630}
              priority
              sizes="(max-width: 768px) 100vw, 720px"
              className="aspect-[1200/630] w-full bg-slate-900 object-cover"
            />
            {a.image?.alt && (
              <figcaption className="bg-white px-4 py-2.5 text-xs leading-5 text-ink-soft">{a.image.alt}</figcaption>
            )}
          </figure>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <IconEngineer className="h-4 w-4 text-brand-600" />
              {t.by} Arm · Pro Fresh Care
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IconClock className="h-4 w-4 text-brand-600" />
              {t.read(a.readMins)}
            </span>
            <time dateTime={a.updated}>
              {t.updated} {intlDate(a.updated, lang)}
            </time>
          </div>
        </header>
      </div>

      <div className="wrap max-w-3xl pb-4" lang={lang}>
        <TableOfContents blocks={a.blocks} lang={lang} />
      </div>

      {(svc || priceLink) && (
        <section className="wrap max-w-3xl pt-5" lang={lang}>
          <div className="card flex flex-col gap-4 border-brand-200 bg-brand-50/70 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-bold">{t.intent}</p>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:flex-wrap">
              {svc && (
                <Link href={svc[0]} className="btn-ghost">
                  {svc[1]}
                  <IconChevron className="h-4 w-4" />
                </Link>
              )}
              {priceLink && (
                <Link href={priceLink.href} className="btn-ghost" data-cta={`${lang}-article-related-price`}>
                  {priceLink.label}
                  <IconChevron className="h-4 w-4" />
                </Link>
              )}
              <a href={isWasher ? site.lineUrl2 : site.lineUrl} target="_blank" rel="noopener" className="btn-line" data-cta={`${lang}-article-intent-line`}>
                <IconLine className="h-5 w-5" />
                {t.line}
              </a>
            </div>
          </div>
        </section>
      )}

      <article className="wrap max-w-3xl pt-8 pb-10" lang={lang}>
        <ArticleBody blocks={a.blocks} lang={lang} lineUrl={isWasher ? site.lineUrl2 : site.lineUrl} lineId={isWasher ? site.lineId2 : site.lineId} />
      </article>

      {relatedCases.length > 0 && (
        <section className="wrap max-w-5xl pb-10" lang={lang}>
          <h2 className="h2">{t.casesH}</h2>
          <p className="lead mt-3">{t.casesLead}</p>
          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedCases.map(({ item, ct }) => (
              <li key={item.slug}>
                <Link href={`${t.caseBase}/${item.slug}`} className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift">
                  <Image src={item.images[0].src} alt={ct.alts[0] ?? ct.title} width={720} height={540} sizes="(max-width: 640px) 100vw, 25vw" className="aspect-[4/3] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-bold text-brand-600">{ct.service}{item.date ? ` · ${ct.recorded}` : ""}</span>
                    <h3 className="mt-2 font-bold leading-7 group-hover:text-brand-700">{ct.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{ct.finding}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {relatedDistricts.length > 0 && (
        <section className="wrap max-w-3xl pb-10" lang={lang}>
          <div className="card p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <IconPin className="h-5 w-5 text-brand-500" />
              {t.areasH}
            </h2>
            <p className="mt-2 text-sm text-ink-soft">{t.areasLead}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {relatedDistricts.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`${t.areaBase}/${d.slug}`}
                    className="inline-block rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-800 hover:border-brand-400 hover:bg-brand-50"
                  >
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {a.faqs.length > 0 && (
        <section className="section bg-sand" lang={lang}>
          <div className="wrap max-w-3xl">
            <h2 className="h2">{t.faq}</h2>
            <div className="mt-7 space-y-5">
              {a.faqs.map((f) => (
                <div key={f.q} className="card p-6">
                  <h3 className="font-bold">{f.q}</h3>
                  <p className="mt-2.5 text-[15px] leading-8 text-ink-soft">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="section" lang={lang}>
          <div className="wrap max-w-5xl">
            <h2 className="h2">{t.more}</h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`${t.base}/${o.slug}`}
                  className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  <Image
                    src={intlBlogCover(lang, o.slug)}
                    alt={o.image?.alt ?? o.h1}
                    width={1200}
                    height={630}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="aspect-[1200/630] w-full bg-slate-900 object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-bold text-accent">{o.category}</p>
                    <h3 className="mt-2 text-base leading-[1.45] font-bold text-ink group-hover:text-brand-700">{o.h1}</h3>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700">
                      {t.read_more}
                      <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
