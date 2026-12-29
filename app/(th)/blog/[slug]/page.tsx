import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { site, services, areas, coverage as districtCoverage } from "@/lib/site";
import { articles, getArticle, relatedArticles } from "@/content/articles";
import { faqSchema, breadcrumbSchema, jsonLd, PERSON_ID } from "@/lib/schema";
import { clipDesc, share } from "@/lib/seo";
import { translationsOf } from "@/content/articles-intl";
import { workCases } from "@/lib/work-cases";
import ArticleBody, { TableOfContents } from "@/components/ArticleBody";
import { IconClock, IconChevron, IconEngineer, IconPin, IconLine, IconPhone } from "@/components/Icons";
import { CtaBand, FaqList, Breadcrumbs } from "@/components/Blocks";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    // หัวข้อบทความยาวและบรรยายครบในตัวอยู่แล้ว ถ้าต่อท้ายแบรนด์อีก 14 ตัวอักษร
    // Google จะตัดหางทิ้งจนใจความหาย absolute จึงบอกไม่ให้ใช้ template
    title: { absolute: a.title },
    description: clipDesc(a.description),
    keywords: a.keywords,
    // ประกาศคู่ภาษาเฉพาะบทความที่มีฉบับแปลแล้ว (29 ก.ย. 2569)
    alternates: (() => {
      const tr = translationsOf(a.slug);
      if (!tr.en && !tr.zh) return { canonical: `/blog/${a.slug}` };
      return {
        canonical: `/blog/${a.slug}`,
        languages: {
          "th-TH": `/blog/${a.slug}`,
          ...(tr.en ? { "en-US": `/en/blog/${a.slug}` } : {}),
          ...(tr.zh ? { "zh-CN": `/zh/blog/${a.slug}` } : {}),
          "x-default": `/blog/${a.slug}`,
        },
      };
    })(),
    ...share({
      title: a.title,
      description: clipDesc(a.description),
      path: `/blog/${a.slug}`,
      publishedTime: a.updated,
      modifiedTime: a.updated,
      // ใช้ภาพปกบทความสไตล์แอด 1200×630 ของแต่ละบทความ เพื่อให้แชร์ LINE/Facebook เด่นชัด
      image: { src: `/blog-covers/${a.slug}.webp`, alt: a.h1 },
    }),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const selfIdx = articles.findIndex((x) => x.slug === a.slug);
  const neighbors =
    selfIdx >= 0 && articles.length > 2
      ? [articles[(selfIdx + 1) % articles.length], articles[(selfIdx - 1 + articles.length) % articles.length]]
      : [];
  const seenRel = new Set<string>([a.slug]);
  const related: (typeof articles)[number][] = [];
  for (const cand of [...relatedArticles(a), ...neighbors]) {
    if (seenRel.has(cand.slug)) continue;
    seenRel.add(cand.slug);
    related.push(cand);
    if (related.length >= 6) break;
  }
  const svc = a.relatedService ? services.find((s) => s.slug === a.relatedService) : undefined;
  const isWashingMachine = a.relatedService === "lang-washing-machine";
  const bookingLineUrl = isWashingMachine ? site.lineUrl2 : site.lineUrl;
  const bookingLineId = isWashingMachine ? site.lineId2 : site.lineId;
  const trail = [
    { name: "หน้าแรก", path: "/" },
    { name: "คลังความรู้", path: "/blog" },
    { name: a.h1, path: `/blog/${a.slug}` },
  ];
  const thaiDate = new Date(a.updated).toLocaleDateString("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(a.faqs))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.title,
          description: clipDesc(a.description),
          url: `${site.url}/blog/${a.slug}`,
          mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/blog/${a.slug}` },
          datePublished: a.updated,
          dateModified: a.updated,
          inLanguage: "th-TH",
          keywords: a.keywords.join(", "),
          articleSection: a.category,
          image: a.image
            ? [`${site.url}/blog-covers/${a.slug}.webp`, `${site.url}${a.image.src}`]
            : `${site.url}/blog-covers/${a.slug}.webp`,
          author: { "@id": PERSON_ID },
          publisher: { "@id": `${site.url}/#business` },
        })}
      />

      <div className="bg-gradient-to-b from-brand-50 to-white">
        <Breadcrumbs trail={trail} />
        <header className="wrap max-w-3xl pt-8 pb-12">
          <p className="eyebrow">{a.category}</p>
          <h1 className="mt-5 text-[clamp(1.95rem,1.3rem+2.4vw,2.85rem)] leading-[1.32] font-extrabold">{a.h1}</h1>
          <p className="lead mt-5">{a.excerpt}</p>
          <figure className="mt-7 overflow-hidden rounded-2xl bg-slate-900 shadow-lg ring-1 ring-slate-200/80">
            <Image
              src={`/blog-covers/${a.slug}.webp`}
              alt={a.h1}
              width={1200}
              height={630}
              priority
              sizes="(max-width: 768px) 100vw, 720px"
              className="aspect-[1200/630] w-full object-cover"
            />
            <figcaption className="bg-white px-4 py-2.5 text-xs leading-5 text-ink-soft">
              {a.image?.alt ?? a.h1}
            </figcaption>
          </figure>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <IconEngineer className="h-4 w-4 text-brand-600" />
              เขียนโดย {site.leadTech} · {site.name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IconClock className="h-4 w-4 text-brand-600" />
              อ่าน {a.readMins} นาที
            </span>
            <time dateTime={a.updated}>อัปเดต {thaiDate}</time>
          </div>
        </header>
      </div>

      {/* Decision Box · กล่องตัดสินใจ (19 ธ.ค. 2569, 3-AI SEO Council)
          บทความอาการเสียมีคนเห็นรวม 33,000+ ครั้ง แต่ CTR/การทัก LINE ต่ำ วางปุ่ม LINE + โทรไว้ใต้บทนำทันที
          แถบโทร/LINE ลอยล่างจอมือถือมีอยู่แล้วทุกหน้า (components/StickyCta.tsx ผ่าน Shell) จึงไม่เพิ่มซ้ำ */}
      <section className="wrap max-w-3xl pb-6" data-decision-box>
        <div className="card border-[#06C755]/30 bg-[#06C755]/5 p-6">
          <p className="text-lg font-bold leading-8">
            ลองเองแล้วไม่หาย? <span className="text-sm font-semibold text-ink-soft" lang="en">· Tried it and still not fixed?</span>
          </p>
          <p className="mt-2 text-[15px] leading-7 text-ink-soft">
            ส่งคลิปเสียงหรือรูปอาการเข้า LINE {bookingLineId} — ช่างเชียงใหม่ประเมินให้ ถึงบ้าน {districtCoverage.length} อำเภอ ไม่มีค่าเดินทาง ประกัน 30 วัน
          </p>
          <p className="mt-1 text-sm leading-6 text-ink-soft" lang="en">
            Send a sound clip or photo on LINE — a Chiang Mai technician will assess it. Home visits in {districtCoverage.length} districts, no travel fee, 30-day warranty.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={bookingLineUrl} target="_blank" rel="noopener" className="btn-line px-6 py-3" data-cta="article-decision-line">
              <IconLine className="h-5 w-5" />
              ส่งคลิปทาง LINE · Send clip {bookingLineId}
            </a>
            <a href={`tel:${site.phoneTel}`} className="btn-call px-6 py-3" data-cta="article-decision-call">
              <IconPhone className="h-5 w-5" />
              โทร · Call {site.phone}
            </a>
          </div>
        </div>
      </section>

      <div className="wrap max-w-3xl pb-4">
        <TableOfContents blocks={a.blocks} />
      </div>

      {/* วาง intent box ก่อนเนื้อหายาว เพื่อให้หน้าความรู้ปิดงานได้โดยไม่สร้าง URL ซ้ำมาแย่งคีย์เวิร์ดกัน */}
      {svc && (
        <section className="wrap max-w-3xl pt-5">
          <div className="card flex flex-col gap-5 border-brand-200 bg-brand-50/70 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-brand-700">ต้องการให้ช่างตรวจอาการนี้?</p>
              <p className="mt-1 text-lg font-bold">{svc.h1}</p>
              <p className="mt-1 text-sm text-ink-soft">{svc.short}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-2">
              <Link href={`/service/${svc.slug}`} className="btn-ghost">
                {svc.priceLabel}
                <IconChevron className="h-4 w-4" />
              </Link>
              {a.relatedPrice && (
                <Link href={a.relatedPrice.href} className="btn-ghost" data-cta="article-related-price">
                  {a.relatedPrice.label}
                  <IconChevron className="h-4 w-4" />
                </Link>
              )}
              <a href={bookingLineUrl} target="_blank" rel="noopener" className="btn-line" data-cta="article-intent-line">
                LINE {bookingLineId}
              </a>
            </div>
          </div>
        </section>
      )}

      <article className="wrap max-w-3xl py-8">
        <ArticleBody blocks={a.blocks} lineUrl={bookingLineUrl} lineId={bookingLineId} />
      </article>

      {/* งานจริงของร้านที่เกี่ยวกับเรื่องนี้ (9 พ.ย. 2569) — หลักฐานจากหน้างานที่มีแค่ร้านเรา ดู relatedCases ใน content-types */}
      {(() => {
        const cs = (a.relatedCases ?? []).map((s) => workCases.find((w) => w.slug === s)).filter((w): w is (typeof workCases)[number] => !!w);
        if (!cs.length) return null;
        return (
          <section className="wrap max-w-5xl pb-10">
            <h2 className="h2">งานจริงของร้านที่เกี่ยวกับเรื่องนี้</h2>
            <p className="lead mt-3">รายงานจากหน้างานที่ผมเข้าไปทำจริงในเชียงใหม่ พร้อมรูปก่อนและหลังทำงาน</p>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cs.map((item) => (
                <li key={item.slug}>
                  <Link href={`/case-study/${item.slug}`} className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift">
                    <Image src={item.images[0].src} alt={item.images[0].alt} width={720} height={540} sizes="(max-width: 640px) 100vw, 25vw" className="aspect-[4/3] w-full object-cover" />
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-xs font-bold text-brand-600">{item.service}{item.date ? ` · ${item.recorded}` : ""}</span>
                      <h3 className="mt-2 font-bold leading-7 group-hover:text-brand-700">{item.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{item.finding}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })()}

      <FaqList items={a.faqs} title="คำถามที่พบบ่อย" />

      {(() => {
        const districts = (a.relatedDistricts ?? [])
          .map((s) => areas.find((ar) => ar.slug === s))
          .filter((ar): ar is (typeof areas)[number] => Boolean(ar));
        if (!districts.length) return null;
        return (
          <section className="wrap max-w-3xl pb-10">
            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <IconPin className="h-5 w-5 text-brand-500" />
                พื้นที่ให้บริการที่เกี่ยวข้อง
              </h2>
              <p className="mt-2 text-sm text-ink-soft">
                ดูรายละเอียดบริการและคิวงานในพื้นที่ของคุณ ไม่มีค่าเดินทางเพิ่ม
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {districts.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/area/${d.slug}`}
                      className="inline-block rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-800 hover:border-brand-400 hover:bg-brand-50"
                    >
                      ช่างแอร์{d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })()}

      {related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <h2 className="h2">บทความที่เกี่ยวข้อง</h2>
            <ul className="grid-auto-cards mt-7">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
                  >
                    <div className="overflow-hidden bg-slate-900">
                      <Image
                        src={`/blog-covers/${r.slug}.webp`}
                        alt={r.h1}
                        width={1200}
                        height={630}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-xs font-bold text-brand-600">{r.category}</span>
                      <h3 className="mt-2 font-bold group-hover:text-brand-700">{r.h1}</h3>
                      <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{r.excerpt}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/blog" className="btn-ghost">
                ดูบทความทั้งหมด
                <IconChevron className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title="มีคำถามที่บทความยังไม่ตอบ?"
        subtitle="สอบถามเข้ามาได้โดยตรง ปรึกษาไม่มีค่าใช้จ่าย"
        lineUrl={bookingLineUrl}
        lineId={bookingLineId}
      />
    </>
  );
}
