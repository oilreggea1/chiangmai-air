import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site, p, btu, coverage } from "@/lib/site";
import { breadcrumbSchema, faqSchema, intlServiceSchema, jsonLd } from "@/lib/schema";
import { clipDesc, share } from "@/lib/seo";
import { IconPhone, IconLine, IconCheck, IconChevron, IconShield, IconClock, IconPin } from "@/components/Icons";
import { RecentJobs } from "@/components/RecentJobs";
import { PaymentBox } from "@/components/PaymentBox";

const title = `清迈空调清洗 ${p.wash.std} 泰铢起 | Pro Fresh Care 上门服务`;
const description = clipDesc(
  `清迈 Pro Fresh Care（技师 Arm）上门空调清洗：壁挂机每台 ${p.wash.std} 泰铢，三台及以上每台 ${p.wash.stdBulk} 泰铢，深度拆洗 ${p.wash.premium} 泰铢，防滴水保修 30–60 天，清迈 ${coverage.length} 个县免上门路费。`,
);

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "清迈空调清洗", "清迈洗空调", "清迈上门清洗空调", "清迈空调深度拆洗",
    "清迈公寓洗空调", "清迈尼曼路洗空调", "清迈PM2.5空调清洗",
  ],
  alternates: {
    canonical: "/zh/cleaning",
    languages: {
      "th-TH": "/service/lang-air",
      "en-US": "/en/cleaning",
      "zh-CN": "/zh/cleaning",
      "x-default": "/service/lang-air",
    },
  },
  ...share({
    title,
    description,
    path: "/zh/cleaning",
    locale: "zh_CN",
    image: { src: "/ad-covers-zh/cleaning.webp", alt: title },
  }),
};

const trail = [
  { name: "首页", path: "/" },
  { name: "中文", path: "/zh" },
  { name: "空调清洗", path: "/zh/cleaning" },
];

const packages = [
  {
    name: `壁挂机常规清洗（${btu.washStd} BTU）`,
    price: `${p.wash.std} 泰铢`,
    note: `3 台及以上每台 ${p.wash.stdBulk} 泰铢 · 30 天不滴水保修`,
  },
  {
    name: `大匹数壁挂机（${btu.washBig} BTU）`,
    price: `${p.wash.big} 泰铢`,
    note: `2 台及以上每台 ${p.wash.bigBulk} 泰铢 · 30 天不滴水保修`,
  },
  {
    name: "深度全拆洗 Premium Full Wash（100% 拆件）",
    price: `${p.wash.premium} 泰铢`,
    note: "拆下贯流风轮与接水盘逐件刷洗 · 60 天保修（按 BTU 计价）",
  },
  {
    name: "商用吊顶机 / 天花板四面出风嵌入机",
    price: `${p.wash.suspended} / ${p.wash.cassette} 泰铢起`,
    note: "按机型大小与安装高度，开工前先确认最终报价",
  },
];

const steps = [
  {
    t: "先试机并断电防护",
    d: "动手前先测试机器运行状况，关闭空开断电，并在空调下方的墙面、床铺和家具铺好两层防尘防水布。",
  },
  {
    t: "拆下面板与滤网单独刷洗",
    d: "取下面板、导风板和过滤网单独冲洗，彻底清除清迈日常积尘和烧芭季残留的细小烟尘。",
  },
  {
    t: "高压冲洗蒸发器并疏通排水管",
    d: "套上防水接水罩，用高压水枪反复冲洗蒸发器盘管、风轮并疏通冷凝水排水管，直到水流变清。",
  },
  {
    t: "喷洒消毒、冲洗室外机并验收",
    d: "每台机器洗净后均喷洒消毒剂；室外机位置安全可达时同步冲洗散热翅片，最后测出风温度与冷媒压力（不缺绝不乱加）。",
  },
];

const faqs = [
  {
    q: "清迈上门清洗空调多少钱？",
    a: `常规壁挂机（${btu.washStd} BTU）每台 ${p.wash.std} 泰铢，3 台及以上每台 ${p.wash.stdBulk} 泰铢；大匹数壁挂机（${btu.washBig} BTU）每台 ${p.wash.big} 泰铢（2 台及以上每台 ${p.wash.bigBulk} 泰铢）；深度全拆洗 ${p.wash.premium} 泰铢（按 BTU 计价）。`,
  },
  {
    q: "上门清洗需要另外付路费吗？",
    a: `清迈 ${coverage.length} 个主要县区（清迈市区、San Sai、San Kamphaeng、Saraphi、Doi Saket、Hang Dong 北部及 Mae On）统一公开价格，不另收路费。`,
  },
  {
    q: "清洗空调时会强行推销加冷媒（加氟）吗？",
    a: `不会。空调是密闭循环系统，正常使用不会消耗冷媒。我会当着您的面用压力表实测，不缺就不加；只有确实偏低时才按实加量计费（R32/R410A 每磅 ${p.repair.refrigerantPerLb} 泰铢）。`,
  },
  {
    q: "住清迈公寓（Condo）也能预约上门洗空调吗？",
    a: "可以。我经常在尼曼路、古城、Santitham、Wat Ket 及 Central Festival 周边公寓上门作业，自带双层防尘布和接水罩，并配合公寓物业规定的施工时间。",
  },
  {
    q: "洗完空调有保修吗？可以开发票吗？",
    a: "常规清洗含 30 天不滴水保修，深度全拆洗含 60 天保修；保修期内出现滴水免费返工。公司（Cher Solutions Co., Ltd.）已登记增值税，可开具正规增值税发票及公司收据。",
  },
];

export default function ZhCleaningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(intlServiceSchema("zh-CN", "cleaning"))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      <div className="bg-gradient-to-b from-brand-50 to-white" lang="zh-CN">
        <div className="wrap pt-6">
          <Link href="/zh" className="text-sm text-ink-soft hover:text-brand-700">← 返回中文首页</Link>
        </div>

        <section className="wrap grid items-center gap-10 pt-8 pb-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow">
              <IconPin className="h-4 w-4" />
              清迈 Pro Fresh Care · {coverage.length} 个县免路费
            </p>
            <h1 className="mt-5 text-[clamp(2.05rem,1.35rem+2.6vw,3rem)] leading-[1.32] font-extrabold">
              清迈上门空调清洗
            </h1>
            <p className="lead mt-5">
              清迈 Pro Fresh Care（主技师 Arm 本人上门）。壁挂机常规清洗每台{" "}
              <strong>{p.wash.std} 泰铢</strong>（3 台及以上每台 {p.wash.stdBulk} 泰铢），
              双层防尘遮盖、含消毒喷洒与 30 天不滴水保修，免费测压绝不乱推销加冷媒。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.lineUrl} target="_blank" rel="noopener" className="btn-line px-6 py-3.5 text-lg" data-cta="zh-cleaning-line">
                <IconLine className="h-5 w-5" />
                用 LINE 预约（{site.lineId}）
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn-call px-6 py-3.5 text-lg" data-cta="zh-cleaning-call">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              周一至周六 8:00–18:00 · 可开增值税发票 · 住宅与公寓皆可预约
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl shadow-lift ring-1 ring-slate-200">
            <Image
              src="/ad-covers-zh/cleaning.webp"
              alt="清迈 Pro Fresh Care 上门空调清洗 — 壁挂机 450 泰铢起"
              width={1200}
              height={630}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="aspect-[1200/630] w-full bg-slate-900 object-cover"
            />
          </div>
        </section>
      </div>

      <section className="section" lang="zh-CN">
        <div className="wrap max-w-4xl">
          <h2 className="h2">空调清洗明码标价</h2>
          <p className="lead mt-3">
            以下所有价格均在开工前确认，本地与外籍客户同价。如果不确定机型，发一张照片到 LINE 即可免费估价。
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {packages.map((item) => (
              <div key={item.name} className="card p-6">
                <p className="font-bold">{item.name}</p>
                <p className="mt-2 text-2xl font-extrabold text-brand-700">{item.price}</p>
                <p className="mt-2 text-sm leading-7 text-ink-soft">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand" lang="zh-CN">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2">常规上门清洗包含哪些步骤</h2>
            <ol className="mt-7 space-y-5">
              {steps.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-bold">{s.t}</h3>
                    <p className="mt-1.5 text-[15px] leading-8 text-ink-soft">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="h2">服务承诺与标准</h2>
            <ul className="mt-7 space-y-3.5">
              {[
                "公开标价，本地人与外籍客户完全同价，开工前先确认总价。",
                "住宅与公寓作业均自带双层防尘布和接水罩，收工后恢复现场整洁。",
                "重点疏通排水管与接水盘，减少滴水和酸霉味反复出现。",
                "LINE 发送中文消息即可直接与技师 Arm 沟通预约，留有文字记录。",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <IconCheck className="mt-1 h-5 w-5 shrink-0 text-mint" />
                  <span className="text-[15px] leading-8 text-ink-soft">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="card p-5">
                <IconShield className="h-6 w-6 text-brand-600" />
                <p className="mt-3 text-sm leading-7 text-ink-soft">常规清洗 30 天不滴水保修，深度全拆洗 60 天保修。</p>
              </div>
              <div className="card p-5">
                <IconClock className="h-6 w-6 text-brand-600" />
                <p className="mt-3 text-sm leading-7 text-ink-soft">常规每台约 45–60 分钟。清迈建议在烧芭季前后每年清洗两次。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RecentJobs
        lang="zh-CN"
        slugs={["lang-air"]}
        eyebrow="近期实拍"
        heading="清迈近期空调清洗实拍"
        lead="全部为清迈真实施工现场拍摄的前后对比记录。"
      />

      <section className="section" lang="zh-CN">
        <div className="wrap max-w-3xl">
          <h2 className="h2">清迈免路费服务区域</h2>
          <p className="lead mt-3">
            覆盖清迈 {coverage.length} 个主要县区不另收路费：清迈市区（古城、尼曼路、Santitham、Wat Ket、Mae Hia、Suthep）、San Sai、San Kamphaeng、Saraphi、Doi Saket、Hang Dong 北部及 Mae On。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/zh/pricing" className="btn-ghost">
              查看完整价目表
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/zh/condo" className="btn-ghost">
              公寓空调清洗
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/zh/repair" className="btn-ghost">
              空调故障维修
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PaymentBox lang="zh-CN" />

      <section className="section bg-sand" lang="zh-CN">
        <div className="wrap max-w-3xl">
          <h2 className="h2">常见问题</h2>
          <div className="mt-7 space-y-4">
            {faqs.map((f) => (
              <details key={f.q} className="card p-5">
                <summary className="cursor-pointer font-bold">{f.q}</summary>
                <p className="mt-3 text-[15px] leading-8 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" lang="zh-CN">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl band-dark px-6 py-14 text-center sm:px-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">立即预约清迈空调清洗</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-brand-100">
              用 LINE 发一张空调照片、台数和清迈所在位置，我会在上门前向您确认总价与最早可约时段。
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={site.lineUrl} target="_blank" rel="noopener" data-cta="zh-cleaning-band-line" className="btn-line px-7 py-4 text-lg">
                <IconLine className="h-5 w-5" />
                LINE {site.lineId}
              </a>
              <a href={`tel:${site.phoneTel}`} data-cta="zh-cleaning-band-call" className="btn-call px-7 py-4 text-lg">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-brand-200">
              <IconClock className="h-4 w-4" />
              周一至周六 8:00–18:00，其他时间可预约并另收附加费
              <IconShield className="ml-2 h-4 w-4" />
              可开具正规增值税发票
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
