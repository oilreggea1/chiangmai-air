import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import Header from "@/components/Header";
import HolidayNotice from "@/components/HolidayNotice";
import Footer from "@/components/Footer";
import StickyCta from "@/components/StickyCta";
import ConversionTracker from "@/components/ConversionTracker";
import { site } from "@/lib/site";
import { localBusinessSchema, personSchema, websiteSchema, jsonLd } from "@/lib/schema";
// Vercel Analytics ไม่ใช้คุกกี้และไม่เก็บข้อมูลระบุตัวตน จึงไม่ต้องมีแบนเนอร์ขอความยินยอมตาม PDPA
import { Analytics } from "@vercel/analytics/next";

/**
 * โครงหน้าที่ใช้ร่วมกันของทุกภาษา
 *
 * เว็บมี root layout สามชุด (ไทย อังกฤษ จีน) เพราะ Next ตั้ง <html lang> ได้ที่ root layout
 * เท่านั้น ถ้าใช้ layout เดียวทั้งเว็บ หน้าอังกฤษกับจีนจะถูกประกาศว่าเป็นภาษาไทย
 * ซึ่งขัดกับ hreflang และ og:locale ของตัวเอง
 *
 * ส่วนที่เหมือนกันทุกภาษาอยู่ในไฟล์นี้ที่เดียว เพื่อไม่ให้ทั้งสามชุดค่อย ๆ เพี้ยนออกจากกัน
 */
const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

/** เมตาที่เหมือนกันทุกภาษา ภาษาแต่ละชุดเอาไปกระจายต่อแล้วเติมส่วนของตัวเอง */
export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: {
    languages: { "th-TH": "/", "en-US": "/en", "zh-CN": "/zh", "x-default": "/" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // เก็บ verification เดิมของ Search Console ไว้ ไม่งั้นต้องยืนยันสิทธิ์ใหม่
  verification: {
    google: "isjs4u6Kgw7maBmLaOhLQc32zpw74pXuOwd5epvip9c",
  },
  other: {
    "geo.region": "TH-50",
    "geo.placename": "Chiang Mai",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const baseViewport: Viewport = {
  themeColor: "#1d2c56",
  width: "device-width",
  initialScale: 1,
};

/** ข้อความปุ่มข้ามไปเนื้อหาหลัก แปลตามภาษาของหน้า */
const SKIP: Record<string, string> = {
  th: "ข้ามไปยังเนื้อหาหลัก",
  en: "Skip to main content",
  "zh-CN": "跳到主要内容",
};

export function Shell({ lang, children }: { lang: "th" | "en" | "zh-CN"; children: React.ReactNode }) {
  return (
    <html lang={lang} className={ibmPlexSansThai.variable}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(localBusinessSchema(lang))} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personSchema(lang))} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(websiteSchema(lang))} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-white"
        >
          {SKIP[lang]}
        </a>
        <Header lang={lang} />
        <HolidayNotice lang={lang} />
        <div className="relative isolate">
          <div aria-hidden="true" className="aurora pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem]" />
          <main id="main-content" className="relative z-[1]">
            {children}
          </main>
        </div>
        <Footer lang={lang} />
        <StickyCta lang={lang} />
        <ConversionTracker />
        <Analytics />
      </body>
    </html>
  );
}
