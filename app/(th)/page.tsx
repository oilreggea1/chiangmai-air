import type { Metadata } from "next";
import { PriceCalculator } from "@/components/PriceCalculator";
import { calcRows } from "@/lib/calc-rows";
import Link from "next/link";
import { condoDirectory } from "@/lib/condo-directory";
import Image from "next/image";
import { site, services, areas, reviews, faqs, edges, heroPhotos, homeTearDown, p, btu, coverage as districtCoverage } from "@/lib/site";
import { articles } from "@/content/articles";
import { faqSchema, jsonLd } from "@/lib/schema";
import { thaiDate } from "@/lib/lastmod";
import {
  serviceIcons, IconPhone, IconLine, IconCheck, IconPin, IconChevron, IconClock, IconShield, } from "@/components/Icons";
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

export const metadata: Metadata = {
  // 19 ธ.ค. 2569 (3-AI SEO Council, GSC 10,192 imp / CTR 2.0%): หน้าแรกถือคีย์ "ช่างแอร์เชียงใหม่" คำเดียว
  // ไม่ขึ้นต้นด้วย "ล้างแอร์เริ่ม…" แล้ว เพื่อไม่แย่งคีย์ "ล้างแอร์เชียงใหม่" กับ /service/lang-air (de-cannibalization)
  title: { absolute: `ช่างแอร์เชียงใหม่ ล้างแอร์ ${p.wash.std}.- ประกัน 30 วัน ถึงบ้านด่วน` },
  description: `ล้างแอร์ ${p.wash.std}.- (3 เครื่อง เครื่องละ ${p.wash.stdBulk}.-) ซ่อม ติดตั้ง ประกัน 30 วัน ครบ ${districtCoverage.length} อำเภอเชียงใหม่ ไม่มีค่าเดินทาง ทัก LINE ${site.lineId} นัดช่างวันนี้`,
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
};




/**
 * สร้างหน้าใหม่วันละครั้ง (13 ก.ย. 2569)
 *
 * เดิมหน้าแรกเป็น static ล้วน HTML ที่ Vercel เสิร์ฟจึงค้างตั้งแต่ deploy ครั้งล่าสุด
 * วัดจริงเมื่อ 13 ก.ย. พบว่าอายุแคชอยู่ที่ 13 วัน ทำให้โปร 9.9 ที่หมดเขตไปแล้ว
 * ยังถูกส่งให้ Googlebot อยู่ทุกครั้ง ทั้งที่โค้ดมีชั้นซ่อนฝั่งเบราว์เซอร์ไว้แล้ว
 *
 * ตั้งให้สร้างใหม่วันละครั้ง เนื้อหาที่ผูกกับวันจึงค้างได้ไม่เกินหนึ่งวัน
 * ไม่กระทบความเร็ว เพราะผู้เข้าชมยังได้หน้าจากแคชเหมือนเดิม
 */
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(homeFaqs))} />

      {/* ---------- HERO ---------- */}
      <section className="hero-mesh relative overflow-hidden">
        <div className="wrap relative grid gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:pt-20 lg:pb-24">
          <div>
            <p className="eyebrow">
              <IconPin className="h-4 w-4" />
              ที่ตั้ง ต.สันกำแพง · รับงานเมืองเชียงใหม่ สันทราย ครบทุกตำบล · หางดงฝั่งเหนือ สันกำแพง แม่ออน สารภี ดอยสะเก็ด
            </p>

            <h1 className="mt-5 text-[clamp(1.75rem,1.25rem+2.2vw,2.9rem)] leading-[1.32] font-extrabold text-balance">
              ช่างแอร์เชียงใหม่ ล้างแอร์ ซ่อมแอร์{" "}
              <span className="text-accent">ถึงบ้าน</span>
            </h1>

            {/*
              คำว่า ติดตั้งแอร์ / ย้ายแอร์ / เติมน้ำยาแอร์ เป็นลิงก์ไปหน้าที่ตั้งใจให้ติดคำนั้น (24 ก.ย. 2569)
              Search Console บอกว่า Google เอาหน้าแรกไปติดคำพวกนี้แทนหน้าเฉพาะ
              (ติดตั้งแอร์ เชียงใหม่: หน้าแรก 169 แสดงผล vs หน้า tid-tang-air 6 · ย้ายแอร์: หน้าแรก 13 vs yai-air 4
              · เติมน้ำยาแอร์: หน้าแรก 105 vs price/repair 15) เพราะหน้าแรกพูดถึงคำเหล่านี้เป็นข้อความเฉย ๆ
              โดยไม่ชี้ไปหน้าเฉพาะเลย ลิงก์พร้อมข้อความตรงคำจึงเป็นการบอก Google ว่าหน้าไหนคือหน้าหลักของคำนั้น
            */}
            <p className="lead mt-5 max-w-xl">
              ผมช่างอาร์ม ช่างผู้รับผิดชอบงานของโปรเฟรชแคร์ รับล้างแอร์ ซ่อมแอร์{" "}
              <Link href="/service/tid-tang-air" className="font-semibold text-brand-700 hover:underline">ติดตั้งแอร์</Link>{" "}
              <Link href="/service/yai-air" className="font-semibold text-brand-700 hover:underline">ย้ายแอร์</Link>{" "}
              และล้างเครื่องซักผ้าทั่วเชียงใหม่ ผมแจ้งราคาให้ครบก่อนเริ่มงานทุกครั้ง{" "}
              <Link href="/price/repair" className="font-semibold text-brand-700 hover:underline">ตรวจวัดน้ำยาให้ดูก่อนเติม</Link>{" "}
              และหากการซ่อมไม่คุ้มกับอายุเครื่อง ผมจะแจ้งตามจริง
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${site.phoneTel}`} className="btn-call px-7 py-4 text-lg" data-cta="hero-call">
                <IconPhone className="h-5 w-5" />
                โทรถามคิววันนี้
              </a>
              <a
                href={site.lineUrl}
                target="_blank"
                rel="noopener"
                className="btn-line px-7 py-4 text-lg"
                data-cta="hero-line"
              >
                <IconLine className="h-5 w-5" />
                ส่งรูปให้ช่างประเมินฟรี
              </a>
            </div>

            <p className="mt-3 max-w-xl text-sm leading-6 text-ink-soft">
              ส่งรูปแอร์หรือคลิปอาการ พร้อมแจ้งจำนวนเครื่องและพื้นที่ให้บริการ
              ผมประเมินเบื้องต้นให้ฟรี สอบถามก่อนตัดสินใจได้
            </p>
            <ul className="mt-4 flex max-w-xl flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-brand-700">
              <li>✓ แจ้งราคาก่อนทำ</li>
              <li>✓ ไม่มีค่าเดินทางเพิ่มในพื้นที่บริการ</li>
              <li>✓ รับประกันงานล้าง 30 วัน</li>
            </ul>

            <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
              {[
                {
                  k: (
                    <>
                      เริ่ม <span className="whitespace-nowrap">{p.wash.stdBulk}.-</span>
                    </>
                  ),
                  v: (
                    <>
                      เมื่อใช้บริการตั้งแต่ 3 เครื่องขึ้นไป · เครื่องเดียว{" "}
                      <span className="whitespace-nowrap">{p.wash.std}.-</span>
                    </>
                  ),
                  id: "wash-rate",
                },
                {
                  k: <span className="whitespace-nowrap">24 ชม.</span>,
                  v: "ปกติเข้าหน้างานได้ใน 24 ชม. ยกเว้นช่วง ก.พ.–เม.ย. ที่คิวแน่นทั้งจังหวัด",
                  id: "sla",
                },
                {
                  k: <span className="whitespace-nowrap">30 วัน</span>,
                  v: "รับประกันงานล้าง",
                  id: "warranty",
                },
                {
                  k: "ทุกยี่ห้อหลัก",
                  v: "รับล้างและซ่อมแบรนด์ที่จำหน่ายในไทย",
                  id: "brands",
                },
              ].map((s) => (
                <div key={s.id} className="bento">
                  <dt className="text-xl font-extrabold text-brand-700 sm:text-2xl">{s.k}</dt>
                  <dd className="mt-1 text-sm leading-6 text-ink-soft">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-lift ring-1 ring-slate-200">
              <Image
                src={heroPhotos.home.src}
                alt={heroPhotos.home.alt}
                width={900}
                height={1200}
                // รูปนี้คือ LCP ของหน้าแรก คือสิ่งที่ Google จับเวลาว่าหน้าโหลดเสร็จเมื่อไร
                // ของเดิมตั้ง loading="lazy" กับ fetchPriority="low" ซึ่งสั่งให้เบราว์เซอร์
                // ถ่วงรูปที่สำคัญที่สุดไว้ท้ายคิว ทำให้ LCP ช้ากว่าหน้าอื่นที่ใช้ priority ราว 1-2 วินาที
                //
                // เคยลองเปลี่ยนเป็น preload เฉพาะจอใหญ่ (18 ส.ค. 2569) เพราะบนมือถือ
                // Lighthouse บอกว่า LCP เป็นย่อหน้าข้อความ ไม่ใช่รูปนี้ จึงคิดว่า preload เสียเปล่า
                // วัดจริง 3 รอบต่อฝั่งแล้วกลับแย่ลง: LCP มือถือ 3,456 -> 4,524 ms (แกว่ง ±311)
                // คะแนนดิบ 89/92/89 -> 78/81/81 ไม่ทับกันเลย จึงถอนกลับมาใช้ priority
                // ห้ามลองซ้ำโดยไม่วัด ต่อให้เหตุผลบนกระดาษดูเข้าท่าแค่ไหน
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="h-[24rem] w-full object-cover sm:h-[30rem]"
                style={{ objectPosition: heroPhotos.home.position }}
              />
            </div>
            <div className="card glass absolute -bottom-5 left-4 flex items-center gap-3 px-4 py-3 sm:left-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sky-50 text-brand-700 ring-1 ring-sky-200/70">
                <IconShield className="h-5 w-5" />
              </span>
              <span className="text-sm leading-snug">
                <strong className="block text-ink">แจ้งราคาก่อนเริ่มงาน</strong>
                <span className="text-ink-soft">หากพบรายการเพิ่มเติมที่หน้างาน ผมจะแจ้งและขอความเห็นชอบก่อนดำเนินการ</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ลำดับหน้าแรก (29 ก.ย. 2569 เจ้าของสั่ง "เสนอก่อน ตามด้วยรีวิว"):
          บริการ → จองคิวติดตั้ง → ราคา → จุดต่าง → งานจริง → ความเห็นลูกค้า → ลิงก์ผลงาน
          ห้ามย้ายรูปงานจริงกลับขึ้นไปไว้ใต้ HERO */}
      {/* ---------- บริการ ---------- */}
      <section className="section bg-sand" id="services">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconShield className="h-3.5 w-3.5" />
              งานที่ผมรับ
            </p>
            <h2 className="h2 mt-4">ดูแลงานแอร์และเครื่องซักผ้าถึงบ้าน</h2>
            <p className="lead mt-3">
              ตั้งแต่การล้างแอร์ประจำปี ซ่อมอาการเสีย{" "}
              <Link href="/service/tid-tang-air" className="font-semibold text-brand-700 hover:underline">ติดตั้งเครื่องใหม่</Link>{" "}
              <Link href="/service/yai-air" className="font-semibold text-brand-700 hover:underline">ย้ายแอร์</Link>{" "}
              <Link href="/customer/condo" className="font-semibold text-brand-700 hover:underline">ล้างแอร์คอนโด</Link>{" "}
              ขายแอร์ใหม่และมือสองแบบ{" "}
              <Link href="/service/khai-air" className="font-semibold text-brand-700 hover:underline">ร้านแอร์เชียงใหม่</Link>{" "}
              ไปจนถึงการถอดล้างถังเครื่องซักผ้า ราคาที่แสดงคือราคาที่ชำระจริง ไม่มีค่าเดินทางเพิ่มในพื้นที่บริการ
            </p>
            {/* ทางเข้าหน้าคอนโด (30 ก.ย. 2569) เจ้าของหาหน้าคอนโดไม่เจอ เพราะเดิมมีลิงก์แค่ท้ายเว็บ */}
            <Link href="/condo" className="card group mt-6 flex items-center justify-between gap-4 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift" data-cta="home-condo-dir">
              <span>
                <span className="block text-lg font-bold text-ink group-hover:text-brand-700">อยู่คอนโด? ค้นชื่ออาคารของคุณ</span>
                <span className="mt-1 block text-sm leading-6 text-ink-soft">คอนโด {condoDirectory.length} โครงการในเชียงใหม่ ทุกอาคารมีหน้าของตัวเอง พร้อมข้อมูลอาคารและราคาล้างแอร์ถึงห้อง</span>
              </span>
              <IconChevron className="h-5 w-5 shrink-0 text-brand-700" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((s) => {
              const Icon = serviceIcons[s.icon as keyof typeof serviceIcons];
              return (
                <Link
                  key={s.slug}
                  href={`/service/${s.slug}`}
                  className="card group flex flex-col p-6 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-brand-700 ring-1 ring-sky-200/70 transition-colors group-hover:bg-brand-700 group-hover:text-white group-hover:ring-brand-700">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{s.navLabel ?? `${s.name}เชียงใหม่`}</h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                    {s.priceLabel}
                    <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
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

      {/* ---------- จองคิวติดตั้งล่วงหน้า (บริการประจำ ไม่ผูกกับวันแคมเปญ)
           โปรตามฤดูกาล (9.9 / 10.10 / 11.11) ให้ห่อด้วย <PromoWindow until="..."> แล้ววางไว้เหนือการ์ดนี้
           และต้องถอดโค้ดออกจริงเมื่อจบแคมเปญ เพราะหน้านี้ prerender ไว้ล่วงหน้า
           ถ้าปล่อยไว้ ตัว HTML ที่ส่งให้ Google ยังมีโปรที่หมดอายุติดอยู่ แม้ผู้ใช้จะไม่เห็น ---------- */}
      <section className="section bg-white" id="install-booking">
        <div className="wrap space-y-5">
          {/* จองคิวก่อนหมอกควัน (11 พ.ย. 2569) ราคาปกติ ไม่ใช่โปรลดราคา — ซ่อนอัตโนมัติหลัง 31 ม.ค. 2570
              แต่ต้องถอดโค้ดออกจริงต้น ก.พ. 2570 ตามกติกา PromoWindow ด้านบน */}
          <PromoWindow until="2027-01-31T23:59:59+07:00">
            <PreSmokeBooking />
          </PromoWindow>

          <div className="card overflow-hidden border border-sky-200/70 bg-gradient-to-br from-white to-sky-50/60 p-6 sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow">
                  <IconClock className="h-3.5 w-3.5" />
                  สั่งแอร์ออนไลน์มาเอง
                </p>
                <h2 className="mt-3 text-xl font-extrabold sm:text-2xl">
                  กดสั่งแอร์จาก Shopee, Lazada หรือ TikTok แล้ว จองคิวติดตั้งล่วงหน้าได้
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-ink-soft">
                  แจ้งรุ่นเครื่องและวันที่ของจะมาถึงเข้ามาก่อน ผมจองคิวให้ตรงช่วงที่ของถึง
                  ค่าติดตั้ง {btu.installSmall} BTU จุดละ {p.install.small} บาท
                  รวมขาแขวน ท่อไม่เกิน 4 เมตร และรางครอบ พร้อมแวคคั่มระบบเต็มขั้นตอน
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={site.lineUrl}
                  target="_blank"
                  rel="noopener"
                  className="btn-line"
                  data-cta="home-99-line"
                >
                  <IconLine className="h-5 w-5" />
                  แจ้งวันของถึงทาง LINE
                </a>
                <Link
                  href="/customer/sue-air-online"
                  className="btn-ghost"
                  data-cta="home-99-page"
                >
                  ดูรายละเอียดการติดตั้ง
                  <IconChevron className="h-4 w-4" />
                </Link>
                <Link
                  href="/service/tid-tang-air"
                  className="btn-ghost"
                  data-cta="home-install-service"
                >
                  ราคาติดตั้งแอร์ทุกขนาด BTU
                  <IconChevron className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ---------- ราคา ---------- */}
      <section className="section bg-sand" id="price">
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

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {[
              {
                name: "ล้างแอร์ธรรมดา", price: p.wash.std, unit: "บาท / เครื่อง",
                href: "/service/lang-air", linkLabel: "รายละเอียดล้างแอร์เชียงใหม่",
                note: "9,000–18,000 BTU · รับประกัน 30 วัน",
                feats: ["ล้างฟิลเตอร์และหน้ากาก", "ล้างคอยล์เย็น–คอยล์ร้อน", "ฉีดล้างใบพัดกรงกระรอก", `3 เครื่องขึ้นไป เครื่องละ ${p.wash.stdBulk}.-`],
              },
              {
                // ราคานี้เคยพิมพ์ไว้ตรง ๆ ว่า 2,000 แล้วค้างเมื่อเจ้าของปรับราคา 5 ส.ค. 2569
                // ตัวดักราคาจับไม่ได้เพราะคำว่า "บาท" อยู่คนละฟิลด์ ตอนนี้ดึงจาก p แล้ว
                name: "Premium Full Wash", price: p.wash.premium, unit: "บาท / เครื่อง",
                href: "/service/lang-air", linkLabel: "ล้างธรรมดากับถอดล้างต่างกันอย่างไร",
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
                name: "ติดตั้งแอร์ใหม่", price: p.install.small, unit: "บาท เริ่มต้น",
                // ลิงก์ไปหน้าติดตั้งโดยตรง เพื่อให้ Google เลิกเอาหน้าแรกไปติดคำ "ติดตั้งแอร์ เชียงใหม่"
                href: "/service/tid-tang-air", linkLabel: "ติดตั้งแอร์เชียงใหม่ รวมอะไรบ้าง",
                note: "9k–12k BTU · รับประกันสูงสุด 1 ปี",
                feats: ["แวคคั่มระบบเต็มขั้นตอน", "ขาแขวน ท่อ และรางครอบ", "ตั้งระดับกันน้ำหยด", `${btu.installLarge} BTU ราคา ${p.install.large}.-`],
              },
            ].map((pkg) => (
              <div
                key={pkg.name}
                className={`card relative flex flex-col p-6 ${pkg.popular ? "shadow-lift ring-2 ring-brand-500" : ""}`}
              >
                {/* ป้ายอยู่ในการ์ด ไม่ลอยเหนือขอบ เพราะ .card มี overflow-hidden ป้ายที่ลอยจะถูกตัดครึ่ง */}
                {pkg.popular && (
                  <span className="mb-3 self-start rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
                    ล้างละเอียดที่สุด
                  </span>
                )}
                <h3 className="text-lg font-bold">{pkg.name}</h3>
                <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                  <span className="text-3xl font-extrabold whitespace-nowrap text-brand-700 sm:text-4xl">{pkg.price}</span>
                  <span className="text-sm whitespace-nowrap text-ink-soft">{pkg.unit}</span>
                </p>
                <p className="mt-1.5 text-xs text-ink-soft">{pkg.note}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {pkg.feats.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm leading-7 text-ink-soft">
                      <IconCheck className="mt-1.5 h-4 w-4 shrink-0 text-mint" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={site.lineUrl}
                    target="_blank"
                    rel="noopener"
                    className="btn-line w-full py-3 text-sm"
                    data-cta="price-card-line"
                  >
                    <IconLine className="h-4 w-4" />
                    จองคิวทาง LINE
                  </a>
                  <Link href={pkg.href} className="inline-flex min-h-11 items-center justify-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
                    {pkg.linkLabel}
                    <IconChevron className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* เครื่องคิดค่าบริการ ลูกค้าหลายเครื่องเห็นยอดรวมทันทีและส่งรายการเข้า LINE ได้ */}
          <div className="mx-auto mt-10 max-w-3xl">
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

      {/* ---------- จุดต่างจากคู่แข่ง (Bento Grid 7+5 / 5+7) ---------- */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconShield className="h-3.5 w-3.5" />
              เทียบแล้วต่างอย่างไร
            </p>
            <h2 className="h2 mt-4">4 เรื่องที่ผมให้ความสำคัญเป็นพิเศษ</h2>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-12">
            {homeEdges.map((e, idx) => {
              const Icon = serviceIcons[e.icon as keyof typeof serviceIcons];
              const featured = idx === 0 || idx === 3;
              const span = featured ? "lg:col-span-7 bg-gradient-to-br from-white to-sky-50/60" : "lg:col-span-5";
              return (
                <div key={e.title} className={`card flex gap-4 p-6 transition-all hover:-translate-y-0.5 ${span}`}>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sky-50 text-brand-700 ring-1 ring-sky-200/70">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex flex-col">
                    <h3 className="font-bold text-ink">{e.title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-7 text-ink-soft">{e.detail}</p>
                    <Link href={e.link.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
                      {e.link.label}
                      <IconChevron className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-8">
            <Link href="/price/repair" className="btn-ghost" data-cta="home-price-repair">
              ดูตารางราคาซ่อมแอร์
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- ขั้นตอนการใช้บริการ 4 ขั้นตอน ---------- */}
      <section className="section bg-sand" id="process">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconClock className="h-3.5 w-3.5" />
              เรียกช่างไม่ยุ่งยาก
            </p>
            <h2 className="h2 mt-4">ขั้นตอนการใช้บริการ 4 ขั้นตอนง่ายๆ</h2>
            <p className="lead mt-3">
              แจ้งอาการหรือจำนวนเครื่องได้ทันที ทราบราคาก่อนเริ่มงาน และชำระเมื่อตรวจรับงานเรียบร้อย
            </p>
          </div>
          <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                n: "1",
                t: "ทัก LINE หรือโทรแจ้งอาการ",
                d: "ส่งรูปแอร์หรืออาการที่พบ พร้อมแจ้งจำนวนเครื่องและพื้นที่ ประเมินเบื้องต้นให้ฟรี",
              },
              {
                n: "2",
                t: "ช่างเข้าหน้างานตรงเวลา",
                d: "ยืนยันวันและช่วงเวลาที่ชัดเจน ไม่มีค่าเดินทางเพิ่มในเขตบริการ",
              },
              {
                n: "3",
                t: "ตรวจเช็กและแจ้งราคาก่อนทำ",
                d: "แจ้งยอดรวมที่แน่นอนก่อนลงมือทุกครั้ง หากมีรายการเพิ่มขอความเห็นชอบก่อนเสมอ",
              },
              {
                n: "4",
                t: "ส่งมอบงานพร้อมรับประกัน",
                d: "ทดสอบความเย็น เก็บพื้นที่เรียบร้อย ชำระหลังงานเสร็จ ไม่มีมัดจำ พร้อมรับประกันตามประเภทงาน",
              },
            ].map((step) => (
              <li key={step.n} className="card flex flex-col p-6 transition-all hover:-translate-y-0.5">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-50 text-base font-extrabold text-brand-700 ring-1 ring-sky-200/70">
                  {step.n}
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{step.t}</h3>
                <p className="mt-2 text-sm leading-7 text-ink-soft">{step.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- งานจริง เล่าเป็นเรื่องทีละงาน แยกแอร์กับเครื่องซักผ้า (29 ก.ย. 2569)
           เดิมวางรูปงานเดียว 74 รูปเรียงติดกัน เจ้าของขอให้เป็นเรื่องของแต่ละงานแทน
           รูปครบทุกใบอยู่ในหน้าของแต่ละงาน /kon-lang/[id] ---------- */}
      <section className="section bg-white">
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
          {/* รูปแยกชิ้นส่วนที่เจ้าของส่งมาเอง 10 ต.ค. 2569 (คำบรรยายอยู่ที่ homeTearDown ใน lib/site.ts) */}
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {homeTearDown.map((ph) => (
              <figure key={ph.src} className="card overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    width={1108}
                    height={1477}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-sm font-semibold text-ink">{ph.caption}</figcaption>
              </figure>
            ))}
          </div>
          {(["air", "washer"] as const).map((g) => (
            <div key={g} className="mt-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-xl font-extrabold text-ink">{groups[g].label}</h3>
                <Link href={`/kon-lang#${g}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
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
      <section className="section bg-sand">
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
          <div className="mt-8 text-center">
            <Link href="/case-study" className="btn-ghost">
              อ่านรีวิวงานจริง ก่อน–หลัง ทุกเคส
              <IconChevron className="h-4 w-4" />
            </Link>
            <a href={site.facebook} target="_blank" rel="noopener" className="btn-ghost sm:ml-3">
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
            <h2 className="h2 mt-4">ความรู้เรื่องแอร์ที่ควรทราบก่อนเรียกช่าง</h2>
            <p className="lead mt-3">
              อาการหลายอย่างตรวจสอบหรือแก้ไขเองได้ก่อนเรียกช่าง อ่านวิธีตรวจเบื้องต้นได้ครับ
            </p>
          </div>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/blog/${a.slug}`}
                  className="card group flex h-full flex-col p-6 transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="text-xs font-bold text-brand-600">{a.category}</span>
                  <h3 className="mt-2 font-bold group-hover:text-brand-700">{a.h1}</h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-ink-soft">{a.excerpt}</p>
                  <span className="mt-3 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                    <span className="inline-flex items-center gap-1.5">
                      <IconClock className="h-4 w-4" />
                      อ่าน {a.readMins} นาที
                    </span>
                    <time dateTime={a.updated}>อัปเดต {thaiDate(a.updated)}</time>
                  </span>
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
