import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site } from "@/lib/site";

export const article: IntlArticle = {
  slug: "pm25-chiangmai-7-amphoe",
  title: "清迈7区雾霾季前空调与防尘准备指南",
  h1: "清迈 7 个服务区雾霾季前空调准备指南：赶在 2–4 月旺季排长队前先清洗",
  description:
    `清迈 7 个服务区（市区、San Sai、San Kamphaeng、Saraphi、Doi Saket、Hang Dong、Mae On）烧荒雾霾季前洗空调规划：对比各区粉尘特点、滤网清洗频率与 ${p.wash.std}/${p.wash.stdBulk} 泰铢收费。`,
  category: "空调知识",
  updated: "2026-12-18",
  readMins: 7,
  image: {
    src: "/work/air-2569-14.jpg",
    alt: "清洗前表面积满深灰色烟尘的两片空调滤网",
  },
  excerpt:
    `每年 2 至 4 月清迈烟霾与高温叠加，全城家庭都会紧闭门窗开空调，但山脚区、农田区与东部新区空调积灰特点各不相同。1 月提前洗空调可避开旺季排队并保持盘管通畅。`,
  keywords: [
    "清迈 PM2.5 洗空调",
    "清迈雾霾季洗空调",
    "清迈烧荒季前空调保养",
    "清迈无尘室空调准备",
    "清迈空调滤网清洗频率",
  ],
  relatedService: "lang-air",
  relatedPrice: { href: "/zh/pricing", label: "查看空调清洗与拆洗价格" },
  relatedCases: ["mueang-samsung-wash-2569-05", "haier-outdoor-coil-wash-2569-05"],
  relatedDistricts: ["mueang-chiang-mai", "san-sai", "san-kamphaeng", "saraphi", "doi-saket", "hang-dong", "mae-on"],
  related: ["pm25-lang-air-chiangmai", "hong-plod-fun-chiangmai", "lang-air-mueang-chiang-mai"],
  blocks: [
    {
      type: "p",
      text: "每年 2 月到 4 月，清迈同时进入烧荒雾霾季与升温期。住宅和咖啡馆需要紧闭门窗并长时间开启空调配合空气净化器。如果空调盘管里还残留着过去积下的煤灰和灰尘，冷风输出会明显变慢、电费升高，而且刚好撞上全清迈技师档期最满的月份。",
    },
    {
      type: "h2",
      text: "清迈 7 个服务区的灰尘与烟霾特征差异",
    },
    {
      type: "table",
      caption: "清迈 7 个服务区常见积尘与烟灰特点对比",
      head: ["区域分组", "主要区县与地段", "现场常见积垢特征"],
      rows: [
        [
          "山脚与城区盆地",
          "Mueang Chiang Mai（素贴、美希、尼曼、古城）及 Hang Dong（Nong Khwai、San Phak Wan）",
          "素贴山脚地形聚集烟雾叠加城区道路交通粉尘，临街房间滤网发黑最快",
        ],
        [
          "开阔农田与果园带",
          "San Sai、Doi Saket 南部及 Saraphi",
          "收割后的农田尘土、果园枯叶与季节性烟灰同时堵塞室内滤网与室外机翅片",
        ],
        [
          "东部新建住宅带",
          "San Kamphaeng 与 Mae On 平地街道",
          "1317 公路沿线扩建小区的施工细灰叠加东部山谷烟霾",
        ],
      ],
    },
    {
      type: "h2",
      text: "自己洗滤网 vs 季前预约技师全机清洗",
    },
    {
      type: "steps",
      items: [
        {
          title: "1 月至 2 月初：预约季前完整清洗",
          detail: `趁技师档期还宽裕，把室内机盘管、风轮、排水管与室外机一次性洗净（${btu.washStd} BTU 每台 ${p.wash.std} 泰铢，3 台及以上每台 ${p.wash.stdBulk} 泰铢）。若开机已有明显霉味，建议升级为全拆洗（${p.pm25} 泰铢，视 BTU 规格而定）。`,
        },
        {
          title: "2 月至 4 月：每 2 周自行清洗一次滤网",
          detail: "按照空调厂商建议，高粉尘月份应每 2 周（最迟不超过 4 周）把过滤网拆下用清水冲洗并彻底晾干再装回。这一步屋主自己即可完成，无需预约技师。",
        },
        {
          title: "5 月至 6 月：雾霾季结束、雨季来临前洗掉积炭",
          detail: "雨季湿度升高后，残留的烟灰容易在湿润盘管上滋生霉菌并堵塞排水管。季后清洗可提前防止雨季霉味与漏水。",
        },
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "不要自行把高密度 HEPA 滤纸贴在空调原装滤网上",
      text: "家用分体式空调的风机电机并非按高风阻滤材设计。自行在滤网上加贴高密度滤纸会导致出风变弱、盘管结冰并加重电机负荷。防 PM2.5 的正确方式是密封房间缝隙、保持空调盘管干净，并配合独立的 HEPA 空气净化器。",
    },
    {
      type: "h2",
      text: "清迈 7 个区统一价位，不加收路费",
    },
    {
      type: "p",
      text: `季前与季后空调清洗服务覆盖清迈 7 个区全部 55 个街道（Mueang Chiang Mai、San Sai、San Kamphaeng、Saraphi、Doi Saket、Hang Dong、Mae On），零路费，并可为住宅、咖啡馆和办公室开具 ${site.legalNameEn} 正规公司税务发票。`,
    },
    {
      type: "cta",
      text: `想在雾霾季高峰前安排洗空调？请通过 LINE ${site.lineId} 或致电 ${site.phone} 发送所在区县与空调台数。`,
    },
  ],
  faqs: [
    {
      q: "雾霾季前几月份预约洗空调最合适？",
      a: "1 月到 2 月初最合适，此时档期充足，洗完正好在 2–4 月高温与雾霾高峰到来前保持盘管洁净，不必等到 4 月全城排长队。",
    },
    {
      q: `每台空调都需要做 ${p.pm25} 泰铢的全拆洗吗？`,
      a: `不一定。如果平时定期清洗且没有霉味，标准清洗 ${p.wash.std} 泰铢（3 台及以上每台 ${p.wash.stdBulk} 泰铢）就足够。我会先检查机况，仅在风轮内部已明显发霉时才建议全拆洗（${p.pm25} 泰铢，视 BTU 规格而定）。`,
    },
    {
      q: "空调自带的过滤网能过滤 PM2.5 吗？",
      a: "不能。原装滤网只阻挡粗大灰尘与毛发来保护盘管，无法过滤 2.5 微米颗粒。但保持空调干净能帮您在关紧门窗隔绝室外烟尘的同时维持室内空气循环，再搭配独立 HEPA 空气净化器效果最好。",
    },
  ],
};
