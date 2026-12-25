/**
 * ข้อมูลเบาสำหรับ Client Components (Header, StickyCta, ConversionTracker)
 *
 * แหล่งข้อมูลจริงคือ lib/site.ts — ห้ามนำเข้า lib/site.ts ในไฟล์ "use client"
 * เพราะ lib/site.ts ใหญ่ ~700 KB (รวมคลังภาพ 1,100+ รายการ) และทำให้เบราว์เซอร์ต้องโหลด JS เพิ่ม ~305 KB ทุกหน้า
 *
 * ไฟล์นี้เก็บเฉพาะข้อมูลติดต่อและรายชื่อลิงก์เมนู (ไม่มีตัวเลขราคาใด ๆ)
 * หากเปลี่ยนเบอร์โทรหรือ LINE ID ให้แก้ใน lib/site.ts แล้วอัปเดตให้ตรงกันที่นี่
 */
export const site = {
  name: "โปรเฟรชแคร์",
  url: "https://xn--72cahb0jef1en2cxb8ik9a5dn3d.com",
  displayUrl: "ช่างแอร์เชียงใหม่.com",
  phone: "065-365-7673",
  phoneTel: "0653657673",
  phone2: "093-304-2880",
  lineId: "@iu3333",
  lineUrl: "https://line.me/ti/p/~@iu3333",
  lineId2: "@794xvrnm",
  lineUrl2: "https://line.me/ti/p/~@794xvrnm",
} as const;

export const coverageTotal = 55;

export type NavService = {
  slug: string;
  name: string;
  navLabel?: string;
};

export const navServices: NavService[] = [
  { slug: "lang-air", name: "ล้างแอร์" },
  { slug: "som-air", name: "ซ่อมแอร์" },
  { slug: "tid-tang-air", name: "ติดตั้งแอร์" },
  { slug: "yai-air", name: "ย้ายแอร์" },
  { slug: "lang-air-khwaen-cassette", name: "ล้างแอร์แขวนและแอร์ 4 ทิศทาง" },
  { slug: "khai-air", name: "ขายแอร์ใหม่และมือสอง", navLabel: "ร้านแอร์เชียงใหม่ ใหม่และมือสอง" },
  { slug: "lang-washing-machine", name: "ล้างเครื่องซักผ้า" },
  { slug: "lang-washing-machine-fa-bon", name: "ล้างเครื่องซักผ้าฝาบน" },
  { slug: "lang-washing-machine-fa-na", name: "ล้างเครื่องซักผ้าฝาหน้า" },
];
