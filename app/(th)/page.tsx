import type { Metadata } from "next";
import { PriceCalculator } from "@/components/PriceCalculator";
import { calcRows } from "@/lib/calc-rows";
import Link from "next/link";
import { condoDirectory } from "@/lib/condo-directory";
import Image from "next/image";
import {
  site,
  services,
  areas,
  reviews,
  faqs,
  edges,
  heroPhotos,
  homeTearDown,
  p,
  btu,
  coverage as districtCoverage,
  coverageTotal,
} from "@/lib/site";
import { articles } from "@/content/articles";
import { workCases } from "@/lib/work-cases";
import { marketPrices } from "@/lib/market-prices";
import { faqSchema, jsonLd } from "@/lib/schema";
import { share } from "@/lib/seo";
import { thaiDate } from "@/lib/lastmod";
import {
  serviceIcons,
  IconPhone,
  IconLine,
  IconCheck,
  IconPin,
  IconChevron,
  IconClock,
  IconShield,
} from "@/components/Icons";
import { CtaBand, FaqList, ReviewCard } from "@/components/Blocks";
import { SlotBooking } from "@/components/SlotBooking";
import { PreSmokeBooking } from "@/components/PreSmokeBooking";
import PromoWindow from "@/components/PromoWindow";
import { JobStoryCard } from "@/components/JobStoryCard";
import { jobs } from "@/lib/jobs";
import { groups, homeFeatured, jobsIn } from "@/lib/job-stories";
import { ReelsShowcase } from "@/components/ReelsShowcase";

const featuredServices = ["lang-air", "som-air", "tid-tang-air", "yai-air", "khai-air", "lang-washing-machine"]
  .map((slug) => services.find((service) => service.slug === slug))
  .filter((service): service is (typeof services)[number] => Boolean(service));
const marketModelCount = marketPrices.reduce((sum, band) => sum + band.units.length, 0);
const featuredAreaSlugs = ["san-kamphaeng", "ton-pao", "mueang-chiang-mai", "saraphi", "doi-saket", "san-phra-net"];
const featuredAreas = featuredAreaSlugs
  .map((slug) => areas.find((area) => area.slug === slug))
  .filter((area): area is (typeof areas)[number] => Boolean(area));

// แสดงให้ครบ ไม่ตัดเหลือ 6 ข้อเหมือนเดิม
// คนที่ค้นคำว่า "ช่างแอร์เชียงใหม่" ยังไม่รู้จักใครเลย สิ่งที่เขาอยากรู้คือ
// เลือกช่างอย่างไร ราคาเท่าไร รับประกันไหม ซึ่งเป็นข้อที่เคยถูกตัดทิ้ง
// ชุดนี้ยังไหลเข้า FAQPage schema ที่ AI ดึงไปตอบด้วย
const homeFaqs = faqs;
const homeEdges = edges.map((edge, index) => ({
  ...edge,
  detail: [
    `ตรวจวัดให้ดูก่อนเติม และคิด R32/R410A ปอนด์ละ ${p.repair.refrigerantPerLb} บาทเท่ากัน`,
    `ค่าตรวจเช็ค ${p.repair.diagnostic} บาท และหักคืนเมื่อตัดสินใจซ่อม ดูราคาก่อนได้`,
    "นัดนอกเวลาทำการได้ ช่วงเย็นและวันอาทิตย์ มีค่าบริการเพิ่มเติม",
    "ออกใบกำกับภาษีเต็มรูปในนามบริษัทได้ รองรับบ้าน ร้านค้า โรงแรม และสำนักงาน",
  ][index],
  // ลิงก์ท้ายการ์ด ใช้คำที่หน้าปลายทางตั้งใจติด (เติมน้ำยาแอร์ → /price/repair ไม่ใช่หน้าแรก)
  link: [
    { href: "/price/repair", label: "ราคาเติมน้ำยาแอร์และค่าซ่อมแยกตามอาการ" },
    { href: "/price/repair", label: "ดูตารางราคาซ่อมแอร์" },
    { href: "/duan", label: "นัดนอกเวลาทำการ" },
    { href: "/contact", label: "ขอใบกำกับภาษีในนามบริษัท" },
  ][index],
}));

const serviceTags: Record<string, string> = {
  "lang-air": "บริการยอดนิยม",
  "som-air": "เข้าไวใน 24 ชม.",
  "tid-tang-air": "ประกันสูงสุด 1 ปี",
  "yai-air": "เก็บน้ำยาครบ",
  "khai-air": `${marketModelCount} รุ่นพร้อมติด`,
  "lang-washing-machine": "ถอดถังล้าง 100%",
};

// 30 ธ.ค. 2569 (จากข้อมูล GSC จริง): หน้าแรก `/` เป็นหน้าที่ Google เลือกขึ้นแสดงในทั้ง 5 คีย์หลัก
// (ช่างแอร์, ล้างแอร์, ซ่อมแอร์, ติดตั้งแอร์, ร้านแอร์) จึงใส่ครบ "ล้าง ซ่อม ติดตั้ง" + ชื่อแบรนด์ "โปรเฟรชแคร์"
// เพื่อแก้ CTR 0%–1.6% ในคีย์ซ่อม/ติดตั้งแอร์ (ความยาว 61 ตัวอักษร อยู่ในกรอบ 65 ตัว)
const homeTitle = `ช่างแอร์เชียงใหม่ ล้าง ซ่อม ติดตั้ง เริ่ม ${p.wash.std}.- | โปรเฟรชแคร์`;
const homeDescription = `ล้างแอร์ ${p.wash.std}.- (3 เครื่อง เครื่องละ ${p.wash.stdBulk}.-) ซ่อม ติดตั้ง ประกัน 30 วัน ครบ ${districtCoverage.length} อำเภอเชียงใหม่ ไม่มีค่าเดินทาง ทัก LINE ${site.lineId} นัดช่างวันนี้`;

export const metadata: Metadata = {
  // 19 ธ.ค. 2569 (3-AI SEO Council, GSC 10,192 imp / CTR 2.0%): หน้าแรกถือคีย์ "ช่างแอร์เชียงใหม่" คำเดียว
  // ไม่ขึ้นต้นด้วย "ล้างแอร์เริ่ม…" แล้ว เพื่อไม่แย่งคีย์ "ล้างแอร์เชียงใหม่" กับ /service/lang-air (de-cannibalization)
  title: { absolute: homeTitle },
  description: homeDescription,
  // ต้องใส่ languages ซ้ำตรงนี้ด้วย เพราะ Next merge alternates แบบตื้น
  // ถ้าใส่แค่ canonical จะไปทับ languages ที่ตั้งไว้ใน layout จนหน้าแรกไม่มี hreflang เลย
  alternates: {
    canonical: "/",
    languages: {
      "th-TH": "/",
      "en-US": "/en",
      "zh-CN": "/zh",
      "x-default": "/",
    },
  },
  ...share({ title: homeTitle, description: homeDescription, path: "/", type: "website" }),
};

/**
 * สร้างหน้าใหม่วันละครั้ง (13 ก.ย. 2569)
 *
 * เดิมหน้าแรกเป็น static ล้วน HTML ที่ Vercel เสิร์ฟจึงค้างตั้งแต่ deploy ครั้งล่าสุด
 * ตั้งให้สร้างใหม่วันละครั้ง เนื้อหาที่ผูกกับวันจึงค้างได้ไม่เกินหนึ่งวัน
 * ไม่กระทบความเร็ว เพราะผู้เข้าชมยังได้หน้าจากแคชเหมือนเดิม
 */
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(homeFaqs))} />

      {/* ---------- 1. DEEP NAVY MODERN SPLIT HERO ---------- */}
      <section className="hero-navy relative overflow-hidden text-white">
        <div className="wrap relative grid gap-10 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-14 lg:pt-16 lg:pb-28">
          <div className="min-w-0">
            <p className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-sky-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-100 backdrop-blur-md">
              <IconPin className="h-3.5 w-3.5 shrink-0 text-sky-300" />
              <span>
                ที่ตั้ง ต.สันกำแพง · ไม่มีค่าเดินทาง {districtCoverage.length} อำเภอ {coverageTotal} ตำบล เชียงใหม่
              </span>
            </p>

            <h1 className="mt-5 text-[clamp(1.9rem,1.35rem+2.4vw,3.25rem)] leading-[1.28] font-extrabold text-white text-balance">
              ช่างแอร์เชียงใหม่ <span className="whitespace-nowrap">ล้างแอร์</span>{" "}
              <span className="whitespace-nowrap">ซ่อมแอร์</span>{" "}
              <span className="whitespace-nowrap bg-gradient-to-r from-sky-300 via-cyan-200 to-sky-300 bg-clip-text text-transparent">
                ถึงบ้าน
              </span>
            </h1>

            {/*
              คำว่า ติดตั้งแอร์ / ย้ายแอร์ / เติมน้ำยาแอร์ เป็นลิงก์ไปหน้าที่ตั้งใจให้ติดคำนั้น (24 ก.ย. 2569)
              เพื่อส่งสัญญาณชัดไปยังหน้าเฉพาะของแต่ละบริการ
            */}
            <p className="mt-5 max-w-xl text-base leading-[1.9] text-slate-200 sm:text-[1.1rem]">
              ผมช่างอาร์ม ช่างผู้รับผิดชอบงานของโปรเฟรชแคร์ รับล้างแอร์ ซ่อมแอร์{" "}
              <Link
                href="/service/tid-tang-air"
                className="font-semibold whitespace-nowrap text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-white"
              >
                ติดตั้งแอร์
              </Link>{" "}
              <Link
                href="/service/yai-air"
                className="font-semibold whitespace-nowrap text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-white"
              >
                ย้ายแอร์
              </Link>{" "}
              และล้างเครื่องซักผ้าทั่วเชียงใหม่ ผมแจ้งราคาให้ครบก่อนเริ่มงานทุกครั้ง{" "}
              <Link
                href="/price/repair"
                className="font-semibold text-sky-300 underline decoration-sky-400/50 underline-offset-4 hover:text-white"
              >
                ตรวจวัดน้ำยาให้ดูก่อนเติม
              </Link>{" "}
              และหากการซ่อมไม่คุ้มกับอายุเครื่อง ผมจะแจ้งตามจริง
            </p>

            <ul className="mt-6 flex max-w-xl flex-wrap gap-2">
              {[
                "แจ้งราคาก่อนทำ",
                `ไม่มีค่าเดินทาง ${districtCoverage.length} อำเภอ`,
                "รับประกันงานล้าง 30 วัน",
              ].map((pill) => (
                <li
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-sky-50 sm:text-sm"
                >
                  <IconCheck className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  <span>{pill}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${site.phoneTel}`} className="btn-warm px-7 py-4 text-base sm:text-lg" data-cta="hero-call">
                <IconPhone className="h-5 w-5" />
                โทรถามคิววันนี้
              </a>
              <a
                href={site.lineUrl}
                target="_blank"
                rel="noopener"
                className="btn-line px-7 py-4 text-base sm:text-lg"
                data-cta="hero-line"
              >
                <IconLine className="h-5 w-5" />
                ส่งรูปให้ช่างประเมินฟรี
              </a>
            </div>

            <p className="mt-3.5 max-w-xl text-sm leading-6 text-slate-300">
              ส่งรูปแอร์หรือคลิปอาการ พร้อมแจ้งจำนวนเครื่องและพื้นที่ให้บริการ
              ผมประเมินเบื้องต้นให้ฟรี สอบถามก่อนตัดสินใจได้
            </p>
          </div>

          {/* Right column: Layered photo composition with 2 floating glass cards (strictly inside bounds at 320px/375px) */}
          <div className="relative min-w-0">
            <div className="overflow-hidden rounded-[28px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.55)] ring-1 ring-white/20">
              <Image
                src={heroPhotos.home.src}
                alt={heroPhotos.home.alt}
                width={900}
                height={1200}
                // รูปนี้คือ LCP ของหน้าแรก ต้องคง priority ไว้เสมอ (วัดจริง A/B 18 ส.ค. 2569)
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-[4/4.5]"
                style={{ objectPosition: heroPhotos.home.position }}
              />
            </div>

            {/* Floating Glass Card #1 (Top-Right) */}
            <div className="absolute top-3 right-3 max-w-[calc(100%-1.5rem)] rounded-2xl bg-white/92 px-3.5 py-2.5 text-slate-900 shadow-2xl ring-1 ring-white/60 backdrop-blur-md sm:top-4 sm:right-4 sm:px-4 sm:py-3">
              <p className="text-sm font-extrabold text-slate-900 sm:text-base">
                ล้างแอร์เริ่ม <span className="whitespace-nowrap text-brand-700">{p.wash.stdBulk}.-</span>
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">
                3 เครื่องขึ้นไป · เดี่ยว <span className="whitespace-nowrap font-bold text-slate-800">{p.wash.std}.-</span>
              </p>
            </div>

            {/* Floating Glass Card #2 (Bottom-Left) */}
            <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#0B192C]/88 px-4 py-3 text-white shadow-2xl backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:py-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-400/20 text-sky-300 ring-1 ring-sky-300/30">
                <IconShield className="h-5 w-5" />
              </span>
              <span className="min-w-0 text-xs leading-snug sm:text-sm">
                <strong className="block font-bold text-white">แจ้งราคาก่อนเริ่มงานทุกครั้ง</strong>
                <span className="mt-0.5 block text-slate-200">ไม่เติมน้ำยาถ้าไม่พร่อง · ชำระหลังงานเสร็จ</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 2. FLOATING FULL-WIDTH TRUST METRICS BAR ---------- */}
      <section className="relative z-10 bg-sand pb-6 sm:pb-8" aria-label="จุดเด่นและมาตรฐานบริการ">
        <div className="wrap">
          <div className="-mt-10 rounded-[24px] border border-slate-200/90 bg-white p-5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14)] sm:-mt-12 sm:p-7">
            <dl className="grid grid-cols-2 gap-x-5 gap-y-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
              {[
                {
                  id: "rate",
                  k: (
                    <>
                      เริ่ม <span className="whitespace-nowrap">{p.wash.stdBulk}.-</span>
                    </>
                  ),
                  v: (
                    <>
                      ล้าง 3 เครื่องขึ้นไป · <span className="whitespace-nowrap">เดี่ยว {p.wash.std}.-</span>
                    </>
                  ),
                },
                {
                  id: "proof",
                  k: (
                    <span className="whitespace-nowrap">
                      {workCases.length} เคส · {jobs.length} งาน
                    </span>
                  ),
                  v: "ภาพหน้างานจริงก่อน–หลัง",
                },
                {
                  id: "warranty",
                  k: <span className="whitespace-nowrap">30–60 วัน</span>,
                  v: "รับประกันน้ำหยด · ติดตั้งสูงสุด 1 ปี",
                },
                {
                  id: "coverage",
                  k: (
                    <span className="whitespace-nowrap">
                      {districtCoverage.length} อำเภอ · {coverageTotal} ตำบล
                    </span>
                  ),
                  v: "ไม่มีค่าเดินทาง · ออกใบกำกับภาษีได้",
                },
              ].map((m) => (
                <div key={m.id} className="min-w-0 lg:px-6 lg:first:pl-2 lg:last:pr-2">
                  <dt className="text-lg font-extrabold text-brand-700 sm:text-xl lg:text-[1.35rem]">{m.k}</dt>
                  <dd className="mt-1 text-xs leading-6 text-ink-soft sm:text-sm">{m.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ลำดับหน้าแรก (29 ก.ย. 2569 เจ้าของสั่ง "เสนอก่อน ตามด้วยรีวิว"):
          บริการ → จองคิวติดตั้ง → ราคา → จุดต่าง/ขั้นตอน → งานจริง → ความเห็นลูกค้า → ลิงก์ผลงาน */}
      {/* ---------- 3. SERVICES ASYMMETRIC BENTO GRID ---------- */}
      <section className="section bg-sand pt-10 sm:pt-14" id="services">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconShield className="h-3.5 w-3.5" />
              งานที่ผมรับ
            </p>
            <h2 className="h2 mt-4">ดูแลงานแอร์และเครื่องซักผ้าถึงบ้าน</h2>
            <p className="lead mt-3">
              ตั้งแต่การล้างแอร์ประจำปี ซ่อมอาการเสีย{" "}
              <Link href="/service/tid-tang-air" className="font-semibold text-brand-700 hover:underline">
                ติดตั้งเครื่องใหม่
              </Link>{" "}
              <Link href="/service/yai-air" className="font-semibold text-brand-700 hover:underline">
                ย้ายแอร์
              </Link>{" "}
              <Link href="/customer/condo" className="font-semibold text-brand-700 hover:underline">
                ล้างแอร์คอนโด
              </Link>{" "}
              ขายแอร์ใหม่และมือสองแบบ{" "}
              <Link href="/service/khai-air" className="font-semibold text-brand-700 hover:underline">
                ร้านแอร์เชียงใหม่
              </Link>{" "}
              ไปจนถึงการถอดล้างถังเครื่องซักผ้า ราคาที่แสดงคือราคาที่ชำระจริง ไม่มีค่าเดินทางเพิ่มในพื้นที่บริการ
            </p>
          </div>

          {/* ทางเข้าหน้าคอนโด (30 ก.ย. 2569) */}
          <Link
            href="/condo"
            className="card group mt-7 flex items-center justify-between gap-4 rounded-[22px] border border-sky-200/80 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift sm:p-6"
            data-cta="home-condo-dir"
          >
            <span className="flex items-start gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sky-50 text-brand-700 ring-1 ring-sky-200/70">
                <IconPin className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-base font-bold text-ink group-hover:text-brand-700 sm:text-lg">
                  อยู่คอนโด? ค้นชื่ออาคารของคุณ
                </span>
                <span className="mt-1 block text-sm leading-6 text-ink-soft">
                  คอนโด {condoDirectory.length} โครงการในเชียงใหม่ ทุกอาคารมีหน้าของตัวเอง พร้อมข้อมูลอาคารและราคาล้างแอร์ถึงห้อง
                </span>
              </span>
            </span>
            <IconChevron className="h-5 w-5 shrink-0 text-brand-700 transition-transform group-hover:translate-x-1" />
          </Link>

          <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-12">
            {featuredServices.map((s) => {
              const Icon = serviceIcons[s.icon as keyof typeof serviceIcons];
              const tag = serviceTags[s.slug];

              if (s.slug === "lang-air") {
                return (
                  <Link
                    key={s.slug}
                    href={`/service/${s.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0F294A] via-[#0E3A63] to-[#0C4A6E] text-white shadow-lift ring-1 ring-sky-400/30 transition-all hover:-translate-y-0.5 md:col-span-2 lg:col-span-7"
                  >
                    <div className="overflow-hidden bg-slate-950">
                      <Image
                        src={`/ad-covers/service-${s.slug}.webp`}
                        alt={s.h1}
                        width={1200}
                        height={630}
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                            {s.navLabel ?? `${s.name}เชียงใหม่`}
                          </h3>
                          {tag && (
                            <span className="shrink-0 whitespace-nowrap rounded-full border border-sky-300/30 bg-sky-400/20 px-3 py-1 text-xs font-bold text-sky-100">
                              {tag}
                            </span>
                          )}
                        </div>
                        <p className="mt-2.5 max-w-xl text-sm leading-7 text-sky-100/90 sm:text-[15px]">
                          {s.short}
                        </p>
                      </div>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/20 px-4 py-1.5 text-sm font-bold text-sky-100 ring-1 ring-sky-300/30">
                          {s.priceLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-sky-200 group-hover:text-white">
                          ดูรายละเอียดและขั้นตอน
                          <IconChevron className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              }

              if (s.slug === "lang-washing-machine") {
                return (
                  <Link
                    key={s.slug}
                    href={`/service/${s.slug}`}
                    className="group grid h-full overflow-hidden rounded-[24px] border border-cyan-200/80 bg-gradient-to-r from-white via-white to-cyan-50/80 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift md:col-span-2 lg:col-span-12 lg:grid-cols-[1.05fr_1.15fr] lg:items-center"
                  >
                    <div className="flex flex-col justify-center p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200/70 transition-colors group-hover:bg-cyan-700 group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        {tag && (
                          <span className="whitespace-nowrap rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">
                            {tag}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 text-xl font-extrabold text-ink group-hover:text-brand-700 sm:text-2xl">
                        {s.navLabel ?? `${s.name}เชียงใหม่`}
                      </h3>
                      <p className="mt-2.5 text-sm leading-7 text-ink-soft sm:text-[15px]">{s.short}</p>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-700 ring-1 ring-sky-200/80 group-hover:bg-brand-700 group-hover:text-white">
                          {s.priceLabel}
                          <IconChevron className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden bg-slate-900">
                      <Image
                        src={`/ad-covers/service-${s.slug}.webp`}
                        alt={s.h1}
                        width={1200}
                        height={630}
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        className="aspect-[1200/630] h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                  </Link>
                );
              }

              const spanClass = s.slug === "som-air" ? "md:col-span-1 lg:col-span-5" : "md:col-span-1 lg:col-span-4";
              return (
                <Link
                  key={s.slug}
                  href={`/service/${s.slug}`}
                  className={`card group flex h-full flex-col overflow-hidden rounded-[24px] transition-all hover:-translate-y-0.5 hover:shadow-lift ${spanClass}`}
                >
                  <div className="overflow-hidden bg-slate-900">
                    <Image
                      src={`/ad-covers/service-${s.slug}.webp`}
                      alt={s.h1}
                      width={1200}
                      height={630}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 35vw"
                      className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-ink group-hover:text-brand-700">
                        {s.navLabel ?? `${s.name}เชียงใหม่`}
                      </h3>
                      {tag && (
                        <span className="shrink-0 whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-ink-soft">
                          {tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{s.short}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm leading-snug font-semibold text-brand-700">
                      <span>
                        {s.slug === "khai-air"
                          ? `พร้อมติดตั้งเริ่ม ${p.install.small}.- · ดูราคารายรุ่น`
                          : s.priceLabel}
                      </span>
                      <IconChevron className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/price" className="btn-ghost" data-cta="home-price-all">
              ดูบริการและราคาทั้งหมด
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/duan" className="btn-ghost" data-cta="home-duan">
              ต้องการนัดช่วงเย็นหรือวันอาทิตย์
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- จองคิวติดตั้งล่วงหน้า (บริการประจำ ไม่ผูกกับวันแคมเปญ) ---------- */}
      <section className="section bg-sand pt-0" id="install-booking">
        <div className="wrap space-y-5">
          {/* จองคิวก่อนหมอกควัน (11 พ.ย. 2569) ราคาปกติ ไม่ใช่โปรลดราคา — ซ่อนอัตโนมัติหลัง 31 ม.ค. 2570 */}
          <PromoWindow until="2027-01-31T23:59:59+07:00">
            <PreSmokeBooking />
          </PromoWindow>

          <div className="card overflow-hidden rounded-[24px] border border-sky-200/80 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow">
                  <IconClock className="h-3.5 w-3.5" />
                  สั่งแอร์ออนไลน์มาเอง
                </p>
                <h2 className="mt-3 text-xl font-extrabold text-ink sm:text-2xl">
                  กดสั่งแอร์จาก Shopee, Lazada หรือ TikTok แล้ว จองคิวติดตั้งล่วงหน้าได้
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-ink-soft">
                  แจ้งรุ่นเครื่องและวันที่ของจะมาถึงเข้ามาก่อน ผมจองคิวให้ตรงช่วงที่ของถึง
                  ค่าติดตั้ง {btu.installSmall} BTU จุดละ {p.install.small} บาท
                  รวมขาแขวน ท่อไม่เกิน 4 เมตร และรางครอบ พร้อมแวคคั่มระบบเต็มขั้นตอน
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col">
                <a
                  href={site.lineUrl}
                  target="_blank"
                  rel="noopener"
                  className="btn-line whitespace-nowrap"
                  data-cta="home-99-line"
                >
                  <IconLine className="h-5 w-5" />
                  แจ้งวันของถึงทาง LINE
                </a>
                <Link href="/customer/sue-air-online" className="btn-ghost whitespace-nowrap" data-cta="home-99-page">
                  ดูรายละเอียดการติดตั้ง
                  <IconChevron className="h-4 w-4" />
                </Link>
                <Link href="/service/tid-tang-air" className="btn-ghost whitespace-nowrap" data-cta="home-install-service">
                  ราคาติดตั้งแอร์ทุกขนาด BTU
                  <IconChevron className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 4. STANDOUT BEST-SELLER PRICING SECTION ---------- */}
      <section className="section bg-white" id="price">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">
              <IconCheck className="h-3.5 w-3.5" />
              อัตราค่าบริการ
            </p>
            <h2 className="h2 mt-4">อัตราค่าบริการยอดนิยม</h2>
            <p className="lead mt-3">
              ราคาที่แสดงคือราคาที่ชำระจริง หากหน้างานมีค่าใช้จ่ายเพิ่มเติม ผมแจ้งให้ทราบและขอความเห็นชอบก่อนเสมอ
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "ล้างแอร์ธรรมดา",
                tag: "คุ้มค่าที่สุด",
                price: p.wash.std,
                unit: "บาท / เครื่อง",
                href: "/service/lang-air",
                linkLabel: "รายละเอียดล้างแอร์เชียงใหม่",
                note: `${btu.washStd} BTU · รับประกัน 30 วัน`,
                feats: [
                  "ล้างฟิลเตอร์และหน้ากาก",
                  "ล้างคอยล์เย็น–คอยล์ร้อน",
                  "ฉีดล้างใบพัดกรงกระรอก",
                  `3 เครื่องขึ้นไป เครื่องละ ${p.wash.stdBulk}.-`,
                ],
                popular: false,
              },
              {
                name: "Premium Full Wash",
                tag: "ล้างละเอียดที่สุด",
                price: p.wash.premium,
                unit: "บาท / เครื่อง",
                href: "/service/lang-air",
                linkLabel: "ล้างธรรมดากับถอดล้างต่างกันอย่างไร",
                note: `ถอดล้าง 100% · ${p.wash.premiumNote} · รับประกัน 60 วัน`,
                feats: [
                  "ถอดชิ้นส่วนล้างแยกทุกชิ้น",
                  "ถอดใบพัดกรงกระรอกออกมาล้าง",
                  "ฉีดน้ำยาทำความสะอาดคอยล์ ช่วยลดคราบและกลิ่นอับ",
                  "เหมาะกับเครื่องที่มีกลิ่นอับหรือไม่ได้ถอดล้างมานาน",
                ],
                popular: true,
              },
              {
                name: "ติดตั้งแอร์ใหม่",
                tag: "รวมอุปกรณ์ครบ",
                price: p.install.small,
                unit: "บาท เริ่มต้น",
                href: "/service/tid-tang-air",
                linkLabel: "ติดตั้งแอร์เชียงใหม่ รวมอะไรบ้าง",
                note: `${btu.installSmall} BTU · รับประกันสูงสุด 1 ปี`,
                feats: [
                  "แวคคั่มระบบเต็มขั้นตอน",
                  "ขาแขวน ท่อ และรางครอบ",
                  "ตั้งระดับกันน้ำหยด",
                  `${btu.installLarge} BTU ราคา ${p.install.large}.-`,
                ],
                popular: false,
              },
            ].map((pkg) =>
              pkg.popular ? (
                <div
                  key={pkg.name}
                  className="relative flex h-full flex-col rounded-[24px] bg-gradient-to-b from-[#0F294A] to-[#0B1E38] p-7 text-white shadow-[0_28px_60px_-15px_rgba(14,116,144,0.35)] ring-2 ring-sky-400 sm:p-8 md:order-first md:col-span-2 lg:order-none lg:col-span-1 lg:-my-3"
                >
                  <span className="mb-4 inline-flex self-start rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 px-3.5 py-1 text-xs font-extrabold text-slate-950">
                    {pkg.tag}
                  </span>
                  <h3 className="text-xl font-extrabold text-white">{pkg.name}</h3>
                  <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                    <span className="text-3xl font-extrabold whitespace-nowrap text-white sm:text-4xl">
                      {pkg.price}
                    </span>
                    <span className="text-sm whitespace-nowrap text-sky-200">{pkg.unit}</span>
                  </p>
                  <p className="mt-1.5 text-xs text-sky-200/90">{pkg.note}</p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {pkg.feats.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm leading-7 text-slate-100">
                        <IconCheck className="mt-1.5 h-4 w-4 shrink-0 text-emerald-300" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-2.5 pt-7">
                    <a
                      href={site.lineUrl}
                      target="_blank"
                      rel="noopener"
                      className="btn-line w-full py-3.5 text-sm"
                      data-cta="price-card-line"
                    >
                      <IconLine className="h-4 w-4" />
                      จองคิวทาง LINE
                    </a>
                    <Link
                      href={pkg.href}
                      className="inline-flex min-h-11 items-center justify-center gap-1 text-sm font-semibold text-sky-200 hover:text-white hover:underline"
                    >
                      {pkg.linkLabel}
                      <IconChevron className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div
                  key={pkg.name}
                  className="relative flex h-full flex-col rounded-[24px] border border-slate-200/90 bg-slate-50/80 p-7 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="mb-4 inline-flex self-start rounded-full border border-sky-200/80 bg-sky-50 px-3 py-1 text-xs font-bold text-brand-700">
                    {pkg.tag}
                  </span>
                  <h3 className="text-lg font-bold text-ink">{pkg.name}</h3>
                  <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                    <span className="text-3xl font-extrabold whitespace-nowrap text-brand-700 sm:text-4xl">
                      {pkg.price}
                    </span>
                    <span className="text-sm whitespace-nowrap text-ink-soft">{pkg.unit}</span>
                  </p>
                  <p className="mt-1.5 text-xs text-ink-soft">{pkg.note}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {pkg.feats.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm leading-7 text-ink-soft">
                        <IconCheck className="mt-1.5 h-4 w-4 shrink-0 text-mint" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-2.5 pt-6">
                    <a
                      href={site.lineUrl}
                      target="_blank"
                      rel="noopener"
                      className="btn-line min-h-12 w-full py-3.5 text-sm"
                      data-cta="price-card-line"
                    >
                      <IconLine className="h-4 w-4" />
                      จองคิวทาง LINE
                    </a>
                    <Link
                      href={pkg.href}
                      className="inline-flex min-h-11 items-center justify-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      {pkg.linkLabel}
                      <IconChevron className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ),
            )}
          </div>

          {/* เครื่องคิดค่าบริการ ลูกค้าหลายเครื่องเห็นยอดรวมทันทีและส่งรายการเข้า LINE ได้ */}
          <div className="mx-auto mt-12 max-w-3xl rounded-[28px] bg-sand p-2.5 ring-1 ring-slate-200/80 sm:p-4">
            <PriceCalculator rows={calcRows()} lineAir={site.lineId} lineWasher={site.lineId2} />
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/price" className="btn-ghost" data-cta="home-price-table">
              ดูตารางราคาทั้งหมด
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/answers" className="btn-ghost">
              ดูคำตอบราคาและเงื่อนไขจากช่าง
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 5. DEEP NAVY VISUAL BREAK: HIGHLIGHTS BENTO + 4-STEP PROCESS ---------- */}
      <section className="section bg-[#0B192C] text-white">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-100">
              <IconShield className="h-3.5 w-3.5 text-sky-300" />
              เทียบแล้วต่างอย่างไร
            </p>
            <h2 className="h2 mt-4 text-white">4 เรื่องที่ผมให้ความสำคัญเป็นพิเศษ</h2>
          </div>

          <div className="mt-9 grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-12">
            {homeEdges.map((e, idx) => {
              const Icon = serviceIcons[e.icon as keyof typeof serviceIcons];
              const span = idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";
              return (
                <div key={e.title} className={`card-dark-glass flex h-full gap-4 p-6 sm:p-7 ${span}`}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-300/30">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-bold text-white">{e.title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-7 text-slate-300">{e.detail}</p>
                    <Link
                      href={e.link.href}
                      className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-sky-300 hover:text-white hover:underline"
                    >
                      {e.link.label}
                      <IconChevron className="h-4 w-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              href="/price/repair"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5.5 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-sky-300/50 hover:bg-white/15"
              data-cta="home-price-repair"
            >
              ดูตารางราคาซ่อมแอร์
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>

          <div aria-hidden="true" className="my-14 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent sm:my-16" />

          {/* ขั้นตอนการใช้บริการ 4 ขั้นตอน */}
          <div id="process">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-100">
                <IconClock className="h-3.5 w-3.5 text-sky-300" />
                เรียกช่างไม่ยุ่งยาก
              </p>
              <h2 className="h2 mt-4 text-white">ขั้นตอนการใช้บริการ 4 ขั้นตอนง่ายๆ</h2>
              <p className="mt-3 text-base leading-8 text-slate-300 sm:text-lg">
                แจ้งอาการหรือจำนวนเครื่องได้ทันที ทราบราคาก่อนเริ่มงาน และชำระเมื่อตรวจรับงานเรียบร้อย
              </p>
            </div>

            <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  n: "01",
                  t: "ทัก LINE หรือโทรแจ้งอาการ",
                  d: "ส่งรูปแอร์หรืออาการที่พบ พร้อมแจ้งจำนวนเครื่องและพื้นที่ ประเมินเบื้องต้นให้ฟรี",
                },
                {
                  n: "02",
                  t: "ช่างเข้าหน้างานตรงเวลา",
                  d: "ยืนยันวันและช่วงเวลาที่ชัดเจน ไม่มีค่าเดินทางเพิ่มในเขตบริการ",
                },
                {
                  n: "03",
                  t: "ตรวจเช็กและแจ้งราคาก่อนทำ",
                  d: "แจ้งยอดรวมที่แน่นอนก่อนลงมือทุกครั้ง หากมีรายการเพิ่มขอความเห็นชอบก่อนเสมอ",
                },
                {
                  n: "04",
                  t: "ส่งมอบงานพร้อมรับประกัน",
                  d: "ทดสอบความเย็น เก็บพื้นที่เรียบร้อย ชำระหลังงานเสร็จ ไม่มีมัดจำ พร้อมรับประกันตามประเภทงาน",
                },
              ].map((step) => (
                <li key={step.n} className="card-dark-glass flex flex-col p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-cyan-300 text-sm font-extrabold text-slate-950 shadow-[0_8px_20px_-6px_rgba(56,189,248,0.6)]">
                    {step.n}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">{step.t}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{step.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- 6. งานจริง เล่าเป็นเรื่องทีละงาน ---------- */}
      <section className="section bg-sand">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconCheck className="h-3.5 w-3.5" />
              รูปจากหน้างานจริง
            </p>
            <h2 className="h2 mt-4">งานจริงล่าสุด แยกตามประเภทงาน</h2>
            <p className="lead mt-3">
              กดดูแต่ละงานได้ครบทุกรูป ตั้งแต่สภาพเครื่องตอนผมไปถึง ระหว่างทำงาน จนถึงตอนทำเสร็จ
            </p>
          </div>

          <div className="grid-auto-cards mt-9">
            {homeTearDown.map((ph) => (
              <figure key={ph.src} className="card flex h-full flex-col overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    width={1108}
                    height={1477}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex flex-1 items-center px-4 py-3.5 text-sm font-semibold text-ink">{ph.caption}</figcaption>
              </figure>
            ))}
          </div>

          {(["air", "washer"] as const).map((g) => (
            <div key={g} className="mt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-xl font-extrabold text-ink">{groups[g].label}</h3>
                <Link
                  href={`/kon-lang#${g}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                >
                  ดู{groups[g].label}ทั้งหมด {jobsIn(g).length} งาน
                  <IconChevron className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {homeFeatured[g].map((id) => {
                  const j = jobs.find((x) => x.id === id);
                  return j ? <JobStoryCard key={id} job={j} /> : null;
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- รีวิว ---------- */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">
              <IconShield className="h-3.5 w-3.5" />
              ลูกค้าใช้บริการจริง
            </p>
            <h2 className="h2 mt-4">ความเห็นจากลูกค้าในเชียงใหม่</h2>
            <p className="lead mt-3">
              ความเห็นจากลูกค้าที่เรียกผมไปดูแลแอร์ถึงบ้านในเชียงใหม่
              เปิดดูต้นฉบับบนเพจ Facebook ได้โดยตรง
            </p>
          </div>
          <div className={`mx-auto mt-10 grid gap-5 ${reviews.length > 1 ? "max-w-4xl sm:grid-cols-2" : "max-w-2xl"}`}>
            {reviews.map((r) => (
              <ReviewCard key={r.name} {...r} />
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/case-study" className="btn-ghost">
              อ่านรีวิวงานจริง ก่อน–หลัง ทุกเคส
              <IconChevron className="h-4 w-4" />
            </Link>
            <a href={site.facebook} target="_blank" rel="noopener" className="btn-ghost">
              ดูผลงานจริงบน Facebook
              <IconChevron className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- ผลงาน: ลิงก์ไปหน้ารวมรูปงานจริง ---------- */}
      <section className="section band-dark" id="portfolio">
        <div className="wrap text-center">
          <p className="eyebrow">ผลงานจริง</p>
          <h2 className="h2 mt-4 text-white">ดูงานก่อนตัดสินใจ</h2>
          <p className="lead mx-auto mt-3 max-w-2xl text-brand-100">
            รูปทั้งหมดถ่ายจากหน้างานจริงในเชียงใหม่ ทั้งสภาพเครื่องก่อนล้างและหลังล้าง
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/kon-lang" className="btn-call px-6 py-3.5">
              รูปงานจริง {jobs.length} งาน
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/portfolio" className="btn-ghost px-6 py-3.5">
              คลังรูปผลงานทั้งหมด
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- พื้นที่บริการ ---------- */}
      <section className="section bg-white" id="area">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconPin className="h-3.5 w-3.5" />
              พื้นที่ให้บริการ
            </p>
            <h2 className="h2 mt-4">พื้นที่ให้บริการ</h2>
            <p className="lead mt-3">
              รับงานอำเภอเมืองเชียงใหม่และสันทราย ครบทุกตำบล รวมถึงหางดงฝั่งเหนือที่ติดเมือง
              ส่วนสันกำแพง แม่ออน สารภี และดอยสะเก็ด รับเฉพาะตำบลในระยะบริการ
              ราคาเดียวกันและไม่มีค่าเดินทางเพิ่ม
            </p>
          </div>

          <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredAreas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/area/${a.slug}`}
                  className="card group flex h-full items-start gap-3.5 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-50 text-brand-700 ring-1 ring-sky-200/70">
                    <IconPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-bold text-ink group-hover:text-brand-700">
                      ช่างแอร์{a.name}
                    </span>
                    <span className="mt-0.5 block text-xs leading-6 text-ink-soft">{a.full}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/area" className="btn-ghost">
              ดูพื้นที่ให้บริการทั้งหมด
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <ReelsShowcase limit={3} />

      {/* ---------- เนื้อหา SEO ---------- */}
      <section className="section bg-white">
        <div className="wrap max-w-3xl">
          <p className="eyebrow">
            <IconPin className="h-3.5 w-3.5" />
            พื้นที่หลักสันกำแพง–ต้นเปา
          </p>
          <h2 className="h2 mt-4">ช่างแอร์เชียงใหม่ โซนสันกำแพงและต้นเปา</h2>
          <div className="mt-5 space-y-5 text-[15px] leading-8 text-ink-soft sm:text-base sm:leading-9">
            <p>
              หากคุณกำลังมองหา <strong className="text-ink">ช่างแอร์สันกำแพง</strong> ที่ตั้งอยู่ในพื้นที่จริง{" "}
              <strong className="text-ink">โปรเฟรชแคร์ (Pro Fresh Care)</strong>{" "}
              คือผมเองครับ ที่ตั้งของผมอยู่ในเขต ต.สันกำแพง จึงเข้าถึงหน้างานโซนสันกำแพง ต้นเปา บ่อสร้าง
              และหมู่บ้านซีรีนพาร์คได้รวดเร็ว
            </p>
            <p>
              นอกจากพื้นที่นี้ ผมยังรับงาน{" "}
              <Link href="/area/mueang-chiang-mai" className="font-semibold text-brand-700 hover:underline">
                ล้างแอร์อำเภอเมืองเชียงใหม่
              </Link>{" "}
              ในโซนท่าศาลา หนองป่าครั่ง ป่าแดด และช้างเผือก รวมถึง{" "}
              <Link href="/area/nimman" className="font-semibold text-brand-700 hover:underline">
                คอนโดย่านนิมมาน
              </Link>{" "}
              โดยคิดอัตราเดียวกันทุกพื้นที่ ไม่มีค่าเดินทางเพิ่ม
            </p>
          </div>

          <dl className="card mt-7 divide-y divide-slate-100 text-[15px]">
            {([
              ["ชื่อร้าน / นิติบุคคล", `${site.name} (Pro Fresh Care) · ${site.legalName} (${site.legalNameEn}) เลขประจำตัวผู้เสียภาษี ${site.taxId}`],
              ["ช่างผู้รับผิดชอบ", `${site.leadTech} เข้าหน้างานเอง · เวลาทำการ ${site.daysLabel} ${site.hours} (${site.sundayNote})`],
              ["บริการและราคา", `ล้างแอร์ติดผนัง ${p.wash.std} บาท (3 เครื่องขึ้นไป ${p.wash.stdBulk} บาท) · ถอดล้าง 100% ${p.wash.premium} บาท · ซ่อมแอร์ค่าตรวจเช็ค ${p.repair.diagnostic} บาท (หักคืนเมื่อซ่อม) · ติดตั้งแอร์เริ่ม ${p.install.small} บาท · ย้ายแอร์ ${p.install.relocate} บาท · ล้างถังเครื่องซักผ้าเริ่ม ${p.washer.topLoad} บาท`],
              ["พื้นที่ให้บริการ", `ครบ ${districtCoverage.length} อำเภอ ${coverageTotal} ตำบลในเชียงใหม่ (อ.เมืองเชียงใหม่ สันทราย สันกำแพง สารภี ดอยสะเก็ด หางดง แม่ออน) ไม่มีค่าเดินทางเพิ่ม`],
              ["การรับประกัน / เอกสาร", "รับประกันน้ำหยด 30–60 วัน · งานซ่อม 30 วัน · งานติดตั้งสูงสุด 1 ปี · ออกใบกำกับภาษีเต็มรูปในนามบริษัทได้"],
              ["ช่องทางติดต่อ", <>โทร {site.phone} / {site.phone2} · LINE งานแอร์ {site.lineId} · LINE ล้างเครื่องซักผ้า {site.lineId2}</>],
            ] as [string, React.ReactNode][]).map(([k, v]) => (
              <div key={String(k)} className="grid gap-1 px-4 py-3 sm:grid-cols-[10.5rem_1fr] sm:gap-4">
                <dt className="font-bold text-ink">{k}</dt>
                <dd className="leading-7 text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={`tel:${site.phoneTel}`} className="btn-call" data-cta="seo-call">
              <IconPhone className="h-5 w-5" />
              โทรถามคิววันนี้
            </a>
            <a href={site.lineUrl} target="_blank" rel="noopener" className="btn-line" data-cta="seo-line">
              <IconLine className="h-5 w-5" />
              LINE ส่งรูปประเมินฟรี
            </a>
            <span className="inline-flex items-center gap-2 px-2 text-sm text-ink-soft">
              <IconClock className="h-5 w-5 text-brand-600" />
              {site.daysLabel} {site.hours} · {site.sundayNote}
            </span>
          </div>

          <SlotBooking className="mt-8 max-w-2xl" />
        </div>
      </section>

      {/* ---------- บทความ ---------- */}
      <section className="section bg-sand">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconClock className="h-3.5 w-3.5" />
              คลังความรู้
            </p>
            <h2 className="h2 mt-4">ความรู้เรื่องแอร์และเครื่องซักผ้าที่ควรทราบก่อนเรียกช่าง</h2>
            <p className="lead mt-3">
              รวมบทความยอดนิยมทั้งงานแอร์และงานถอดล้างถังเครื่องซักผ้า อ่านวิธีตรวจเบื้องต้นและเช็กราคาก่อนเรียกช่างได้ครับ
            </p>
          </div>
          <ul className="grid-auto-cards mt-9">
            {[
              "pm25-lang-air-chiangmai",
              "air-mai-yen-sa-het",
              "rakha-lang-air-chiangmai-2569",
              "lang-khrueang-sak-pha-lae-lang-air-combo",
              "rakha-lang-thang-sak-pha",
              "khop-yang-sak-pha-khuen-ra",
            ]
              .map((slug) => articles.find((item) => item.slug === slug))
              .filter((item): item is (typeof articles)[number] => Boolean(item))
              .map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/blog/${a.slug}`}
                  className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lift"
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
                    <span className="text-xs font-bold text-brand-600">{a.category}</span>
                    <h3 className="mt-2 font-bold text-ink group-hover:text-brand-700">{a.h1}</h3>
                    <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{a.excerpt}</p>
                    <span className="mt-auto inline-flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-xs text-ink-soft">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <IconClock className="h-4 w-4 shrink-0" />
                        อ่าน {a.readMins} นาที
                      </span>
                      <time dateTime={a.updated} className="whitespace-nowrap">อัปเดต {thaiDate(a.updated)}</time>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link href="/blog" className="btn-ghost">
              ดูบทความทั้งหมด {articles.length} เรื่อง
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FaqList items={homeFaqs} title="คำถามที่พบบ่อย" surface="white" />
      <CtaBand />
    </>
  );
}
