"use client";

import { site } from "@/lib/site-client";
import { usePathname } from "next/navigation";
import { IconPhone, IconLine } from "./Icons";

/**
 * แถบโทร/LINE ลอยล่างจอเฉพาะมือถือ — ตัวขับ conversion หลักของเว็บบริการท้องถิ่น
 * ลูกค้าส่วนใหญ่เข้าจากมือถือและตัดสินใจโทรภายใน 30 วินาทีแรก
 */
export default function StickyCta({ lang = "th" }: { lang?: "th" | "en" | "zh-CN" }) {
  const pathname = usePathname();
  // ป้ายปุ่มตามภาษาของหน้า ของเดิมเป็นภาษาไทยทุกภาษา (19 ส.ค. 2569)
  const label = {
    th: { call: "กดโทรด่วน", air: "ทัก LINE จองคิว", washer: "LINE ล้างถัง" },
    en: { call: "Call", air: "LINE · aircon", washer: "LINE · washer" },
    "zh-CN": { call: "电话", air: "LINE 空调", washer: "LINE 洗衣机" },
  }[lang];
  const isWashingMachine =
    pathname.startsWith("/service/lang-washing-machine") ||
    pathname.startsWith("/price/washing-machine") ||
    pathname.startsWith("/en/washing-machine") ||
    pathname.startsWith("/zh/washing-machine");
  const lineUrl = isWashingMachine ? site.lineUrl2 : site.lineUrl;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-900/[0.08] bg-white/85 backdrop-blur-md shadow-[0_-8px_24px_-8px_rgba(15,23,42,0.1)] lg:hidden">
      <div className="grid grid-cols-2 gap-2 px-2.5 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:px-3">
        <a
          href={`tel:${site.phoneTel}`}
          className="btn-call min-h-12 gap-1.5 whitespace-nowrap px-2 py-3 text-sm sm:text-[15px]"
          data-cta="sticky-call"
        >
          <IconPhone className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
          {label.call}
        </a>
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener"
          className="btn-line min-h-12 gap-1.5 whitespace-nowrap px-2 py-3 text-sm sm:text-[15px]"
          data-cta="sticky-line"
        >
          <IconLine className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
          {isWashingMachine ? label.washer : label.air}
        </a>
      </div>
    </div>
  );
}
