/**
 * บทความเก็บเป็น structured blocks ไม่ใช่ HTML ดิบ
 * เพื่อให้ทุกบทความหน้าตาเหมือนกัน แก้ดีไซน์ที่เดียวได้ทั้งเว็บ
 * และกัน HTML พังแบบเว็บ WordPress เดิมที่ถูกวางโค้ดซ้อนกัน
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; tone: "info" | "warn" | "tip" | "danger"; title: string; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "sources"; items: { title: string; publisher: string; url: string; note?: string }[] }
  | { type: "steps"; items: { title: string; detail: string }[] }
  | { type: "cta"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  /** เครื่องคำนวณ BTU แบบกดได้ ใช้ในบทความคำนวณ BTU */
  | { type: "btuCalc" };

export type ArticleCategory =
  | "ปัญหาแอร์"
  | "ดูแลรักษา"
  | "ฝุ่น PM2.5"
  | "ราคาและค่าใช้จ่าย"
  | "เลือกซื้อแอร์"
  | "เครื่องซักผ้า";

export type Article = {
  slug: string;
  title: string;          // <title> — ใส่คีย์เวิร์ด + เชียงใหม่
  h1: string;             // หัวข้อบนหน้า อาจสั้นกว่า title
  description: string;    // meta description 140-160 ตัวอักษร
  category: ArticleCategory;
  updated: string;        // YYYY-MM-DD (ค.ศ.) — ใช้ทำ dateModified schema
  readMins: number;
  /** ภาพนำของบทความ ใช้ทั้งบนหน้าและใน BlogPosting schema ให้ Google Images เก็บ index ได้ */
  image?: { src: string; alt: string };
  excerpt: string;        // สรุป 1-2 ประโยค โชว์ในหน้ารวมบทความ
  keywords: string[];
  blocks: Block[];
  faqs: { q: string; a: string }[];
  related: string[];      // slug บทความที่เกี่ยวข้อง
  relatedService?: string; // slug บริการที่ควรดันต่อ
  /**
   * หน้าราคาที่บทความนี้ควรส่งคนต่อ ใช้เมื่อคำที่บทความติดควรจบที่หน้าราคา ไม่ใช่หน้าบริการ
   * เช่น บทความน้ำยา R32 → /price/repair (คำ "เติมน้ำยาแอร์" ตั้งใจให้ติดที่หน้านั้น)
   */
  relatedPrice?: { href: string; label: string };
  /**
   * รายงานงานจริงของร้าน (slug ใน lib/work-cases.ts) ที่ตรงกับเรื่องของบทความ (9 พ.ย. 2569)
   * Search Console บอกว่าบทความกลุ่มนี้ "รวบรวมข้อมูลแล้ว - ยังไม่ได้จัดทำดัชนี" คือ Google อ่านแล้วแต่ไม่เก็บ
   * จึงผูกหลักฐานจากหน้างานจริงที่มีแค่ร้านเราเข้าไป เลือกจากชื่อและสิ่งที่พบในเคสเท่านั้น ห้ามเดาเคสที่ไม่เกี่ยว
   */
  relatedCases?: string[];
  /** slug พื้นที่ (อำเภอหรือตำบลใน areas ของ lib/site.ts) ที่บทความนี้เชื่อมต่อไปหา */
  relatedDistricts?: string[];
};

/**
 * บทความฉบับแปลอังกฤษ/จีน (29 ก.ย. 2569) ใช้ slug เดียวกับบทความไทยเพื่อจับคู่ hreflang
 * เนื้อหาแปลจากฉบับไทย ห้ามเพิ่มข้อเท็จจริงที่ฉบับไทยไม่มี ราคาต้องดึงจาก p เหมือนเดิม
 * relatedService ใช้ slug บริการไทย แล้วหน้าแปลจะแมปไปหน้าบริการภาษาเดียวกันเอง
 */
export type IntlArticle = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  updated: string;
  readMins: number;
  image?: { src: string; alt: string };
  excerpt: string;
  keywords: string[];
  blocks: Block[];
  faqs: { q: string; a: string }[];
  related?: string[];
  relatedService?: string;
  relatedPrice?: { href: string; label: string };
  relatedCases?: string[];
  relatedDistricts?: string[];
};

/**
 * ข้อความหน้าพื้นที่ฉบับแปล (29 ก.ย. 2569) คีย์ตาม slug ใน areas ของ lib/site.ts
 * แปลจากเนื้อหาไทยของพื้นที่นั้นตรง ๆ ห้ามเติมข้อเท็จจริงที่ไม่มีในฉบับไทย
 */
export type IntlAreaText = {
  /** ชื่อที่แสดง เช่น "Ton Pao – Bo Sang" */
  name: string;
  /** ตำบล/อำเภอเต็ม เช่น "Ton Pao, San Kamphaeng" */
  full: string;
  note: string;
  landmarks: string[];
  lead: string;
  points: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
};

/** ข้อความรายงานเคสฉบับแปล คีย์ตาม slug ใน workCases ของ lib/work-cases.ts */
export type IntlCaseText = {
  title: string;
  service: string;
  area: string;
  equipment: string;
  reportedIssue: string;
  finding: string;
  actions: string[];
  result: string;
  recorded: string;
  sourceNote: string;
  lesson?: { t: string; d: string }[];
  /** alt ของรูปตามลำดับเดียวกับ images ในฉบับไทย */
  alts: string[];
};
