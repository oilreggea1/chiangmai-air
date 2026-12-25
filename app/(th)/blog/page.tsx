import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { articles, categories, articlesByCategory } from "@/content/articles";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { share } from "@/lib/seo";
import { IconChevron, IconClock } from "@/components/Icons";
import { CtaBand, Breadcrumbs } from "@/components/Blocks";

const title = "คลังความรู้เรื่องแอร์ โดยช่างแอร์เชียงใหม่";
const description =
  "รวมบทความเรื่องแอร์จากช่างจริงในเชียงใหม่ ตั้งแต่แอร์ไม่เย็น น้ำหยด กลิ่นอับ ไปจนถึงราคาล้างแอร์ ฝุ่น PM2.5 ฤดูหมอกควัน และวิธีตรวจสอบคุณภาพงานล้างแอร์";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog", languages: { "th-TH": "/blog", "en-US": "/en/blog", "zh-CN": "/zh/blog", "x-default": "/blog" } },
  ...share({ title, description, path: `/blog`, type: "website" }),
};

const trail = [
  { name: "หน้าแรก", path: "/" },
  { name: "คลังความรู้", path: "/blog" },
];

const catColor: Record<string, string> = {
  "ฝุ่น PM2.5": "bg-amber-100 text-amber-800",
  "ปัญหาแอร์": "bg-red-100 text-red-800",
  "ดูแลรักษา": "bg-brand-100 text-brand-800",
  "ราคาและค่าใช้จ่าย": "bg-mint/15 text-emerald-800",
  "เลือกซื้อแอร์": "bg-violet-100 text-violet-800",
  "เครื่องซักผ้า": "bg-cyan-100 text-cyan-900",
};

export default function BlogIndex() {
  const featured = articles[0];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: title,
          description,
          url: `${site.url}/blog`,
          inLanguage: "th-TH",
          publisher: { "@id": `${site.url}/#business` },
          blogPost: articles.map((a) => ({
            "@type": "BlogPosting",
            headline: a.title,
            url: `${site.url}/blog/${a.slug}`,
            image: `${site.url}/blog-covers/${a.slug}.webp`,
            datePublished: a.updated,
            dateModified: a.updated,
          })),
        })}
      />

      <div className="bg-gradient-to-b from-brand-50 to-white">
        <Breadcrumbs trail={trail} />
        <section className="wrap max-w-3xl pt-8 pb-14 text-center">
          <p className="eyebrow">เรียบเรียงจากประสบการณ์หน้างาน</p>
          <h1 className="mt-5 text-[clamp(2.05rem,1.35rem+2.6vw,3rem)] leading-[1.3] font-extrabold">
            คลังความรู้เรื่องแอร์ ฉบับช่างเชียงใหม่
          </h1>
          <p className="lead mt-5">
            บทความทั้งหมดเรียบเรียงจากงานที่ผมรับจริงในเชียงใหม่
            หลายเรื่องคุณตรวจสอบหรือแก้ไขเองได้ก่อนเรียกช่าง โดยไม่มีค่าใช้จ่าย
          </p>
        </section>
      </div>

      {/* บทความเด่น */}
      <section className="wrap pt-2">
        <Link
          href={`/blog/${featured.slug}`}
          className="card group grid gap-6 overflow-hidden p-5 transition-all hover:shadow-lift sm:p-7 lg:grid-cols-[1.1fr_1.15fr] lg:items-center"
        >
          <div className="order-2 lg:order-1">
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${catColor[featured.category] ?? "bg-brand-100 text-brand-800"}`}>
              {featured.category}
            </span>
            <h2 className="mt-4 text-xl font-extrabold group-hover:text-brand-700 sm:text-2xl">
              {featured.h1}
            </h2>
            <p className="mt-3 text-[15px] leading-8 text-ink-soft">{featured.excerpt}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                อ่านบทความ
                <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-ink-soft">
                <IconClock className="h-4 w-4" />
                อ่าน {featured.readMins} นาที
              </span>
            </div>
          </div>
          <div className="order-1 overflow-hidden rounded-2xl bg-slate-900 shadow-md ring-1 ring-slate-200/80 lg:order-2">
            <Image
              src={`/blog-covers/${featured.slug}.webp`}
              alt={featured.h1}
              width={1200}
              height={630}
              priority
              sizes="(max-width: 1024px) 100vw, 580px"
              className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        </Link>
      </section>

      {/* แยกตามหมวด */}
      {categories.map((cat) => {
        const list = articlesByCategory(cat).filter((a) => a.slug !== featured.slug);
        if (!list.length) return null;
        return (
          <section key={cat} className="section pb-0 last:pb-14">
            <div className="wrap">
              <h2 className="h2">{cat}</h2>
              <ul className="grid-auto-cards mt-7">
                {list.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/blog/${a.slug}`}
                      className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
                    >
                      <div className="overflow-hidden bg-slate-900">
                        <Image
                          src={`/blog-covers/${a.slug}.webp`}
                          alt={a.h1}
                          width={1200}
                          height={630}
                          loading="lazy"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <span className={`self-start rounded-full px-2.5 py-1 text-xs font-bold ${catColor[a.category] ?? "bg-brand-100 text-brand-800"}`}>
                          {a.category}
                        </span>
                        <h3 className="mt-3 text-base font-bold group-hover:text-brand-700 sm:text-lg">
                          {a.h1}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{a.excerpt}</p>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs whitespace-nowrap text-ink-soft">
                          <IconClock className="h-4 w-4 shrink-0" />
                          อ่าน {a.readMins} นาที
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CtaBand
        title="ยังไม่แน่ใจว่าควรดำเนินการอย่างไร"
        subtitle="แจ้งอาการเข้ามาได้ ผมประเมินให้ว่าจำเป็นต้องเรียกช่างหรือแก้ไขเองได้ โดยไม่คิดค่าปรึกษา"
      />
    </>
  );
}
