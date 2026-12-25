"use client";

import { useMemo, useState } from "react";
import { IconLine } from "./Icons";

export type MarketGridUnit = {
  brand: string;
  model: string;
  btu: number;
  price: number;
  url?: string;
  href: string;
};

export type MarketGridBand = {
  size: string;
  units: MarketGridUnit[];
};

const fmt = (n: number) => n.toLocaleString("en-US");

/**
 * ตารางรายรุ่นพร้อมตัวกรองขนาด BTU และยี่ห้อ (ฝั่งเบราว์เซอร์)
 * ค่าเริ่มต้นแสดงครบทุกขนาดและทุกรุ่นเพื่อให้ HTML แรกจากเซิร์ฟเวอร์มีข้อมูลครบสำหรับ Google
 */
export function MarketPricesGrid({ bands }: { bands: MarketGridBand[] }) {
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");

  const brands = useMemo(
    () =>
      Array.from(new Set(bands.flatMap((b) => b.units.map((u) => u.brand)))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [bands],
  );

  const totalCount = useMemo(
    () => bands.reduce((sum, b) => sum + b.units.length, 0),
    [bands],
  );

  const filteredBands = useMemo(
    () =>
      bands
        .filter((b) => selectedSize === "all" || b.size === selectedSize)
        .map((b) => ({
          ...b,
          units: b.units.filter((u) => selectedBrand === "all" || u.brand === selectedBrand),
        }))
        .filter((b) => b.units.length > 0),
    [bands, selectedSize, selectedBrand],
  );

  const visibleCount = filteredBands.reduce((sum, b) => sum + b.units.length, 0);
  const isFiltered = selectedSize !== "all" || selectedBrand !== "all";
  const reset = () => {
    setSelectedSize("all");
    setSelectedBrand("all");
  };

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="กรองตามขนาด BTU"
        >
          <button
            type="button"
            onClick={() => setSelectedSize("all")}
            aria-pressed={selectedSize === "all"}
            className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              selectedSize === "all"
                ? "bg-brand-600 text-white shadow-sm"
                : "bg-white text-ink-soft ring-1 ring-slate-200 hover:bg-slate-50 hover:text-ink"
            }`}
          >
            ทั้งหมด
          </button>
          {bands.map((b) => {
            const active = selectedSize === b.size;
            return (
              <button
                key={b.size}
                type="button"
                onClick={() => setSelectedSize(b.size)}
                aria-pressed={active}
                className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "bg-brand-600 text-white shadow-sm"
                    : "bg-white text-ink-soft ring-1 ring-slate-200 hover:bg-slate-50 hover:text-ink"
                }`}
              >
                {b.size} BTU
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <label htmlFor="market-brand-filter" className="sr-only">
            กรองตามยี่ห้อ
          </label>
          <select
            id="market-brand-filter"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-0 text-sm leading-normal font-semibold text-ink focus:border-brand-500 focus:outline-none sm:w-auto"
          >
            <option value="all">ทุกยี่ห้อ</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-ink-soft">
        <p aria-live="polite">
          แสดง <strong className="font-semibold text-ink">{visibleCount}</strong> จาก {totalCount} รุ่น
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center px-3 font-semibold text-brand-700 hover:underline"
          >
            ล้างตัวกรอง
          </button>
        )}
      </div>

      {filteredBands.length === 0 ? (
        <div className="card mt-5 p-6 text-center">
          <p className="text-sm leading-7 text-ink-soft">
            ไม่พบรุ่นในขนาด BTU และยี่ห้อที่เลือก ลองเปลี่ยนตัวกรองหรือดูทุกรุ่น
          </p>
          <button type="button" onClick={reset} className="btn-ghost mt-4">
            แสดงทั้งหมด
          </button>
        </div>
      ) : (
        <div
          className={`mt-5 grid gap-5 ${filteredBands.length > 1 ? "md:grid-cols-2" : ""}`}
        >
          {filteredBands.map((b) => {
            const lo = Math.min(...b.units.map((u) => u.price));
            const hi = Math.max(...b.units.map((u) => u.price));
            return (
              <div key={b.size} className="card p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold">{b.size} BTU</h3>
                  <span className="text-sm font-semibold text-brand-700">
                    {lo === hi ? `${fmt(lo)} บาท` : `${fmt(lo)}–${fmt(hi)} บาท`}
                  </span>
                </div>
                <ul className="mt-3 divide-y divide-slate-100">
                  {b.units.map((u) => (
                    <li key={u.model} className="flex items-center justify-between gap-3 py-2">
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold text-ink">{u.brand}</span>
                        <span className="block text-xs text-ink-soft">
                          {/* ลิงก์หน้าทางการของแบรนด์ให้ลูกค้าดูรูปและสเปกเอง แทนการเอารูปสินค้ามาใช้ (ติดลิขสิทธิ์) */}
                          {u.url ? (
                            <a
                              href={u.url}
                              target="_blank"
                              rel="noopener nofollow"
                              className="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:decoration-brand-700"
                            >
                              {u.model}
                            </a>
                          ) : (
                            u.model
                          )}{" "}
                          · {fmt(u.btu)} BTU
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        <span className="text-[15px] font-bold tabular-nums text-ink">
                          {fmt(u.price)}
                        </span>
                        <a
                          href={u.href}
                          target="_blank"
                          rel="noopener"
                          data-cta="air-package-line"
                          aria-label={`สั่ง ${u.brand} ${u.model} พร้อมติดตั้งทาง LINE`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#06C755] text-white hover:brightness-95"
                        >
                          <IconLine className="h-5 w-5" />
                        </a>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
