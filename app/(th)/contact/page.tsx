import type { Metadata } from "next";
import Link from "next/link";
import { site, areas, services, faqs } from "@/lib/site";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import { share, clipDesc } from "@/lib/seo";
import { IconPhone, IconLine, IconPin, IconClock, IconChevron, IconShield } from "@/components/Icons";
import { FaqList, Breadcrumbs } from "@/components/Blocks";
import { SlotBooking } from "@/components/SlotBooking";
import PromoWindow from "@/components/PromoWindow";

const title = "ติดต่อช่างแอร์เชียงใหม่ | โปรเฟรชแคร์";
const description =
  "ติดต่อช่างแอร์เชียงใหม่ โปรเฟรชแคร์ โทร 065-365-7673 LINE งานแอร์ @iu3333 และ LINE ล้างถังซักผ้า @794xvrnm จันทร์-เสาร์ 08:00-18:00 น. นอกเวลาทำการนัดได้โดยมีค่าบริการเพิ่มเติม";

export const metadata: Metadata = {
  title,
  description: clipDesc(description),
  alternates: { canonical: "/contact" },
  ...share({ title, description: clipDesc(description), path: `/contact` }),
};

const trail = [
  { name: "หน้าแรก", path: "/" },
  { name: "ติดต่อผม", path: "/contact" },
];

// ใช้พิกัดจริงแทนการค้นหาจากที่อยู่ เพราะ Google หาบ้านเลขที่ในซอยไม่เจอบ่อย
const mapQuery = `${site.geo.lat},${site.geo.lng}`;

export default function Contact() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      <div className="bg-gradient-to-b from-brand-50 to-white">
        <Breadcrumbs trail={trail} />
        <section className="wrap max-w-3xl pt-8 pb-14 text-center">
          <h1 className="text-[clamp(2.05rem,1.35rem+2.6vw,3rem)] leading-[1.3] font-extrabold">
            ติดต่อช่างแอร์เชียงใหม่
          </h1>
          <p className="lead mt-5">
            ติดต่อทางโทรศัพท์หรือ LINE ได้ในเวลาทำการ ผมเป็นผู้ตอบเอง
            แจ้งอาการ จำนวนเครื่อง หรือขนาด BTU เข้ามา ผมประเมินราคาให้ก่อนตัดสินใจโดยไม่คิดค่าใช้จ่าย
          </p>
        </section>
      </div>

      <section className="section pt-4">
        <PromoWindow until="2027-01-03T23:59:59+07:00">
          <div className="wrap mb-8">
            <div className="card rounded-2xl border-amber-300 bg-gradient-to-r from-amber-50 via-orange-50/90 to-amber-50 p-6 sm:p-7">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 text-xs font-extrabold text-white">
                    <IconClock className="h-3.5 w-3.5" />
                    แจ้งวันหยุดเทศกาลปีใหม่ 2570
                  </p>
                  <h2 className="mt-3 text-lg font-extrabold text-slate-900 sm:text-xl">
                    หยุดทำการ{" "}
                    <span className="whitespace-nowrap">31 ธันวาคม 2569 – 3 มกราคม 2570</span>{" "}
                    ทั้งบริการแอร์และล้างเครื่องซักผ้า
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-700">
                    เปิดให้บริการตามปกติ{" "}
                    <strong className="whitespace-nowrap text-emerald-800">วันจันทร์ที่ 4 มกราคม 2570</strong>{" "}
                    ระหว่างวันหยุดสามารถส่งข้อความทาง LINE ฝากจองคิวล่วงหน้าไว้ได้ครับ
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2.5">
                  <a
                    href={site.lineUrl}
                    target="_blank"
                    rel="noopener"
                    className="btn-line px-5 py-3 text-sm whitespace-nowrap"
                    data-cta="contact-holiday-ac-line"
                  >
                    <IconLine className="h-4 w-4" />
                    จองคิวแอร์ 4 ม.ค. ({site.lineId})
                  </a>
                  <a
                    href={site.lineUrl2}
                    target="_blank"
                    rel="noopener"
                    className="btn-ghost bg-white px-5 py-3 text-sm whitespace-nowrap"
                    data-cta="contact-holiday-washer-line"
                  >
                    <IconLine className="h-4 w-4 text-[#06C755]" />
                    จองคิวล้างเครื่องซักผ้า ({site.lineId2})
                  </a>
                </div>
              </div>
            </div>
          </div>
        </PromoWindow>
        <div className="wrap grid gap-6 lg:grid-cols-3">
          <a
            href={`tel:${site.phoneTel}`}
            className="card group flex flex-col items-center p-8 text-center transition-all hover:-translate-y-1 hover:shadow-lift"
            data-cta="contact-call"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-700 text-white shadow-lg shadow-accent/25">
              <IconPhone className="h-8 w-8" />
            </span>
            <h2 className="mt-5 text-lg font-bold">โทรเรียกช่างทันที</h2>
            <p className="mt-2 text-3xl font-extrabold text-brand-700">{site.phone}</p>
            <p className="mt-3 text-sm leading-7 text-ink-soft">
              เหมาะกับงานเร่งด่วน หรือกรณีที่ต้องการสอบถามรายละเอียดโดยตรง
            </p>
          </a>

          <a
            href={site.lineUrl}
            target="_blank"
            rel="noopener"
            className="card group flex flex-col items-center p-8 text-center transition-all hover:-translate-y-1 hover:shadow-lift"
            data-cta="contact-line"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#06C755] text-white shadow-lg shadow-[#06C755]/25">
              <IconLine className="h-8 w-8" />
            </span>
            <h2 className="mt-5 text-lg font-bold">LINE ส่งรูปประเมินงานแอร์ฟรี</h2>
            <p className="mt-2 text-3xl font-extrabold text-[#047a35]">{site.lineId}</p>
            <p className="mt-3 text-sm leading-7 text-ink-soft">
              ส่งภาพแอร์หรือคลิปอาการเข้ามาได้ หลายกรณีผมประเมินช่วงราคาให้ได้ตั้งแต่ในข้อความ
            </p>
          </a>

          <a
            href={site.lineUrl2}
            target="_blank"
            rel="noopener"
            data-cta="contact-washer-line"
            className="card group flex flex-col items-center p-8 text-center transition-all hover:-translate-y-1 hover:shadow-lift"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#06C755] text-white shadow-lg shadow-[#06C755]/25">
              <IconLine className="h-8 w-8" />
            </span>
            <h2 className="mt-5 text-lg font-bold">LINE จองคิวล้างถังซักผ้า</h2>
            <p className="mt-2 text-3xl font-extrabold text-[#047a35]">{site.lineId2}</p>
            <p className="mt-3 text-sm leading-7 text-ink-soft">
              ส่งภาพเครื่องซักผ้า รุ่น และความจุถัง เพื่อประเมินราคาและเวลาที่ใช้ก่อนจองคิว
            </p>
          </a>
        </div>
      </section>

      <section className="section bg-sand pt-4">
        <div className="wrap grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="h2">ข้อมูลการติดต่อ</h2>
            <dl className="mt-6 space-y-5">
              <div className="grid grid-cols-[auto_1fr] items-start gap-x-3">
                <IconPin className="row-span-2 mt-0.5 h-6 w-6 shrink-0 text-brand-600" />
                <dt className="font-bold">ที่ตั้ง</dt>
                <dd className="mt-1 text-[15px] leading-7 text-ink-soft">
                  {site.address.street} {site.address.subDistrict}
                  <br />
                  {site.address.district} จ.{site.address.province} {site.address.postalCode}
                </dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] items-start gap-x-3">
                <IconClock className="row-span-2 mt-0.5 h-6 w-6 shrink-0 text-brand-600" />
                <dt className="font-bold">เวลาทำการ</dt>
                <dd className="mt-1 text-[15px] leading-7 text-ink-soft">
                  {site.daysLabel} {site.hours} · {site.sundayNote}
                  <br />
                  ปกติเข้าหน้างานได้ภายใน 24 ชั่วโมง ยกเว้นช่วง ก.พ.–เม.ย. ที่คิวแน่นทั้งจังหวัด
                  <br />
                  ถ้าต้องการนัดนอกเวลาทำการ เช่น ช่วงเย็นหรือวันอาทิตย์ ดูรายละเอียดได้ที่
                  <Link href="/duan" className="ml-1 font-semibold text-brand-700 hover:underline">
                    หน้านัดนอกเวลาทำการ
                  </Link>
                </dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] items-start gap-x-3">
                <IconPhone className="row-span-2 mt-0.5 h-6 w-6 shrink-0 text-brand-600" />
                <dt className="font-bold">ช่องทางติดต่อ</dt>
                <dd className="mt-1 text-[15px] leading-7 text-ink-soft">
                  โทร {site.phone}
                  <br />
                  โทร {site.phone2}
                  <br />
                  LINE งานแอร์ {site.lineId}
                  <br />
                  LINE ล้างถังซักผ้า {site.lineId2}
                  <br />
                  <a href={site.facebook} target="_blank" rel="noopener" className="font-semibold text-brand-700 hover:underline">
                    Facebook
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] items-start gap-x-3">
                <IconShield className="row-span-2 mt-0.5 h-6 w-6 shrink-0 text-brand-600" />
                <dt className="font-bold">ข้อมูลนิติบุคคล</dt>
                <dd className="mt-1 text-[15px] leading-7 text-ink-soft">
                  {site.legalName}
                  <br />
                  {site.legalNameEn}
                  {site.taxId && (
                    <>
                      <br />
                      เลขประจำตัวผู้เสียภาษี {site.taxId}
                    </>
                  )}
                  <br />
                  จดทะเบียนภาษีมูลค่าเพิ่มแล้ว ออกใบกำกับภาษีเต็มรูปได้
                  <br />
                  แจ้งชื่อและเลขประจำตัวผู้เสียภาษีของกิจการก่อนวันนัด
                </dd>
              </div>
            </dl>

            <SlotBooking className="mt-6" />
          </div>

          <div className="flex flex-col gap-3">
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
              <iframe
                title="แผนที่ที่ตั้งช่างแอร์เชียงใหม่ 168/14 หมู่ 12 ต.สันกำแพง อ.สันกำแพง"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[22rem] w-full border-0 lg:h-full lg:min-h-[24rem]"
              />
            </div>
            {/* ขึ้นเมื่อโปรไฟล์ Google ยืนยันผ่านและกรอก googleBusinessUrl ใน lib/site.ts แล้วเท่านั้น */}
            {site.googleBusinessUrl && (
              <a
                href={site.googleBusinessUrl}
                target="_blank"
                rel="noopener"
                className="btn-ghost self-start"
              >
                ดูโปรไฟล์และเส้นทางใน Google Maps
                <IconChevron className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap max-w-3xl">
          <h2 className="h2">ข้อมูลที่ช่วยให้ประเมินราคาได้เร็วที่สุด</h2>
          <ol className="mt-6 space-y-4">
            {[
              "บริการที่ต้องการ — ล้าง ซ่อม ติดตั้ง หรือย้ายแอร์",
              "จำนวนเครื่องและขนาด BTU (ดูได้จากสติกเกอร์ข้างเครื่อง หรือส่งภาพมาให้ผมตรวจสอบ)",
              "ประเภทแอร์ — ติดผนัง แขวนใต้ฝ้า หรือสี่ทิศทางฝังฝ้า",
              "อาการที่พบ กรณีเป็นงานซ่อม เช่น ไม่เย็น น้ำหยด มีเสียงดัง ไฟกระพริบ",
              "พื้นที่ของคุณ เช่น สันกำแพง นิมมาน สารภี เพื่อให้ตรวจสอบคิวในพื้นที่นั้นได้",
            ].map((t, i) => (
              <li key={t} className="flex items-start gap-3.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-[15px] leading-8 text-ink-soft">{t}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/service/${s.slug}`}
                className="card flex items-center justify-between gap-3 px-5 py-4 transition-all hover:shadow-lift"
              >
                <span className="font-semibold">{s.name}เชียงใหม่</span>
                <IconChevron className="h-4 w-4 shrink-0 text-brand-500" />
              </Link>
            ))}
          </div>

          <p className="mt-8 text-sm leading-7 text-ink-soft">
            พื้นที่ให้บริการ:{" "}
            {areas.map((a, i) => (
              <span key={a.slug}>
                {i > 0 && " · "}
                <Link href={`/area/${a.slug}`} className="text-brand-700 hover:underline">
                  {a.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <FaqList items={faqs} />
    </>
  );
}
