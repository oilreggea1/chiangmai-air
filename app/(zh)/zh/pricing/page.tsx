import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site, pricing, p, btu } from "@/lib/site";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import { clipDesc, share } from "@/lib/seo";
import { PriceCalculator } from "@/components/PriceCalculator";
import { calcRows } from "@/lib/calc-rows";
import { PaymentBox } from "@/components/PaymentBox";
import { IconPhone, IconLine, IconCheck, IconChevron, IconClock, IconShield } from "@/components/Icons";

const title = "清迈空调清洗价格表 | Pro Fresh Care";
const description = clipDesc(
  `清迈空调清洗、安装、维修及洗衣机清洗价目表：壁挂机 ${p.wash.std} 泰铢，三台以上 ${p.wash.stdBulk} 泰铢，深度拆洗 ${p.wash.premium} 泰铢，洗衣机+空调套餐 ${p.promo99.topLoadBundle} 泰铢起。`,
);

export const metadata: Metadata = {
  // absolute กันไม่ให้ template ภาษาไทยจาก layout มาต่อท้าย
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/zh/pricing",
    languages: { "th-TH": "/price", "en-US": "/en/pricing", "zh-CN": "/zh/pricing", "x-default": "/price" },
  },
  ...share({ title, description, path: `/zh/pricing`, locale: "zh_CN", image: { src: "/ad-covers-zh/pricing.webp", alt: title } }),
};

const trail = [
  { name: "首页", path: "/" },
  { name: "中文", path: "/zh" },
  { name: "价格", path: "/zh/pricing" },
];

/**
 * ชื่อกลุ่ม รายการ ราคา หมายเหตุภาษาจีน อยู่ในตาราง pricing ของ lib/site.ts (groupZh/labelZh/priceZh/noteZh)
 * 24 ก.ย. 2569 — เดิมแปลแค่ชื่อกลุ่ม รายการยังเป็นไทย ลูกค้าจีนอ่านไม่ออกว่าแถวไหนคืออะไร
 */

const faqs = [
  {
    q: "价格怎么算？",
    a: "所有客户同一个价格。开工前我会把总价写给您确认，完工后按报价付款。",
  },
  {
    q: "价格里包含上门费吗？",
    a: "包含。服务范围内不另收车费。范围是清迈市区（Mueang Chiang Mai）全部乡，含尼曼路、古城、Santitham 和机场一带，以及 San Sai 县全部乡和 Hang Dong 县北部靠近市区的乡，另有 San Kamphaeng、Mae On、Saraphi、Doi Saket 在服务距离内的地区。若您在范围之外，请先用 LINE 告诉我地址，我会如实说明能否上门以及车费多少。"
  },
  {
    q: "怎么知道我家是哪种机型？",
    a: "壁挂机是挂在墙上的长方形室内机；四面出风嵌入机是嵌在天花板里、四边出风的方形面板；吊顶机是吊在天花板下方的长条机，餐厅和商铺常见。不确定的话拍张照片用 LINE 发给我，我看一眼就能告诉您。",
  },
  {
    q: "怎么付款？",
    a: "现金或泰国银行转账，完工后付。付款前我会先带您看完成的情况，确认金额和报价一致。",
  },
];

export default function ZhPricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      <div className="bg-gradient-to-b from-brand-50 to-white" lang="zh-CN">
        <section className="wrap max-w-3xl pt-12 pb-14 text-center">
          <p className="eyebrow justify-center">价格全部公开 · 不加价</p>
          <h1 className="mt-5 text-[clamp(2.05rem,1.35rem+2.6vw,3rem)] leading-[1.32] font-extrabold">
            清迈空调清洗价格表
          </h1>
          <p className="lead mt-5">
            这是我全部的收费标准，所有客户同一个价格。
            开工前我会把总价告诉您确认。
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={site.lineUrl} target="_blank" rel="noopener" className="btn-line px-6 py-3.5" data-cta="zh-price-line">
              <IconLine className="h-5 w-5" />
              用 LINE 询价
            </a>
            <a href={`tel:${site.phoneTel}`} className="btn-call px-6 py-3.5" data-cta="zh-price-call">
              <IconPhone className="h-5 w-5" />
              {site.phone}
            </a>
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl shadow-lift ring-1 ring-slate-200">
            <Image
              src="/ad-covers-zh/pricing.webp"
              alt="2027 清迈空调与洗衣机清洗公开价目表"
              width={1200}
              height={630}
              priority
              sizes="(max-width: 768px) 100vw, 720px"
              className="aspect-[1200/630] w-full bg-slate-900 object-cover"
            />
          </div>
        </section>
      </div>

      <section className="section pt-4" lang="zh-CN">
        <div className="wrap max-w-4xl space-y-6">
          {pricing.map((g) => (
            <div key={g.group} className="card p-6 sm:p-7">
              <h2 className="text-lg font-bold sm:text-xl">
                {g.groupZh}
                <span className="ml-2 text-sm font-normal text-ink-soft" lang="th">{g.group}</span>
              </h2>
              <ul className="mt-5 divide-y divide-slate-100">
                {g.items.map((it) => (
                  <li key={it.label} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-[15px] leading-7 text-ink-soft">{it.labelZh}</span>
                    <span className="shrink-0 font-bold text-brand-700">{it.priceZh}</span>
                  </li>
                ))}
              </ul>
              {g.noteZh && <p className="mt-4 text-sm leading-7 text-ink-soft">{g.noteZh}</p>}
            </div>
          ))}
          <p className="text-sm leading-7 text-ink-soft">
            以上价格均为泰铢，服务范围内不另收车费。各服务项目附有泰文名称，方便您与本地房东或物业核对。
            任何一行不清楚，请用 LINE 问我，我会耐心解释。
          </p>
        </div>
      </section>

      {/* ตัวคิดค่าบริการเดียวกับหน้าไทย (29 ก.ย. 2569) */}
      <section className="section pt-0" lang="zh-CN">
        <div className="wrap max-w-3xl">
          <h2 className="h2">计算您家的总费用</h2>
          <p className="lead mt-3">选择工作类型和机器数量，多台价格自动计算。</p>
          <div className="mt-7">
            <PriceCalculator rows={calcRows(undefined, "zh-CN")} lineAir={site.lineId} lineWasher={site.lineId2} lang="zh-CN" />
          </div>
        </div>
      </section>

      <PaymentBox lang="zh-CN" />

      <section className="section bg-sand" lang="zh-CN">
        <div className="wrap max-w-3xl">
          <h2 className="h2">每一单都包含这些</h2>
          <ul className="mt-6 space-y-3.5">
            {[
              "开工前先报价，事后不加钱。",
              "地面和家具铺两层防尘布，收工前清理现场。",
              "当着您的面量冷媒，不缺就不加。",
              "更换零件会把旧件拿给您看。",
              "每次清洗都包含消毒喷洒。常规清洗漏水保修 30 天，深度拆洗 60 天，维修保修 30 天，新机安装保修最长一年。",
              `组合套餐（洗衣机 + 1 台 ${btu.washStd} BTU 壁挂空调同次上门）：波轮式 + 空调 ${p.promo99.topLoadBundle} 泰铢 · 滚筒式 + 空调 ${p.promo99.frontLoadBundle} 泰铢，施工及滴水保修 30 天。`,
              "已登记增值税，可开具增值税发票和公司抬头收据。",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <IconCheck className="mt-1 h-5 w-5 shrink-0 text-mint" />
                <span className="text-[15px] leading-8 text-ink-soft">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" lang="zh-CN">
        <div className="wrap max-w-3xl">
          <h2 className="h2">常见问题</h2>
          <div className="mt-7 space-y-5">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="font-bold">{f.q}</h3>
                <p className="mt-2.5 text-[15px] leading-8 text-ink-soft">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/zh" className="btn-ghost">
              返回中文首页
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/zh/service-terms" className="btn-ghost">
              服务包含内容与保修
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/price" className="btn-ghost" hrefLang="th">
              ดูราคาภาษาไทย
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section pt-0" lang="zh-CN">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl band-dark px-6 py-14 text-center sm:px-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">立即获取报价</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-brand-100">
              把机器台数、大概匹数和清迈所在区域发到 LINE 给我，开工前我会把总价和可上门时间报给您确认。
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={site.lineUrl} target="_blank" rel="noopener" data-cta="zh-price-band-line" className="btn-line px-7 py-4 text-lg">
                <IconLine className="h-5 w-5" />
                LINE {site.lineId}
              </a>
              <a href={`tel:${site.phoneTel}`} data-cta="zh-price-band-call" className="btn-call px-7 py-4 text-lg">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-brand-200">
              <IconClock className="h-4 w-4" />
              周一至周六 8:00–18:00，其他时间可预约，另收附加费
              <IconShield className="ml-2 h-4 w-4" />
              可开具增值税发票
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
