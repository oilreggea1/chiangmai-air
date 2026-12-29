"use client";

import { useState } from "react";
import { site } from "@/lib/site-client";
import PromoWindow from "@/components/PromoWindow";
import { IconClock, IconClose, IconLine } from "@/components/Icons";

/**
 * แจ้งวันหยุดเทศกาลปีใหม่ 2570 (31 ธ.ค. 2569 – 3 ม.ค. 2570, เปิดทำการ 4 ม.ค. 2570)
 * ครอบคลุมทั้งงานแอร์และงานล้างเครื่องซักผ้า แสดงครบทั้ง 3 ภาษา (TH / EN / ZH)
 * ซ่อนอัตโนมัติหลัง 3 ม.ค. 2570 เวลา 23:59 น. ผ่าน PromoWindow
 */
const HOLIDAY_UNTIL = "2027-01-03T23:59:59+07:00";

type Lang = "th" | "en" | "zh-CN";

const COPY: Record<
  Lang,
  {
    badge: string;
    closedLabel: string;
    closedDates: string;
    scope: string;
    reopenLabel: string;
    reopenDate: string;
    acBtn: string;
    washerBtn: string;
    closeLabel: string;
  }
> = {
  th: {
    badge: "แจ้งวันหยุดปีใหม่",
    closedLabel: "หยุดทำการ",
    closedDates: "31 ธ.ค. 2569 – 3 ม.ค. 2570",
    scope: "(ทั้งงานแอร์และล้างเครื่องซักผ้า)",
    reopenLabel: "เปิดทำการปกติ",
    reopenDate: "4 ม.ค. 2570",
    acBtn: "จองคิวแอร์ 4 ม.ค.",
    washerBtn: "จองล้างเครื่องซักผ้า",
    closeLabel: "ปิดแถบแจ้งวันหยุด",
  },
  en: {
    badge: "New Year Holiday",
    closedLabel: "Closed",
    closedDates: "Dec 31, 2026 – Jan 3, 2027",
    scope: "(Aircon & Washing Machine services)",
    reopenLabel: "Reopening",
    reopenDate: "Mon, Jan 4, 2027",
    acBtn: "Book AC (Jan 4+)",
    washerBtn: "Book Washer",
    closeLabel: "Dismiss holiday notice",
  },
  "zh-CN": {
    badge: "新年放假通知",
    closedLabel: "休息时间",
    closedDates: "2026年12月31日 – 2027年1月3日",
    scope: "（空调与洗衣机服务均休息）",
    reopenLabel: "恢复营业",
    reopenDate: "2027年1月4日",
    acBtn: "预约 1月4日空调",
    washerBtn: "预约洗衣机",
    closeLabel: "关闭放假通知",
  },
};

export default function HolidayNotice({ lang }: { lang: Lang }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const c = COPY[lang];

  return (
    <PromoWindow until={HOLIDAY_UNTIL}>
      <div
        role="region"
        aria-label={c.badge}
        lang={lang}
        className="relative z-40 border-b border-amber-300/80 bg-gradient-to-r from-amber-50 via-orange-50/95 to-amber-50 text-slate-900"
      >
        <div className="wrap flex flex-col items-start gap-2.5 py-2.5 text-xs sm:text-sm lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="flex w-full min-w-0 flex-wrap items-center gap-x-2 gap-y-1 pr-8 lg:w-auto lg:flex-1 lg:pr-0">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-600 px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-xs sm:text-xs">
              <IconClock className="h-3.5 w-3.5" />
              {c.badge}
            </span>
            <p className="leading-relaxed text-slate-800">
              {c.closedLabel}{" "}
              <strong className="font-extrabold whitespace-nowrap text-slate-950">{c.closedDates}</strong>{" "}
              <span className="text-slate-700">{c.scope}</span> · {c.reopenLabel}{" "}
              <strong className="font-extrabold whitespace-nowrap text-emerald-800">{c.reopenDate}</strong>
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={site.lineUrl}
              target="_blank"
              rel="noopener"
              data-cta={`holiday-ac-line-${lang}`}
              className="inline-flex items-center gap-1 rounded-lg bg-[#06C755] px-2.5 py-1.5 text-xs font-bold whitespace-nowrap text-white shadow-xs transition-colors hover:bg-[#05b34c]"
            >
              <IconLine className="h-3.5 w-3.5" />
              {c.acBtn}
            </a>
            <a
              href={site.lineUrl2}
              target="_blank"
              rel="noopener"
              data-cta={`holiday-washer-line-${lang}`}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-400/80 bg-white px-2.5 py-1.5 text-xs font-bold whitespace-nowrap text-slate-800 shadow-xs transition-colors hover:bg-amber-100/70"
            >
              <IconLine className="h-3.5 w-3.5 text-[#06C755]" />
              {c.washerBtn}
            </a>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={c.closeLabel}
              className="absolute top-2 right-2 grid h-7 w-7 place-items-center rounded-full text-slate-500 transition-colors hover:bg-amber-200/70 hover:text-slate-900 lg:static"
            >
              <IconClose className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </PromoWindow>
  );
}
