import Link from "next/link";
import Image from "next/image";
import { site, coverage } from "@/lib/site";
import { IconPhone, IconLine, IconChevron, IconStar, IconCheck } from "./Icons";
import { SlotBookingLinks } from "./SlotBooking";

/** แถบ CTA ปิดท้ายทุกหน้า */
export function CtaBand({
  title = "ต้องการช่างแอร์ในเชียงใหม่",
  subtitle = "แจ้งอาการหรือรายละเอียดงานเข้ามาได้ ผมประเมินเบื้องต้นให้โดยไม่คิดค่าใช้จ่าย และแจ้งราคาให้ครบถ้วนก่อนเริ่มงาน",
  lineUrl = site.lineUrl,
  lineId = site.lineId,
}: {
  title?: string;
  subtitle?: string;
  lineUrl?: string;
  lineId?: string;
}) {
  const isWasher = lineId === site.lineId2 || lineUrl === site.lineUrl2;
  return (
    <section className="section">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-3xl band-dark px-6 py-14 text-center ring-1 ring-white/10 shadow-deep sm:px-12">
          <div className="relative">
            <h2 className="text-2xl leading-[1.38] font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-brand-100">{subtitle}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={`tel:${site.phoneTel}`} className="btn-call px-7 py-4 text-lg" data-cta="band-call">
                <IconPhone className="h-5 w-5" />
                โทรถามคิววันนี้
              </a>
              <a
                href={lineUrl}
                target="_blank"
                rel="noopener"
                aria-label={`LINE ${lineId} ส่งรูปประเมินฟรี`}
                className="btn-line px-7 py-4 text-lg"
                data-cta="band-line"
              >
                <IconLine className="h-5 w-5" />
                LINE ส่งรูปประเมินฟรี
              </a>
            </div>
            <ul className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-brand-100 sm:text-sm">
              {[
                `ไม่มีค่าเดินทาง ${coverage.length} อำเภอ`,
                "แจ้งราคาก่อนเริ่มงาน",
                "ชำระหลังงานเสร็จ ไม่มีมัดจำ",
                "รับประกันงาน 30 วัน – 1 ปี",
                ...(site.taxInvoice ? ["ออกใบกำกับภาษีในนามบริษัทได้"] : []),
              ].map((badge) => (
                <li key={badge} className="inline-flex items-center gap-1.5">
                  <IconCheck className="h-4 w-4 shrink-0 text-mint" />
                  <span>{badge}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-brand-200">
              {site.daysLabel} {site.hours} · {site.sundayShort}
            </p>
            <SlotBookingLinks washer={isWasher} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="เส้นทางนำทาง" className="wrap pt-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-soft">
        {trail.map((t, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={t.path} className="flex items-center gap-1.5">
              {i > 0 && <IconChevron className="h-3.5 w-3.5 text-slate-300" />}
              {last ? (
                <span className="font-medium text-ink" aria-current="page">{t.name}</span>
              ) : (
                <Link href={t.path} className="hover:text-brand-700 hover:underline">{t.name}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function FaqList({
  items,
  title = "คำถามที่พบบ่อย",
  surface = "sand",
}: {
  items: { q: string; a: string }[];
  title?: string;
  surface?: "sand" | "white";
}) {
  return (
    <section className={`section ${surface === "sand" ? "bg-sand" : "bg-white"}`} id="faq">
      <div className="wrap max-w-3xl">
        <div className="text-center">
          <p className="eyebrow">
            <IconCheck className="h-3.5 w-3.5" />
            คำตอบก่อนตัดสินใจ
          </p>
          <h2 className="h2 mt-4">{title}</h2>
        </div>
        <div className="mt-9 space-y-3.5">
          {items.map((f) => (
            <details key={f.q} className="card group rounded-2xl px-5 py-4 transition-all hover:border-sky-200/80 open:shadow-lift sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink sm:text-lg">
                <span>{f.q}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sky-50 text-brand-700 ring-1 ring-sky-200/60 transition-transform group-open:rotate-90">
                  <IconChevron className="h-4 w-4" />
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-8 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewCard({
  name,
  location,
  rating,
  text,
  lang,
  source,
  sourceUrl,
}: {
  name: string;
  location: string;
  rating: number;
  text: string;
  /** ตั้งเมื่อข้อความต้นฉบับไม่ใช่ภาษาไทย เพื่อให้โปรแกรมอ่านหน้าจอออกเสียงถูก */
  lang?: string;
  /** ป้ายลิงก์ไปยังรีวิวต้นฉบับ มีเฉพาะรีวิวสาธารณะที่ตรวจย้อนกลับได้ */
  source?: string;
  sourceUrl?: string;
}) {
  return (
    <figure className="card flex h-full flex-col rounded-2xl p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="img" className="flex gap-0.5 text-amber-400" aria-label={`ให้คะแนน ${rating} จาก 5 ดาว`}>
          {Array.from({ length: rating }, (_, i) => (
            <IconStar key={i} className="h-5 w-5" />
          ))}
        </div>
        <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 ring-1 ring-sky-200/70">
          รีวิวลูกค้าจริง
        </span>
      </div>
      <blockquote lang={lang} className="mt-4 flex-1 text-[15px] leading-8 text-ink">
        &ldquo;{text}&rdquo;
      </blockquote>
      <figcaption className="mt-5 border-t border-slate-100 pt-4 text-sm">
        <span className="font-semibold text-ink">{name}</span>
        <span className="block text-ink-soft">{location}</span>
        {sourceUrl && (
          <a href={sourceUrl} target="_blank" rel="noopener" className="mt-2 inline-block font-semibold text-brand-700 hover:underline">
            {source}
          </a>
        )}
      </figcaption>
    </figure>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-3">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint/12 text-mint">
            <IconCheck className="h-4 w-4" />
          </span>
          <span className="text-[15px] leading-8 text-ink-soft">{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ steps }: { steps: { title: string; detail: string }[] }) {
  return (
    <ol className="relative space-y-6 border-l-2 border-brand-100 pl-8">
      {steps.map((s, i) => (
        <li key={s.title} className="relative">
          <span className="absolute -left-[2.4rem] grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white ring-4 ring-white">
            {i + 1}
          </span>
          <h3 className="text-base font-bold sm:text-lg">{s.title}</h3>
          <p className="mt-1.5 text-[15px] leading-8 text-ink-soft">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}

import type { CaseStudy } from "@/lib/site";

/**
 * เคสงานจริง — ภาพก่อน/หลังของเครื่องเดียวกัน พร้อมเล่าว่างานนี้ทำอะไรบ้าง
 * บังคับสัดส่วนภาพ 4:3 เท่ากันทั้งสองฝั่ง เพื่อให้เทียบกันได้ตรง ๆ
 */
export function CaseStudies({
  items,
  title,
  lead,
}: {
  items: CaseStudy[];
  title: string;
  lead: string;
}) {
  return (
    <section className="section bg-sand">
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="eyebrow">ก่อนล้างและหลังล้าง</p>
          <h2 className="h2 mt-4">{title}</h2>
          <p className="lead mt-3">{lead}</p>
        </div>

        <div className="mt-10 space-y-10">
          {items.map((c, idx) => (
            <article key={c.slug} className="card overflow-hidden">
              <div className="border-b border-slate-200 bg-white px-5 py-5 sm:px-7">
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-700">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-xs text-white">
                    {idx + 1}
                  </span>
                  {c.service}
                </p>
                <h3 className="mt-2.5 text-lg font-bold sm:text-xl">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-8 text-ink-soft">{c.context}</p>
              </div>

              <div className="grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-7">
                {([
                  { k: "ก่อนล้าง", img: c.before, bad: true },
                  { k: "หลังล้าง", img: c.after, bad: false },
                ] as const).map((col) => (
                  <figure key={col.k} className="m-0">
                    <div className="relative overflow-hidden rounded-xl ring-1 ring-slate-200">
                      <Image
                        src={col.img.src}
                        alt={col.img.alt}
                        width={900}
                        height={900}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 45vw"
                        className="aspect-4/3 w-full object-cover"
                      />
                      <span
                        className={`absolute top-3 left-3 rounded-full px-3 py-1 text-sm font-bold text-white ${
                          col.bad ? "bg-brand-700" : "bg-mint-deep"
                        }`}
                      >
                        {col.k}
                      </span>
                    </div>
                    <figcaption className="mt-2.5 text-sm leading-6 text-ink-soft">
                      {col.img.note}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="grid gap-6 border-t border-slate-200 bg-white px-5 py-6 sm:px-7 lg:grid-cols-[1.3fr_0.7fr]">
                <div>
                  <p className="text-sm font-bold tracking-wide text-ink uppercase">
                    ขั้นตอนที่ทำในงานนี้
                  </p>
                  <ol className="mt-4 space-y-3">
                    {c.work.map((w, i) => (
                      <li key={w} className="flex items-start gap-3">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                          {i + 1}
                        </span>
                        <span className="text-[15px] leading-7 text-ink-soft">{w}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <dl className="grid grid-cols-2 gap-4 self-start rounded-xl bg-sand p-5 lg:grid-cols-1">
                  {c.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
                        {f.label}
                      </dt>
                      <dd className="mt-1 text-[15px] font-bold text-ink">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
