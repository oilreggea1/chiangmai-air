import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { site, services, areas, reviews, heroPhotos, servicePhotos, caseStudies, p, btu, airPackageFrom, coverage, coverageTotal, areaForTambon } from "@/lib/site";
import { articles } from "@/content/articles";
import { repairGuides } from "@/lib/repair-guides";
import { serviceSchema, faqSchema, breadcrumbSchema, howToSchema, videoSchema, jsonLd } from "@/lib/schema";
import { clipDesc, share } from "@/lib/seo";
import { serviceIcons, IconPhone, IconLine, IconChevron, IconPin, IconCheck } from "@/components/Icons";
import { CtaBand, FaqList, Breadcrumbs, CheckList, Steps, CaseStudies, ReviewCard } from "@/components/Blocks";
import { reels } from "@/components/ReelsShowcase";
import { ReelCard } from "@/components/ReelCard";
import { lastmodIso, thaiDate, SRC } from "@/lib/lastmod";
import { workCases } from "@/lib/work-cases";
import { MarketPrices } from "@/components/MarketPrices";

/**
 * รูปประกอบตารางราคากลาง ต้องไม่ติดโลโก้ยี่ห้อ (เจ้าของสั่ง 29 ก.ย. 2569)
 * ที่มา: Pexels ภาพ 38788452 โดย NEOSiAM 18+ (Pexels License ใช้เชิงพาณิชย์ได้ ไม่บังคับให้เครดิต)
 * ซูมเช็คแล้วบนตัวเครื่องมีแค่คำว่า INVERTER ไม่มีชื่อยี่ห้อ เจ้าของอนุมัติให้ดาวน์โหลด 29 ก.ย. 2569
 * รูปสำรองของร้านเองที่ครอปโลโก้ออกแล้วอยู่ที่ /work/khai-air-ref-indoor.jpg
 */
const MARKET_IMAGE = { src: "/work/market-ref-pexels-38788452.jpg", alt: "แอร์ติดผนังอินเวอร์เตอร์สีขาวในห้อง" };

type Props = { params: Promise<{ slug: string }> };

/**
 * คลิปหน้างานล้างแอร์ที่หยิบมาแสดงในหน้าบริการล้างแอร์ (13 ก.ย. 2569)
 *
 * เลือกด้วยรหัสคลิปตรง ๆ ไม่กรองจากชื่อเรื่อง เพราะชื่อคลิปเปลี่ยนได้
 * แล้วรายการจะเงียบ ๆ กลายเป็นว่าง โดยไม่มีอะไรเตือน
 * ถ้าเพิ่มคลิปใหม่ใน ReelsShowcase แล้วอยากให้ขึ้นหน้านี้ ต้องเติมรหัสที่นี่ด้วย
 */
/**
 * สามแบบการล้างที่หน้า /service/lang-air ใช้เทียบให้ลูกค้าเลือก
 * ราคาอ้างจาก p.wash และช่วง BTU อ้างจาก btu เท่านั้น ห้ามพิมพ์ตัวเลขซ้ำที่นี่
 * ประกาศไว้ชุดเดียวเพราะต้องแสดงสองแบบ (การ์ดบนมือถือ ตารางบนจอใหญ่)
 * ถ้าแยกเขียนสองที่ วันหนึ่งจะแก้ที่เดียวแล้วสองฝั่งไม่ตรงกัน
 */
const langAirWashOptions = [
  {
    name: `ล้างมาตรฐาน ติดผนัง ${btu.washStd} BTU`,
    price: `${p.wash.std} บาท`,
    note: `ตั้งแต่ 3 เครื่องขึ้นไป เครื่องละ ${p.wash.stdBulk} บาท`,
    fit: "เครื่องที่ล้างตามรอบปีและยังไม่มีอาการผิดปกติ ล้างคอยล์เย็น คอยล์ร้อน และใบพัดกรงกระรอกด้วยแรงดันน้ำ",
  },
  {
    name: `ล้างมาตรฐาน เครื่องใหญ่ ${btu.washBig} BTU`,
    price: `${p.wash.big} บาท`,
    note: `ตั้งแต่ 2 เครื่องขึ้นไป เครื่องละ ${p.wash.bigBulk} บาท`,
    fit: "ขอบเขตงานเท่าแบบมาตรฐาน แต่ตัวเครื่องใหญ่กว่า จึงใช้เวลาและปริมาณน้ำมากกว่า พบมากในบ้านโถงสูงและร้านค้า",
  },
  {
    name: "ถอดล้างทั้งชุด Premium Full Wash",
    price: `${p.wash.premium} บาท`,
    note: p.wash.premiumNote,
    fit: "เครื่องที่มีกลิ่นอับ มีน้ำหยด หรือไม่ได้ล้างมานาน ถอดชิ้นส่วนลงมาล้างแยกทุกชิ้น รวมถึงถาดน้ำทิ้งและใบพัดที่แรงดันน้ำเข้าไม่ถึงเมื่อยังติดตั้งอยู่",
  },
];

const langAirReelIds = ["3177769309038728", "1284322489799860", "1748747562375875", "1336389494094369"];
const DISTRICT_HUB_SLUGS = ["mueang-chiang-mai", "san-sai", "san-kamphaeng", "saraphi", "doi-saket", "hang-dong", "mae-on"] as const;
const districtHubs = DISTRICT_HUB_SLUGS.map((slug) => areas.find((a) => a.slug === slug)).filter(
  (a): a is (typeof areas)[number] => Boolean(a),
);
/** คลิปงานซ่อมจริง (29 ก.ย. 2569) หน้าซ่อมเดิมไม่มีคลิปเลย */
const repairReelIds = ["3663347230638937", "1151370080220641"];
/** คลิปล้างแอร์แขวนในร้านและสำนักงาน */
const khwaenReelIds = ["1232175024939599"];
/** คลิปงานติดตั้ง 3 ตัวจากเพจ ใช้กับหน้า /service/tid-tang-air (24 ก.ย. 2569) — หน้านี้เคยไม่มีคลิปเลย
 *  ทั้งที่คลิปติดตั้งอยู่บนหน้าแรกและ /videos ซึ่งเป็นส่วนหนึ่งที่ทำให้ Google เลือกหน้าแรกไปติดคำติดตั้งแทน */
const installReelIds = ["1288260533386347", "1261789992704152", "1269611208233633"];

/** แปลงราคาใน p ("3,000") เป็นตัวเลขเพื่อคำนวณยอดตัวอย่าง ห้ามพิมพ์ยอดรวมเป็นตัวเลขตายตัว */
const num = (x: string) => Number(x.replace(/,/g, ""));
const baht = (n: number) => n.toLocaleString("th-TH");

/**
 * ตัวอย่างยอดค่าติดตั้งตามจำนวนห้อง (2 ต.ค. 2569)
 * คู่แข่งที่ติดอันดับ 1 คำ "ติดตั้งแอร์ เชียงใหม่" โชว์ราคาเริ่มต้นตัวเดียว ลูกค้าที่ติดหลายห้องต้องคิดเอง
 * ยอดทุกบรรทัดคำนวณจาก p.install เท่านั้น เปลี่ยนราคาที่ site.ts แล้วตารางนี้เปลี่ยนตาม
 */
const installExamples = [
  { label: "ห้องนอน 1 ห้อง", detail: `1 จุด ${btu.installSmall} BTU`, small: 1, large: 0 },
  { label: "ห้องนอน 2 ห้อง", detail: `2 จุด ${btu.installSmall} BTU`, small: 2, large: 0 },
  { label: "ห้องนอน 2 ห้อง และห้องนั่งเล่น", detail: `2 จุด ${btu.installSmall} BTU + 1 จุด ${btu.installLarge} BTU`, small: 2, large: 1 },
  { label: "บ้านใหม่ 3 ห้องนอน และห้องนั่งเล่น", detail: `3 จุด ${btu.installSmall} BTU + 1 จุด ${btu.installLarge} BTU`, small: 3, large: 1 },
].map((x) => ({ ...x, total: x.small * num(p.install.small) + x.large * num(p.install.large) }));

/**
 * งานเครื่องซักผ้ากรองคลิปจาก topic ที่ติดไว้กับคลิปใน ReelsShowcase
 * เพื่อไม่ให้หน้าเครื่องฝาบนขึ้นคลิปเครื่องฝาหน้า ซึ่งเป็นคนละโครงสร้างและคนละราคา
 */
const reelTopicsByService: Record<string, string[]> = {
  "lang-washing-machine": ["washer", "washer-top", "washer-front"],
  "lang-washing-machine-fa-bon": ["washer-top", "washer"],
  "lang-washing-machine-fa-na": ["washer-front", "washer"],
};

/**
 * เคสก่อน–หลังที่หน้านี้ควรแสดง
 * หน้าลูกของงานเครื่องซักผ้าไม่มีเคสเป็นของตัวเอง จึงหยิบเคสของหน้าแม่
 * เฉพาะเคสที่เป็นเครื่องชนิดเดียวกัน เพื่อไม่ให้หน้าฝาบนขึ้นเคสเครื่องฝาหน้า
 */
function casesFor(slug: string) {
  const child: Record<string, "ฝาบน" | "ฝาหน้า"> = {
    "lang-washing-machine-fa-bon": "ฝาบน",
    "lang-washing-machine-fa-na": "ฝาหน้า",
  };
  const machine = child[slug];
  if (machine) {
    return caseStudies.filter((c) => c.serviceSlug === "lang-washing-machine" && c.machine === machine);
  }
  return caseStudies.filter((c) => c.serviceSlug === slug);
}

function reelsFor(slug: string) {
  if (slug === "lang-air") return reels.filter((r) => langAirReelIds.includes(r.id));
  if (slug === "tid-tang-air") return reels.filter((r) => installReelIds.includes(r.id));
  if (slug === "som-air") return reels.filter((r) => repairReelIds.includes(r.id));
  if (slug === "lang-air-khwaen-cassette") return reels.filter((r) => khwaenReelIds.includes(r.id));
  const topics = reelTopicsByService[slug];
  if (!topics) return [];
  // จำกัด 6 คลิปต่อหน้า ที่เหลือดูได้ที่ /videos
  // ถ้าปล่อยขึ้นทั้งหมด หน้าเดียวจะมีการ์ดคลิปสิบกว่าใบและภาพปกโหลดกันยาว
  return reels.filter((r) => r.topic && topics.includes(r.topic)).slice(0, 6);
}

const washerPhotoStage: Record<string, "ก่อนล้าง" | "ระหว่างถอดล้าง" | "หลังล้างสะอาด"> = {
  "/work/washer-front-deep-clean-01.webp": "หลังล้างสะอาด",
  "/work/washer-front-deep-clean-02.webp": "ระหว่างถอดล้าง",
  "/work/washer-front-deep-clean-03.webp": "ระหว่างถอดล้าง",
  "/work/washer-front-deep-clean-04.webp": "ก่อนล้าง",
  "/work/washer-front-deep-clean-05.webp": "ระหว่างถอดล้าง",
  "/work/washer-top-deep-clean-01.webp": "หลังล้างสะอาด",
  "/work/washer-top-deep-clean-02.webp": "หลังล้างสะอาด",
  "/work/washer-top-deep-clean-03.webp": "ระหว่างถอดล้าง",
  "/work/washer-top-deep-clean-04.webp": "ก่อนล้าง",
  "/work/washer-top-deep-clean-05.webp": "หลังล้างสะอาด",
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  // หน้าบริการที่มีฉบับอังกฤษ (24 ก.ย. 2569) ประกาศ hreflang คู่กัน ที่เหลือมีแค่ไทย
  const enPath: Record<string, string> = { "lang-air": "/en/cleaning", "tid-tang-air": "/en/installation", "lang-washing-machine": "/en/washing-machine", "som-air": "/en/repair" };
  const zhPath: Record<string, string> = { "lang-air": "/zh/cleaning", "tid-tang-air": "/zh/installation", "lang-washing-machine": "/zh/washing-machine", "som-air": "/zh/repair" };
  const en = enPath[s.slug];
  const zh = zhPath[s.slug];
  return {
    title: s.title,
    description: clipDesc(s.description),
    alternates: {
      canonical: `/service/${s.slug}`,
      ...(en ? { languages: { "th-TH": `/service/${s.slug}`, "en-US": en, ...(zh ? { "zh-CN": zh } : {}), "x-default": `/service/${s.slug}` } } : {}),
    },
    ...share({
      title: s.title,
      description: clipDesc(s.description),
      path: `/service/${s.slug}`,
      image: { src: `/ad-covers/service-${s.slug}.webp`, alt: s.h1 },
    }),
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const others = services.filter((x) => x.slug !== s.slug);
  const serviceReels = reelsFor(s.slug);
  const serviceCases = casesFor(s.slug);
  // บทความที่ผูกกับบริการนี้ไว้ หน้าบริการเป็นหน้าที่แข็งที่สุดของเว็บ
  // ถ้าไม่ลิงก์ออกไป บทความจะได้ลิงก์ภายในจากหน้ารวมบทความอย่างเดียว
  /**
   * หน้าฝาบน/ฝาหน้าไม่มีบทความของตัวเอง (บทความเครื่องซักผ้าทุกเรื่องผูกกับ lang-washing-machine)
   * เดิมจึงไม่มีลิงก์ออกไปบทความเลยสักเส้น ทำให้สองหน้านี้อยู่โดดจากกลุ่มเนื้อหาของตัวเอง
   * ให้หน้าลูกใช้บทความของหน้าแม่ร่วมกัน (24 ก.ย. 2569)
   */
  const guideKey = s.slug.startsWith("lang-washing-machine") ? "lang-washing-machine" : s.slug;
  const guides = articles.filter((x) => x.relatedService === guideKey).slice(0, 4);
  // บริการที่มีภาพงานของตัวเองใช้ชุดนั้น ที่เหลือหยิบจากคลังภาพงานแอร์
  const photos = servicePhotos[s.slug];
  // ภาพหลักกำหนดไว้ต่อบริการ ไม่สุ่มจาก gallery เพราะเคยได้ภาพที่ไม่ตรงหัวข้อ
  const hero = photos?.[0] ??
    heroPhotos.service[s.slug] ?? {
      src: "/work/lang-air-thammada-005.jpg",
      alt: `${s.name}เชียงใหม่ ผลงานจริงของช่างโปรเฟรชแคร์`,
    };
  const Icon = serviceIcons[s.icon as keyof typeof serviceIcons];
  const isWashingMachine = s.slug === "lang-washing-machine";
  const isWasherService = s.slug.startsWith("lang-washing-machine");
  const bookingLineUrl = isWasherService ? site.lineUrl2 : site.lineUrl;
  const bookingLineId = isWasherService ? site.lineId2 : site.lineId;
  const trail = [
    { name: "หน้าแรก", path: "/" },
    { name: `${s.name}เชียงใหม่`, path: `/service/${s.slug}` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema(s.slug))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(s.faqs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(howToSchema(s))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />

      <div className="bg-gradient-to-b from-brand-50 to-white">
        <Breadcrumbs trail={trail} />
        <section className="wrap grid gap-10 pt-8 pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-20">
          <div>
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
              <Icon className="h-7 w-7" />
            </span>
            <h1 className="mt-5 text-[clamp(2.05rem,1.35rem+2.6vw,3rem)] leading-[1.3] font-extrabold">
              {s.h1}
            </h1>
            <p className="lead mt-5">{s.intro}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${site.phoneTel}`} className="btn-call px-6 py-3.5 text-lg" data-cta="service-call">
                <IconPhone className="h-5 w-5" />
                โทร {site.phone}
              </a>
              <a href={bookingLineUrl} target="_blank" rel="noopener" className="btn-line px-6 py-3.5 text-lg" data-cta="service-line">
                <IconLine className="h-5 w-5" />
                LINE {bookingLineId}
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              {s.priceLabel}
              <span aria-hidden="true" className="mx-1.5 text-slate-300">|</span>
              {site.daysLabel} {site.hours} · {site.sundayShort}
            </p>
            {/* ป้ายเด่นหน้าซ่อม: สามเรื่องที่คนแอร์เสียถามก่อนเสมอ คือ มาเมื่อไร ค่าตรวจเท่าไร น้ำยาคิดอย่างไร */}
            {s.slug === "som-air" && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {[
                  "ปกติเข้าหน้างานภายใน 24 ชม.",
                  `ค่าตรวจเช็ค ${p.repair.diagnostic} บาท หักคืนเมื่อซ่อม`,
                  `น้ำยา R32 / R410A ปอนด์ละ ${p.repair.refrigerantPerLb} บาท`,
                  "วัดแรงดันให้ดูก่อน ไม่พร่องไม่เติม",
                ].map((x) => (
                  <li key={x} className="rounded-full border border-brand-100 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-800">
                    {x}
                  </li>
                ))}
              </ul>
            )}
            {/* กล่องสรุปบริการล้างแอร์ (AEO Entity Summary) เชื่อมชื่อร้านโปรเฟรชแคร์กับราคาล้างแอร์ 500/450/2,300–2,500
                และช่องทางติดต่อไว้ใกล้หัวหน้า เหมือนกล่องสรุปหน้าเครื่องซักผ้า */}
            {s.slug === "lang-air" && (
              <dl className="card mt-6 divide-y divide-slate-100 text-[15px]">
                {([
                  ["ร้าน", `${site.name} (${site.legalName}) โดย${site.leadTech} เข้าล้างถึงบ้าน`],
                  ["พื้นที่", `${[...coverage].sort((a, b) => Number("all" in b) - Number("all" in a)).map((c) => c.amphoe).join(" ")} ไม่คิดค่าเดินทาง`],
                  ["ราคา", `ติดผนัง ${btu.washStd} BTU เครื่องละ ${p.wash.std} บาท (3 เครื่องขึ้นไป ${p.wash.stdBulk} บาท) · ${btu.washBig} BTU ${p.wash.big} บาท (2 เครื่องขึ้นไป ${p.wash.bigBulk} บาท) · ถอดล้าง 100% ${p.wash.premium} บาท (${p.wash.premiumNote})`],
                  ["ที่รวมในราคา", "ปูผ้าใบ 2 ชั้น ล้างคอยล์เย็น คอยล์ร้อน ใบพัดกรงกระรอก ฉีดน้ำยาฆ่าเชื้อ ตรวจแรงดันน้ำยาฟรี รับประกันน้ำหยด 30 วัน (ถอดล้าง 60 วัน) ออกใบกำกับภาษีได้"],
                  ["ติดต่อ", <>โทร {site.phone} · LINE {bookingLineId} · <a href={site.facebook} target="_blank" rel="noopener" className="font-semibold text-brand-700 hover:underline">เพจ Facebook งานแอร์</a></>],
                ] as [string, React.ReactNode][]).map(([k, v]) => (
                  <div key={String(k)} className="grid gap-1 px-4 py-3 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                    <dt className="font-bold text-ink">{k}</dt>
                    <dd className="leading-7 text-ink-soft">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {/* กล่องสรุปบริการร้านแอร์เชียงใหม่ (AEO Entity Summary) เชื่อมชื่อโปรเฟรชแคร์กับคีย์ "ร้านแอร์ เชียงใหม่" */}
            {s.slug === "khai-air" && (
              <dl className="card mt-6 divide-y divide-slate-100 text-[15px]">
                {([
                  ["ร้านแอร์", `${site.name} (${site.legalName}) โดย${site.leadTech} จำหน่ายแอร์ใหม่–มือสองพร้อมติดตั้งในเชียงใหม่`],
                  ["ราคาเริ่มต้น", `แอร์อินเวอร์เตอร์ใหม่พร้อมติดตั้งเริ่ม ${airPackageFrom} บาท · ค่าติดตั้งเฉพาะแรงพร้อมท่อไม่เกิน 4 เมตร เริ่ม ${p.install.small} บาท (${btu.installSmall} BTU) · แอร์มือสองตรวจสภาพแล้วแจ้งราคาตามรุ่น`],
                  ["การรับประกัน", "ซื้อเครื่องกับร้านรับประกันงานติดตั้ง 1 ปี (เครื่องลูกค้าเอง 6 เดือน) · แอร์มือสองรับประกันตัวเครื่อง 1 เดือน · ออกใบกำกับภาษีเต็มรูปในนามบริษัทได้"],
                  ["พื้นที่บริการ", `${[...coverage].sort((a, b) => Number("all" in b) - Number("all" in a)).map((c) => c.amphoe).join(" ")} ไม่คิดค่าเดินทาง`],
                  ["ติดต่อ / ดูรุ่น", <>โทร {site.phone} · LINE {bookingLineId} · <Link href="/price/air-install" className="font-semibold text-brand-700 hover:underline">ดูตารางราคาแอร์ใหม่พร้อมติดตั้งทุกรุ่น</Link></>],
                ] as [string, React.ReactNode][]).map(([k, v]) => (
                  <div key={String(k)} className="grid gap-1 px-4 py-3 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                    <dt className="font-bold text-ink">{k}</dt>
                    <dd className="leading-7 text-ink-soft">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {/* กล่องสรุปบริการล้างเครื่องซักผ้า (16 ต.ค. 2569)
                ผลค้นหา "ล้างเครื่องซักผ้า เชียงใหม่" มีกล่องสรุปจาก AI ของ Google ขึ้นบนสุด ลิสต์ร้านเป็นรายการ
                ชื่อร้าน · พื้นที่ · ราคา · เบอร์ แต่ไม่ลิสต์เรา (เราเป็นแค่ลิงก์อ้างอิง) และคลิกหน้านี้เป็น 0 ตั้งแต่ 4 ต.ค.
                จึงสรุปข้อเท็จจริงเป็นแบบเดียวกันไว้ใกล้หัวหน้า ให้ทั้งคนและ AI อ่านครบในที่เดียว
                ทุกบรรทัดดึงจากค่ากลาง (p, coverage, site) ห้ามพิมพ์ตัวเลขเอง และห้ามพาดพิงร้านอื่น */}
            {isWashingMachine && (
              <dl className="card mt-6 divide-y divide-slate-100 text-[15px]">
                {([
                  ["ร้าน", `${site.name} (${site.legalName}) ช่างเข้าล้างถึงบ้าน`],
                  ["พื้นที่", `${[...coverage].sort((a, b) => Number("all" in b) - Number("all" in a)).map((c) => c.amphoe).join(" ")} ไม่คิดค่าเดินทาง`],
                  ["ราคา", `ฝาบน ไม่เกิน 15 กก. ${p.washer.topLoad} บาท · 15.1–19 กก. ${p.washer.topLoadMid} บาท · มากกว่า 19 กก. ${p.washer.topLoadBig} บาท · ฝาหน้าเริ่ม ${p.washer.frontLoad} บาท`],
                  ["ที่รวมในราคา", "ถอดถังและชิ้นส่วนออกมาล้างทุกชิ้น ล้างท่อน้ำทิ้ง ประกอบกลับ และทดสอบให้ตรวจรับ ใช้เวลาราว 3 ชั่วโมงต่อเครื่อง รับประกันงาน 30 วัน"],
                  ["ติดต่อ", <>โทร {site.phone} · LINE {bookingLineId} · <a href={site.facebook2} target="_blank" rel="noopener" className="font-semibold text-brand-700 hover:underline">เพจ Facebook ล้างเครื่องซักผ้า</a></>],
                ] as [string, React.ReactNode][]).map(([k, v]) => (
                  <div key={String(k)} className="grid gap-1 px-4 py-3 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                    <dt className="font-bold text-ink">{k}</dt>
                    <dd className="leading-7 text-ink-soft">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {/* วันที่จริงจาก git ของไฟล์ข้อมูลบริการ ไม่ใช่วันที่ build — ให้ทั้งลูกค้าและ Google เห็นว่าราคายังดูแลอยู่ */}
            <p className="mt-1.5 text-xs text-ink-soft">
              ราคาและเงื่อนไขอัปเดตล่าสุด{" "}
              <time dateTime={lastmodIso(SRC.site)}>{thaiDate(lastmodIso(SRC.site))}</time>
            </p>
          </div>

          <div className="space-y-4">
            <div className="overflow-hidden rounded-3xl bg-slate-900 shadow-lift ring-1 ring-slate-200/80">
              <Image
                src={`/ad-covers/service-${s.slug}.webp`}
                alt={s.h1}
                width={1200}
                height={630}
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="aspect-[1200/630] w-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-card ring-1 ring-slate-200">
              {isWashingMachine && washerPhotoStage[hero.src] && (
                <span className="absolute z-10 m-3 rounded-full bg-emerald-700 px-3 py-1 text-xs font-bold text-white shadow">
                  {washerPhotoStage[hero.src]}
                </span>
              )}
              <Image
                src={hero.src}
                alt={hero.alt}
                width={900}
                height={600}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </section>
      </div>

      {/* หน้าแม่ล้างเครื่องซักผ้า: แยกทางไปหน้าลูกตามชนิดเครื่อง
          วางไว้ต้นหน้าเพราะสิ่งแรกที่ลูกค้ารู้คือเครื่องที่บ้านเป็นฝาบนหรือฝาหน้า
          ราคาและขอบเขตงานของสองชนิดนี้ต่างกันจริง จึงไม่ควรให้อ่านรวมกันทั้งหน้า */}
      {s.slug === "lang-washing-machine" && (
        <section className="section bg-brand-50/70">
          <div className="wrap max-w-4xl">
            <h2 className="h2">เครื่องที่บ้านคุณเป็นแบบใด</h2>
            <p className="lead mt-4">
              เครื่องฝาบนกับฝาหน้าสะสมคราบคนละจุดและถอดล้างคนละวิธี
              เลือกชนิดที่ตรงกับเครื่องของคุณเพื่อดูขั้นตอนและราคาของแบบนั้นโดยเฉพาะ
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {services
                .filter((x) => x.slug.startsWith("lang-washing-machine-"))
                .map((child) => (
                  <Link
                    key={child.slug}
                    href={`/service/${child.slug}`}
                    className="card group flex flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
                    data-cta={`washer-child-${child.slug}`}
                  >
                    <div className="overflow-hidden bg-slate-900">
                      <Image
                        src={`/ad-covers/service-${child.slug}.webp`}
                        alt={child.h1}
                        width={1200}
                        height={630}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold group-hover:text-brand-700">{child.name}เชียงใหม่</h3>
                      <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{child.short}</p>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                        ดูขั้นตอนและราคา
                        <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      )}

      {/* ตารางเทียบแบบการล้าง — เฉพาะหน้าล้างแอร์
          ตัวเลขทุกตัวดึงจาก p.wash และ btu ห้ามพิมพ์ซ้ำ (ตัวดักราคาใน scripts/check-prices.mjs จะจับได้) */}
      {s.slug === "lang-air" && (
        <section className="section">
          <div className="wrap max-w-4xl">
            <h2 className="h2">เลือกแบบการล้างให้ตรงกับเครื่องที่บ้านคุณ</h2>
            <p className="lead mt-4">
              ผมแบ่งงานล้างออกเป็นสามแบบตามขนาดเครื่องและสภาพที่พบหน้างาน
              หากคุณไม่แน่ใจว่าเครื่องของคุณควรใช้แบบใด ส่งภาพเครื่องมาทาง LINE ได้
              ผมประเมินให้ก่อนโดยไม่มีค่าใช้จ่าย
            </p>

            {/* มือถือ: แถวละการ์ด อ่านราคาได้ครบโดยไม่ต้องปัดข้าง */}
            <ul className="mt-8 space-y-4 sm:hidden">
              {langAirWashOptions.map((o) => (
                <li key={o.name} className="card p-5">
                  <h3 className="text-[15px] font-bold leading-7">{o.name}</h3>
                  <p className="mt-2 text-2xl font-extrabold text-brand-700">{o.price}</p>
                  <p className="text-xs leading-6 text-ink-soft">{o.note}</p>
                  <p className="mt-3 text-sm leading-7 text-ink-soft">{o.fit}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 hidden overflow-x-auto sm:block">
              <table className="w-full sm:min-w-[34rem] border-collapse text-left text-[15px]">
                <caption className="sr-only">เปรียบเทียบแบบการล้างแอร์สามแบบและราคา</caption>
                <thead>
                  <tr className="border-b-2 border-brand-200 bg-brand-50/60">
                    <th scope="col" className="p-3 font-bold">แบบการล้าง</th>
                    <th scope="col" className="p-3 font-bold">ราคา</th>
                    <th scope="col" className="p-3 font-bold">เหมาะกับเครื่องแบบใด</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 align-top">
                  {langAirWashOptions.map((o) => (
                    <tr key={o.name}>
                      <th scope="row" className="p-3 font-semibold">{o.name}</th>
                      <td className="p-3 font-bold text-brand-700">
                        {o.price}
                        <span className="block text-sm font-normal text-ink-soft">{o.note}</span>
                      </td>
                      <td className="p-3 font-normal text-ink-soft">{o.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-sm leading-7 text-ink-soft">
              ราคาทั้งสามแบบเป็นราคาที่ชำระจริง ไม่มีค่าเดินทางเพิ่มในพื้นที่บริการ
              และผมแจ้งราคาก่อนเริ่มงานทุกครั้ง หากพบรายการที่ต้องทำเพิ่มหน้างาน ผมจะแจ้งและขอความเห็นชอบก่อนดำเนินการ
            </p>

            <div className="card mt-8 overflow-hidden border-brand-200">
              <div className="border-b border-brand-100 bg-brand-50 px-5 py-4 sm:px-6">
                <h3 className="text-lg font-bold text-ink">แพ็กคู่ ล้างเครื่องซักผ้า + ล้างแอร์ 1 เครื่อง</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  ล้างแอร์และถอดล้างถังเครื่องซักผ้าพร้อมกันในนัดเดียว รับประกันงานช่างและน้ำหยด 30 วัน ไม่มีค่าเดินทางทั้ง {coverage.length} อำเภอ
                </p>
              </div>
              <ul className="divide-y divide-slate-100">
                <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                  <span className="text-[15px] text-ink-soft">ฝาบน + ล้างแอร์ 1 เครื่อง ({btu.washStd} BTU)</span>
                  <strong className="shrink-0 font-bold text-brand-700">{p.promo99.topLoadBundle} บาท</strong>
                </li>
                <li className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                  <span className="text-[15px] text-ink-soft">ฝาหน้า + ล้างแอร์ 1 เครื่อง ({btu.washStd} BTU)</span>
                  <strong className="shrink-0 font-bold text-brand-700">{p.promo99.frontLoadBundle} บาท</strong>
                </li>
              </ul>
              <div className="flex flex-wrap gap-4 border-t border-slate-100 px-5 py-4 text-sm sm:px-6">
                <Link href="/price/washing-machine" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline">
                  ดูราคาล้างเครื่องซักผ้าและแพ็กคู่
                  <IconChevron className="h-4 w-4" />
                </Link>
                <Link href="/service/lang-washing-machine" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline">
                  รายละเอียดล้างเครื่องซักผ้า
                  <IconChevron className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* คลิปหน้างานของบริการนี้ — หน้าอื่นไม่มีชุดเดียวกัน จึงเป็นเนื้อหาเฉพาะของหน้านี้ */}
      {serviceReels.length > 0 && (
        <section className="section bg-sand">
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(videoSchema(serviceReels))} />
          <div className="wrap">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">คลิปจากหน้างาน</p>
              <h2 className="h2 mt-4">ดูขั้นตอน{s.name}จากงานจริงในเชียงใหม่</h2>
              <p className="lead mt-3">
                {s.slug === "lang-air"
                  ? "ตั้งแต่การฉีดล้างคอยล์ไปจนถึงชิ้นส่วนที่ถอดลงมาล้างแยกในแบบถอดล้างทั้งชุด"
                  : s.slug === "tid-tang-air"
                    ? "ตั้งแต่เจาะยึดขาแขวน เดินท่อในรางครอบ ไปจนถึงงานติดตั้งบนที่สูงและแอร์ฝังฝ้า"
                    : s.slug === "som-air"
                      ? "การตรวจหาสาเหตุหน้างาน ตั้งแต่อาการไฟกระพริบไปจนถึงการตรวจแผงวงจร"
                      : s.slug === "lang-air-khwaen-cassette"
                        ? "งานล้างแอร์แขวนในร้านและสำนักงาน ตั้งแต่คลุมพื้นที่จนประกอบกลับ"
                        : "ตั้งแต่ตอนถอดถังออกจากเครื่อง ไปจนถึงสภาพชิ้นส่วนที่ล้างเสร็จแล้ว"}
              </p>
            </div>
            <ul className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {serviceReels.map((reel, i) => (
                <ReelCard key={reel.id} id={reel.id} title={reel.title} eager={i === 0} />
              ))}
            </ul>
            <div className="mt-8 text-center">
              <Link href="/videos" className="btn-ghost" data-cta={`${s.slug}-videos`}>
                ดูคลิปงานอื่นทั้งหมด
                <IconChevron className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* สิ่งที่ได้รับ */}
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2">ขอบเขตงานที่ครอบคลุม</h2>
            <div className="mt-6">
              <CheckList items={s.bullets} />
            </div>
          </div>

          <div className="card bg-sand p-6 sm:p-8">
            <h2 className="text-xl font-bold">ราคา{s.name}เชียงใหม่</h2>
            <p className="mt-2 text-sm text-ink-soft">
              ราคานี้คือราคาที่ชำระจริง ไม่มีค่าเดินทางเพิ่มในเขตพื้นที่ให้บริการ
            </p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="text-5xl font-extrabold text-brand-700">
                {s.priceFrom.toLocaleString("th-TH")}
              </span>
              <span className="text-base text-ink-soft">บาท เริ่มต้น</span>
            </p>
            <Link
              href={s.slug === "som-air" ? "/price/repair" : "/price"}
              className="btn-ghost mt-6 w-full"
              data-cta="service-price"
            >
              {s.slug === "som-air" ? "ดูราคาซ่อมแอร์แยกตามอาการ" : "ดูตารางราคาละเอียดทุกรายการ"}
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {s.slug === "tid-tang-air" && (
        <section className="section bg-sand">
          <div className="wrap max-w-4xl">
            <h2 className="h2">ราคาติดตั้งแอร์เชียงใหม่ตามขนาดเครื่อง</h2>
            <p className="lead mt-3">
              รับติดตั้งทั้งเครื่องที่ซื้อกับผม และเครื่องใหม่ที่คุณซื้อจาก Shopee, Lazada
              หรือร้านอื่น โดยสำรวจตำแหน่งและแจ้งค่าอุปกรณ์ส่วนเกินก่อนเริ่มงาน
            </p>
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="grid grid-cols-2 border-b border-slate-200 bg-brand-50 px-5 py-4 font-bold">
                <span>ขนาดเครื่อง</span><span>ค่าติดตั้งเริ่มต้น</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100 px-5 py-4">
                <span>{btu.installSmall} BTU</span><strong>{p.install.small} บาท</strong>
              </div>
              <div className="grid grid-cols-2 px-5 py-4">
                <span>{btu.installLarge} BTU</span><strong>{p.install.large} บาท</strong>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              ทุกงานมีการแวคคั่มระบบ ทดสอบความเย็น ตรวจรอยรั่ว และรับประกันงานติดตั้ง
              6 เดือนสำหรับเครื่องที่ลูกค้ามีเอง หรือ 1 ปีเมื่อซื้อเครื่องกับผม
            </p>

            {/* รายการที่รวมในค่าติดตั้ง (29 ก.ย. 2569) ใช้เฉพาะข้อที่ร้านประกาศไว้แล้ว ห้ามเติมรายการที่ไม่ได้รวมจริง */}
            <div className="card mt-6 p-6">
              <h3 className="text-lg font-bold">รวมอยู่ในค่าติดตั้งแล้ว</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "ขาแขวนคอยล์ร้อน",
                  "ท่อน้ำยาหุ้มฉนวน ยาวไม่เกิน 4 เมตร",
                  "รางครอบท่อ",
                  "แวคคั่มไล่อากาศและความชื้นออกจากระบบ",
                  "ตั้งระดับเครื่องให้น้ำไหลลงท่อทิ้งได้สะดวก",
                  "ทดสอบความเย็นและตรวจรอยรั่วก่อนส่งมอบ",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-[15px] leading-7 text-ink-soft">
                    <IconCheck className="mt-1 h-5 w-5 shrink-0 text-mint" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-7 text-ink-soft">
                หากหน้างานต้องใช้ท่อยาวกว่า 4 เมตรหรืออุปกรณ์เพิ่มเติม ผมสำรวจและแจ้งราคาส่วนเกินให้ทราบก่อนเริ่มงาน
              </p>
            </div>

            <h3 className="mt-8 text-lg font-bold">ตัวอย่างค่าติดตั้งแอร์ตามจำนวนห้อง</h3>
            <p className="mt-2 text-[15px] leading-7 text-ink-soft">
              คิดตามขนาดเครื่องทีละจุด ยอดด้านล่างเป็นค่าติดตั้งอย่างเดียว ยังไม่รวมค่าเครื่อง
              และคิดที่ท่อไม่เกิน 4 เมตรต่อจุด
            </p>
            <ul className="mt-4 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {installExamples.map((x) => (
                <li key={x.label} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <span>
                    <span className="block font-semibold">{x.label}</span>
                    <span className="block text-sm leading-6 text-ink-soft">{x.detail}</span>
                  </span>
                  <strong className="shrink-0 text-lg text-brand-700">{baht(x.total)} บาท</strong>
                </li>
              ))}
            </ul>

            {/* แอร์แขวน/ฝังฝ้า (2 ต.ค. 2569) คู่แข่งอันดับ 1 แยกหัวข้อนี้ไว้ ร้านรับงานนี้จริง (คลิปติดตั้งแอร์ฝังฝ้าด้านบน)
                แต่ยังไม่มีราคาประกาศ จึงเขียนเป็นประเมินหน้างาน ห้ามใส่ตัวเลขจนกว่าเจ้าของให้ราคา */}
            <div className="card mt-6 p-6">
              <h3 className="text-lg font-bold">ติดตั้งแอร์แขวนและแอร์ 4 ทิศทาง สำหรับร้านและสำนักงาน</h3>
              <p className="mt-3 text-[15px] leading-7 text-ink-soft">
                แอร์แขวนใต้ฝ้าและแอร์ฝังฝ้าต้องดูโครงฝ้า แนวท่อน้ำทิ้ง และตำแหน่งปั๊มน้ำทิ้งก่อนติดตั้ง
                ผมจึงสำรวจหน้างานและแจ้งราคาที่แน่นอนก่อนเริ่มงาน
                ออกใบกำกับภาษีเต็มรูปในนามบริษัทได้สำหรับกิจการที่ต้องใช้เอกสารเบิกจ่าย
              </p>
            </div>

            {/* สามทางเข้าของงานติดตั้ง หน้านี้เป็นหน้าแม่ของกลุ่มคำติดตั้ง จึงต้องเป็นจุดแยกทางเอง
                ไม่ปล่อยให้หน้าแรกเป็นคนแยกทาง (เหตุผลดูที่ installReelIds ด้านบน) */}
            <h3 className="mt-8 text-lg font-bold">งานติดตั้งของคุณเป็นแบบไหน</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Link href="/customer/sue-air-online" className="card group flex flex-col p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift" data-cta="install-online">
                <span className="font-bold group-hover:text-brand-700">ซื้อเครื่องจาก Shopee Lazada TikTok มาเอง</span>
                <span className="mt-2 flex-1 text-sm leading-7 text-ink-soft">แจ้งรุ่นและวันของถึง ผมจองคิวให้ตรงวัน ค่าติดตั้งอัตราเดียวกัน</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">ดูเงื่อนไข<IconChevron className="h-4 w-4" /></span>
              </Link>
              <Link href="/customer/ban-mai" className="card group flex flex-col p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift" data-cta="install-ban-mai">
                <span className="font-bold group-hover:text-brand-700">บ้านใหม่ ติดหลายห้องพร้อมกัน</span>
                <span className="mt-2 flex-1 text-sm leading-7 text-ink-soft">สำรวจทั้งหลังในนัดเดียว วางแนวท่อและตำแหน่งคอยล์ร้อนก่อนย้ายเข้า</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">ดูรายละเอียด<IconChevron className="h-4 w-4" /></span>
              </Link>
              <Link href="/service/khai-air" className="card group flex flex-col p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift" data-cta="install-khai-air">
                <span className="font-bold group-hover:text-brand-700">ยังไม่มีเครื่อง ซื้อพร้อมติดตั้ง</span>
                <span className="mt-2 flex-1 text-sm leading-7 text-ink-soft">เครื่องใหม่และมือสองสภาพดี รับเทิร์นเครื่องเก่า ประกันงานติดตั้ง 1 ปี</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">ดูตัวเลือก<IconChevron className="h-4 w-4" /></span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ราคาย้าย/ถอด และทางแยกตามสถานการณ์ (2 ต.ค. 2569) หน้าย้ายแอร์เดิมมีแค่ราคาในการ์ดด้านข้าง
          คำ "ถอดแอร์" คู่แข่งรวมไว้ในหน้าเดียวกับย้ายแอร์ จึงใส่ไว้ในหัวข้อตรงนี้ */}
      {s.slug === "yai-air" && (
        <section className="section bg-sand">
          <div className="wrap max-w-4xl">
            <h2 className="h2">ราคาย้ายแอร์และถอดแอร์เชียงใหม่</h2>
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="grid grid-cols-2 border-b border-slate-200 bg-brand-50 px-5 py-4 font-bold">
                <span>งาน</span><span>ค่าบริการต่อเครื่อง</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100 px-5 py-4">
                <span>ถอดและติดตั้งที่ใหม่</span><strong>{p.install.relocate} บาท</strong>
              </div>
              <div className="grid grid-cols-2 px-5 py-4">
                <span>ถอดอย่างเดียว พร้อมอุดรูผนัง</span><strong>{p.install.removeOnly} บาท</strong>
              </div>
            </div>
            <div className="card mt-6 p-6">
              <h3 className="text-lg font-bold">รวมอยู่ในค่าย้ายแอร์แล้ว</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "เก็บน้ำยากลับเข้าคอยล์ร้อนก่อนถอด",
                  "ถอดคอยล์เย็นและคอยล์ร้อน",
                  "อุดรูผนังจุดเดิมให้เรียบร้อย",
                  "ติดตั้งที่ใหม่ด้วยอุปกรณ์ระยะมาตรฐาน",
                  "แวคคั่มระบบก่อนปล่อยน้ำยา",
                  "ทดสอบความเย็นและตรวจรอยรั่วก่อนส่งมอบ",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2.5 text-[15px] leading-7 text-ink-soft">
                    <IconCheck className="mt-1 h-5 w-5 shrink-0 text-mint" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-7 text-ink-soft">
                หากท่อเดิมชำรุดหรือจุดติดตั้งใหม่ต้องใช้ท่อยาวกว่าเดิม ผมแจ้งค่าอุปกรณ์เพิ่มเติมให้ทราบก่อนเริ่มงาน
              </p>
            </div>

            <h3 className="mt-8 text-lg font-bold">งานย้ายแอร์ของคุณเป็นแบบไหน</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {[
                { t: "ย้ายออกจากห้องเช่าหรือคอนโด", d: `ถอดอย่างเดียวพร้อมอุดรูผนัง ${p.install.removeOnly} บาท ส่งคืนห้องได้เรียบร้อย`, href: "/customer/condo", cta: "งานในคอนโด" },
                { t: "ย้ายบ้าน หรือย้ายตำแหน่งในบ้าน", d: `ถอดและติดตั้งที่ใหม่ ${p.install.relocate} บาท หลายเครื่องแจ้งจำนวนมาได้ ผมสรุปยอดรวมให้ก่อนนัด`, href: "/contact", cta: "แจ้งจำนวนเครื่อง" },
                { t: "ย้ายพร้อมล้างในรอบเดียว", d: "ตอนถอดเครื่องลงมาเป็นจังหวะที่ล้างได้ทั่วถึงที่สุด", href: "/service/lang-air", cta: "ราคาล้างแอร์" },
              ].map((x) => (
                <Link key={x.t} href={x.href} className="card group flex flex-col p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift" data-cta={`yai-air-${x.href.split("/").pop()}`}>
                  <span className="font-bold group-hover:text-brand-700">{x.t}</span>
                  <span className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{x.d}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">{x.cta}<IconChevron className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ร้านแอร์ที่ดูแลต่อหลังการขาย (2 ต.ค. 2569) คู่แข่งที่ติดอันดับ 1 คำ "ร้านแอร์ เชียงใหม่" เป็นหน้าแคตตาล็อกสินค้า
          จุดที่ร้านเรามีจริงคือบริการล้าง ซ่อม ย้าย ครบในที่เดียว ราคาทุกตัวดึงจาก p */}
      {s.slug === "khai-air" && (
        <section className="section bg-sand">
          <div className="wrap max-w-4xl">
            <h2 className="h2">ซื้อแอร์กับร้านแล้ว ล้าง ซ่อม ย้าย ได้ที่เดียว</h2>
            <p className="lead mt-3">
              เมื่อถึงรอบล้าง เครื่องมีอาการ หรือต้องย้ายบ้าน
              ติดต่อช่องทางเดิมได้เลย ไม่ต้องหาช่างใหม่
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                { t: "ล้างแอร์ตามรอบ", d: `${btu.washStd} BTU เครื่องละ ${p.wash.std} บาท ตั้งแต่ 3 เครื่องขึ้นไป เครื่องละ ${p.wash.stdBulk} บาท`, href: "/service/lang-air" },
                { t: "ซ่อมเมื่อมีอาการ", d: `ค่าตรวจเช็ค ${p.repair.diagnostic} บาท หักคืนเมื่อซ่อม`, href: "/service/som-air" },
                { t: "ย้ายเมื่อย้ายบ้าน", d: `ถอดและติดตั้งที่ใหม่ ${p.install.relocate} บาท`, href: "/service/yai-air" },
              ].map((x) => (
                <Link key={x.href} href={x.href} className="card group flex flex-col p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift" data-cta={`khai-air-${x.href.split("/").pop()}`}>
                  <span className="font-bold group-hover:text-brand-700">{x.t}</span>
                  <span className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{x.d}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">ดูรายละเอียด<IconChevron className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ราคากลางแอร์ (29 ก.ย. 2569) เฉพาะหน้าร้านแอร์ ดู lib/market-prices.ts */}
      {/* หน้าติดตั้งด้วย (29 ก.ย. 2569) ลูกค้าที่หาข้อมูลติดตั้งส่วนใหญ่ยังไม่ได้ซื้อเครื่อง */}
      {(s.slug === "khai-air" || s.slug === "tid-tang-air") && (
        <MarketPrices image={MARKET_IMAGE} shopLink={s.slug === "tid-tang-air"} />
      )}

      {s.slug === "som-air" && (
        <section className="section bg-sand">
          <div className="wrap">
            <h2 className="h2">คู่มือซ่อมแอร์อินเวอร์เตอร์และ Error Code แยกยี่ห้อ</h2>
            <p className="lead mt-3 max-w-3xl">
              เลือกประเภทเครื่องหรือยี่ห้อเพื่อดูข้อมูลที่ควรเตรียมก่อนเรียกช่าง การส่งรหัสพร้อมรุ่นเต็มช่วยให้ผมเตรียมอะไหล่มาตรงรุ่นและตรวจได้เร็วขึ้น
              ถ้าว่างเฉพาะช่วงเย็นหรือวันอาทิตย์ ดูรายละเอียดการนัดนอกเวลาทำการได้ที่
              <Link href="/duan" className="ml-1 font-semibold text-brand-700 hover:underline">
                หน้าเรียกช่างด่วน
              </Link>
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repairGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={`/repair/${guide.slug}`} className="card group flex h-full items-center justify-between gap-4 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift">
                    <span className="font-semibold leading-7">{guide.brand ? `Error Code ${guide.brand}` : "ซ่อมแอร์อินเวอร์เตอร์เชียงใหม่"}</span>
                    <IconChevron className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {s.slug === "lang-washing-machine" && (
        <section className="section bg-sand">
          <div className="wrap max-w-4xl">
            <h2 className="h2">ราคาช่างล้างเครื่องซักผ้าถึงบ้าน</h2>
            <p className="lead mt-3">
              เป็นการถอดถังและชิ้นส่วนออกมาล้าง ไม่ใช่การใส่น้ำยาลงเครื่องแล้วปั่น
              ใช้เวลาประมาณ 3 ชั่วโมงต่อเครื่อง และรับประกันงาน 30 วัน
            </p>
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="grid grid-cols-2 border-b border-slate-200 bg-brand-50 px-5 py-4 font-bold">
                <span>ประเภทและความจุ</span><span>ราคาเริ่มต้น</span>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100 px-5 py-4">
                <span>ฝาบน ไม่เกิน 15 กก.</span><strong>999 บาท</strong>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100 px-5 py-4">
                <span>ฝาบน 15.1–19 กก.</span><strong>1,200 บาท</strong>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100 px-5 py-4">
                <span>ฝาบน มากกว่า 19 กก.</span><strong>{p.washer.topLoadBig} บาท</strong>
              </div>
              <div className="grid grid-cols-2 px-5 py-4">
                <span>เครื่องฝาหน้า</span><strong>เริ่ม 1,299 บาท</strong>
              </div>
            </div>
            <div className="card mt-6 overflow-hidden border-brand-200 bg-white">
              <div className="border-b border-brand-100 bg-brand-50 px-5 py-3.5">
                <h3 className="text-base font-bold text-ink">แพ็กคู่ ล้างเครื่องซักผ้า + ล้างแอร์ 1 เครื่อง</h3>
                <p className="mt-1 text-xs text-ink-soft">
                  ทำพร้อมกันในนัดเดียว รับประกันงานช่างและน้ำหยด 30 วัน ไม่มีค่าเดินทางทั้ง {coverage.length} อำเภอ
                </p>
              </div>
              <div className="grid grid-cols-2 border-b border-slate-100 px-5 py-3.5">
                <span>ฝาบน + แอร์ 1 เครื่อง ({btu.washStd} BTU)</span><strong>{p.promo99.topLoadBundle} บาท</strong>
              </div>
              <div className="grid grid-cols-2 px-5 py-3.5">
                <span>ฝาหน้า + แอร์ 1 เครื่อง ({btu.washStd} BTU)</span><strong>{p.promo99.frontLoadBundle} บาท</strong>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href={site.lineUrl2} target="_blank" rel="noopener" className="btn-line px-6 py-3.5" data-cta="washer-price-line">
                <IconLine className="h-5 w-5" />
                ส่งรูปเครื่องทาง LINE {site.lineId2}
              </a>
              <Link href="/price/washing-machine" className="btn-ghost">
                ดูตารางราคาล้างเครื่องซักผ้าทั้งหมด
                <IconChevron className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ขั้นตอน */}
      <section className="section bg-sand">
        <div className="wrap max-w-3xl">
          <h2 className="h2">ขั้นตอนการทำงาน</h2>
          <p className="lead mt-3">
            ขั้นตอนการทำงานที่ผมใช้กับทุกงาน
          </p>
          <div className="mt-9">
            <Steps steps={s.steps} />
          </div>
        </div>
      </section>

      {s.slug === "lang-air" && (
        <section className="section bg-brand-50/70">
          <div className="wrap max-w-4xl">
            {/* ส่วน "ล้างแอร์ใกล้บ้านคุณ" (25 พ.ย. 2569) — วางหลังราคา/แพ็กเกจและขั้นตอนเพื่อให้คนเปิดมือถือเห็นราคาก่อน
                GSC: คำกลุ่ม "ล้างแอร์ใกล้ฉัน" อันดับตก 4.6 → 9.5 ตั้งแต่ 6 พ.ย. และทั้งกลุ่มไปลงหน้าแรกหน้าเดียว
                หน้านี้ไม่ติดคำกลุ่มนี้เลย จึงสรุป ร้าน·พื้นที่·ราคา·เวลา·ติดต่อ และลิงก์ทุกตำบลไว้ในหน้าล้างแอร์โดยตรง
                ทุกค่าดึงจาก p / coverage / site ห้ามพิมพ์ตัวเลขหรือชื่ออำเภอเอง และห้ามแสดงระยะทาง */}
            <h2 className="h2">ล้างแอร์ใกล้บ้านคุณในเชียงใหม่ ช่างเข้าล้างถึงบ้าน</h2>
            <p className="lead mt-4">
              หากคุณกำลังหาร้านล้างแอร์ใกล้บ้าน ตรวจสอบชื่อตำบลของคุณในรายการด้านล่างได้เลย
              ทุกตำบลในรายการคิดราคาเดียวกันและไม่มีค่าเดินทาง ส่งตำแหน่งมาทาง LINE แล้วผมแจ้งวันและเวลาที่ว่างให้ทราบ
            </p>
            <dl className="card mt-7 divide-y divide-slate-100 text-[15px]">
              {([
                ["ร้าน", `${site.name} (${site.legalName}) ช่างเข้าล้างถึงบ้าน`],
                ["พื้นที่", `${coverage.length} อำเภอ ${coverageTotal} ตำบล: ${[...coverage].sort((a, b) => Number("all" in b) - Number("all" in a)).map((c) => c.amphoe).join(" ")} ไม่คิดค่าเดินทาง`],
                ["ราคา", `ล้างมาตรฐาน ${p.wash.std} บาท · 3 เครื่องขึ้นไป เครื่องละ ${p.wash.stdBulk} บาท · ถอดล้างทุกชิ้น ${p.wash.premium} บาท`],
                ["เวลาทำการ", `${site.daysLabel} ${site.hours} · ${site.sundayShort}`],
                ["ติดต่อ", `โทร ${site.phone} · LINE ${site.lineId}`],
              ] as [string, string][]).map(([k, v]) => (
                <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                  <dt className="font-bold text-ink">{k}</dt>
                  <dd className="leading-7 text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 text-lg font-bold">ตำบลที่ผมรับล้างแอร์ถึงบ้าน</h3>
            <div className="mt-4 space-y-5">
              {[...coverage].sort((a, b) => Number("all" in b) - Number("all" in a)).map((c) => (
                <div key={c.amphoe}>
                  <p className="text-sm font-bold text-ink">ล้างแอร์{c.amphoe.replace("อ.", "")}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {c.tambons.map((t) => {
                      const page = areaForTambon(t, c.amphoe);
                      const cls = "inline-block rounded-full border border-brand-100 bg-white px-3 py-1 text-sm font-medium text-brand-800";
                      return (
                        <li key={t}>
                          {page ? (
                            <Link href={`/area/${page.slug}`} className={`${cls} hover:border-brand-300 hover:bg-brand-100`}>{t}</Link>
                          ) : (
                            <span className={cls}>{t}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <a
              href={site.lineUrl}
              target="_blank"
              rel="noopener"
              className="btn-line mt-7 px-6 py-3.5"
              data-cta="near-me-line"
            >
              <IconLine className="h-5 w-5" />
              ส่งตำแหน่งทาง LINE {site.lineId}
            </a>

            {/* ทางแยกตามประเภทที่พัก (29 ก.ย. 2569) GSC ชี้ว่าคำ "ล้างแอร์คอนโด" ไปติดที่หน้าแรกแทนหน้าคอนโด
                เพราะหน้าคอนโดแทบไม่มีลิงก์ภายในชี้เข้า จึงต้องลิงก์จากหน้าแม่ของกลุ่มคำล้างแอร์ */}
            <h3 className="mt-10 text-lg font-bold">ล้างแอร์ตามประเภทที่พัก</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { href: "/customer/condo", t: "ล้างแอร์คอนโดเชียงใหม่", d: "ห้องไม่มีระเบียงก็ล้างได้ ประสานนิติบุคคลให้" },
                { href: "/customer/ho-phak", t: "ล้างแอร์หอพักและห้องเช่า", d: "ล้างทั้งตึก แบ่งทำเป็นชั้นตามที่ผู้เช่าสะดวก" },
                { href: "/customer/ran-ahan", t: "ล้างแอร์ร้านอาหารและคาเฟ่", d: "นัดก่อนเปิดร้านหรือหลังปิดร้านได้" },
                { href: "/customer/office", t: "ล้างแอร์สำนักงาน", d: "ออกใบกำกับภาษีเต็มรูปในนามบริษัท" },
                { href: "/service/lang-air-khwaen-cassette", t: "ล้างแอร์แขวนและ 4 ทิศทาง", d: `แขวนเริ่ม ${p.wash.suspended} บาท ทำทุกขั้นตอนอย่างละเอียด` },
              ].map((x) => (
                <Link key={x.href} href={x.href} className="card group flex flex-col p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift" data-cta={`lang-air-seg-${x.href.split("/").pop()}`}>
                  <span className="font-bold group-hover:text-brand-700">{x.t}</span>
                  <span className="mt-1.5 text-sm leading-6 text-ink-soft">{x.d}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* รายงานงานจริงจากโพสต์เพจ (24 ก.ย. 2569) ทุกบริการที่มีเคสวันจริง เรียงวันที่ใหม่สุดก่อน
          แต่ละเคส = หนึ่งโพสต์ = เครื่องเดียวกันตลอด มีวันที่และพื้นที่จริงจากโพสต์ */}
      {(() => {
        const base = s.slug.startsWith("lang-washing-machine") ? "lang-washing-machine" : s.slug;
        /**
         * หน้าฝาบน/ฝาหน้าโชว์เฉพาะเคสของชนิดเครื่องนั้น (แก้ 24 ก.ย. 2569)
         *
         * เดิมสามหน้าของกลุ่มเครื่องซักผ้าโชว์เคสชุดเดียวกันทั้งหมด เนื้อหาจึงทับกันเอง
         * Search Console บอกว่าคำ "ล้างเครื่องซักผ้าฝาบน" ถูกส่งไปที่บทความเทียบ (อันดับ 21)
         * แทนที่จะเป็นหน้าบริการฝาบนที่ทำไว้ตรง ๆ ซึ่งเป็นอาการของการแย่งคำกันเอง
         * แยกเคสตามชนิดเครื่องจึงทำให้แต่ละหน้ามีหลักฐานเฉพาะของตัวเอง
         */
        const only = s.slug.endsWith("fa-bon") ? "ฝาบน" : s.slug.endsWith("fa-na") ? "ฝาหน้า" : null;
        const jobs = workCases
          .filter((c) => c.serviceSlug === base && c.date && (!only || c.equipment.includes(only)))
          .sort((a, b) => b.date!.localeCompare(a.date!))
          .slice(0, 6);
        return jobs.length > 0 ? (
          <section className="section bg-sand">
            <div className="wrap">
              <p className="eyebrow">งานล่าสุดจากหน้างานจริง</p>
              <h2 className="h2 mt-4">งาน{s.name}ล่าสุดในเชียงใหม่</h2>
              <p className="lead mt-3 max-w-2xl">สภาพเครื่องตอนผมไปถึง ขั้นตอนที่ทำ และผลหลังทำเสร็จ จากงานจริงในเชียงใหม่</p>
              <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {jobs.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/case-study/${c.slug}`} className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift">
                      <Image src={c.images[1]?.src ?? c.images[0].src} alt={c.images[1]?.alt ?? c.images[0].alt} width={720} height={540} loading="lazy" sizes="(max-width: 640px) 100vw, 33vw" className="aspect-[4/3] w-full object-cover" />
                      <div className="flex flex-1 flex-col p-5">
                        <span className="text-xs font-bold text-brand-600">{c.recorded}{c.area !== "เชียงใหม่" ? ` · ${c.area}` : ""}</span>
                        <h3 className="mt-2 font-bold leading-7 group-hover:text-brand-700">{c.title}</h3>
                        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">อ่านรายงาน<IconChevron className="h-4 w-4" /></span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/case-study" className="btn-ghost">ดูรีวิวงานจริงทั้งหมด<IconChevron className="h-4 w-4" /></Link>
              </div>
            </div>
          </section>
        ) : null;
      })()}

      {/* เทียบก่อน-หลัง เฉพาะบริการที่มีชุดภาพจับคู่ยืนยันแล้ว */}
      {serviceCases.length > 0 && (
        <CaseStudies
          items={serviceCases}
          title={`งาน${s.name}ที่ผมทำมา`}
          lead="สภาพเครื่องตอนผมถอดออกมา และสภาพหลังประกอบกลับ"
        />
      )}

      {/* ภาพงานจริงเฉพาะบริการนี้ */}
      {photos && photos.length > 1 && (
        <section className="section">
          <div className="wrap">
            <h2 className="h2">ภาพงาน{s.name}</h2>
            <p className="lead mt-3 max-w-2xl">
              คราบที่เกาะอยู่ในเครื่องส่วนใหญ่อยู่ในจุดที่มองไม่เห็นจนกว่าจะถอดชิ้นส่วนออกมา
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {photos.slice(1).map((g) => {
                const stage = isWashingMachine ? washerPhotoStage[g.src] : undefined;
                const stageColor = stage === "หลังล้างสะอาด"
                  ? "bg-emerald-700"
                  : stage === "ก่อนล้าง"
                    ? "bg-amber-700"
                    : "bg-brand-700";

                return (
                <figure key={g.src} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                  {stage && (
                    <span className={`absolute z-10 m-3 rounded-full px-3 py-1 text-xs font-bold text-white shadow ${stageColor}`}>
                      {stage}
                    </span>
                  )}
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={768}
                    height={1024}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* พื้นที่ */}
      <section className="section">
        <div className="wrap">
          <h2 className="h2">
            <IconPin className="mr-2 inline h-6 w-6 text-brand-500" />
            พื้นที่ที่รับงาน{s.name}
          </h2>
          <p className="lead mt-3 max-w-2xl">
            ผมรับงาน{s.name}ทั่วเชียงใหม่ เลือกพื้นที่ของคุณเพื่อดูรายละเอียดและระยะเวลาเข้าหน้างาน
          </p>
          {(s.slug === "som-air" || s.slug === "tid-tang-air" || s.slug === "yai-air" || s.slug.startsWith("lang-washing-machine")) && (
            <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
              <p className="text-sm font-bold text-ink">
                พื้นที่หลัก {districtHubs.length} อำเภอ (ไม่มีค่าเดินทางเพิ่ม)
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {districtHubs.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/area/${d.slug}`}
                      className="inline-block rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-800 hover:border-brand-400 hover:bg-brand-100"
                    >
                      {s.name}{d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/area/${a.slug}`}
                  className="card group flex h-full items-center gap-3 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <IconPin className="h-5 w-5 shrink-0 text-brand-500" />
                  <span className="text-sm font-semibold group-hover:text-brand-700">
                    {s.name}{a.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="section bg-sand">
          <div className="wrap">
            <h2 className="h2">อ่านเพิ่มเติมก่อนตัดสินใจเรื่อง{s.name}</h2>
            <p className="lead mt-3 max-w-2xl">
              อาการหลายอย่างตรวจเองได้ก่อนเรียกช่าง อ่านวิธีตรวจเบื้องต้นได้ครับ
            </p>
            <div className="grid-auto-cards mt-8">
              {guides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/blog/${g.slug}`}
                  className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className="overflow-hidden bg-slate-900">
                    <Image
                      src={`/blog-covers/${g.slug}.webp`}
                      alt={g.h1}
                      width={1200}
                      height={630}
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-semibold text-brand-600">{g.category}</span>
                    <h3 className="mt-2 font-bold leading-8 group-hover:text-brand-700">{g.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{g.excerpt}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700">
                      อ่านบทความ
                      <IconChevron className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {reviews.length > 0 && (
        <section className="section bg-sand">
          <div className="wrap max-w-4xl">
            <h2 className="h2">ความเห็นจากลูกค้าจริงในเชียงใหม่</h2>
            <p className="lead mt-3">
              เสียงตอบรับจากลูกค้าที่เรียกใช้บริการกับ{site.name} ({site.leadTech})
            </p>
            <div className={`mt-8 grid gap-5 ${reviews.length > 1 ? "sm:grid-cols-2" : "max-w-2xl"}`}>
              {reviews.map((r) => (
                <ReviewCard key={r.name} {...r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqList items={s.faqs} title={`คำถามที่พบบ่อยเรื่อง${s.name}`} />

      {/* บริการอื่น */}
      <section className="section">
        <div className="wrap">
          <h2 className="h2">บริการอื่นที่เกี่ยวข้อง</h2>
          <div className="grid-auto-cards mt-8">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/service/${o.slug}`}
                className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="overflow-hidden bg-slate-900">
                  <Image
                    src={`/ad-covers/service-${o.slug}.webp`}
                    alt={o.h1}
                    width={1200}
                    height={630}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-bold group-hover:text-brand-700">{o.navLabel ?? `${o.name}เชียงใหม่`}</h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{o.short}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700">
                    อ่านต่อ
                    <IconChevron className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`ต้องการช่าง${s.name}ในเชียงใหม่?`}
        subtitle="แจ้งอาการหรือจำนวนเครื่องเข้ามา ผมประเมินราคาให้ทันทีโดยไม่คิดค่าใช้จ่าย"
        lineUrl={bookingLineUrl}
        lineId={bookingLineId}
      />
    </>
  );
}
