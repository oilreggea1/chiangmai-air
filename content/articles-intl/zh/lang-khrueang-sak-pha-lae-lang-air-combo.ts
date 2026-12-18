import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site } from "@/lib/site";

export const article: IntlArticle = {
  slug: "lang-khrueang-sak-pha-lae-lang-air-combo",
  title: "清迈洗衣机拆洗加空调清洗组合套餐指南",
  h1: "清迈洗衣机全拆桶清洗 + 空调清洗组合套餐：一次上门完成全部项目",
  description:
    `清迈洗衣机全拆桶加 1 台壁挂空调清洗组合套餐：上开式配空调 ${p.promo99.topLoadBundle} 泰铢，前开式配空调 ${p.promo99.frontLoadBundle} 泰铢，耗时约 3.5–4 小时，享 30 天保修，覆盖 7 个区零路费。`,
  category: "洗衣机",
  updated: "2026-12-18",
  readMins: 6,
  image: {
    src: "/work/lang-thang-sak-pha-fa-bon-001.jpg",
    alt: "上开式洗衣机内桶拆出并刷洗干净后准备装回机内",
  },
  excerpt:
    `想在一天内把洗衣机和空调一起彻底洗干净：上开式洗衣机加 1 台空调 ${p.promo99.topLoadBundle} 泰铢，前开式滚筒加 1 台空调 ${p.promo99.frontLoadBundle} 泰铢，约 3.5–4 小时完工，享 30 天保修且不加收路费。`,
  keywords: [
    "清迈空调洗衣机组合清洗套餐",
    "清迈洗衣机加洗空调",
    "清迈洗衣机拆桶清洗",
    "清迈滚筒洗衣机清洗",
    "清迈波轮洗衣机清洗",
  ],
  relatedService: "lang-washing-machine",
  relatedPrice: { href: "/zh/washing-machine", label: "查看洗衣机拆洗及组合套餐价格" },
  relatedCases: ["sansai-lg-topload-2569-08", "mueang-four-units-wash-2569-06"],
  relatedDistricts: ["mueang-chiang-mai", "san-sai", "san-kamphaeng", "saraphi", "doi-saket", "hang-dong", "mae-on"],
  related: ["rakha-lang-thang-sak-pha", "lang-khrueang-sak-pha-thueng-ban", "rakha-lang-air-chiangmai-2569"],
  blocks: [
    {
      type: "p",
      text: "不少清迈家庭在换季时会同时遇到两个问题：空调刚开就有霉味或出风变弱，洗完的衣服也开始粘带黑屑或有潮湿异味。如果分别预约空调技师与洗衣机清洗技师，需要分两天在家等候。组合套餐把全拆桶洗洗衣机与壁挂空调标准清洗合并在同一次上门完成。",
    },
    {
      type: "h2",
      text: "组合套餐价格与包含范围",
    },
    {
      type: "table",
      caption: "洗衣机全拆桶清洗 + 1 台壁挂式空调清洗组合价目",
      head: ["组合套餐", "套餐价格", "包含工作范围"],
      rows: [
        [
          `上开式（15 公斤以内）+ 1 台壁挂空调（${btu.washStd} BTU）`,
          `${p.promo99.topLoadBundle} 泰铢`,
          "上开式内外桶全拆洗 + 1 台壁挂空调标准清洗（室内机、室外机、疏通排水管、喷洒消毒剂）",
        ],
        [
          `前开式滚筒 + 1 台壁挂空调（${btu.washStd} BTU）`,
          `${p.promo99.frontLoadBundle} 泰铢`,
          "前开式内桶、门封胶圈、料盒及排水泵滤网全拆洗 + 1 台壁挂空调标准清洗",
        ],
      ],
    },
    {
      type: "p",
      text: `若上开式洗衣机容量超过 15 公斤（15.1–19 公斤基价 ${p.washer.topLoadMid} 泰铢、19 公斤以上基价 ${p.washer.topLoadBig} 泰铢），或家中还有多台空调要顺便清洗（每台 ${p.wash.std} 泰铢，3 台及以上每台 ${p.wash.stdBulk} 泰铢），我会在预约前核算好明确总价再安排。`,
    },
    {
      type: "h2",
      text: "上门流程与耗时（约 3.5–4 小时）",
    },
    {
      type: "steps",
      items: [
        {
          title: "开工前检查两台设备",
          detail: "先对洗衣机做简单脱水与排水试机，并检查空调当前运行状态，如有原有故障会先说明。",
        },
        {
          title: "洗衣机全拆桶清洗（约 3 小时）",
          detail: "将内桶吊出，彻底刷洗内桶外壁、外桶内壁、波轮或门封圈、料盒、滤网及排水管，装回并调平机身。",
        },
        {
          title: "壁挂式空调标准清洗（约 45–60 分钟）",
          detail: "铺设双层防水布，冲洗室内机盘管与风轮直至出水变清，疏通排水管、冲洗室外机、喷洒消毒剂并测量出风温度。",
        },
        {
          title: "试机验收并清理现场",
          detail: "启动洗衣机试运行确认不晃动、不漏水，同时开启空调测试制冷效果，清理现场后交付结算。",
        },
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "保修条款、搬运说明与 7 区覆盖范围",
      text: `组合套餐对洗衣机拆洗及空调防滴水均提供 30 天保修，覆盖清迈 7 个区（Mueang Chiang Mai、San Sai、San Kamphaeng、Saraphi、Doi Saket、Hang Dong、Mae On）且零路费。仅当洗衣机周围完全没有拆机空间需搬离现场清洗时，才按规定加收 ${p.washer.offsiteSurcharge} 泰铢搬运清洗费，并会提前沟通确认。`,
    },
    {
      type: "h2",
      text: "如何快速预约组合套餐",
    },
    {
      type: "ul",
      items: [
        "发送洗衣机照片，说明品牌、公斤数（上开式或前开式）以及机身周围空间。",
        "说明需要同日清洗的空调台数，以及室外机是否在高处或窄阳台。",
        `提供所在街道及方便时段（营业时间周一至周六 ${site.hoursOpen}–${site.hoursClose}；非营业时间预约需另加服务费，预约前提前报价）。`,
        `可通过洗衣机专线 LINE ${site.lineId2} 或空调专线 LINE ${site.lineId} 联系，也可致电 ${site.phone} / ${site.phone2}。`,
      ],
    },
    {
      type: "cta",
      text: `想一次完成洗衣机与空调清洗？请将设备照片与所在街道发至 LINE ${site.lineId2} 或 ${site.lineId}，我将在预约前回复准确总价与档期。`,
    },
  ],
  faqs: [
    {
      q: `${p.promo99.topLoadBundle} 泰铢与 ${p.promo99.frontLoadBundle} 泰铢的组合价包含上门路费吗？`,
      a: "包含。清迈 7 个服务区全部 55 个街道内均按公开组合价收费，不另收油费或路费。",
    },
    {
      q: "如果家里有 3 台空调和 1 台洗衣机一起洗，怎么计费？",
      a: `其余壁挂式空调会按公开价透明加计（满 3 台空调时每台 ${p.wash.stdBulk} 泰铢），并在确认预约前把合计金额写清楚给您核对。`,
    },
    {
      q: "组合套餐保修几天？可以开正规公司发票吗？",
      a: `洗衣机拆洗与空调防滴水均享 30 天保修，也可开具 ${site.legalNameEn} 正规公司税务发票用于报销。`,
    },
  ],
};
