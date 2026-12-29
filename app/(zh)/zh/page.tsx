import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site, heroPhotos, coverage, coverageTotal, thumbOf, p, btu, airPackageFrom } from "@/lib/site";
import { workCases } from "@/lib/work-cases";
import { jobs } from "@/lib/jobs";
import { intlArticles } from "@/content/articles-intl";
import { intlBlogCover } from "@/components/IntlArticle";
import { breadcrumbSchema, faqSchema, jsonLd } from "@/lib/schema";
import { share } from "@/lib/seo";
import {
  IconPhone,
  IconLine,
  IconCheck,
  IconPin,
  IconClock,
  IconSnow,
  IconWrench,
  IconInstall,
  IconMove,
  IconWasher,
  IconChevron,
  IconShield,
} from "@/components/Icons";
import { IntlReels, intlReelSets, reelsByIds } from "@/components/ReelsShowcase";
import { RecentJobs } from "@/components/RecentJobs";
import { PriceCalculator } from "@/components/PriceCalculator";
import { IntlCoverage } from "@/components/IntlCoverage";
import { IntlReview } from "@/components/IntlReview";
import { calcRows } from "@/lib/calc-rows";

const title = "清迈空调清洗维修 | Pro Fresh Care 泰国清迈";
const description =
  `清迈空调清洗、维修、安装及洗衣机清洗。壁挂机每台 ${p.wash.std} 泰铢，三台以上 ${p.wash.stdBulk} 泰铢，含消毒喷洒，开工前报价，可开增值税发票。`;

export const metadata: Metadata = {
  // absolute กันไม่ให้ template ภาษาไทยจาก layout มาต่อท้าย
  title: { absolute: title },
  description,
  keywords: [
    "清迈空调清洗", "清迈空调维修", "清迈洗空调", "清迈空调安装",
    "清迈洗衣机清洗", "清迈家电清洗", "尼曼路空调清洗",
  ],
  alternates: {
    canonical: "/zh",
    languages: { "th-TH": "/", "en-US": "/en", "zh-CN": "/zh", "x-default": "/" },
  },
  ...share({
    title,
    description,
    path: "/zh",
    type: "website",
    locale: "zh_CN",
    image: { src: "/ad-covers-zh/cleaning.webp", alt: title },
  }),
};

const trail = [
  { name: "首页", path: "/" },
  { name: "中文", path: "/zh" },
];

const servicesZh = [
  {
    icon: IconSnow,
    cover: "/ad-covers-zh/cleaning.webp",
    tag: "最受欢迎",
    name: "空调清洗",
    price: `${p.wash.std} 泰铢 · 三台以上 ${p.wash.stdBulk}`,
    href: "/zh/cleaning",
    linkLabel: "查看清洗详情与保修",
    desc: `壁挂机常规清洗每台 ${p.wash.std} 泰铢，三台以上每台 ${p.wash.stdBulk} 泰铢。深度拆洗 ${p.wash.premium} 泰铢，按机型大小计价，会把风轮和所有可拆部件取下单独清洗。两种清洗最后都会喷洒消毒剂，漏水保修常规清洗 30 天、深度拆洗 60 天。`,
  },
  {
    icon: IconWrench,
    cover: "/ad-covers-zh/repair.webp",
    tag: "24 小时内响应",
    name: "空调维修",
    price: `检测费 ${p.repair.diagnostic} 泰铢`,
    href: "/zh/repair",
    linkLabel: "查看维修与加冷媒费用",
    desc: `不制冷、漏水、有异响、频繁停机。检测费 ${p.repair.diagnostic} 泰铢，确定维修后从维修费中全额扣除。动手之前一定先报价给您确认。`,
  },
  {
    icon: IconInstall,
    cover: "/ad-covers-zh/installation.webp",
    tag: "保修最长 1 年",
    name: "新机安装",
    price: `${p.install.small} 泰铢起`,
    href: "/zh/installation",
    linkLabel: "查看安装明细",
    desc: `${btu.installSmall} BTU 为 ${p.install.small} 泰铢，${btu.installLarge} BTU 为 ${p.install.large} 泰铢。每次安装都会完整抽真空，保护压缩机寿命。含支架、4 米以内铜管和线槽。保修最长一年。`,
  },
  {
    icon: IconMove,
    cover: "/ad-covers-zh/relocation.webp",
    tag: "规范收氟",
    name: "空调移机",
    price: `${p.install.relocate} 泰铢`,
    href: "/zh/installation",
    linkLabel: "查看移机流程",
    desc: `搬家或换房间。拆管前会先把冷媒回收进室外机，之后不需要重新加满冷媒。只拆不装为 ${p.install.removeOnly} 泰铢。`,
  },
  {
    icon: IconSnow,
    cover: "/ad-covers-zh/commercial.webp",
    tag: "商铺与咖啡店",
    name: "吊顶机与嵌入机清洗",
    price: `${p.wash.suspended} 泰铢起`,
    href: "/zh/pricing",
    linkLabel: "查看商用机型报价",
    desc: `餐厅、咖啡店和办公室常用吊顶机或嵌入天花板机型。下方桌椅设备先铺布遮好。吊顶机 ${p.wash.suspended} 泰铢起，嵌入机 ${p.wash.cassette} 泰铢起，开工前确认总价。`,
  },
  {
    icon: IconInstall,
    cover: "/ad-covers-zh/buy-ac.webp",
    tag: "含标准安装",
    name: "销售新机与二手机 · 旧机折抵",
    price: `含安装 ${airPackageFrom} 泰铢起`,
    href: "/zh/pricing",
    linkLabel: "查看新机含安装价目",
    desc: "新变频空调和检测过的二手机都有，含安装。机器和安装由我一人负责，保修同时涵盖机器和安装。二手机机身保修 1 个月。旧机可现场看机折抵。",
  },
  {
    icon: IconWasher,
    cover: "/ad-covers-zh/washing-machine.webp",
    tag: "全拆内桶",
    name: "洗衣机内桶清洗",
    price: `${p.washer.topLoad} 泰铢起`,
    href: "/zh/washing-machine",
    linkLabel: "查看洗衣机清洗价格",
    desc: `把内桶整个拆下来逐件刷洗，清除内桶外壁黑霉与粘垢。上开式（波轮）${p.washer.topLoad} 泰铢起，前开式（滚筒）${p.washer.frontLoad} 泰铢起。每台约三小时，保修 30 天。`,
  },
];

const featuredGuideSlugs = [
  "pm25-lang-air-chiangmai",
  "air-mai-yen-sa-het",
  "rakha-lang-air-chiangmai-2569",
  "lang-khrueang-sak-pha-lae-lang-air-combo",
  "rakha-lang-thang-sak-pha",
  "khop-yang-sak-pha-khuen-ra",
];

const faqs = [
  {
    q: "师傅会说中文吗？",
    a: "请用 LINE 文字联系我，我用翻译软件回复您，沟通没有问题。报价、上门时间和工作内容全部用文字确认，双方都留有记录，比电话更清楚。",
  },
  {
    q: "清迈空调清洗多少钱？",
    a: `壁挂机 ${btu.washStd} BTU 每台 ${p.wash.std} 泰铢，三台以上每台 ${p.wash.stdBulk} 泰铢。${btu.washBig} BTU 每台 ${p.wash.big} 泰铢，两台以上每台 ${p.wash.bigBulk} 泰铢。深度拆洗每台 ${p.wash.premium} 泰铢，按机型大小计价。`,
  },
  {
    q: "价格怎么算？",
    a: "所有客户同一个价格，本地人与外国客户完全同价。开工前我会把总价报给您确认，完工后按报价付款。",
  },
  {
    q: "清迈的空调多久洗一次？",
    a: "比其他城市要勤一些。二月到四月是烧芭季节，空气中的烟尘比平时多很多，滤网很快就堵。建议一月做一次彻底清洗，季节中每 2–4 周自己冲洗滤网，五六月再洗一次。",
  },
  {
    q: "可以开增值税发票吗？",
    a: "可以。Cher Solutions Co., Ltd. 已登记增值税，可开具泰国正规增值税发票（VAT Tax Invoice）和公司抬头收据，餐厅、咖啡店、酒店、民宿和办公室报账都适用。请在上门前把公司名称和税号发给我，完工时一并交付。",
  },
  {
    q: "公寓和出租房可以做吗？",
    a: "可以。住宅、公寓、宿舍、酒店、餐厅和办公室都做。如果您是房东或民宿业主，需要在客人退房和入住之间清洗，请告诉我房间数量和地址，我会配合您的时间安排。",
  },
];

const workPhotosZh = [
  {
    src: "/work/air-2569-02.jpg",
    alt: "身穿 Pro Fresh Care 工作服的师傅正在打开壁挂式空调面板，下方家具已经铺好条纹防尘布",
    cap: "动手之前先铺防尘布",
  },
  {
    src: "/work/air-2569-04.jpg",
    alt: "师傅腰挂工具带，把蓝色接水布撑开围住位置较高的室内机，然后才开始冲洗",
    cap: "围上接水布，水不会溅到墙面",
  },
  {
    src: "/work/air-2569-05.jpg",
    alt: "清洗前的室内机内部特写，表面积着一道道发黑的污垢",
    cap: "清洗前内部通常是这个样子",
  },
  {
    src: "/work/air-2569-14.jpg",
    alt: "拆下来的两片空调滤网放在瓷砖地面上，网面上可以看到一层灰色积尘",
    cap: "先把滤网取下来",
  },
  {
    src: "/work/air-2569-22.jpg",
    alt: "拆下的白色塑料面板和出风格栅摆在条纹防尘布上，准备逐件单独清洗",
    cap: "可拆的部件逐件单独清洗",
  },
  {
    src: "/work/air-2569-19.jpg",
    alt: "洗净后的两片滤网平放在浅色地砖上，网眼清晰通透",
    cap: "洗完之后的滤网",
  },
];

export default function ChinesePage() {
  const allZhGuides = intlArticles("zh-CN");
  const featuredGuides = featuredGuideSlugs
    .map((slug) => allZhGuides.find((a) => a.slug === slug))
    .filter((a): a is (typeof allZhGuides)[number] => Boolean(a));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(trail))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema(faqs))} />

      {/* ---------- 1. DEEP NAVY MODERN SPLIT HERO ---------- */}
      <section className="hero-navy relative overflow-hidden text-white" lang="zh-CN">
        <div className="wrap relative grid gap-10 pt-10 pb-20 sm:pt-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-14 lg:pt-16 lg:pb-28">
          <div className="min-w-0">
            <p className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-sky-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-100 backdrop-blur-md">
              <IconPin className="h-3.5 w-3.5 shrink-0 text-sky-300" />
              <span>
                位于 San Kamphaeng · 覆盖清迈 {coverage.length} 县 {coverageTotal} 乡免上门路费
              </span>
            </p>

            <h1 className="mt-5 text-[clamp(1.95rem,1.35rem+2.5vw,3.2rem)] leading-[1.26] font-extrabold text-white text-balance">
              清迈空调清洗 · 维修 ·{" "}
              <span className="whitespace-nowrap bg-gradient-to-r from-sky-300 via-cyan-200 to-sky-300 bg-clip-text text-transparent">
                上门安装
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.85] text-slate-200 sm:text-[1.08rem]">
              我是清迈 Pro Fresh Care 的主技师 Arm，所有工作都由我本人上门完成。每项收费都公开标价，开工前先把总价报给您确认，
              施工前地面和家具铺两层防尘布，收工前把现场清理干净。用 LINE 发照片给我，当天就能给您报价。
            </p>

            <ul className="mt-6 flex max-w-xl flex-wrap gap-2">
              {[
                `注册公司：${site.legalNameEn}`,
                "Arm 本人上门施工",
                "不收订金 · 验收后再付款",
              ].map((pill) => (
                <li
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-sky-50 sm:text-sm"
                >
                  <IconCheck className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  <span>{pill}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.lineUrl}
                target="_blank"
                rel="noopener"
                className="btn-line px-7 py-4 text-base sm:text-lg"
                data-cta="zh-line"
              >
                <IconLine className="h-5 w-5" />
                用 LINE 文字联系（推荐）
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn-warm px-7 py-4 text-base sm:text-lg" data-cta="zh-call">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>

            <p className="mt-3.5 max-w-xl text-sm leading-6 text-slate-300">
              空调 LINE {site.lineId} · 洗衣机 LINE {site.lineId2} · 周一至周六 8:00–18:00（其他时间可预约）
            </p>
          </div>

          {/* Right column: Layered photo composition with 2 floating glass cards */}
          <div className="relative min-w-0">
            <div className="overflow-hidden rounded-[28px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.55)] ring-1 ring-white/20">
              <Image
                src={heroPhotos.en.src}
                alt="身穿 Pro Fresh Care 工作服的 Arm 站在梯子上，正在清迈一间整洁卧室里打开壁挂式空调"
                width={900}
                height={1200}
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-[4/4.5]"
              />
            </div>

            <div className="absolute top-3 right-3 max-w-[calc(100%-1.5rem)] rounded-2xl bg-white/92 px-3.5 py-2.5 text-slate-900 shadow-2xl ring-1 ring-white/60 backdrop-blur-md sm:top-4 sm:right-4 sm:px-4 sm:py-3">
              <p className="text-sm font-extrabold text-slate-900 sm:text-base">
                空调清洗 <span className="whitespace-nowrap text-brand-700">{p.wash.stdBulk} 泰铢起</span>
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">
                三台及以上 · 单台 <span className="whitespace-nowrap font-bold text-slate-800">{p.wash.std} 泰铢</span>
              </p>
            </div>

            <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/20 bg-[#0B192C]/88 px-4 py-3 text-white shadow-2xl backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:py-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-400/20 text-sky-300 ring-1 ring-sky-300/30">
                <IconShield className="h-5 w-5" />
              </span>
              <span className="min-w-0 text-xs leading-snug sm:text-sm">
                <strong className="block font-bold text-white">开工前先报总价，绝不乱加价</strong>
                <span className="mt-0.5 block text-slate-200">免费当面测冷媒 · 验收满意后付款</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 2. FLOATING 4-COLUMN TRUST METRICS BAR ---------- */}
      <section className="relative z-10 bg-sand pb-6 sm:pb-8" lang="zh-CN" aria-label="服务标准与数据">
        <div className="wrap">
          <div className="-mt-10 rounded-[24px] border border-slate-200/90 bg-white p-5 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14)] sm:-mt-12 sm:p-7">
            <dl className="grid grid-cols-2 gap-x-5 gap-y-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
              {[
                {
                  id: "rate",
                  k: (
                    <span className="whitespace-nowrap">{p.wash.stdBulk} 泰铢起</span>
                  ),
                  v: (
                    <>
                      三台及以上 · <span className="whitespace-nowrap">单台 {p.wash.std} 泰铢</span>
                    </>
                  ),
                },
                {
                  id: "proof",
                  k: (
                    <span className="whitespace-nowrap">
                      {workCases.length} 案例 · {jobs.length} 实拍
                    </span>
                  ),
                  v: "清迈现场施工前后实拍记录",
                },
                {
                  id: "warranty",
                  k: <span className="whitespace-nowrap">30–60 天</span>,
                  v: "防滴水质保 · 新机安装最长 1 年",
                },
                {
                  id: "coverage",
                  k: (
                    <span className="whitespace-nowrap">
                      {coverage.length} 县 · {coverageTotal} 乡
                    </span>
                  ),
                  v: "免上门路费 · 可开增值税发票",
                },
              ].map((m) => (
                <div key={m.id} className="min-w-0 lg:px-6 lg:first:pl-2 lg:last:pr-2">
                  <dt className="text-lg font-extrabold text-brand-700 sm:text-xl lg:text-[1.35rem]">{m.k}</dt>
                  <dd className="mt-1 text-xs leading-6 text-ink-soft sm:text-sm">{m.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- LANGUAGE NOTE ---------- */}
      <section className="bg-sand pb-4 pt-2" lang="zh-CN">
        <div className="wrap">
          <div className="card flex flex-col gap-3 rounded-2xl border-sky-200/80 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="max-w-3xl">
              <h2 className="text-base font-bold text-ink sm:text-lg">关于中文沟通：用 LINE 发文字最准确</h2>
              <p className="mt-1.5 text-sm leading-7 text-ink-soft">
                我本人不会说中文，请直接用 LINE 发中文文字和空调照片给我，我会用翻译软件回复您。报价、上门时间和项目明细全部留有文字记录，比电话更清楚准确。
              </p>
            </div>
            <a href={site.lineUrl} target="_blank" rel="noopener" className="btn-line shrink-0 self-start sm:self-center">
              <IconLine className="h-5 w-5" />
              LINE {site.lineId}
            </a>
          </div>
        </div>
      </section>

      {/* ---------- 3. SERVICES & CALCULATOR ---------- */}
      <section className="section bg-sand pt-10 sm:pt-14" id="services" lang="zh-CN">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <IconShield className="h-3.5 w-3.5" />
              公开标价 · 透明服务
            </p>
            <h2 className="h2 mt-4">服务项目与价格</h2>
            <p className="lead mt-3">
              涵盖清迈空调清洗、故障维修、新机安装、空调移机及洗衣机全拆内桶清洗，全部明码标价。
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesZh.slice(0, 6).map((s) => (
              <div key={s.name} className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift">
                <Link href={s.href} className="block overflow-hidden bg-slate-900">
                  <Image
                    src={s.cover}
                    alt={`清迈${s.name} — ${s.price}`}
                    width={1200}
                    height={630}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="aspect-[1200/630] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-700 ring-1 ring-brand-200/70">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-sky-200/80 bg-sky-50 px-3 py-1 text-xs font-bold text-brand-700">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink">{s.name}</h3>
                  <p className="mt-1 text-sm font-extrabold text-brand-700">{s.price}</p>
                  <p className="mt-3 flex-1 text-[15px] leading-7 text-ink-soft">{s.desc}</p>
                  <Link
                    href={s.href}
                    className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand-700 hover:underline"
                  >
                    {s.linkLabel}
                    <IconChevron className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {(() => {
            const w = servicesZh[6];
            return (
              <div className="card group mt-6 grid overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lift lg:grid-cols-[1.05fr_1fr] lg:items-center">
                <Link href={w.href} className="block h-full overflow-hidden bg-slate-900">
                  <Image
                    src={w.cover}
                    alt={`清迈${w.name} — ${w.price}`}
                    width={1200}
                    height={630}
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-[1200/630] h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-50 to-sky-100 text-brand-700 ring-1 ring-sky-200/70">
                      <w.icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">
                      {w.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-ink">{w.name}</h3>
                  <p className="mt-1 text-base font-extrabold text-brand-700">{w.price}</p>
                  <p className="mt-3 text-[15px] leading-7 text-ink-soft">{w.desc}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={site.lineUrl2}
                      target="_blank"
                      rel="noopener"
                      className="btn-line px-5 py-2.5 text-sm"
                      data-cta="zh-washer-card-line"
                    >
                      <IconLine className="h-4 w-4" />
                      LINE {site.lineId2}
                    </a>
                    <Link
                      href={w.href}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      {w.linkLabel}
                      <IconChevron className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })()}

          <p className="mt-6 text-sm leading-7 text-ink-soft">
            冷媒 R32 与 R410A 统一按 <span className="whitespace-nowrap font-semibold text-ink">{p.repair.refrigerantPerLb} 泰铢 / 磅</span>{" "}
            计费，免费当面测压，不缺冷媒绝不乱加。
          </p>

          <div className="mx-auto mt-10 max-w-3xl">
            <PriceCalculator rows={calcRows(undefined, "zh-CN")} lineAir={site.lineId} lineWasher={site.lineId2} lang="zh-CN" />
          </div>

          <div className="mt-8">
            <Link href="/zh/pricing" className="btn-ghost">
              查看完整价目表
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 4. STANDOUT POPULAR PACKAGES ---------- */}
      <section className="section bg-white" id="price" lang="zh-CN">
        <div className="wrap">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">
              <IconCheck className="h-3.5 w-3.5" />
              热门套餐
            </p>
            <h2 className="h2 mt-4">最常预约的三大项目</h2>
            <p className="lead mt-3">
              价格公开透明，开工前先确认总价，现场如有特殊情况一定会先征求您的同意。
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "壁挂机常规清洗",
                tag: "高性价比首选",
                price: p.wash.std,
                unit: "泰铢 / 台",
                href: "/zh/cleaning",
                linkLabel: "查看清洗流程与说明",
                note: `${btu.washStd} BTU · 30 天不滴水质保`,
                feats: [
                  "清洗滤网、面板与接水盘",
                  "高压冲洗室内机盘管与室外机",
                  "冲洗贯流风轮 + 喷洒消毒剂",
                  `三台及以上每台仅 ${p.wash.stdBulk} 泰铢`,
                ],
                popular: false,
              },
              {
                name: "深度全拆洗 Premium",
                tag: "彻底去霉去异味",
                price: p.wash.premium,
                unit: "泰铢 / 台",
                href: "/zh/cleaning",
                linkLabel: "对比常规洗与全拆洗",
                note: "100% 拆件刷洗 · 按 BTU 大小计价 · 保修 60 天",
                feats: [
                  "全部可拆部件取下逐件深层刷洗",
                  "彻底拆出风轮清除背面顽固黑霉",
                  "专用药水冲洗蒸发器改善酸霉味",
                  "适合长期未洗或已有明显异味的空调",
                ],
                popular: true,
              },
              {
                name: "新机标准安装",
                tag: "含配件与抽真空",
                price: p.install.small,
                unit: "泰铢起",
                href: "/zh/installation",
                linkLabel: "查看安装包含哪些配件",
                note: `${btu.installSmall} BTU · 安装保修最长 1 年`,
                feats: [
                  "每台机器均完整抽真空保护压缩机",
                  "含支架、4 米以内铜管及保护线槽",
                  "水平仪校准安装位置预防滴水",
                  `${btu.installLarge} BTU 为 ${p.install.large} 泰铢`,
                ],
                popular: false,
              },
            ].map((pkg) =>
              pkg.popular ? (
                <div
                  key={pkg.name}
                  className="relative flex h-full flex-col rounded-[24px] bg-gradient-to-b from-[#0F294A] to-[#0B1E38] p-7 text-white shadow-[0_28px_60px_-15px_rgba(14,116,144,0.35)] ring-2 ring-sky-400 sm:p-8 md:order-first md:col-span-2 lg:order-none lg:col-span-1 lg:-my-3"
                >
                  <span className="mb-4 inline-flex self-start rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 px-3.5 py-1 text-xs font-extrabold text-slate-950">
                    {pkg.tag}
                  </span>
                  <h3 className="text-xl font-extrabold text-white">{pkg.name}</h3>
                  <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                    <span className="text-3xl font-extrabold whitespace-nowrap text-white sm:text-4xl">
                      {pkg.price}
                    </span>
                    <span className="text-sm whitespace-nowrap text-sky-200">{pkg.unit}</span>
                  </p>
                  <p className="mt-1.5 text-xs text-sky-200/90">{pkg.note}</p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {pkg.feats.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm leading-7 text-slate-100">
                        <IconCheck className="mt-1.5 h-4 w-4 shrink-0 text-emerald-300" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-2.5 pt-7">
                    <a
                      href={site.lineUrl}
                      target="_blank"
                      rel="noopener"
                      className="btn-line w-full py-3.5 text-sm"
                      data-cta="zh-price-card-line"
                    >
                      <IconLine className="h-4 w-4" />
                      用 LINE 预约档期
                    </a>
                    <Link
                      href={pkg.href}
                      className="inline-flex min-h-11 items-center justify-center gap-1 text-sm font-semibold text-sky-200 hover:text-white hover:underline"
                    >
                      {pkg.linkLabel}
                      <IconChevron className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div
                  key={pkg.name}
                  className="relative flex h-full flex-col rounded-[24px] border border-slate-200/90 bg-slate-50/80 p-7 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="mb-4 inline-flex self-start rounded-full border border-sky-200/80 bg-sky-50 px-3 py-1 text-xs font-bold text-brand-700">
                    {pkg.tag}
                  </span>
                  <h3 className="text-lg font-bold text-ink">{pkg.name}</h3>
                  <p className="mt-3 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                    <span className="text-3xl font-extrabold whitespace-nowrap text-brand-700 sm:text-4xl">
                      {pkg.price}
                    </span>
                    <span className="text-sm whitespace-nowrap text-ink-soft">{pkg.unit}</span>
                  </p>
                  <p className="mt-1.5 text-xs text-ink-soft">{pkg.note}</p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {pkg.feats.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm leading-7 text-ink-soft">
                        <IconCheck className="mt-1.5 h-4 w-4 shrink-0 text-mint" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-col gap-2.5 pt-7">
                    <a
                      href={site.lineUrl}
                      target="_blank"
                      rel="noopener"
                      className="btn-ghost w-full py-3 text-sm"
                      data-cta="zh-price-card-line"
                    >
                      <IconLine className="h-4 w-4 text-[#06C755]" />
                      LINE 咨询报价
                    </a>
                    <Link
                      href={pkg.href}
                      className="inline-flex min-h-11 items-center justify-center gap-1 text-sm font-semibold text-brand-700 hover:underline"
                    >
                      {pkg.linkLabel}
                      <IconChevron className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ---------- 5. DEEP NAVY VISUAL BREAK: STANDARDS + 4-STEP PROCESS ---------- */}
      <section className="section relative overflow-hidden bg-[#0B192C] text-white" lang="zh-CN">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200">
              <IconShield className="h-3.5 w-3.5 text-sky-300" />
              施工承诺与预约流程
            </p>
            <h2 className="mt-4 text-[clamp(1.65rem,1.2rem+1.6vw,2.45rem)] leading-[1.3] font-extrabold text-white text-balance">
              每一单都包含这些标准
            </h2>
            <p className="mt-3 text-base leading-8 text-slate-300">
              开工前透明报价、两层防尘遮盖、免费测压不乱加冷媒，让您在清迈预约家电服务完全放心。
            </p>
          </div>

          <ul className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              "开工前先报价。现场如果发现额外情况，我会先停下来征求您的同意。",
              "地面和家具铺两层防尘布，收工前把现场清理干净。",
              "当着您的面测量冷媒。冷媒不缺就不加，因为加多了会缩短压缩机寿命。",
              "更换任何零件都会把旧件拿给您看，绝不虚报故障。",
              "每次清洗均含消毒喷洒：常规洗保修 30 天，深度拆洗 60 天，维修 30 天，安装最长 1 年。",
              "Cher Solutions Co., Ltd. 注册公司可开具正规增值税发票与公司抬头收据。",
            ].map((t) => (
              <li key={t} className="card-dark-glass flex items-start gap-3 rounded-2xl p-5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/20 text-emerald-300">
                  <IconCheck className="h-4 w-4" />
                </span>
                <span className="text-sm leading-7 text-slate-200">{t}</span>
              </li>
            ))}
          </ul>

          <div className="mt-14 border-t border-white/12 pt-12">
            <h3 className="text-xl font-extrabold text-white sm:text-2xl">
              四步预约流程，验收后再付款
            </h3>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              不收订金，完工并经您检查确认之后才付款。
            </p>
            <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  t: "发照片与所在区域",
                  d: "用 LINE 发中文消息即可，附上室内机照片、台数和清迈所在位置。",
                },
                {
                  t: "确认报价与时间",
                  d: "工作时间内通常几小时内回复。报价含交通费，就是最终付款金额。",
                },
                {
                  t: "铺布防护后开工",
                  d: "地面与家具先铺两层防尘布。如现场发现额外状况会先问您确认。",
                },
                {
                  t: "完工验收后付款",
                  d: "支持现金或泰国银行转账，无泰国银行卡付现金即可。需要税票请提前告知。",
                },
              ].map((x, i) => (
                <li key={x.t} className="card-dark-glass flex h-full flex-col rounded-2xl p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-400/20 text-sm font-extrabold text-sky-300 ring-1 ring-sky-300/30">
                    0{i + 1}
                  </span>
                  <h4 className="mt-4 font-bold text-white">{x.t}</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{x.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- 6. FEATURED GUIDES WITH NEW AD-STYLE CHINESE COVERS ---------- */}
      <section className="section bg-sand" lang="zh-CN">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">
                <IconSnow className="h-3.5 w-3.5" />
                实用指南 · 共 {allZhGuides.length} 篇
              </p>
              <h2 className="h2 mt-4">清迈空调与洗衣机保养知识</h2>
              <p className="lead mt-3">
                一线技师 Arm 结合清迈雾霾季与本地实战经验撰写：防坑价格表、故障排查与洗衣机拆桶保养。
              </p>
            </div>
            <Link href="/zh/blog" className="btn-ghost shrink-0 self-start sm:self-auto" data-cta="zh-home-blog-all">
              查看全部 {allZhGuides.length} 篇文章
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid-auto-cards mt-9">
            {featuredGuides.map((a) => (
              <Link
                key={a.slug}
                href={`/zh/blog/${a.slug}`}
                className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <Image
                  src={intlBlogCover("zh-CN", a.slug)}
                  alt={a.image?.alt ?? a.h1}
                  width={1200}
                  height={630}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-[1200/630] w-full bg-slate-900 object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold text-accent">{a.category}</p>
                  <h3 className="mt-2 text-base leading-[1.45] font-bold text-ink group-hover:text-brand-700">
                    {a.h1}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand-700">
                    阅读全文
                    <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 7. REAL WORK PHOTOS ---------- */}
      <section className="section bg-white" lang="zh-CN">
        <div className="wrap">
          <h2 className="h2">实际施工照片</h2>
          <p className="lead mt-3 max-w-2xl">
            清迈本地实拍，从铺防尘布到拆件冲洗的完整现场。
          </p>
          <ul className="grid-auto-cards mt-9">
            {workPhotosZh.map((ph) => (
              <li key={ph.src} className="card flex h-full flex-col overflow-hidden">
                <Image
                  src={thumbOf(ph.src)}
                  alt={ph.alt}
                  width={480}
                  height={480}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="aspect-[4/3] w-full bg-slate-100 object-cover"
                />
                <p className="px-4 py-3.5 text-sm leading-6 text-ink-soft">{ph.cap}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <IntlReels
        lang="zh-CN"
        items={reelsByIds(intlReelSets.cleaning)}
        eyebrow="施工实拍视频"
        heading="看看一次清洗是怎么做的"
        lead="从铺防尘布到拆下部件清洗，全部在清迈客户家中实拍。"
        moreLabel="在 Facebook 查看更多视频"
      />

      <RecentJobs
        lang="zh-CN"
        slugs={["lang-air", "som-air"]}
        eyebrow="近期施工实拍"
        heading="真实案例的清洗前后"
        lead="照片均拍摄于清迈的真实施工现场，从到达时机器的状况到完工后的效果。一次上门常常会清洗多台空调。"
        note="清洗前后对比 · 现场实拍"
      />

      <RecentJobs
        lang="zh-CN"
        slugs={["lang-washing-machine"]}
        eyebrow="洗衣机施工实拍"
        heading="内桶拆出，逐件清洗"
        lead="清迈近期的洗衣机清洗工作，上开式与前开式，施工前后都有照片。"
        tone="sand"
      />

      <IntlReview lang="zh-CN" />

      {/* ---------- 8. SERVICE COVERAGE ---------- */}
      <section className="section bg-sand" lang="zh-CN">
        <div className="wrap">
          <h2 className="h2">服务范围</h2>
          <p className="lead mt-3 max-w-3xl">
            以 San Kamphaeng 为据点，覆盖 {coverage.length} 个县共 {coverageTotal} 个乡，范围内不加收车费。
            清迈市区（Mueang Chiang Mai）全部乡都接，包括尼曼路一带、古城、Santitham 和机场周边；San Sai 县（含 Mae Jo 湄州一带）也全部乡都接；
            此外还有 Hang Dong 北部靠近市区的乡，以及 San Kamphaeng、Mae On、Saraphi 和 Doi Saket。
          </p>
          <div className="mt-7">
            <IntlCoverage lang="zh-CN" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/zh/areas" className="btn-ghost">
              查看完整服务区名单
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/zh/repair" className="btn-ghost">
              空调维修
              <IconChevron className="h-4 w-4" />
            </Link>
            <Link href="/zh/condo" className="btn-ghost">
              公寓空调清洗
              <IconChevron className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 9. MORE CHINESE PAGES ---------- */}
      <section className="section bg-white" lang="zh-CN">
        <div className="wrap">
          <h2 className="h2">更多中文页面</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/zh/pricing", t: "完整价目表", d: "全部服务公开标价，提前核对" },
              { href: "/zh/repair", t: "清迈空调维修", d: "先检测后报价，同意维修抵扣检测费" },
              { href: "/zh/installation", t: "空调安装与移机", d: "网购机器也可安装，含支架和抽真空" },
              { href: "/zh/washing-machine", t: "洗衣机内桶清洗", d: "拆出内桶逐件清洗，清洗前后实拍" },
              { href: "/zh/condo", t: "公寓空调清洗", d: "无阳台也可清洗，退租交房适用" },
              { href: "/zh/blog", t: "空调与洗衣机指南", d: "36 篇清迈一线技师实战攻略" },
              { href: "/zh/work", t: "施工前后实拍", d: "清迈空调与洗衣机现场照片" },
              { href: "/zh/case-study", t: "真实案例报告", d: "现场故障发现与处理过程记录" },
              { href: "/zh/areas", t: "清迈服务区域", d: "7 县 55 乡免交通费明细" },
              { href: "/zh/about", t: "关于 Arm 与公司", d: "注册公司资料、承诺与联系方式" },
              { href: "/zh/service-terms", t: "服务条款与保修", d: "收费、保修期与发票规则说明" },
              { href: "/en", t: "English Version", d: "View services and rates in English" },
            ].map((x) => (
              <li key={x.href}>
                <Link
                  href={x.href}
                  className="card flex h-full flex-col justify-between gap-2 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="font-bold text-ink">{x.t}</span>
                  <span className="text-sm leading-6 text-ink-soft">{x.d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 10. INTERACTIVE FAQ ACCORDION ---------- */}
      <section className="section bg-sand" lang="zh-CN">
        <div className="wrap max-w-3xl">
          <h2 className="h2">常见问题</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="card group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink sm:text-lg [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition-transform duration-200 group-open:rotate-90">
                    <IconChevron className="h-4 w-4" />
                  </span>
                </summary>
                <p className="mt-3.5 border-t border-slate-100 pt-3.5 text-[15px] leading-8 text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 11. BOTTOM CTA BAND ---------- */}
      <section className="section bg-sand pt-0" lang="zh-CN">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-3xl band-dark px-6 py-14 text-center sm:px-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">立即获取透明报价</h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-brand-100">
              用 LINE 发送空调台数、大致匹数（或机器照片）以及清迈所在区域，开工前为您报出明确总价。
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={site.lineUrl} target="_blank" rel="noopener" data-cta="zh-band-line" className="btn-line px-7 py-4 text-lg">
                <IconLine className="h-5 w-5" />
                LINE {site.lineId}
              </a>
              <a href={`tel:${site.phoneTel}`} className="btn-warm px-7 py-4 text-lg">
                <IconPhone className="h-5 w-5" />
                {site.phone}
              </a>
            </div>
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-brand-200">
              <span className="inline-flex items-center gap-1.5">
                <IconClock className="h-4 w-4" />
                周一至周六 8:00–18:00（其他时间可预约）
              </span>
              <span className="inline-flex items-center gap-1.5">
                <IconShield className="h-4 w-4" />
                可开具正规增值税发票
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
