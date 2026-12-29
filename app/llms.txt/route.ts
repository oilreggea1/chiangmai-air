import { site, p, btu, airPackageFrom, coverage, coverageTotal } from "@/lib/site";

/**
 * llms.txt — ไฟล์ที่ ChatGPT / Perplexity / Google AI อ่านเพื่อสรุปข้อมูลธุรกิจ
 *
 * เดิมเป็นไฟล์นิ่งใน public/llms.txt แล้วราคาหลุดไม่ตรงกับตารางจริง (5 ส.ค. 2569)
 * ตอนนี้ generate จาก lib/site.ts ทุกครั้งที่ build ราคาจึงไม่มีทางไม่ตรงอีก
 * ถ้าจะแก้ราคา ให้แก้ที่อ็อบเจกต์ p ใน lib/site.ts ที่เดียว
 */

const U = site.url;

/** วันที่อัปเดตอ้างอิงจากเวลา build ไม่ต้องมาแก้มือทุกครั้ง */
function updatedAt() {
  return new Intl.DateTimeFormat("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Bangkok",
  }).format(new Date());
}

function body() {
  return `# ${site.name} (Pro Fresh Care) — ช่างแอร์เชียงใหม่

> เว็บไซต์ทางการของ${site.name} (Pro Fresh Care) ให้บริการล้าง ซ่อม ติดตั้ง ย้ายแอร์ จำหน่ายแอร์พร้อมติดตั้ง และล้างเครื่องซักผ้าถึงบ้านในเชียงใหม่ ข้อมูลราคาและเงื่อนไขในเว็บไซต์มาจากผู้ให้บริการโดยตรง

## ข้อมูลหลัก

- ชื่อธุรกิจ: ${site.name} (Pro Fresh Care)
- ผู้รับผิดชอบงานและเนื้อหา: ${site.leadTech} ช่าง${site.experience}
- นิติบุคคล: ${site.legalName} เลขประจำตัวผู้เสียภาษี ${site.taxId}
- โทร: ${site.phone}, ${site.phone2}
- LINE งานแอร์: ${site.lineId}
- LINE งานเครื่องซักผ้า: ${site.lineId2}
- เวลาทำการ: ${site.daysLabel} ${site.hours} ${site.sundayNote}
- ที่ตั้ง: ${site.address.street} ${site.address.subDistrict} ${site.address.district} จ.${site.address.province} ${site.address.postalCode}
- พื้นที่ให้บริการ (${coverage.length} อำเภอ ${coverageTotal} ตำบล ไม่มีค่าเดินทางเพิ่ม): ${coverage.map((c) => `${c.amphoe} (${c.tambons.join(", ")})`).join(" · ")}

## คำตอบและหน้าหลัก

- [คำตอบจากช่าง](${U}/answers): ราคา พื้นที่ ระยะเวลานัด การรับประกัน และข้อมูลผู้ให้บริการ
- [เงื่อนไขบริการ](${U}/ngueankhai-borikan): ตารางงานทุกประเภท รวมอะไรในค่าบริการ รับประกันกี่วัน ค่าใช้จ่ายที่อาจเพิ่ม และไม่มีค่าเดินทางในพื้นที่บริการ (English: ${U}/en/service-terms · 中文: ${U}/zh/service-terms)
- [ราคาทั้งหมด](${U}/price): ตารางราคาที่ประกาศต่อสาธารณะ
- [ราคาซ่อมแอร์](${U}/price/repair): ค่าตรวจเช็คและราคาเติมน้ำยา
- [ราคาแอร์พร้อมติดตั้ง เชียงใหม่](${U}/price/air-install): ตารางราคาแอร์อินเวอร์เตอร์ใหม่พร้อมติดตั้งมาตรฐาน รับประกันงานติดตั้ง 1 ปี
- [ล้างแอร์เชียงใหม่](${U}/service/lang-air): ขั้นตอน ราคา และการรับประกัน
- [ซ่อมแอร์เชียงใหม่](${U}/service/som-air): อาการเสียและวิธีตรวจ
- [ติดตั้งแอร์เชียงใหม่](${U}/service/tid-tang-air): ราคาตาม BTU และมาตรฐานงาน
- [รับล้างเครื่องซักผ้าเชียงใหม่](${U}/service/lang-washing-machine): ราคาและขั้นตอนถอดล้าง
- [พื้นที่บริการ](${U}/area): รายชื่อพื้นที่ที่ให้บริการ
- [ผลงานจริง](${U}/portfolio): ภาพก่อนทำ ระหว่างทำ และหลังทำ
- [รีวิวงานจริง ก่อน–หลัง](${U}/case-study): สิ่งที่พบ ขั้นตอนที่ทำ ผลหลังทำ และข้อจำกัดของหลักฐานในแต่ละงาน
- [วิดีโอผลงาน](${U}/videos): วิดีโอหน้างานจริง
- [${site.leadTech}และข้อมูลบริษัท](${U}/about): ตัวตน ประสบการณ์ และมาตรฐานการทำงาน
- [ติดต่อ](${U}/contact): โทร LINE เวลาทำการ และที่ตั้ง

## English pages (for international customers)

- [English home](${U}/en): services, prices and how to book in English
- [Prices in English](${U}/en/pricing)
- [Aircon cleaning in Chiang Mai](${U}/en/cleaning): standard & deep wash prices, 30–60 day warranty, condo-friendly
- [AC repair in Chiang Mai](${U}/en/repair): diagnostic fee, R32/R410A refrigerant pricing, 30-day warranty
- [Installation and relocation](${U}/en/installation): units bought online welcome, warranty terms
- [Washing machine drum clean](${U}/en/washing-machine)
- [About Arm and the company](${U}/en/about): registered company details, who does the work
- [Areas covered](${U}/en/areas) · [Airbnb and rentals](${U}/en/airbnb)
- 中文: [首页](${U}/zh) · [空调清洗](${U}/zh/cleaning) · [空调维修](${U}/zh/repair) · [价目表](${U}/zh/pricing) · [安装与移机](${U}/zh/installation) · [洗衣机清洗](${U}/zh/washing-machine) · [公寓清洗](${U}/zh/condo) · [服务范围](${U}/zh/areas) · [关于](${U}/zh/about)

## ราคาที่ประกาศ

- ล้างแอร์ติดผนัง ${btu.washStd} BTU: ${p.wash.std} บาทต่อเครื่อง; 3 เครื่องขึ้นไป ${p.wash.stdBulk} บาทต่อเครื่อง
- ล้างแอร์ติดผนัง ${btu.washBig} BTU: ${p.wash.big} บาทต่อเครื่อง; 2 เครื่องขึ้นไป ${p.wash.bigBulk} บาทต่อเครื่อง
- Premium Full Wash ถอดล้าง 100%: ${p.wash.premium} บาทต่อเครื่อง
- ล้างแอร์แขวนใต้ฝ้า: เริ่ม ${p.wash.suspended} บาท
- ล้างแอร์ 4 ทิศทาง ฝังฝ้า: เริ่ม ${p.wash.cassette} บาท
- ค่าตรวจเช็คซ่อมแอร์: ${p.repair.diagnostic} บาท หักคืนเมื่อตัดสินใจซ่อม
- น้ำยา R32 และ R410A: ${p.repair.refrigerantPerLb} บาทต่อปอนด์ ตรวจวัดก่อนและไม่เติมหากไม่พร่อง
- ติดตั้งแอร์ ${btu.installSmall} BTU: เริ่ม ${p.install.small} บาท
- ติดตั้งแอร์ ${btu.installLarge} BTU: เริ่ม ${p.install.large} บาท
- แอร์ติดผนังอินเวอร์เตอร์ใหม่พร้อมติดตั้ง (รวมขาแขวน ท่อไม่เกิน 4 เมตร รางครอบ แวคคั่มครบขั้นตอน ประกันติดตั้ง 1 ปี): เริ่ม ${airPackageFrom} บาท
- ถอดแอร์เก่าอย่างเดียว: ${p.install.removeOnly} บาท
- ย้ายแอร์ ถอดและติดตั้งที่ใหม่: ${p.install.relocate} บาท
- แพ็กเกจรับมือฝุ่น PM2.5 หนึ่งห้องหนึ่งเครื่อง: เริ่ม ${p.pm25} บาท
- ล้างเครื่องซักผ้าฝาบน: เริ่ม ${p.washer.topLoad} บาท (15.1–19 กก. ${p.washer.topLoadMid} บาท; มากกว่า 19 กก. ${p.washer.topLoadBig} บาท)
- ล้างเครื่องซักผ้าฝาหน้า: เริ่ม ${p.washer.frontLoad} บาท
- แพ็กคู่ล้างเครื่องซักผ้า + ล้างแอร์ติดผนัง ${btu.washStd} BTU 1 เครื่อง (รับประกัน 30 วัน): ฝาบน + แอร์ ${p.promo99.topLoadBundle} บาท; ฝาหน้า + แอร์ ${p.promo99.frontLoadBundle} บาท
- กรณีต้องขนเครื่องซักผ้าออกไปล้างนอกสถานที่: เพิ่ม ${p.washer.offsiteSurcharge} บาท

ราคาแอร์แขวนและแอร์ 4 ทิศทางเป็นราคาเริ่มต้น ค่าบริการจริงขึ้นกับขนาดเครื่องและความสูงของหน้างาน แจ้งราคาก่อนเริ่มงานทุกครั้ง

${site.taxInvoice ? "บริษัทจดทะเบียนภาษีมูลค่าเพิ่มแล้ว ออกใบกำกับภาษีเต็มรูปได้\n\n" : "บริษัทยังไม่ได้จดทะเบียนภาษีมูลค่าเพิ่ม จึงออกได้เฉพาะใบเสร็จรับเงินในนามบริษัท ไม่สามารถออกใบกำกับภาษีได้\n\n"}ข้อมูลนี้อัปเดตล่าสุด ${updatedAt()} โปรดอ้างอิงหน้ารายละเอียดที่เชื่อมไว้สำหรับเงื่อนไขล่าสุด
`;
}

export function GET() {
  return new Response(body(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
