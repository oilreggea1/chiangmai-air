"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, navServices, coverageTotal } from "@/lib/site-client";
import { IconPhone, IconLine, IconMenu, IconClose, IconSnow, IconChevron, IconGlobe } from "./Icons";

/**
 * เมนูบนสุดของจอใหญ่
 *
 * ที่มาของโครงนี้ (11 ส.ค. 2569): ของเดิมวางลิงก์ระดับบนไว้ 9 รายการเรียงกันทั้งแถบ
 * พอรวมกับโลโก้และปุ่มโทรแล้วกว้างเกินแถบ ข้อความจึงถูกตัดขึ้นบรรทัดใหม่กลางคำ
 * เช่น "ความ / รู้" และ "คอนโด / หอพัก / โรงแรม" รวมถึงเบอร์โทรที่ถูกหักเป็นสองบรรทัด
 * ซึ่งอ่านยากและทำให้ความสูงของแถบเมนูกระโดดไม่เท่ากันในแต่ละหน้า
 *
 * โครงใหม่ยุบเหลือ 6 รายการระดับบน โดยจัดของที่เหลือเข้าดรอปดาวน์ตามหมวด
 * ทุกลิงก์ที่เคยอยู่บนแถบยังเข้าถึงได้เหมือนเดิม ไม่มีหน้าไหนหลุดจากการเชื่อมโยงภายใน
 * และทุกป้ายถูกบังคับไม่ให้ตัดคำ ปัญหาเดิมจึงเกิดซ้ำไม่ได้แม้จะเพิ่มรายการในอนาคต
 */
type NavItem = { href: string; label: string; hint?: string };
type NavGroup = { id: string; label: string; match: string[]; items: NavItem[] };

const navGroups: NavGroup[] = [
  {
    id: "service",
    label: "บริการ",
    match: ["/service", "/brand", "/customer", "/duan"],
    items: [
      ...navServices.map((s) => ({
        href: `/service/${s.slug}`,
        label: s.navLabel ?? `${s.name}เชียงใหม่`,
      })),
      { href: "/brand", label: "ล้าง–ซ่อม ทุกยี่ห้อ" },
      { href: "/customer", label: "บ้านใหม่ คอนโด หอพัก" },
      { href: "/condo", label: "ค้นชื่อคอนโดของคุณ" },
      { href: "/kon-lang", label: "รูปก่อน–หลัง" },
      { href: "/duan", label: "นัดนอกเวลาทำการ" },
    ],
  },
  {
    id: "price",
    label: "ราคา",
    match: ["/price", "/answers"],
    items: [
      { href: "/price", label: "ตารางราคาทั้งหมด" },
      { href: "/price/air-install", label: "ราคาแอร์พร้อมติดตั้ง" },
      { href: "/price/repair", label: "ราคาซ่อมแอร์แยกตามอาการ" },
      { href: "/price/washing-machine", label: "ราคาล้างเครื่องซักผ้า" },
      { href: "/answers", label: "คำตอบเรื่องราคาจากช่าง" },
    ],
  },
  {
    id: "knowledge",
    label: "ความรู้และผลงาน",
    match: ["/blog", "/pm25", "/portfolio", "/case-study"],
    items: [
      { href: "/blog", label: "คลังความรู้เรื่องแอร์" },
      { href: "/pm25", label: "ล้างแอร์สู้ฝุ่น PM2.5" },
      { href: "/portfolio", label: "ภาพผลงานจริง" },
      { href: "/case-study", label: "รีวิวงานจริง ก่อน–หลัง" },
    ],
  },
];

/** ลิงก์ระดับบนที่ไม่มีเมนูย่อย */
const navLinks: NavItem[] = [
  { href: "/area", label: "พื้นที่บริการ" },
  { href: "/about", label: "รู้จักช่างอาร์ม" },
  { href: "/contact", label: "ติดต่อ" },
];

/** เมนูมือถือ: ลิงก์ด่วน 3 ตัว + หมวดพับได้ (เมนูแบนเดิมยาว 20 รายการ เลื่อนหากันไม่เจอ — 30 ส.ค. 2569)
 *  หมวดที่มีหน้าปัจจุบันอยู่จะเปิดค้างให้เอง */
const mobileQuick = [
  // ใช้คำที่หน้านั้นตั้งใจติดแทนคำว่า "หน้าแรก" ซึ่งไม่บอกอะไรทั้งกับคนและกับ Google
  { href: "/", label: "ช่างแอร์เชียงใหม่" },
  { href: "/duan", label: "นัดนอกเวลาทำการ" },
  { href: "/contact", label: "ติดต่อ" },
];
const mobileGroups: { heading: string; items: NavItem[] }[] = [
  {
    heading: "บริการ",
    items: navServices.map((s) => ({ href: `/service/${s.slug}`, label: s.navLabel ?? `${s.name}เชียงใหม่` })),
  },
  {
    heading: "ราคา",
    items: [
      { href: "/price", label: "ราคาค่าบริการทั้งหมด" },
      { href: "/price/air-install", label: "ราคาแอร์พร้อมติดตั้ง" },
      { href: "/price/repair", label: "ราคาซ่อมแอร์แยกตามอาการ" },
      { href: "/price/washing-machine", label: "ราคาล้างเครื่องซักผ้า" },
    ],
  },
  {
    heading: "กลุ่มลูกค้าและพื้นที่",
    items: [
      { href: "/customer", label: "บ้านใหม่ คอนโด หอพัก" },
      { href: "/condo", label: "ค้นชื่อคอนโดของคุณ" },
      { href: "/brand", label: "ล้าง–ซ่อม ทุกยี่ห้อ" },
      { href: "/area", label: `พื้นที่บริการ ${coverageTotal} ตำบล` },
    ],
  },
  {
    heading: "ความรู้และผลงาน",
    items: [
      { href: "/blog", label: "คลังความรู้" },
      { href: "/answers", label: "คำตอบจากช่าง" },
      { href: "/pm25", label: "ล้างแอร์สู้ฝุ่น PM2.5" },
      { href: "/portfolio", label: "ผลงาน" },
      { href: "/case-study", label: "รีวิวงานจริง ก่อน–หลัง" },
    ],
  },
  {
    heading: "รู้จักเรา / ภาษา",
    items: [
      { href: "/about", label: "รู้จักช่างอาร์ม" },
      { href: "/en", label: "English" },
      { href: "/zh", label: "中文" },
    ],
  },
];

/**
 * เมนูของหน้าภาษาอังกฤษและจีน (19 ส.ค. 2569)
 *
 * ก่อนหน้านี้ทั้งสามภาษาใช้เมนูไทยชุดเดียวกัน คนอ่านอังกฤษหรือจีนจึงเห็นแถบเมนู
 * เป็นภาษาไทยล้วน และฟุตเตอร์มีลิงก์ไทยอีก 36 อัน ซึ่งกดไปแล้วก็อ่านไม่ออก
 *
 * ชุดนี้จึงมีเฉพาะหน้าที่มีอยู่จริงในภาษานั้น ไม่ใช่การแปลเมนูไทยทั้งชุด
 * เพราะหน้าไทยส่วนใหญ่ยังไม่มีฉบับแปล การลิงก์ไปจะพาไปเจอหน้าที่อ่านไม่ออก
 */
// ลิงก์ภาษา (中文 / English / ไทย) ย้ายไปอยู่ที่ LangSwitch แล้ว 10 ต.ค. 2569 ไม่ต้องใส่ซ้ำในรายการนี้
const intlNav: Record<
  "en" | "zh-CN",
  { links: NavItem[]; callLabel: string; lineLabel: string; menuLabel: string; closeLabel: string; inline: string; inlineHideBtn: string }
> = {
  en: {
    // ป้ายสั้น 9 ลิงก์ + ปุ่ม LINE/Call กะทัดรัด วางแถวเดียวได้พอดีใน .wrap (1,152px) ที่จอ xl (1,280px+)
    links: [
      { href: "/en/pricing", label: "Prices" },
      { href: "/en/cleaning", label: "Cleaning" },
      { href: "/en/repair", label: "Repair" },
      { href: "/en/installation", label: "Install" },
      { href: "/en/washing-machine", label: "Washer" },
      { href: "/en/condo", label: "Condos" },
      { href: "/en/areas", label: "Areas" },
      { href: "/en/blog", label: "Guides" },
      { href: "/en/about", label: "About" },
    ],
    callLabel: "Call",
    lineLabel: "LINE",
    menuLabel: "Open menu",
    closeLabel: "Close menu",
    inline: "xl:flex",
    inlineHideBtn: "xl:hidden",
  },
  "zh-CN": {
    links: [
      { href: "/zh/pricing", label: "价目表" },
      { href: "/zh/cleaning", label: "清洗" },
      { href: "/zh/repair", label: "维修" },
      { href: "/zh/installation", label: "安装" },
      { href: "/zh/washing-machine", label: "洗衣机" },
      { href: "/zh/condo", label: "公寓清洗" },
      { href: "/zh/blog", label: "空调知识" },
      { href: "/zh/areas", label: "服务范围" },
      { href: "/zh/about", label: "关于" },
    ],
    callLabel: "电话",
    lineLabel: "LINE",
    menuLabel: "打开菜单",
    closeLabel: "关闭菜单",
    inline: "xl:flex",
    inlineHideBtn: "xl:hidden",
  },
};

/**
 * ปุ่มเปลี่ยนภาษาบนแถบบนสุด (10 ต.ค. 2569)
 *
 * เดิมลิงก์ English / 中文 ซ่อนอยู่ในเมนูย่อย "รู้จักเรา / ภาษา" ทั้งจอใหญ่และมือถือ
 * เจ้าของเองยังหาไม่เจอ คนต่างชาติที่อ่านไทยไม่ออกยิ่งไม่มีทางรู้ว่ามีฉบับภาษาตัวเอง
 * จึงยกออกมาไว้ข้างปุ่มเมนู มองเห็นทุกขนาดจอ เขียนชื่อภาษาด้วยภาษานั้นเอง (EN / 中文 / ไทย)
 *
 * ปลายทางอ่านจาก <link rel="alternate" hreflang> ของหน้าที่เปิดอยู่ จึงพาไปหน้าเดียวกัน
 * ในอีกภาษา (เช่น /area/nimman → /en/areas/nimman) หน้าที่ยังไม่มีฉบับแปลจะไปหน้าแรกของภาษานั้น
 * ใช้ <a> ธรรมดาไม่ใช่ <Link> เพราะแต่ละภาษาเป็น root layout แยกกัน ข้ามภาษาต้องโหลดหน้าใหม่อยู่แล้ว
 */
const langOpts = [
  { code: "th", hreflang: "th-TH", home: "/", short: "ไทย", htmlLang: "th" },
  { code: "en", hreflang: "en-US", home: "/en", short: "EN", htmlLang: "en" },
  { code: "zh-CN", hreflang: "zh-CN", home: "/zh", short: "中文", htmlLang: "zh-CN" },
] as const;

type Lang = "th" | "en" | "zh-CN";

function readAlternates(): Record<string, string> {
  const m: Record<string, string> = {};
  document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach((l) => {
    try {
      // href ใน hreflang เป็น URL เต็มของโดเมนจริง ใช้แค่ path เพื่อให้ทำงานบนเครื่องทดสอบ/preview ด้วย
      const u = new URL(l.href);
      m[l.hreflang] = u.pathname + u.search;
    } catch {}
  });
  return m;
}

function useAlternates() {
  const pathname = usePathname();
  const [alt, setAlt] = useState<Record<string, string>>({});
  useEffect(() => {
    // รอให้ Next เปลี่ยน <head> ของหน้าใหม่ให้เสร็จก่อนค่อยอ่าน
    const id = window.setTimeout(() => setAlt(readAlternates()), 0);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return alt;
}

/** compact: หัวเว็บอังกฤษ/จีนชื่อร้านยาวกว่า บนมือถือจึงซ่อนรูปลูกโลกเพื่อไม่ให้แถบล้นจอ 375px
 *  หน้าไทยซ่อนเฉพาะช่วงจอ lg–xl ที่แถบเมนูไทยเต็มพอดี (1024px เคยล้น 4px) มือถือหน้าไทยมีที่พอ
 *  และเป็นหน้าที่คนต่างชาติต้องเห็นลูกโลกมากที่สุด */
function LangSwitch({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const alt = useAlternates();
  return (
    <div
      role="group"
      aria-label="Language · ภาษา · 语言"
      className={`flex shrink-0 items-center rounded-xl border border-slate-200 bg-white/70 py-0.5 pr-0.5 ${compact ? "pl-0.5 sm:pl-2" : "pl-0.5 sm:pl-2 lg:max-xl:pl-0.5"}`}
    >
      <IconGlobe className={`h-4 w-4 shrink-0 text-ink-soft ${compact ? "hidden sm:block" : "hidden sm:block lg:max-xl:hidden"}`} />
      {langOpts
        .filter((o) => o.code !== lang)
        .map((o) => (
          <a
            key={o.code}
            href={alt[o.hreflang] ?? o.home}
            hrefLang={o.htmlLang}
            lang={o.htmlLang}
            data-cta={`lang-${o.code}`}
            className="grid min-h-11 min-w-10 place-items-center rounded-lg px-1.5 text-sm font-semibold whitespace-nowrap text-ink transition-colors hover:bg-slate-50 hover:text-brand-700 sm:px-2"
          >
            {o.short}
          </a>
        ))}
    </div>
  );
}

/**
 * แถบบอกคนต่างชาติว่ามีหน้าภาษาของเขา โผล่เฉพาะหน้าไทย และเฉพาะเครื่องที่ไม่ได้ตั้งภาษาไทย
 * วางแบบลอย (absolute) ใต้แถบเมนู ไม่ดันเนื้อหาลง จึงไม่ทำให้หน้ากระตุก
 * ไม่เด้งเปลี่ยนภาษาให้เอง เพราะ Google แนะนำไม่ให้ redirect ตามภาษาเครื่อง และคนไทยที่ตั้งเครื่องเป็นอังกฤษมีเยอะ
 */
function LangHint() {
  const alt = useAlternates();
  const [want, setWant] = useState<"en" | "zh-CN" | null>(null);
  useEffect(() => {
    try {
      if (localStorage.getItem("lang-hint-off")) return;
    } catch {}
    const langs = (navigator.languages?.length ? navigator.languages : [navigator.language]).map((l) => l.toLowerCase());
    if (langs.some((l) => l.startsWith("th"))) return;
    const next = langs[0]?.startsWith("zh") ? "zh-CN" : "en";
    const id = window.setTimeout(() => setWant(next), 0);
    return () => window.clearTimeout(id);
  }, []);
  if (!want) return null;
  const close = () => {
    setWant(null);
    try {
      localStorage.setItem("lang-hint-off", "1");
    } catch {}
  };
  const o = langOpts.find((x) => x.code === want)!;
  return (
    <div className="border-b border-brand-100 bg-brand-50" lang={o.htmlLang}>
      <div className="wrap flex items-center justify-between gap-2 py-1 text-sm">
        <a href={alt[o.hreflang] ?? o.home} hrefLang={o.htmlLang} data-cta={`lang-hint-${o.code}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-700">
          <IconGlobe className="h-4 w-4 shrink-0" />
          {want === "en" ? "This page is available in English →" : "本页有中文版 →"}
        </a>
        <button type="button" onClick={close} aria-label={want === "en" ? "Close" : "关闭"} className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-soft hover:bg-white">
          <IconClose className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function Header({ lang = "th" }: { lang?: "th" | "en" | "zh-CN" }) {
  const [open, setOpen] = useState(false);
  /** id ของดรอปดาวน์ที่เปิดอยู่ เปิดได้ทีละอันเพื่อไม่ให้เมนูซ้อนทับกัน */
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const hoverOpenedRef = useRef<{ id: string; at: number } | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // ล็อกสกรอลล์พื้นหลังตอนเมนูมือถือเปิด (ห้ามตั้ง overflow: hidden บน body เพราะ html มี overflow-x: clip
  // การตั้ง overflow: hidden บน body จะเปลี่ยน body เป็น scroll container และทำลาย position: sticky ของ header)
  useEffect(() => {
    if (!open) return;
    const prevOverflowY = document.documentElement.style.overflowY;
    document.documentElement.style.overflowY = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflowY = prevOverflowY;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // การปิดเมนูตอนเปลี่ยนหน้าทำที่ onClick ของลิงก์แต่ละตัว ไม่ทำใน effect ที่ผูกกับ pathname
  // เพราะการ setState ใน effect ทำให้เกิดการเรนเดอร์ซ้อนรอบโดยไม่จำเป็น

  // กด Escape หรือคลิกนอกแถบเมนูแล้วปิด เป็นสิ่งที่คนคาดหวังจากเมนูแบบนี้
  useEffect(() => {
    if (!openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openGroup]);

  const isActive = (href: string) => pathname === href;
  const groupActive = (g: NavGroup) => g.match.some((m) => pathname.startsWith(m));

  // แถบเมนูของหน้าอังกฤษและจีน ใช้โครงเดียวกันแต่รายการสั้นกว่า
  // แยกออกมาเป็นก้อนของตัวเองเพื่อไม่ให้ต้องใส่เงื่อนไขแทรกในเมนูไทยทีละจุด
  // ซึ่งเป็นวิธีที่ทำให้เมนูไทยพังโดยไม่ตั้งใจได้ง่ายที่สุด
  if (lang !== "th") {
    const t = intlNav[lang];
    const intlLineUrl = pathname.includes("/washing-machine") ? site.lineUrl2 : site.lineUrl;
    return (
      <>
        {open && <div aria-hidden="true" className="h-16 sm:h-[4.5rem]" />}
        <header
          className={`${open ? "fixed inset-x-0 top-0 z-[60] bg-white" : "sticky top-0 z-50 bg-white/82 backdrop-blur-md"} border-b border-slate-900/[0.06] shadow-[0_1px_12px_-4px_rgba(15,23,42,0.06)]`}
        >
          <div className="wrap flex h-16 items-center justify-between gap-1.5 sm:h-[4.5rem] sm:gap-2">
            <Link href={lang === "en" ? "/en" : "/zh"} onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-1.5 sm:shrink-0 sm:gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/30 sm:h-10 sm:w-10">
                <IconSnow className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>
              <span className="min-w-0 leading-snug">
                <span className="block truncate text-sm font-extrabold tracking-normal whitespace-nowrap sm:text-base">
                  Pro Fresh Care
                </span>
                <span className="hidden truncate text-xs font-medium whitespace-nowrap text-ink-soft min-[380px]:block">
                  {lang === "en" ? "Aircon service · Chiang Mai" : "清迈空调服务"}
                </span>
              </span>
            </Link>

            <nav className={`hidden items-center gap-0 ${t.inline}`} aria-label={lang === "en" ? "Main menu" : "主菜单"}>
              {t.links.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`rounded-lg px-2 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive(n.href) ? "bg-brand-50 text-brand-700" : "text-ink-soft hover:bg-slate-50 hover:text-ink"
                  }`}
                >
                  {n.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5">
              <LangSwitch lang={lang} compact />
              <a
                href={intlLineUrl}
                target="_blank"
                rel="noopener"
                className="btn-line hidden px-3 py-2 text-sm whitespace-nowrap sm:inline-flex"
                data-cta="intl-header-line"
              >
                <IconLine className="h-4 w-4 shrink-0" />
                {t.lineLabel}
              </a>
              <a
                href={`tel:${site.phoneTel}`}
                title={site.phone}
                aria-label={`${t.callLabel} ${site.phone}`}
                className="btn-call hidden px-3 py-2 text-sm whitespace-nowrap sm:inline-flex"
                data-cta="intl-header-call"
              >
                <IconPhone className="h-4 w-4 shrink-0" />
                <span className="xl:hidden">{site.phone}</span>
                <span className="hidden xl:inline">{t.callLabel}</span>
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-ink ${t.inlineHideBtn}`}
                aria-expanded={open}
                aria-controls="intl-nav"
                aria-label={open ? t.closeLabel : t.menuLabel}
              >
                {open ? <IconClose /> : <IconMenu />}
              </button>
            </div>
          </div>
        </header>

        {open && (
          <div
            id="intl-nav"
            className={`fixed inset-x-0 top-16 bottom-0 z-[55] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white pb-10 sm:top-[4.5rem] ${t.inlineHideBtn}`}
          >
            <nav className="wrap grid gap-1 py-4" aria-label={lang === "en" ? "Mobile menu" : "移动菜单"}>
              {t.links.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`rounded-xl px-4 py-3 text-base font-medium ${
                    isActive(n.href) ? "bg-brand-50 text-brand-700" : "text-ink"
                  }`}
                >
                  {n.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a href={intlLineUrl} target="_blank" rel="noopener" className="btn-line" data-cta="intl-mobile-line">
                  <IconLine className="h-5 w-5" />
                  {t.lineLabel}
                </a>
                <a href={`tel:${site.phoneTel}`} className="btn-call" data-cta="intl-mobile-call">
                  <IconPhone className="h-5 w-5" />
                  {t.callLabel}
                </a>
              </div>
            </nav>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      {open && <div aria-hidden="true" className="h-16 sm:h-[4.5rem]" />}
      <header
        className={`${open ? "fixed inset-x-0 top-0 z-[60] bg-white" : "sticky top-0 z-50 bg-white/82 backdrop-blur-md"} border-b border-slate-900/[0.06] shadow-[0_1px_12px_-4px_rgba(15,23,42,0.06)]`}
      >
        {!open && <LangHint />}
        <div className="wrap flex h-16 items-center justify-between gap-1.5 sm:h-[4.5rem] sm:gap-3">
          {/*
            ไม่ใส่ aria-label ที่ลิงก์นี้ (18 ส.ค. 2569)

            เดิมใส่ `${site.name} หน้าแรก` ซึ่งไม่ครอบข้อความที่มองเห็นจริง
            ("โปรเฟรชแคร์" + "ช่างแอร์เชียงใหม่ ถึงบ้าน") ผิดเกณฑ์ WCAG 2.5.3
            Label in Name — Lighthouse จับเป็น label-content-name-mismatch
            ผลจริงคือคนที่สั่งงานด้วยเสียงพูดตามที่เห็นบนจอแล้วสั่งไม่ติด

            ปล่อยให้ชื่อที่เข้าถึงได้มาจากข้อความในลิงก์เองจึงตรงกันเสมอ
            ถ้าจะใส่กลับ ต้องให้ค่ามีข้อความที่มองเห็นครบทุกคำ ไม่ใช่แค่ชื่อร้าน
          */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex min-w-0 items-center gap-1.5 sm:shrink-0 sm:gap-2.5"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/30 sm:h-10 sm:w-10">
              <IconSnow className="h-5 w-5 sm:h-6 sm:w-6" />
            </span>
            <span className="min-w-0 leading-snug">
              <span className="block truncate text-sm font-extrabold tracking-normal whitespace-nowrap sm:text-base">
                โปรเฟรชแคร์
              </span>
              <span className="hidden truncate text-xs font-medium whitespace-nowrap text-ink-soft min-[360px]:block">
                ช่างแอร์เชียงใหม่ ถึงบ้าน
              </span>
            </span>
          </Link>

          <nav ref={navRef} className="hidden items-center gap-0.5 lg:flex" aria-label="เมนูหลัก">
            {navGroups.map((g) => {
              const active = groupActive(g);
              const isOpen = openGroup === g.id;
              return (
                <div
                  key={g.id}
                  className="relative"
                  onMouseEnter={() => {
                    if (openGroup !== g.id) {
                      hoverOpenedRef.current = { id: g.id, at: Date.now() };
                      setOpenGroup(g.id);
                    }
                  }}
                  onMouseLeave={() => {
                    hoverOpenedRef.current = null;
                    setOpenGroup((cur) => (cur === g.id ? null : cur));
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      // ถ้าเพิ่งเปิดด้วย hover ก่อนคลิก (< 400ms) ให้เปิดค้างไว้ ไม่ปิดหนีตอนคลิกครั้งแรก
                      const freshHover =
                        hoverOpenedRef.current?.id === g.id && Date.now() - hoverOpenedRef.current.at < 400;
                      hoverOpenedRef.current = null;
                      if (isOpen && freshHover) return;
                      setOpenGroup(isOpen ? null : g.id);
                    }}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-[15px] font-medium whitespace-nowrap transition-colors xl:px-3 ${
                      active ? "bg-brand-50 text-brand-700" : "text-ink-soft hover:bg-slate-50 hover:text-ink"
                    }`}
                  >
                    {g.label}
                    <IconChevron className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-90" : ""}`} />
                  </button>

                  {isOpen && (
                    <div className="absolute top-full left-0 w-72 pt-2">
                      <ul className="card overflow-hidden p-1.5 shadow-lift">
                        {g.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenGroup(null)}
                              aria-current={isActive(item.href) ? "page" : undefined}
                              className={`block rounded-lg px-3 py-2.5 transition-colors ${
                                isActive(item.href) ? "bg-brand-50 text-brand-700" : "hover:bg-slate-50"
                              }`}
                            >
                              <span className="block text-[15px] font-semibold">{item.label}</span>
                              {item.hint && (
                                <span className="mt-0.5 block text-xs text-ink-soft">{item.hint}</span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}

            {navLinks.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpenGroup(null)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`rounded-lg px-2.5 py-2 text-[15px] font-medium whitespace-nowrap transition-colors xl:px-3 ${
                  isActive(n.href) ? "bg-brand-50 text-brand-700" : "text-ink-soft hover:bg-slate-50 hover:text-ink"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LangSwitch lang="th" />
            <a
              href={`tel:${site.phoneTel}`}
              className="btn-call hidden px-3.5 py-2.5 text-[15px] whitespace-nowrap sm:inline-flex xl:px-4"
              data-cta="header-call"
            >
              <IconPhone className="h-5 w-5 shrink-0" />
              {site.phone}
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-16 bottom-0 z-[55] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white pb-10 sm:top-[4.5rem] lg:hidden"
        >
          <nav className="wrap grid gap-1 py-4" aria-label="เมนูมือถือ">
            {mobileQuick.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                // ปิดเมนูตอนกดลิงก์ ไม่งั้นเมนูค้างทับหน้าใหม่
                onClick={() => setOpen(false)}
                aria-current={pathname === n.href ? "page" : undefined}
                className={`rounded-xl px-4 py-3 text-base font-semibold ${
                  pathname === n.href ? "bg-brand-50 text-brand-700" : "text-ink"
                }`}
              >
                {n.label}
              </Link>
            ))}
            {mobileGroups.map((g) => (
              <details
                key={g.heading}
                className="group rounded-xl"
                open={g.items.some((n) => n.href !== "/" && pathname.startsWith(n.href))}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {g.heading}
                  <IconChevron className="h-4 w-4 text-ink-soft transition-transform group-open:rotate-90" />
                </summary>
                <div className="grid gap-0.5 pb-1 pl-3">
                  {g.items.map((n) => (
                    <Link
                      key={n.href}
                      href={n.href}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === n.href ? "page" : undefined}
                      className={`rounded-lg px-4 py-2.5 text-[15px] font-medium ${
                        pathname === n.href ? "bg-brand-50 text-brand-700" : "text-ink-soft"
                      }`}
                    >
                      {n.label}
                    </Link>
                  ))}
                </div>
              </details>
            ))}
            <a href={`tel:${site.phoneTel}`} className="btn-call mt-2" data-cta="mobile-menu-call">
              <IconPhone className="h-5 w-5" />
              โทร {site.phone}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
