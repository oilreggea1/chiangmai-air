import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site, p, btu, coverage } from "@/lib/site";
import { breadcrumbSchema, faqSchema, intlServiceSchema, jsonLd } from "@/lib/schema";
import { clipDesc, share } from "@/lib/seo";
import { IconPhone, IconLine, IconCheck, IconChevron, IconShield, IconClock, IconPin } from "@/components/Icons";
import { RecentJobs } from "@/components/RecentJobs";
import { PaymentBox } from "@/components/PaymentBox";

const title = `Aircon Cleaning in Chiang Mai from ${p.wash.std} THB | Pro Fresh Care`;
const description = clipDesc(
  `Wall-mounted aircon cleaning in Chiang Mai by Arm. ${p.wash.std} THB per unit (${p.wash.stdBulk} THB for 3+ units), 30-day drip warranty, no travel fee across ${coverage.length} districts.`,
);

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "aircon cleaning Chiang Mai", "AC cleaning Chiang Mai", "air conditioner cleaning Chiang Mai",
    "aircon service Chiang Mai", "deep aircon cleaning Chiang Mai", "condo aircon cleaning Chiang Mai",
    "PM2.5 aircon cleaning Chiang Mai",
  ],
  alternates: {
    canonical: "/en/cleaning",
    languages: { "th-TH": "/service/lang-air", "en-US": "/en/cleaning", "zh-CN": "/zh/cleaning", "x-default": "/service/lang-air" },
  },
  ...share({ title, description, path: "/en/cleaning", locale: "en_US", image: { src: "/ad-covers-en/cleaning.webp", alt: title } }),
};

const trail = [
  { name: "Home", path: "/" },
  { name: "English", path: "/en" },
  { name: "Aircon Cleaning", path: "/en/cleaning" },
];

const packages = [
  {
    name: `Standard wall unit (${btu.washStd} BTU)`,
    price: `${p.wash.std} THB`,
    note: `3 or more units: ${p.wash.stdBulk} THB each · 30-day drip warranty`,
  },
  {
    name: `Large wall unit (${btu.washBig} BTU)`,
    price: `${p.wash.big} THB`,
    note: `2 or more units: ${p.wash.bigBulk} THB each · 30-day drip warranty`,
  },
  {
    name: "Premium Full Wash (100% strip-down)",
    price: `${p.wash.premium} THB`,
    note: "Blower wheel & drain tray removed and washed separately · 60-day warranty",
  },
  {
    name: "Ceiling-suspended / 4-way cassette",
    price: `From ${p.wash.suspended} / ${p.wash.cassette} THB`,
    note: "Final quote confirmed upfront based on BTU and ceiling height",
  },
];

const steps = [
  {
    t: "Test and isolate power",
    d: "I test the unit before touching anything, turn off the breaker, and cover walls, beds, or furniture below the indoor unit.",
  },
  {
    t: "Remove covers and filters",
    d: "Front panel, louvers, and mesh filters come off and are washed separately so trapped Chiang Mai dust and PM2.5 soot are removed.",
  },
  {
    t: "High-pressure coil wash & drain flush",
    d: "Waterproof catchment bag goes around the unit. Evaporator coils, blower fan, and condensate drain line are flushed clean.",
  },
  {
    t: "Outdoor unit rinse & final check",
    d: "I rinse the outdoor condenser coil (when safely accessible), reassemble, check airflow and refrigerant level without upselling gas you do not need.",
  },
];

const faqs = [
  {
    q: "How much does aircon cleaning cost in Chiang Mai?",
    a: `Standard wall-mounted units (${btu.washStd} BTU) are ${p.wash.std} THB per unit, or ${p.wash.stdBulk} THB per unit for 3 or more units. Larger wall units (${btu.washBig} BTU) are ${p.wash.big} THB (${p.wash.bigBulk} THB for 2+). Full strip-down deep cleaning is ${p.wash.premium} THB depending on BTU.`,
  },
  {
    q: "Do you charge a travel fee?",
    a: `No travel fee inside our ${coverage.length}-district Chiang Mai coverage area (Mueang Chiang Mai, San Sai, San Kamphaeng, Saraphi, Doi Saket, Hang Dong, and Mae On).`,
  },
  {
    q: "Will you try to upsell a refrigerant (gas) refill?",
    a: `No. An air conditioner is a sealed loop and does not use up gas during normal operation. I measure pressure in front of you and only charge (${p.repair.refrigerantPerLb} THB per lb for R32/R410A) if the system is genuinely low.`,
  },
  {
    q: "Can you clean condo aircons and handle juristic office rules?",
    a: "Yes. I clean condos across Nimman, Old City, Santitham, Mae Hia, and Central Festival areas regularly, bring full drop sheets and catchment bags, and follow building work hours.",
  },
  {
    q: "What warranty is included after cleaning?",
    a: "Standard wall-unit cleaning includes a 30-day drip warranty; Premium Full Wash includes a 60-day warranty. If the unit drips after cleaning, I come back to fix it at no extra charge.",
  },
];

export default function EnCleaningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(intlServiceSchema("en", "cleaning"))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      <div className="bg-gradient-to-b from-brand-50 to-white" lang="en">
        <div className="wrap pt-6">
          <Link href="/en" className="text-sm text-ink-soft hover:text-brand-700">← Back to English overview</Link>
        </div>

        <section className="wrap grid items-center gap-10 pt-8 pb-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">
              <IconPin className="h-4 w-4" />
              Chiang Mai · No travel fee in {coverage.length} districts
            </p>
            <h1 className="mt-5 text-[clamp(2.05rem,1.35rem+2.6vw,3rem)] leading-[1.3] font-extrabold">
              Aircon cleaning in Chiang Mai
            </h1>
            <p className="lead mt-5">
              Transparent pricing by Arm (Pro Fresh Care). Standard wall-unit cleaning is{" "}
              <strong>{p.wash.std} THB</strong> ({p.wash.stdBulk} THB for 3+ units) with a 30-day drip warranty,
              mess-free catchment bags, and honest checks — never an unnecessary gas refill.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.lineUrl} target="_blank" rel="noopener" className="btn-line px-6 py-3.5 text-lg" data-cta="en-cleaning-line">
                <IconLine className="h-5 w-5" />
                Book on LINE ({site.lineId})
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn-call px-6 py-3.5 text-lg" data-cta="en-cleaning-call">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              Mon–Sat 8:00–18:00 · Tax invoice available · Condo &amp; house friendly
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lift ring-1 ring-slate-200">
            <Image
              src="/ad-covers-en/cleaning.webp"
              alt="Aircon cleaning in Chiang Mai by Pro Fresh Care — wall unit from 450 THB"
              width={1200}
              height={630}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="aspect-[1200/630] w-full bg-slate-900 object-cover"
            />
          </div>
        </section>
      </div>

      <section className="section" lang="en">
        <div className="wrap max-w-4xl">
          <h2 className="h2">Clear aircon cleaning prices</h2>
          <p className="lead mt-3">
            Every price below is confirmed before I start. Send a quick photo of your unit on LINE if you are unsure of the type.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {packages.map((item) => (
              <div key={item.name} className="card p-6">
                <p className="font-bold">{item.name}</p>
                <p className="mt-2 text-2xl font-extrabold text-brand-700">{item.price}</p>
                <p className="mt-2 text-sm leading-7 text-ink-soft">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand" lang="en">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2">What happens during a standard clean</h2>
            <ol className="mt-7 space-y-5">
              {steps.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-bold">{s.t}</h3>
                    <p className="mt-1.5 text-[15px] leading-8 text-ink-soft">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="h2">Why expats &amp; condo owners book us</h2>
            <ul className="mt-7 space-y-3.5">
              {[
                "Upfront fixed rates — same local price for Thai and international customers.",
                "Floor, bed, and wall protection included on every condo and house job.",
                "Drain line flushed to stop water dripping and musty smells.",
                "Direct communication on LINE in English or Thai with Arm himself.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <IconCheck className="mt-1 h-5 w-5 shrink-0 text-mint" />
                  <span className="text-[15px] leading-8 text-ink-soft">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="card p-5">
                <IconShield className="h-6 w-6 text-brand-600" />
                <p className="mt-3 text-sm leading-7 text-ink-soft">30-day drip warranty on standard washes and 60 days on Premium Full Wash.</p>
              </div>
              <div className="card p-5">
                <IconClock className="h-6 w-6 text-brand-600" />
                <p className="mt-3 text-sm leading-7 text-ink-soft">About 45–60 minutes per wall unit. Recommended twice a year around Chiang Mai smog season.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RecentJobs
        lang="en"
        slugs={["lang-air"]}
        eyebrow="Recent jobs"
        heading="Recent aircon cleaning jobs in Chiang Mai"
        lead="Real before-and-after photos from recent Chiang Mai aircon cleaning jobs."
      />

      <section className="section" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">Service areas in Chiang Mai</h2>
          <p className="lead mt-3">
            No travel fee across {coverage.length} Chiang Mai districts: Mueang Chiang Mai (Old City, Nimman, Santitham, Wat Ket, Mae Hia, Suthep), San Sai, San Kamphaeng, Saraphi, Doi Saket, Hang Dong, and Mae On.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/en/pricing" className="btn-ghost">
              Full price list
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/en/condo" className="btn-ghost">
              Condo aircon service
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/en/repair" className="btn-ghost">
              Aircon repair
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PaymentBox lang="en" />

      <section className="section bg-sand" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">Frequently asked questions</h2>
          <div className="mt-7 space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="card p-5">
                <summary className="cursor-pointer font-bold">{f.q}</summary>
                <p className="mt-3 text-[15px] leading-8 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" lang="en">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl band-dark px-6 py-14 text-center sm:px-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Book your aircon clean</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-brand-100">
              Send a photo of your units, how many you have, and your area in Chiang Mai. I will confirm
              the total price and next open slot before anyone comes out.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={site.lineUrl} target="_blank" rel="noopener" data-cta="en-cleaning-band-line" className="btn-line px-7 py-4 text-lg">
                <IconLine className="h-5 w-5" />
                LINE {site.lineId}
              </a>
              <a href={`tel:${site.phoneTel}`} data-cta="en-cleaning-band-call" className="btn-call px-7 py-4 text-lg">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-brand-200">
              <IconClock className="h-4 w-4" />
              Mon–Sat 8:00–18:00, other times by appointment at an extra charge
              <IconShield className="ml-2 h-4 w-4" />
              VAT tax invoice available
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
