import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site, heroPhotos, thumbOf, p, btu, airPackageFrom } from "@/lib/site";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import { share } from "@/lib/seo";
import {
  IconPhone, IconLine, IconCheck, IconPin, IconClock, IconSnow, IconWrench, IconInstall, IconMove, IconWasher, IconShield,
} from "@/components/Icons";
import { IntlReels, intlReelSets, reelsByIds } from "@/components/ReelsShowcase";
import { RecentJobs } from "@/components/RecentJobs";
import { PriceCalculator } from "@/components/PriceCalculator";
import { IntlCoverage } from "@/components/IntlCoverage";
import { IntlReview } from "@/components/IntlReview";
import { calcRows } from "@/lib/calc-rows";

const title = "Aircon Cleaning & AC Repair in Chiang Mai | Pro Fresh Care";
const description =
  `Aircon cleaning and AC repair in Chiang Mai by Arm. ${p.wash.std} THB per wall unit, ${p.wash.stdBulk} THB each for 3+, disinfectant spray included. Mon–Sat 8am–6pm.`;

export const metadata: Metadata = {
  // absolute กันไม่ให้ template ภาษาไทยจาก layout มาต่อท้าย
  title: { absolute: title },
  description,
  /**
   * คำค้นชุดนี้มาจาก Search Console 28 วัน (ตรวจ 24 ก.ย. 2569) ไม่ได้เดาเอง
   * หน้านี้ติดคำแบบ "near me" อยู่แล้วแต่ยังไม่มีคลิก เพราะผู้ค้นไม่รู้ว่าเป็นร้านในเชียงใหม่
   * จึงเติมคำที่คนค้นจริงคู่กับชื่อเมือง เพื่อให้ผลการค้นหาบอกพื้นที่ตั้งแต่บรรทัดแรก
   */
  keywords: [
    "aircon cleaning Chiang Mai", "AC repair Chiang Mai", "air conditioner service Chiang Mai",
    "aircon service Nimman", "AC cleaning San Kamphaeng", "Airbnb aircon Chiang Mai",
    "aircon service near me Chiang Mai", "ac cleaning near me Chiang Mai",
    "air conditioner repair near me Chiang Mai", "hvac repair Chiang Mai",
    "air conditioner cleaning service Chiang Mai", "aircon repair Hang Dong", "aircon cleaning San Sai",
  ],
  alternates: {
    canonical: "/en",
    languages: { "th-TH": "/", "en-US": "/en", "zh-CN": "/zh", "x-default": "/" },
  },
  ...share({ title, description, path: `/en`, type: "website", locale: "en_US" }),
};

const trail = [
  { name: "หน้าแรก", path: "/" },
  { name: "English", path: "/en" },
];

const servicesEn = [
  {
    icon: IconSnow,
    name: "Aircon cleaning",
    price: `${p.wash.std} THB · ${p.wash.stdBulk} for 3+`,
    desc: `Standard clean ${p.wash.std} THB per wall unit, or ${p.wash.stdBulk} THB each for three or more. The full strip-down clean is ${p.wash.premium} THB depending on size — I take out the blower wheel and every removable part and wash them separately. Both finish with a disinfectant spray. Drip warranty: 30 days for the standard clean, 60 days for the full strip-down. The standard clean is enough for a unit with no smell that gets cleaned regularly — I recommend the full strip-down only where it is needed.`,
  },
  {
    icon: IconWrench,
    name: "AC repair",
    price: `${p.repair.diagnostic} THB diagnostic`,
    desc: `Not cooling, water dripping, strange noises, unit cutting out. I charge ${p.repair.diagnostic} THB to diagnose it, and I take that off the bill if you go ahead with the repair. I quote you before I touch anything.`,
  },
  {
    icon: IconInstall,
    name: "New installation",
    price: `from ${p.install.small} THB`,
    desc: `${p.install.small} THB for ${btu.installSmall} BTU, ${p.install.large} THB for ${btu.installLarge} BTU. I vacuum the line set fully on every installation — the step that protects the compressor for the long run. The price includes the wall bracket, up to 4 m of piping and the trunking. Warranty up to 1 year.`,
  },
  {
    icon: IconMove,
    name: "Relocation",
    price: `${p.install.relocate} THB`,
    desc: `Moving house or changing rooms. I pump the refrigerant back into the condenser before disconnecting, so you are not paying for a full recharge afterwards. Removal only is ${p.install.removeOnly} THB.`,
  },
  {
    icon: IconSnow,
    name: "Suspended and ceiling units",
    price: `from ${p.wash.suspended} THB`,
    desc: `Restaurants, cafés and offices usually have units suspended below the ceiling or recessed into it. They sit high up and everything below has to be sheeted off first, so they take longer than a wall unit. Suspended units from ${p.wash.suspended} THB, ceiling-recessed from ${p.wash.cassette} THB. The final price depends on the size of the unit and how high the ceiling is, and I tell you before I start.`,
  },
  {
    icon: IconInstall,
    name: "Buying a unit and trade-ins",
    price: `from ${airPackageFrom} THB fitted`,
    desc: "I sell both new and checked second-hand units, fitted. I supply and fit the unit myself, and the warranty covers both the unit and the installation. New inverter wall units have a fitted price per model on my price list, and I confirm the latest price on LINE before you order. Second-hand units carry a 1 month warranty on the unit itself. I also take your old unit in part-exchange, but I have to see it before I can put a price on it.",
  },
  {
    icon: IconWasher,
    name: "Washing machine drum clean",
    price: `from ${p.washer.topLoad} THB`,
    desc: `I take the drum out and wash every removable part. The build-up sits on the outside of the drum, where water alone cannot reach. Top loaders start at ${p.washer.topLoad} THB and go by capacity; front loaders start at ${p.washer.frontLoad} THB because they are more involved to strip down. Around three hours per machine, 30-day warranty.`,
  },
];

const faqs = [
  {
    q: "Do you speak English?",
    a: "I work in written English on LINE, using a translation app. Bookings, quotes and job details all go through smoothly that way, and you keep a written record of what was agreed. Short, plain sentences come through most accurately — if a reply reads oddly, say so and I will put it another way. LINE works far better than a phone call, so please message rather than ring.",
  },
  {
    q: "How much does aircon cleaning cost in Chiang Mai?",
    a: `My standard clean is ${p.wash.std} THB per wall-mounted unit for ${btu.washStd} BTU, dropping to ${p.wash.stdBulk} THB each when you have three or more. Larger units at ${btu.washBig} BTU are ${p.wash.big} THB, or ${p.wash.bigBulk} THB each from two up. The full strip-down clean is ${p.wash.premium} THB per unit depending on size.`,
  },
  {
    q: "How often should I clean my aircon in Chiang Mai?",
    a: "More often than in most places, unfortunately. During the burning season from February to April the air here carries far more soot than usual and filters clog fast. I suggest a full clean in January before the season starts, rinsing the filters yourself every 2–4 weeks through it, and a second full clean around May or June.",
  },
  {
    q: "Can you issue a tax invoice for my accounts?",
    a: "Yes. Cher Solutions Co., Ltd. is VAT registered, so I can issue a full VAT tax invoice as well as a receipt, in the company name, for cafés, restaurants, hotels, guesthouses and offices. Send me your company name and tax ID before the visit and the paperwork is ready when the job is done.",
  },
  {
    q: "Do you work on condos and rental properties?",
    a: "Yes — houses, condos, dormitories, hotels, restaurants and offices. If you manage an Airbnb or a rental villa and need units serviced between guests, message me with the number of units and the area and we can work out a schedule that fits your turnovers.",
  },
  {
    q: "How quickly can you come?",
    a: "Usually within 24 hours, and the same day if I have a slot free. I work Monday to Saturday, 8am to 6pm, and can take bookings outside those hours for an additional fee that I quote first. The exception is February to April, the burning season, when the whole city is booking at once. Booking a week ahead is safer then.",
  },
];

/**
 * แถบรูปผลงานของหน้าอังกฤษ (19 ส.ค. 2569)
 *
 * เดิมหน้านี้มีรูปเดียวคือรูปหัว ลูกค้าต่างชาติจึงไม่มีอะไรให้ดูก่อนตัดสินใจเลย
 * ทั้งที่ฝั่งไทยมีคลังภาพงานจริงอยู่แล้ว
 *
 * alt ทุกใบเขียนขึ้นใหม่จากการเปิดดูภาพจริงทีละใบ ไม่ได้แปลจาก alt ภาษาไทย
 * เพราะเป็นคนละภาษาและต้องบรรยายสิ่งที่เห็นจริงเท่านั้น ห้ามเติมสิ่งที่ไม่มีในภาพ
 *
 * ลำดับเรียงเป็นเรื่อง: ปูผ้า -> คลุมกันน้ำ -> สภาพก่อน -> ถอดชิ้นส่วน -> ผลหลังล้าง
 * ไม่จับคู่เป็นภาพก่อน-หลังของเครื่องเดียวกัน เพราะยังไม่มีคู่ที่ยืนยันได้
 */
const workPhotos = [
  {
    src: "/work/air-2569-02.jpg",
    alt: "Technician in the Pro Fresh Care team shirt opening the front cover of a wall-mounted unit, with a striped tarpaulin already spread over the furniture below",
    cap: "Sheets go down before anything is opened",
  },
  {
    src: "/work/air-2569-04.jpg",
    alt: "Technician with a tool belt holding a large blue catch sheet up around a high indoor unit before any rinsing starts",
    cap: "A catch sheet around the unit keeps water off the wall",
  },
  {
    src: "/work/air-2569-05.jpg",
    alt: "Close-up inside an indoor unit before cleaning, showing black grime built up in long streaks across the surface",
    cap: "What the inside usually looks like before a clean",
  },
  {
    src: "/work/air-2569-14.jpg",
    alt: "Two aircon filter screens lifted out and set down on a tiled floor, with grey dust visible across the mesh",
    cap: "Filters come out first",
  },
  {
    src: "/work/air-2569-22.jpg",
    alt: "Removed white plastic front panel and air grille laid out on a striped tarpaulin ready to be washed separately",
    cap: "Every removable part is washed on its own",
  },
  {
    // เปลี่ยนจาก air-2569-16 (รูปเล็บมือดำ เจ้าของสั่งห้ามใช้ทุกที่ 24 ก.ย. 2569) เป็นรูปแผ่นกรองที่ล้างแล้ว ไม่มีมือในภาพ
    src: "/work/air-2569-19.jpg",
    alt: "Two washed filter screens laid on a pale tiled floor, the mesh clear again with no dust left on it",
    cap: "The same kind of screen once it is clean",
  },
];

export default function EnglishPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      <div className="bg-gradient-to-b from-brand-50 via-white to-white" lang="en">
        <section className="wrap grid gap-10 pt-12 pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-20">
          <div>
            <p className="eyebrow">
              <IconPin className="h-4 w-4" />
              Arm · based in San Kamphaeng · working across Chiang Mai
            </p>
            <h1 className="mt-5 text-[clamp(2.05rem,1.3rem+2.8vw,3.1rem)] leading-[1.3] font-extrabold">
              Aircon cleaning &amp; AC repair in Chiang Mai
            </h1>
            <p className="lead mt-5">
              I am Arm, and I do the work myself. Every rate is published, you get the full cost
              before I start, and the floor and furniture are sheeted before anything comes apart.
              Send me a photo on LINE and you will have a price the same day.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.lineUrl}
                target="_blank"
                rel="noopener"
                className="btn-line px-6 py-3.5 text-lg"
                data-cta="en-line"
              >
                <IconLine className="h-5 w-5" />
                Message me on LINE
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn-call px-6 py-3.5 text-lg" data-cta="en-call">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              AC service LINE {site.lineId} · washing machine cleaning LINE {site.lineId2} · Mon–Sat 8:00–18:00, other times by appointment at an extra charge
            </p>
            {/* แถบความน่าเชื่อถือสำหรับลูกค้าต่างชาติ (24 ก.ย. 2569): บริษัทจดทะเบียน + คนที่มาคือใคร + ไม่มีมัดจำ */}
            <ul className="mt-6 grid max-w-xl gap-2 text-sm text-ink-soft sm:grid-cols-3">
              <li className="flex items-start gap-2"><IconShield className="mt-0.5 h-4 w-4 shrink-0 text-mint" />Registered company: {site.legalNameEn}</li>
              <li className="flex items-start gap-2"><IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint" />Arm does the work himself</li>
              <li className="flex items-start gap-2"><IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint" />No deposit, pay after you have seen the work</li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-lift ring-1 ring-slate-200">
            <Image
              src={heroPhotos.en.src}
              alt={heroPhotos.en.alt}
              width={900}
              height={1200}
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="h-[22rem] w-full object-cover sm:h-[27rem]"
            />
          </div>
        </section>
      </div>

      <section className="section" lang="en">
        <div className="wrap">
          <h2 className="h2">What I do</h2>
          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {servicesEn.map((s) => (
              <div key={s.name} className="card flex flex-col p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-700">{s.price}</p>
                <p className="mt-3 flex-1 text-[15px] leading-8 text-ink-soft">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-ink-soft">
            Refrigerant is {p.repair.refrigerantPerLb} THB per pound for both R32 and R410A. The level is measured in front of you
            at no charge first, so you can see whether a top-up is needed before you pay for one.
          </p>
          {/* ตัวคิดค่าบริการเดียวกับหน้าไทย แยกแท็บ ล้าง / ติดตั้ง–ย้าย / ซ่อม / เครื่องซักผ้า */}
          <div className="mx-auto mt-10 max-w-3xl">
            <PriceCalculator rows={calcRows(undefined, "en")} lineAir={site.lineId} lineWasher={site.lineId2} lang="en" />
          </div>
        </div>
      </section>

      <section className="section bg-sand" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">The burning season matters more than you think</h2>
          <div className="mt-5 space-y-5 text-[15px] leading-8 text-ink-soft sm:text-base sm:leading-9">
            <p>
              If you are new to Chiang Mai, the months from February to April are the hard part of the
              year. The city sits in a bowl ringed by mountains, and in the dry season a layer of warm
              air traps smoke from agricultural burning over the valley for weeks at a time.
            </p>
            <p>
              Two things follow from that. First, the filter that came with your air conditioner does
              not stop PM2.5 — it is designed to catch coarse dust and protect the coil, not fine
              particulates. What your aircon actually does for you is let you keep the room sealed,
              which is what really keeps the outdoor air out. Pair it with a HEPA purifier for the room
              you sleep in.
            </p>
            <p>
              Second, soot clogs coils fast. A unit that was fine in January can be blowing weakly by
              March, and April is the hottest month, when every technician in the city is fully booked.
              A clean before the season starts is far easier to arrange than one during it.
            </p>
          </div>
          <Link href="/pm25" className="btn-ghost mt-7">
            Read my full guide on aircon and PM2.5 in Chiang Mai (Thai)
          </Link>
        </div>
      </section>

      <section className="section" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">Why people call me back</h2>
          <ul className="mt-7 space-y-4">
            {[
              "Every rate is published, so you know the cost before you call. I confirm the exact figure with you before I start, and it does not change afterwards.",
              "Refrigerant is measured in front of you. A system that is not low does not get topped up, because overcharging one shortens the life of the compressor.",
              "Old parts come back to you with an explanation of what failed. Where a repair costs more than the unit is worth, I give you the repair cost and the replacement cost side by side, and the decision stays with you.",
              "Two layers of drop sheets on every cleaning job. Floor and furniture stay as they were.",
              "Every clean includes a disinfectant spray. Warranty against drips: 30 days after a standard clean, 60 days after a full strip-down clean. Repairs: 30 days. Installation: up to 1 year.",
              "Full VAT tax invoices and receipts issued in the company name, Cher Solutions Co., Ltd., for business bookings.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint/12 text-mint">
                  <IconCheck className="h-4 w-4" />
                </span>
                <span className="text-[15px] leading-8 text-ink-soft">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-sand" lang="en">
        <div className="wrap">
          <h2 className="h2">What the work looks like</h2>
          <p className="lead mt-3 max-w-2xl">
            Most of the dirt sits where you cannot see it until the parts come out.
          </p>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workPhotos.map((ph) => (
              <li key={ph.src} className="card overflow-hidden">
                <Image
                  src={thumbOf(ph.src)}
                  alt={ph.alt}
                  width={480}
                  height={480}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-square w-full bg-slate-100 object-cover"
                />
                <p className="px-4 py-3 text-sm leading-6 text-ink-soft">{ph.cap}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <IntlReels
        lang="en"
        items={reelsByIds(intlReelSets.cleaning)}
        eyebrow="Video from real jobs"
        heading="Watch how a clean is done"
        lead="From the sheets going down to the parts coming out, filmed at homes in Chiang Mai."
        moreLabel="More videos on Facebook"
      />

      <RecentJobs
        lang="en"
        slugs={["lang-air", "som-air"]}
        eyebrow="Recent jobs, photographed on site"
        heading="Before and after, from real jobs"
        lead="Photos from real jobs in Chiang Mai, from the condition I found on arrival to the finished result. A single visit often covers several units."
        note="Before and after · report in Thai"
      />

      <RecentJobs
        lang="en"
        slugs={["lang-washing-machine"]}
        eyebrow="Washing machine jobs"
        heading="Drum out, every part washed"
        lead="Recent washing machine jobs in Chiang Mai, top and front loaders, photographed before and after."
        tone="sand"
      />

      <IntlReview lang="en" />

      <section className="section" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">What happens when you book</h2>
          <p className="lead mt-3">
            Four steps, no deposit, and nothing is charged until the work is finished and you have seen it.
          </p>
          <ol className="mt-8 space-y-4">
            {[
              {
                t: "Send a photo and your area",
                d: "On LINE, in English. A photo of the indoor unit, roughly how many you have, and the district you are in is enough for me to work from.",
              },
              {
                t: "You get a price and a time",
                d: "Usually within a few hours during working hours. The figure covers the whole job, travel included, and it is what you pay at the end.",
              },
              {
                t: "I come and lay the sheets first",
                d: "Two layers over floor and furniture before anything is opened. If I find something the photo did not show, I stop and ask you before carrying on.",
              },
              {
                t: "Pay when it is done",
                d: "Cash or Thai bank transfer once you have seen the finished work — no Thai bank account needed, cash is fine. Receipt in the company name on request.",
              },
            ].map((x, i) => (
              <li key={x.t} className="card flex items-start gap-4 p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-700 text-base font-bold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-bold">{x.t}</span>
                  <span className="mt-1 block text-[15px] leading-8 text-ink-soft">{x.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-sand" lang="en">
        <div className="wrap">
          <h2 className="h2">Areas I cover</h2>
          <p className="lead mt-3 max-w-2xl">
            I am based in San Kamphaeng, so the eastern side of the city is quickest for me.
            I cover every sub-district of Mueang Chiang Mai — the old city, Nimman, Santitham and
            the airport side — as well as San Sai and northern Hang Dong, plus the parts of San Kamphaeng,
            Mae On, Saraphi and Doi Saket within my service range.
          </p>
          {/* เขตบริการแยกกลุ่มตามอำเภอ ชื่อตำบลเป็นอักษรโรมัน (29 ก.ย. 2569) เดิมเป็นการ์ด 57 ใบพร้อมชื่อไทย */}
          <div className="mt-8">
            <IntlCoverage lang="en" />
          </div>
          <div className="mt-7">
            <Link href="/en/areas" className="btn-ghost" data-cta="en-areas">
              See the full list of districts and sub-districts
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-sand" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">More in English</h2>
          <ul className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              { href: "/en/pricing", t: "Full price list", d: "Every service, published up front" },
              { href: "/en/cleaning", t: "Aircon cleaning", d: `Standard ${p.wash.std} THB & full strip-down deep wash` },
              { href: "/en/repair", t: "Air conditioner repair", d: "Measured and shown before any quote" },
              { href: "/en/installation", t: "Installation and relocation", d: "Units bought online welcome" },
              { href: "/en/washing-machine", t: "Washing machine deep clean", d: "Drum out, every part washed" },
              { href: "/en/about", t: "About Arm and the company", d: "Registered company, who comes to your home" },
              { href: "/en/work", t: "Real jobs, before and after", d: "Aircon and washing machine photos" },
              { href: "/en/case-study", t: "Case reports", d: "What I found, what I did, with photos" },
              { href: "/en/blog", t: "Aircon and washer guides", d: "Problems, prices and care, from a working technician" },
              { href: "/en/areas", t: "Areas I cover", d: "A page for each area, with local notes" },
              { href: "/en/condo", t: "Condo aircon cleaning", d: "No balcony needed, move-out cleaning" },
              { href: "/en/airbnb", t: "Airbnb and rentals", d: "Cleaning between guests" },
            ].map((x) => (
              <li key={x.href}>
                <Link
                  href={x.href}
                  className="card flex h-full flex-col justify-between gap-2 p-5 transition-all hover:shadow-lift"
                >
                  <span className="font-bold">{x.t}</span>
                  <span className="text-sm text-ink-soft">{x.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="card group px-5 py-4 sm:px-6">
                <summary className="cursor-pointer list-none text-base font-semibold sm:text-lg">
                  {f.q}
                </summary>
                <p className="mt-3 text-[15px] leading-8 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0" lang="en">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl band-dark px-6 py-14 text-center sm:px-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Get a quote today</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-brand-100">
              Send me the number of units, roughly what size they are, and your area. I will give you
              a price before anyone comes out. LINE is easiest for English.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={site.lineUrl} target="_blank" rel="noopener" data-cta="en-band-line" className="btn-line px-7 py-4 text-lg">
                <IconLine className="h-5 w-5" />
                LINE {site.lineId}
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn-call px-7 py-4 text-lg">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-brand-200">
              <IconClock className="h-4 w-4" />
              Mon–Sat 8:00–18:00, other times by appointment at an extra charge
              <IconShield className="ml-3 h-4 w-4" />
              VAT tax invoice available
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
