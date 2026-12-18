import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site } from "@/lib/site";

export const article: IntlArticle = {
  slug: "lang-air-mueang-chiang-mai",
  title: "清迈市区空调清洗：公寓、商铺与咖啡馆指南",
  h1: "清迈市区（Mueang Chiang Mai）16个街道空调清洗：公寓、商铺与咖啡馆上门服务指南",
  description:
    `清迈市区（Mueang Chiang Mai）全16个街道上门洗空调，不加收路费。壁挂式 ${p.wash.std} 泰铢，3台及以上每台 ${p.wash.stdBulk} 泰铢，含尼曼路、古城公寓与商铺预约须知。`,
  category: "空调知识",
  updated: "2026-12-18",
  readMins: 7,
  image: {
    src: "/work/air-2569-02.jpg",
    alt: "技师铺好防水布与接水袋后，正在冲洗壁挂式空调室内机盘管",
  },
  excerpt:
    `清迈市区的空调清洗涵盖尼曼路和素贴区公寓、古城与昌莫伊商铺以及需要非营业时间作业的咖啡馆。本文整理各类型现场的注意事项与16个街道统一收费标准。`,
  keywords: [
    "清迈市区空调清洗",
    "古城空调维修",
    "尼曼路洗空调",
    "清迈公寓洗空调",
    "清迈咖啡馆洗空调",
  ],
  relatedService: "lang-air",
  relatedPrice: { href: "/zh/pricing", label: "查看空调清洗完整价目表" },
  relatedCases: ["mueang-four-units-wash-2569-06", "nong-pa-khrang-ceiling-unit-check-2569-06"],
  relatedDistricts: ["mueang-chiang-mai", "nimman", "wat-ket", "chang-khlan", "pa-daet", "mae-hia"],
  related: ["pm25-chiangmai-7-amphoe", "rakha-lang-air-chiangmai-2569", "lang-air-ran-ahan-cafe"],
  blocks: [
    {
      type: "p",
      text: "在清迈市区（Mueang Chiang Mai）短短几公里内，建筑形式差异很大：从尼曼路、素贴、农帕康的高层公寓，到古城、昌莫伊、瓦革和长康路的联排商铺，再到帕达、美希和桑披舍的住宅小区。在市区洗空调，除了看空调匹数（BTU），更关键的是阳台空间、外机安装高度以及物业允许施工的时段。",
    },
    {
      type: "p",
      text: `我服务清迈市区全部 16 个街道，不加收路费。壁挂式 ${btu.washStd} BTU 标准清洗每台 ${p.wash.std} 泰铢，同一地点同时清洗 3 台及以上每台优惠至 ${p.wash.stdBulk} 泰铢，也可在同一次上门中搭配洗衣机拆桶清洗套餐。`,
    },
    {
      type: "h2",
      text: "清迈市区常见的 4 类现场环境",
    },
    {
      type: "table",
      caption: "清迈市区各类物业的现场特点与预约前需告知事项",
      head: ["建筑类型 / 区域", "常见现场限制", "预约前请告知"],
      rows: [
        [
          "公寓与宿舍（尼曼路、素贴、昌普、农帕康）",
          "阳台狭窄导致外机热风回流；物业规定施工时段并需提前登记技师信息",
          "公寓名称、楼层、允许施工时间及室外机位置",
        ],
        [
          "临街商铺与青旅（帕辛、西蓬、海雅、昌莫伊、瓦革、长康）",
          "建筑两侧无通道，室外机常高挂在后墙或遮雨棚上方",
          "室外机位置与大约高度，以便备齐合适梯子与水路管线",
        ],
        [
          "咖啡馆与餐厅（尼曼路、古城、塔萨拉）",
          "吊顶式或四面出风嵌入式盘管易附着油烟与灰尘，白天营业期间不便施工",
          "空调类型、台数及希望安排在开店前或打烊后的时段",
        ],
        [
          "独栋住宅与小区（帕达、美希、农海、法罕、帕坦、桑披舍）",
          "单户常安装多台空调；靠近素贴山脚或运河路交通干道的区域积尘积烟更快",
          "总台数、各台 BTU 规格及楼层数，便于一次安排完成",
        ],
      ],
    },
    {
      type: "h2",
      text: "清迈市区空调清洗与组合套餐收费标准",
    },
    {
      type: "table",
      caption: "清迈市区 16 个街道统一公开价目",
      head: ["服务项目", "价格", "包含内容说明"],
      rows: [
        [`壁挂式 ${btu.washStd} BTU（1–2 台）`, `每台 ${p.wash.std} 泰铢`, "双层防水布遮盖、室内外机清洗、疏通排水管、喷洒消毒剂、30 天防滴水保修"],
        [`壁挂式 ${btu.washStd} BTU（3 台及以上）`, `每台 ${p.wash.stdBulk} 泰铢`, "适用于同户多台或同栋公寓邻室同日连洗"],
        [`壁挂式 ${btu.washBig} BTU`, `${p.wash.big} 泰铢（2 台及以上 ${p.wash.bigBulk} 泰铢）`, "常见于商铺大厅与大客厅"],
        ["吊顶式 / 四面出风嵌入式", `${p.wash.suspended} / ${p.wash.cassette} 泰铢起`, "根据吊顶高度与油污程度在开工前确认报价"],
        ["Premium Full Wash 全拆洗", `${p.wash.premium} 泰铢（视 BTU 规格而定）`, "拆出贯流风轮与接水盘逐件清洗，60 天防滴水保修"],
        ["组合套餐：上开式洗衣机 + 1 台空调", `${p.promo99.topLoadBundle} 泰铢`, "15 公斤以内上开式拆桶清洗 + 1 台壁挂式空调标准清洗"],
        ["组合套餐：前开式滚筒洗衣机 + 1 台空调", `${p.promo99.frontLoadBundle} 泰铢`, "前开式滚筒拆桶清洗 + 1 台壁挂式空调标准清洗"],
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "物业登记、非营业时段预约与正规税务发票",
      text: `标准营业时间为周一至周六 ${site.hoursOpen}–${site.hoursClose}（非营业时间或周日可预约，需另加服务费，预约前提前报价）。公寓如需提前向物业报备证件，或咖啡馆需开店前作业，请提前告知。本公司以 ${site.legalNameEn} 注册并可开具正规公司税务发票。`,
    },
    {
      type: "h2",
      text: "市区上门前的 3 项准备",
    },
    {
      type: "steps",
      items: [
        {
          title: "确认街道与物业进出规定",
          detail: "说明所在街道、公寓或巷弄名称、停车条件及物业是否需要登记证件。",
        },
        {
          title: "发送室内机与室外机位置照片",
          detail: "通过 LINE 发送室内墙面与阳台/外机位置广角照片，方便我一次带齐梯具与遮盖工具。",
        },
        {
          title: "凑齐 3 台及以上享受多台优惠价",
          detail: `同户多台或同栋公寓邻居同日连续预约满 3 台，即可按每台 ${p.wash.stdBulk} 泰铢计算。`,
        },
      ],
    },
    {
      type: "cta",
      text: `需要在清迈市区洗空调？请通过 LINE ${site.lineId} 或致电 ${site.phone} 发送街道、台数与现场照片，我将在预约前给出明确总价。`,
    },
  ],
  faqs: [
    {
      q: "清迈市区 16 个街道上门会加收路费吗？",
      a: "不会。尼曼路、素贴、古城、瓦革、长康、帕达、美希、农帕康等市区全部 16 个街道均按公开价格收费，零路费。",
    },
    {
      q: "我的公寓只有 1 台空调，可以和同楼邻居一起凑满 3 台享受优惠价吗？",
      a: `可以。只要同一栋公寓在同日连续清洗满 3 台壁挂式空调，即可按每台 ${p.wash.stdBulk} 泰铢结算。`,
    },
    {
      q: "尼曼路或古城的咖啡馆和办公室可以开店前清洗并开发票吗？",
      a: `可以。标准营业时间为周一至周六 ${site.hoursOpen}–${site.hoursClose}，非营业时段可提前预约并预先确认加班费；可开具 ${site.legalNameEn} 正规公司税务发票。`,
    },
  ],
};
