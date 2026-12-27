import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site, pricing, p, btu } from "@/lib/site";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import { clipDesc, share } from "@/lib/seo";
import { PriceCalculator } from "@/components/PriceCalculator";
import { calcRows } from "@/lib/calc-rows";
import { PaymentBox } from "@/components/PaymentBox";
import { IconPhone, IconLine, IconCheck, IconChevron, IconClock, IconShield } from "@/components/Icons";

const title = "Aircon Cleaning Prices in Chiang Mai | Pro Fresh Care";
const description = clipDesc(
  `Published prices in Chiang Mai: wall-unit clean ${p.wash.std} THB (${p.wash.stdBulk} for 3+), strip-down ${p.wash.premium} THB, installation from ${p.install.small} THB, washer + AC combo ${p.promo99.topLoadBundle} THB.`,
);

export const metadata: Metadata = {
  // absolute กันไม่ให้ template ภาษาไทยจาก layout มาต่อท้าย
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/en/pricing",
    languages: { "th-TH": "/price", "en-US": "/en/pricing", "zh-CN": "/zh/pricing", "x-default": "/price" },
  },
  ...share({ title, description, path: `/en/pricing`, locale: "en_US", image: { src: "/ad-covers-en/pricing.webp", alt: title } }),
};

const trail = [
  { name: "Home", path: "/" },
  { name: "English", path: "/en" },
  { name: "Prices", path: "/en/pricing" },
];

/**
 * ชื่อกลุ่ม รายการ ราคา และหมายเหตุภาษาอังกฤษ อยู่ในตาราง pricing ของ lib/site.ts (groupEn/labelEn/priceEn/noteEn)
 * แหล่งเดียวกับราคาไทย — 24 ก.ย. 2569 ก่อนหน้านี้หน้านี้แปลแค่ชื่อกลุ่ม รายการยังเป็นไทย
 * ลูกค้าต่างชาติจึงเห็นตัวเลขแต่ไม่รู้ว่าแถวไหนคืออะไร
 */

const faqs = [
  {
    q: "Is the price the same for everyone?",
    a: "Yes. One price for every customer, quoted in full before I start work. The quoted figure is the final figure.",
  },
  {
    q: "Is travel to my area included?",
    a: "Yes, inside my service area there is no separate travel fee. That covers every sub-district of Mueang Chiang Mai — Nimman, the old city, Santitham and the airport side — as well as San Sai and northern Hang Dong, plus the parts of San Kamphaeng, Mae On, Saraphi and Doi Saket within my service range. If you are outside it, message me and I will tell you what is possible and what the travel cost would be.",
  },
  {
    q: "How do I know which type of unit I have?",
    a: "A wall unit is the rectangular one mounted high on a wall. A cassette is the square panel set into the ceiling with air blowing out of four sides. A suspended unit hangs below the ceiling, usually in restaurants and shops. If you are unsure, send me a photo on LINE and I will tell you.",
  },
  {
    q: "Can you issue a tax invoice for my accounts?",
    a: "Yes. Cher Solutions Co., Ltd. is VAT registered, so I issue full VAT tax invoices as well as receipts in the company name."
  },
  {
    q: "What payment methods do you accept?",
    a: "Cash or Thai bank transfer on completion. I will show you the finished work and confirm the amount matches the quote before payment.",
  },
];

export default function EnPricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      <div className="bg-gradient-to-b from-brand-50 to-white" lang="en">
        <section className="wrap max-w-3xl pt-12 pb-14 text-center">
          <p className="eyebrow justify-center">Published prices · no hidden fees</p>
          <h1 className="mt-5 text-[clamp(2.05rem,1.35rem+2.6vw,3rem)] leading-[1.3] font-extrabold">
            Aircon cleaning prices in Chiang Mai
          </h1>
          <p className="lead mt-5">
            Every rate I charge is here — one price for every customer.
            I confirm the total with you before I start.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={site.lineUrl} target="_blank" rel="noopener" className="btn-line px-6 py-3.5" data-cta="en-price-line">
              <IconLine className="h-5 w-5" />
              Get a quote on LINE
            </a>
            <a href={`tel:${site.phoneTel}`} className="btn-call px-6 py-3.5" data-cta="en-price-call">
              <IconPhone className="h-5 w-5" />
              {site.phone}
            </a>
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl shadow-lift ring-1 ring-slate-200">
            <Image
              src="/ad-covers-en/pricing.webp"
              alt="Transparent 2027 Chiang Mai aircon and washing machine cleaning price list"
              width={1200}
              height={630}
              priority
              sizes="(max-width: 768px) 100vw, 720px"
              className="aspect-[1200/630] w-full bg-slate-900 object-cover"
            />
          </div>
        </section>
      </div>

      <section className="section pt-4" lang="en">
        <div className="wrap max-w-4xl space-y-6">
          {pricing.map((g) => {
            const enLink =
              "hrefEn" in g && g.hrefEn
                ? { href: g.hrefEn, label: g.hrefEnLabel }
                : g.href === "/service/lang-air"
                  ? { href: "/en/cleaning", label: "Aircon cleaning details in English" }
                  : null;
            return (
              <div key={g.group} className="card p-6 sm:p-7">
                <h2 className="text-lg font-bold sm:text-xl">{g.groupEn}</h2>
                <ul className="mt-5 divide-y divide-slate-100">
                  {g.items.map((it) => (
                    <li key={it.label} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="text-[15px] leading-7 text-ink-soft">{it.labelEn}</span>
                      <span className="shrink-0 font-bold text-brand-700">{it.priceEn}</span>
                    </li>
                  ))}
                </ul>
                {g.noteEn && <p className="mt-4 text-sm leading-7 text-ink-soft">{g.noteEn}</p>}
                {enLink && (
                  <Link href={enLink.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
                    {enLink.label}
                    <IconChevron className="h-4 w-4" />
                  </Link>
                )}
              </div>
            );
          })}
          <p className="text-sm leading-7 text-ink-soft">
            All prices are in Thai baht and are what you pay, with no travel fee inside my service area.
            If any line is unclear, message me on LINE and I will explain it. I use a translation app, so short plain sentences work best.
          </p>
        </div>
      </section>

      {/* ตัวคิดค่าบริการเดียวกับหน้าไทย (29 ก.ย. 2569) */}
      <section className="section pt-0" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">Work out the total for your home</h2>
          <p className="lead mt-3">Pick the job type and the number of units. Multi-unit rates are applied automatically.</p>
          <div className="mt-7">
            <PriceCalculator rows={calcRows(undefined, "en")} lineAir={site.lineId} lineWasher={site.lineId2} lang="en" />
          </div>
        </div>
      </section>

      <PaymentBox lang="en" />

      <section className="section bg-sand" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">What is included in every job</h2>
          <ul className="mt-6 space-y-3.5">
            {[
              "A firm price before I start. If I find something extra on site, I stop and ask you first.",
              "Two layers of sheeting over the floor and furniture, and the area cleaned up before I leave.",
              "Refrigerant measured in front of you. If it is not low, I tell you and I do not top it up.",
              "The old part shown to you whenever something is replaced.",
              "Every clean includes a disinfectant spray. Warranty against drips is 30 days after a standard clean and 60 days after a full strip-down clean, 30 days on repairs, and up to 1 year on a new installation.",
              `Combo washer + 1 wall AC (${btu.washStd} BTU) in one visit: top loader + AC ${p.promo99.topLoadBundle} THB · front loader + AC ${p.promo99.frontLoadBundle} THB, 30-day warranty.`,
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <IconCheck className="mt-1 h-5 w-5 shrink-0 text-mint" />
                <span className="text-[15px] leading-8 text-ink-soft">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" lang="en">
        <div className="wrap max-w-3xl">
          <h2 className="h2">Common questions</h2>
          <div className="mt-7 space-y-5">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="font-bold">{f.q}</h3>
                <p className="mt-2.5 text-[15px] leading-8 text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/en" className="btn-ghost">
              Back to English home
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/en/service-terms" className="btn-ghost">
              What&apos;s included and warranty
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/en/areas" className="btn-ghost">
              Areas I cover
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/price" className="btn-ghost" hrefLang="th">
              ดูราคาภาษาไทย
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section pt-0" lang="en">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl band-dark px-6 py-14 text-center sm:px-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Get a quote today</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-brand-100">
              Send the number of units, roughly what size they are, and your area in Chiang Mai.
              I confirm the total price before starting. LINE is easiest for English.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={site.lineUrl} target="_blank" rel="noopener" data-cta="en-price-band-line" className="btn-line px-7 py-4 text-lg">
                <IconLine className="h-5 w-5" />
                LINE {site.lineId}
              </a>
              <a href={`tel:${site.phoneTel}`} data-cta="en-price-band-call" className="btn-call px-7 py-4 text-lg">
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
