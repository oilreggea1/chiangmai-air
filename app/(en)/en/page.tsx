import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site, heroPhotos, coverage, coverageTotal, thumbOf, p, btu, airPackageFrom } from "@/lib/site";
import { workCases } from "@/lib/work-cases";
import { jobs } from "@/lib/jobs";
import { intlArticles } from "@/content/articles-intl";
import { intlBlogCover } from "@/components/IntlArticle";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import { share } from "@/lib/seo";
import {
  IconPhone,
  IconLine,
  IconCheck,
  IconPin,
  IconClock,
  IconSnow,
  IconWrench,
  IconInstall,
  IconMove,
  IconWasher,
  IconShield,
  IconChevron,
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
  ...share({
    title,
    description,
    path: "/en",
    type: "website",
    locale: "en_US",
    image: { src: "/ad-covers-en/cleaning.webp", alt: title },
  }),
};

const trail = [
  { name: "Home", path: "/" },
  { name: "English", path: "/en" },
];

const servicesEn = [
  {
    icon: IconSnow,
    cover: "/ad-covers-en/cleaning.webp",
    tag: "Most Popular",
    name: "Aircon cleaning",
    price: `${p.wash.std} THB · ${p.wash.stdBulk} for 3+`,
    href: "/en/cleaning",
    linkLabel: "Cleaning details & warranty",
    desc: `Standard clean ${p.wash.std} THB per wall unit, or ${p.wash.stdBulk} THB each for three or more. Full strip-down clean is ${p.wash.premium} THB depending on size — I remove the blower wheel and every removable part and wash them separately. Both finish with a disinfectant spray. Drip warranty: 30 days standard, 60 days full strip-down.`,
  },
  {
    icon: IconWrench,
    cover: "/ad-covers-en/repair.webp",
    tag: "Within 24h",
    name: "AC repair",
    price: `${p.repair.diagnostic} THB diagnostic`,
    href: "/en/repair",
    linkLabel: "Repair & refrigerant rates",
    desc: `Not cooling, water dripping, strange noises, unit cutting out. I charge ${p.repair.diagnostic} THB to diagnose it, and I take that off the bill if you go ahead with the repair. I quote you before I touch anything.`,
  },
  {
    icon: IconInstall,
    cover: "/ad-covers-en/installation.webp",
    tag: "Up to 1-Yr Warranty",
    name: "New installation",
    price: `from ${p.install.small} THB`,
    href: "/en/installation",
    linkLabel: "Installation checklist",
    desc: `${p.install.small} THB for ${btu.installSmall} BTU, ${p.install.large} THB for ${btu.installLarge} BTU. I vacuum the line set fully on every installation — the step that protects the compressor long-term. Includes wall bracket, up to 4 m of piping and trunking. Warranty up to 1 year.`,
  },
  {
    icon: IconMove,
    cover: "/ad-covers-en/relocation.webp",
    tag: "Gas Recovered",
    name: "Relocation",
    price: `${p.install.relocate} THB`,
    href: "/en/installation",
    linkLabel: "Relocation details",
    desc: `Moving house or changing rooms. I pump the refrigerant back into the condenser before disconnecting, so you are not paying for a full recharge afterwards. Removal only is ${p.install.removeOnly} THB.`,
  },
  {
    icon: IconSnow,
    cover: "/ad-covers-en/commercial.webp",
    tag: "Cafés & Offices",
    name: "Suspended and ceiling units",
    price: `from ${p.wash.suspended} THB`,
    href: "/en/pricing",
    linkLabel: "Full commercial rates",
    desc: `Restaurants, cafés and offices usually have units suspended below or recessed into the ceiling. Suspended units from ${p.wash.suspended} THB, ceiling-recessed from ${p.wash.cassette} THB. Final price depends on unit size and ceiling height, confirmed before I start.`,
  },
  {
    icon: IconInstall,
    cover: "/ad-covers-en/buy-ac.webp",
    tag: "Supply + Fit",
    name: "Buying a unit and trade-ins",
    price: `from ${airPackageFrom} THB fitted`,
    href: "/en/pricing",
    linkLabel: "See new unit packages",
    desc: "I supply and fit both new inverter and checked second-hand units myself, with warranty covering both unit and installation. Second-hand units carry a 1 month warranty. Trade-in of your old unit is available after on-site inspection.",
  },
  {
    icon: IconWasher,
    cover: "/ad-covers-en/washing-machine.webp",
    tag: "Full Drum Out",
    name: "Washing machine drum clean",
    price: `from ${p.washer.topLoad} THB`,
    href: "/en/washing-machine",
    linkLabel: "Washing machine rates",
    desc: `I take the drum out and wash every removable part — where mould and slime hide outside the tub. Top loaders start at ${p.washer.topLoad} THB; front loaders start at ${p.washer.frontLoad} THB. Around three hours per machine, 30-day warranty.`,
  },
];

const featuredGuideSlugs = [
  "pm25-lang-air-chiangmai",
  "air-mai-yen-sa-het",
  "rakha-lang-air-chiangmai-2569",
  "lang-khrueang-sak-pha-lae-lang-air-combo",
  "rakha-lang-thang-sak-pha",
  "khop-yang-sak-pha-khuen-ra",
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
    src: "/work/air-2569-19.jpg",
    alt: "Two washed filter screens laid on a pale tiled floor, the mesh clear again with no dust left on it",
    cap: "The same kind of screen once it is clean",
  },
];

export default function EnglishPage() {
  const allEnGuides = intlArticles("en");
  const featuredGuides = featuredGuideSlugs
    .map((slug) => allEnGuides.find((a) => a.slug === slug))
    .filter((a): a is (typeof allEnGuides)[number] => Boolean(a));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      {/* ---------- 1. DEEP NAVY MODERN SPLIT HERO ---------- */}
      <section className="hero-navy relative overflow-hidden text-white" lang="en">
        <div className="wrap relative grid gap-10 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-14 lg:pt-16 lg:pb-28">
          <div className="min-w-0">
            <p className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-sky-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-100 backdrop-blur-md">
              <IconPin className="h-3.5 w-3.5 shrink-0 text-sky-300" />
              <span>
                Based in San Kamphaeng · Zero travel fee across {coverage.length} Chiang Mai districts
              </span>
            </p>

            <h1 className="mt-5 text-[clamp(1.95rem,1.35rem+2.5vw,3.2rem)] leading-[1.24] font-extrabold text-white text-balance">
              Aircon cleaning &amp; AC repair in{" "}
              <span className="whitespace-nowrap bg-gradient-to-r from-sky-300 via-cyan-200 to-sky-300 bg-clip-text text-transparent">
                Chiang Mai
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.85] text-slate-200 sm:text-[1.08rem]">
              I am Arm, and I do the work myself. Every rate is published upfront, you get the exact total before
              I start, and the floor and furniture are sheeted with two layers before anything comes apart.
              Message me a photo on LINE for a same-day quote.
            </p>

            <ul className="mt-6 flex max-w-xl flex-wrap gap-2">
              {[
                `Registered: ${site.legalNameEn}`,
                "Arm does the work himself",
                "No deposit · Pay after work",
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
              <a
                href={site.lineUrl}
                target="_blank"
                rel="noopener"
                className="btn-line px-7 py-4 text-base sm:text-lg"
                data-cta="en-line"
              >
                <IconLine className="h-5 w-5" />
                Message on LINE (Easiest)
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn-warm px-7 py-4 text-base sm:text-lg" data-cta="en-call">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>

            <p className="mt-3.5 max-w-xl text-sm leading-6 text-slate-300">
              AC LINE {site.lineId} · Washing machine LINE {site.lineId2} · Mon–Sat 8:00–18:00 (after-hours by appointment)
            </p>
          </div>

          {/* Right column: Layered photo composition with 2 floating glass cards */}
          <div className="relative min-w-0">
            <div className="overflow-hidden rounded-[28px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.55)] ring-1 ring-white/20">
              <Image
                src={heroPhotos.en.src}
                alt={heroPhotos.en.alt}
                width={900}
                height={1200}
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-[4/4.5]"
              />
            </div>

            <div className="absolute top-3 right-3 max-w-[calc(100%-1.5rem)] rounded-2xl bg-white/92 px-3.5 py-2.5 text-slate-900 shadow-2xl ring-1 ring-white/60 backdrop-blur-md sm:top-4 sm:right-4 sm:px-4 sm:py-3">
              <p className="text-sm font-extrabold text-slate-900 sm:text-base">
                AC wash from <span className="whitespace-nowrap text-brand-700">{p.wash.stdBulk} THB</span>
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">
                3+ wall units · Single <span className="whitespace-nowrap font-bold text-slate-800">{p.wash.std} THB</span>
              </p>
            </div>

            <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#0B192C]/88 px-4 py-3 text-white shadow-2xl backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:py-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-400/20 text-sky-300 ring-1 ring-sky-300/30">
                <IconShield className="h-5 w-5" />
              </span>
              <span className="min-w-0 text-xs leading-snug sm:text-sm">
                <strong className="block font-bold text-white">Exact quote before I start</strong>
                <span className="mt-0.5 block text-slate-200">Free refrigerant gauge check · Pay after work</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 2. FLOATING 4-COLUMN TRUST METRICS BAR ---------- */}
      <section className="relative z-10 bg-sand pb-6 sm:pb-8" lang="en" aria-label="Service highlights">
        <div className="wrap">
          <div className="-mt-10 rounded-[24px] border border-slate-200/90 bg-white p-5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14)] sm:-mt-12 sm:p-7">
            <dl className="grid grid-cols-2 gap-x-5 gap-y-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
              {[
                {
                  id: "rate",
                  k: (
                    <>
                      From <span className="whitespace-nowrap">{p.wash.stdBulk} THB</span>
                    </>
                  ),
                  v: (
                    <>
                      3+ wall units · <span className="whitespace-nowrap">Single {p.wash.std} THB</span>
                    </>
                  ),
                },
                {
                  id: "proof",
                  k: (
                    <span className="whitespace-nowrap">
                      {workCases.length} cases · {jobs.length} jobs
                    </span>
                  ),
                  v: "Real before & after photos on site",
                },
                {
                  id: "warranty",
                  k: <span className="whitespace-nowrap">30–60 days</span>,
                  v: "Drip warranty · Up to 1-yr installation",
                },
                {
                  id: "coverage",
                  k: (
                    <span className="whitespace-nowrap">
                      {coverage.length} districts · {coverageTotal} areas
                    </span>
                  ),
                  v: "Zero travel fee · VAT tax invoice ready",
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

      {/* ---------- 3. SERVICES & CALCULATOR ---------- */}
      <section className="section bg-sand pt-10 sm:pt-14" id="services" lang="en">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconShield className="h-3.5 w-3.5" />
              Services &amp; published rates
            </p>
            <h2 className="h2 mt-4">What I do across Chiang Mai</h2>
            <p className="lead mt-3">
              Aircon cleaning, repairs, new installations, relocations, and full washing machine drum disassembly —
              same published rates for locals and expats.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesEn.slice(0, 6).map((s) => (
              <div key={s.name} className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift">
                <Link href={s.href} className="block overflow-hidden bg-slate-900">
                  <Image
                    src={s.cover}
                    alt={`${s.name} in Chiang Mai — ${s.price}`}
                    width={1200}
                    height={630}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-sky-200/80 bg-sky-50 px-3 py-1 text-xs font-bold text-brand-700">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink">{s.name}</h3>
                  <p className="mt-1 text-sm font-extrabold text-brand-700">{s.price}</p>
                  <p className="mt-3 flex-1 text-[15px] leading-7 text-ink-soft">{s.desc}</p>
                  <Link
                    href={s.href}
                    className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand-700 hover:underline"
                  >
                    {s.linkLabel}
                    <IconChevron className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {(() => {
            const w = servicesEn[6];
            return (
              <div className="card group mt-6 grid overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lift lg:grid-cols-[1.05fr_1fr] lg:items-center">
                <Link href={w.href} className="block h-full overflow-hidden bg-slate-900">
                  <Image
                    src={w.cover}
                    alt={`${w.name} in Chiang Mai — ${w.price}`}
                    width={1200}
                    height={630}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-[1200/630] h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-50 to-sky-100 text-brand-700 ring-1 ring-sky-200/70">
                      <w.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">
                      {w.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-ink">{w.name}</h3>
                  <p className="mt-1 text-base font-extrabold text-brand-700">{w.price}</p>
                  <p className="mt-3 text-[15px] leading-7 text-ink-soft">{w.desc}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={site.lineUrl2}
                      target="_blank"
                      rel="noopener"
                      className="btn-line px-5 py-2.5 text-sm"
                      data-cta="en-washer-card-line"
                    >
                      <IconLine className="h-4 w-4" />
                      LINE {site.lineId2}
                    </a>
                    <Link
                      href={w.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      {w.linkLabel}
                      <IconChevron className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })()}

          <p className="mt-6 text-sm leading-7 text-ink-soft">
            Refrigerant is <span className="whitespace-nowrap font-semibold text-ink">{p.repair.refrigerantPerLb} THB / lb</span>{" "}
            for both R32 and R410A. Pressure is measured in front of you at no charge first, so you only pay if a top-up is truly needed.
          </p>

          <div className="mx-auto mt-10 max-w-3xl">
            <PriceCalculator rows={calcRows(undefined, "en")} lineAir={site.lineId} lineWasher={site.lineId2} lang="en" />
          </div>
        </div>
      </section>

      {/* ---------- 4. STANDOUT POPULAR PACKAGES ---------- */}
      <section className="section bg-white" id="price" lang="en">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">
              <IconCheck className="h-3.5 w-3.5" />
              Popular packages
            </p>
            <h2 className="h2 mt-4">Clear, transparent pricing</h2>
            <p className="lead mt-3">
              The price listed is what you pay. Any site-specific extra is quoted and agreed with you before work begins.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Standard Wall Wash",
                tag: "Best Everyday Value",
                price: p.wash.std,
                unit: "THB / unit",
                href: "/en/cleaning",
                linkLabel: "See standard cleaning steps",
                note: `${btu.washStd} BTU · 30-day drip warranty`,
                feats: [
                  "Filters, front panel & drain tray washed",
                  "Indoor coil & outdoor condenser pressure-washed",
                  "Blower wheel cleaned + disinfectant spray",
                  `3+ units drop to ${p.wash.stdBulk} THB each`,
                ],
                popular: false,
              },
              {
                name: "Premium Full Strip Wash",
                tag: "Deepest Clean",
                price: p.wash.premium,
                unit: "THB / unit",
                href: "/en/cleaning",
                linkLabel: "Standard vs full strip-down",
                note: "100% disassembled · depending on BTU size · 60-day warranty",
                feats: [
                  "Every removable part taken out & washed separately",
                  "Blower wheel fully removed to clear deep mould",
                  "Coil cleaning solution for stubborn grime & odor",
                  "Ideal for musty units or long-uncleaned aircons",
                ],
                popular: true,
              },
              {
                name: "New AC Installation",
                tag: "Complete With Parts",
                price: p.install.small,
                unit: "THB starting",
                href: "/en/installation",
                linkLabel: "See installation inclusions",
                note: `${btu.installSmall} BTU · Up to 1-year warranty`,
                feats: [
                  "Full vacuum pump pull on every unit",
                  "Wall bracket, up to 4 m copper pipe & trunking",
                  "Spirit-level alignment to prevent water drips",
                  `${btu.installLarge} BTU at ${p.install.large} THB`,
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
                      data-cta="en-price-card-line"
                    >
                      <IconLine className="h-4 w-4" />
                      Book on LINE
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
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {pkg.feats.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm leading-7 text-ink-soft">
                        <IconCheck className="mt-1.5 h-4 w-4 shrink-0 text-mint" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-2.5 pt-7">
                    <a
                      href={site.lineUrl}
                      target="_blank"
                      rel="noopener"
                      className="btn-ghost w-full py-3 text-sm"
                      data-cta="en-price-card-line"
                    >
                      <IconLine className="h-4 w-4 text-[#06C755]" />
                      Ask on LINE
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
        </div>
      </section>

      {/* ---------- 5. DEEP NAVY VISUAL BREAK: WHY CHOOSE ARM + 4-STEP PROCESS ---------- */}
      <section className="section relative overflow-hidden bg-[#0B192C] text-white" lang="en">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200">
              <IconShield className="h-3.5 w-3.5 text-sky-300" />
              Standards &amp; booking flow
            </p>
            <h2 className="mt-4 text-[clamp(1.65rem,1.2rem+1.6vw,2.45rem)] leading-[1.3] font-extrabold text-white text-balance">
              Why people call me back
            </h2>
            <p className="mt-3 text-base leading-8 text-slate-300">
              No surprise upsells, no messy floors, and honest numbers when deciding whether to repair or replace.
            </p>
          </div>

          <ul className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Every rate is published upfront. I confirm the exact figure before starting, and it does not change afterwards.",
              "Refrigerant is measured in front of you. A system that is not low does not get topped up.",
              "Old parts come back to you with a clear explanation. If a repair costs too much, I tell you honestly.",
              "Two layers of drop sheets on every cleaning job so your floor and furniture stay clean.",
              "Every clean includes disinfectant spray. Drip warranty: 30 days standard, 60 days full strip-down; repairs 30 days; install up to 1 year.",
              "Full VAT tax invoices and receipts issued under Cher Solutions Co., Ltd. for business accounts.",
            ].map((t) => (
              <li key={t} className="card-dark-glass flex items-start gap-3 rounded-2xl p-5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/20 text-emerald-300">
                  <IconCheck className="h-4 w-4" />
                </span>
                <span className="text-sm leading-7 text-slate-200">{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-14 border-t border-white/12 pt-12">
            <h3 className="text-xl font-extrabold text-white sm:text-2xl">
              What happens when you book — 4 simple steps
            </h3>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              No deposit, and nothing is paid until the job is done and you have checked it.
            </p>
            <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  t: "Send a photo & area",
                  d: "Message me on LINE in English with a photo of the unit, how many units, and your Chiang Mai area.",
                },
                {
                  t: "Get an exact quote",
                  d: "Usually within a few hours during business hours. Covers the full job with zero travel fee.",
                },
                {
                  t: "Sheets down first",
                  d: "Two protective layers over floor and furniture before opening anything. Any surprise is paused for your approval.",
                },
                {
                  t: "Pay after inspection",
                  d: "Cash or Thai bank transfer once finished. Full company receipt or VAT tax invoice available.",
                },
              ].map((x, i) => (
                <li key={x.t} className="card-dark-glass flex h-full flex-col rounded-2xl p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-400/20 text-sm font-extrabold text-sky-300 ring-1 ring-sky-300/30">
                    0{i + 1}
                  </span>
                  <h4 className="mt-4 font-bold text-white">{x.t}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{x.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- 6. FEATURED GUIDES WITH NEW AD-STYLE ENGLISH COVERS ---------- */}
      <section className="section bg-sand" lang="en">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">
                <IconSnow className="h-3.5 w-3.5" />
                Practical guides · {allEnGuides.length} articles
              </p>
              <h2 className="h2 mt-4">Aircon &amp; washing machine guides for Chiang Mai</h2>
              <p className="lead mt-3">
                Written from real jobs across Chiang Mai — burning season PM2.5 prep, transparent rates, troubleshooting, and washer care.
              </p>
            </div>
            <Link href="/en/blog" className="btn-ghost shrink-0 self-start sm:self-auto" data-cta="en-home-blog-all">
              Browse all {allEnGuides.length} guides
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid-auto-cards mt-9">
            {featuredGuides.map((a) => (
              <Link
                key={a.slug}
                href={`/en/blog/${a.slug}`}
                className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <Image
                  src={intlBlogCover("en", a.slug)}
                  alt={a.image?.alt ?? a.h1}
                  width={1200}
                  height={630}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-[1200/630] w-full bg-slate-900 object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold text-accent">{a.category}</p>
                  <h3 className="mt-2 text-base leading-[1.45] font-bold text-ink group-hover:text-brand-700">
                    {a.h1}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700">
                    Read guide
                    <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 7. BURNING SEASON NOTE ---------- */}
      <section className="section bg-white" lang="en">
        <div className="wrap max-w-4xl">
          <div className="card rounded-[24px] border-amber-200/80 bg-gradient-to-br from-amber-50/70 via-white to-sky-50/50 p-6 sm:p-9">
            <p className="eyebrow">Burning season · Feb–Apr</p>
            <h2 className="h2 mt-4">The burning season matters more than you think</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-8 text-ink-soft sm:text-base sm:leading-8">
              <p>
                If you are new to Chiang Mai, February to April is the toughest part of the year. The valley traps
                smoke from agricultural burning for weeks at a time.
              </p>
              <p>
                Standard aircon filters do not block PM2.5 — they protect the coil from coarse dust. What your aircon
                does is let you keep windows sealed while a HEPA purifier cleans the bedroom air.
              </p>
              <p>
                Soot clogs coils fast. A unit that felt fine in January can blow weakly by March, and April is peak
                heat when every technician is booked out. Cleaning before the haze arrives is far easier.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/en/blog/pm25-lang-air-chiangmai" className="btn-ghost">
                Read PM2.5 aircon guide (English)
                <IconChevron className="h-4 w-4" />
              </Link>
              <Link href="/en/blog/hong-plod-fun-chiangmai" className="btn-ghost">
                PM2.5 dust-free room guide
                <IconChevron className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 8. REAL WORK PHOTOS ---------- */}
      <section className="section bg-sand" lang="en">
        <div className="wrap">
          <h2 className="h2">What the work looks like</h2>
          <p className="lead mt-3 max-w-2xl">
            Most of the dirt sits where you cannot see it until the parts come out.
          </p>
          <ul className="grid-auto-cards mt-9">
            {workPhotos.map((ph) => (
              <li key={ph.src} className="card flex h-full flex-col overflow-hidden">
                <Image
                  src={thumbOf(ph.src)}
                  alt={ph.alt}
                  width={480}
                  height={480}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-[4/3] w-full bg-slate-100 object-cover"
                />
                <p className="px-4 py-3.5 text-sm leading-6 text-ink-soft">{ph.cap}</p>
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
        note="Before and after · full job log"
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

      {/* ---------- 9. COVERAGE ---------- */}
      <section className="section bg-sand" lang="en">
        <div className="wrap">
          <h2 className="h2">Areas I cover</h2>
          <p className="lead mt-3 max-w-2xl">
            Based in San Kamphaeng, covering {coverage.length} districts ({coverageTotal} sub-districts) with zero
            travel fee — including all of Mueang Chiang Mai (Old City, Nimman, Santitham, Airport), San Sai,
            northern Hang Dong, San Kamphaeng, Mae On, Saraphi, and Doi Saket.
          </p>
          <div className="mt-8">
            <IntlCoverage lang="en" />
          </div>
          <div className="mt-7">
            <Link href="/en/areas" className="btn-ghost" data-cta="en-areas">
              See the full list of districts and sub-districts
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 10. MORE IN ENGLISH ---------- */}
      <section className="section bg-white" lang="en">
        <div className="wrap">
          <h2 className="h2">More in English</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/en/pricing", t: "Full price list", d: "Every service, published up front" },
              { href: "/en/cleaning", t: "Aircon cleaning", d: `Standard ${p.wash.std} THB & full strip-down deep wash` },
              { href: "/en/repair", t: "Air conditioner repair", d: "Measured and shown before any quote" },
              { href: "/en/installation", t: "Installation and relocation", d: "Units bought online welcome" },
              { href: "/en/washing-machine", t: "Washing machine deep clean", d: "Drum out, every part washed" },
              { href: "/en/about", t: "About Arm and the company", d: "Registered company, who comes to your home" },
              { href: "/en/work", t: "Real jobs, before and after", d: "Aircon and washing machine photos" },
              { href: "/en/case-study", t: "Case reports", d: "What I found, what I did, with photos" },
              { href: "/en/blog", t: "Aircon and washer guides", d: "36 practical guides from a working technician" },
              { href: "/en/areas", t: "Areas I cover", d: "A page for each area, with local notes" },
              { href: "/en/condo", t: "Condo aircon cleaning", d: "No balcony needed, move-out cleaning" },
              { href: "/en/airbnb", t: "Airbnb and rentals", d: "Cleaning between guests" },
            ].map((x) => (
              <li key={x.href}>
                <Link
                  href={x.href}
                  className="card flex h-full flex-col justify-between gap-2 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="font-bold text-ink">{x.t}</span>
                  <span className="text-sm leading-6 text-ink-soft">{x.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 11. INTERACTIVE FAQ ACCORDION ---------- */}
      <section className="section bg-sand" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="card group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition-transform duration-200 group-open:rotate-90">
                    <IconChevron className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3.5 border-t border-slate-100 pt-3.5 text-[15px] leading-8 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 12. BOTTOM CTA BAND ---------- */}
      <section className="section bg-sand pt-0" lang="en">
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
              <a href={`tel:${site.phoneTel}`} className="btn-warm px-7 py-4 text-lg">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-brand-200">
              <span className="inline-flex items-center gap-1.5">
                <IconClock className="h-4 w-4" />
                Mon–Sat 8:00–18:00 (after-hours by appointment)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconShield className="h-4 w-4" />
                VAT tax invoice available
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
