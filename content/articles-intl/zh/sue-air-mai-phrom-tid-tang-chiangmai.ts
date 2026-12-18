import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site, airPackageFrom } from "@/lib/site";

export const article: IntlArticle = {
  slug: "sue-air-mai-phrom-tid-tang-chiangmai",
  title: "清迈购买新变频空调含标准安装选购指南",
  h1: "清迈新变频空调含标准抽真空安装指南：价位、匹数计算与保修差异",
  description:
    `清迈新变频壁挂空调含标准安装 ${airPackageFrom} 泰铢起。涵盖 BTU 匹数估算、抽真空关键步骤、本店购机 1 年保修与自带机型 6 个月保修对比，覆盖清迈 7 个区。`,
  category: "空调知识",
  updated: "2026-12-18",
  readMins: 7,
  image: {
    src: "/work/tid-tang-air-021.jpg",
    alt: "技师正在完成新壁挂式空调安装并排好白色线槽",
  },
  excerpt:
    `在清迈选择新变频空调含安装方案，可把匹数选型、标准铜管支架、全系统抽真空与 1 年安装保修一次配齐，套餐 ${airPackageFrom} 泰铢起，覆盖清迈全部 7 个服务区。`,
  keywords: [
    "清迈新空调含安装价格",
    "清迈买变频空调",
    "清迈空调安装价格",
    "清迈空调抽真空安装",
    "清迈房间空调 BTU 计算",
  ],
  relatedService: "tid-tang-air",
  relatedPrice: { href: "/zh/installation", label: "查看空调安装价格与包含项目" },
  relatedCases: ["saraphi-daikin-install-2569-05", "midea-chione-install-2569-06"],
  relatedDistricts: ["mueang-chiang-mai", "san-sai", "san-kamphaeng", "saraphi", "doi-saket", "hang-dong", "mae-on"],
  related: ["kha-tid-tang-air-ruam-arai", "khamnuan-btu", "inverter-vs-thammada"],
  blocks: [
    {
      type: "p",
      text: "当清迈家中的旧空调维修已不划算，或需要为新房配空调时，屋主通常会考虑网购机身再找师傅装，还是直接由现场负责安装的技师连机带装一并采购。两者真正的差别不只在机器标价，还在于 BTU 匹数是否匹配、安装时是否认真抽真空以及安装保修年限。",
    },
    {
      type: "p",
      text: `清迈新变频壁挂式空调含标准安装套餐目前 ${airPackageFrom} 泰铢起，包含整机、室外机支架、4 米以内保温铜管、排水管、线槽及全系统抽真空。如果您已经自备机器或网购下单，纯安装费用为 ${btu.installSmall} BTU 每套 ${p.install.small} 泰铢，${btu.installLarge} BTU 每套 ${p.install.large} 泰铢。`,
    },
    {
      type: "h2",
      text: "清迈住宅与公寓房间 BTU 匹数怎么选",
    },
    {
      type: "table",
      caption: "按房间日照与结构估算 BTU 的实用标准",
      head: ["房间类型", "估算公式", "现场选型提示"],
      rows: [
        ["普通卧室（不受西晒）", "房间面积（平方米）× 700", "12–15 平方米可选 9,000 BTU，16–18 平方米建议选 12,000 BTU"],
        ["西晒房或顶楼无隔热屋顶房", "房间面积（平方米）× 800", "顶层受热明显的房间建议往上一档选配 BTU"],
        ["客厅、咖啡馆或挑高空间", "房间面积（平方米）× 800–900", "门窗开关频繁或大面积玻璃墙面建议下单前先核对尺寸"],
      ],
    },
    {
      type: "h2",
      text: "安装保修对比：本店购机含装 vs 客户自备机器",
    },
    {
      type: "table",
      caption: "购机含装与纯安装服务保修与费用对照",
      head: ["项目", "向我购买新机含标准安装", "客户自备机器 / 网购单机"],
      rows: [
        ["费用参考", `${airPackageFrom} 泰铢起（含新机与标准安装）`, `${btu.installSmall} BTU ${p.install.small} 泰铢 / ${btu.installLarge} BTU ${p.install.large} 泰铢`],
        ["安装施工保修", "整 1 年", "6 个月"],
        ["整机与压缩机保修", "按各品牌官方保修条款执行", "按品牌官方或原销售渠道保修执行"],
        ["标准材料配件", "支架、4 米内铜管、排水管、线槽、抽真空", "支架、4 米内铜管、排水管、线槽、抽真空"],
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "为什么每次安装都必须做全系统抽真空",
      text: "抽真空是在释放 R32 冷媒前把铜管和室内机里的空气与水分抽净。跳过这一步在装完当天照样会冷，但残留湿气会慢慢劣化冷冻油并缩短压缩机寿命。我做每一台安装都会把抽真空和检漏当成标准流程，不另行加价。",
    },
    {
      type: "h2",
      text: "旧机拆除、置换评估与清迈 7 区上门",
    },
    {
      type: "ul",
      items: [
        `如旧空调只需拆除，费用为 ${p.install.removeOnly} 泰铢；如需拆下并移装到新位置，移机费为 ${p.install.relocate} 泰铢。`,
        "支持旧空调置换评估：可先通过 LINE 发送机身与型号铭牌照片获取初步估价，实际价格以现场验机为准。",
        "若现场管路超过标准 4 米或需改造空气开关与电路，我会在现场实测后先报清追加费用再打孔施工。",
        `覆盖清迈全部 7 个服务区（Mueang Chiang Mai、San Sai、San Kamphaeng、Saraphi、Doi Saket、Hang Dong、Mae On），零路费，并可开具 ${site.legalNameEn} 正规公司税务发票。`,
      ],
    },
    {
      type: "cta",
      text: `准备在清迈换新空调或预约安装？请通过 LINE ${site.lineId} 或致电 ${site.phone} 发送房间面积与意向型号，我为您核实最新价格与施工档期。`,
    },
  ],
  faqs: [
    {
      q: "新空调含安装价格里已经包含哪些项目？",
      a: "包含人工费、室外机支架、4 米以内保温冷媒铜管、排水管、白色线槽、全系统抽真空及试机检漏。若管路超过 4 米，会在施工前实测并告知差价。",
    },
    {
      q: "为什么本店购机含装保修 1 年，自带机器安装保修 6 个月？",
      a: "由我供应的新机在开工前已核对好匹数匹配、包装完好与原装配件，因此安装工程可保修整 1 年；客户自带机器同样按标准抽真空与全套配件施工，安装工程保修 6 个月。",
    },
    {
      q: "想要的品牌型号没列在网站表格里可以订吗？",
      a: `可以。把品牌与完整型号发到 LINE ${site.lineId}，我会帮您核查最新含装价格并顺便确认该型号匹数是否适合您的房间。`,
    },
  ],
};
