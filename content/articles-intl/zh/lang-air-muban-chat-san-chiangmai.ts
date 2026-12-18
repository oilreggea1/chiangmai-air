import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site } from "@/lib/site";

export const article: IntlArticle = {
  slug: "lang-air-muban-chat-san-chiangmai",
  title: "清迈周边6区住宅小区空调与洗衣机保养",
  h1: "清迈周边 6 区住宅小区空调清洗指南：San Kamphaeng、San Sai、Hang Dong、Saraphi、Doi Saket、Mae On",
  description:
    `清迈周边 6 区（San Kamphaeng、San Sai、Hang Dong、Saraphi、Doi Saket、Mae On）住宅小区上门洗空调，零路费，3 台以上每台 ${p.wash.stdBulk} 泰铢，解决窄巷外机散热与施工农尘问题。`,
  category: "空调知识",
  updated: "2026-12-18",
  readMins: 7,
  image: {
    src: "/work/lang-air-thammada-001.jpg",
    alt: "技师在清迈住宅小区室内清洗壁挂式空调",
  },
  excerpt:
    `清迈周边 6 区的独栋住宅与联排别墅通常每户有 3 至 5 台空调，常面临围墙窄道外机回风、新建工地灰尘以及果园落叶积尘等问题。本文整理 6 区覆盖范围与整栋一次清洗方案。`,
  keywords: [
    "清迈 San Kamphaeng 空调清洗",
    "清迈 San Sai 空调清洗",
    "清迈 Hang Dong 空调清洗",
    "清迈 Saraphi 空调清洗",
    "清迈 Doi Saket Mae On 空调清洗",
  ],
  relatedService: "lang-air",
  relatedPrice: { href: "/zh/pricing", label: "查看多台清洗优惠价格" },
  relatedCases: ["san-kamphaeng-midea-multi-wash-2569-06", "saraphi-daikin-install-2569-05"],
  relatedDistricts: ["san-kamphaeng", "san-sai", "hang-dong", "saraphi", "doi-saket", "mae-on"],
  related: ["lang-air-mueang-chiang-mai", "pm25-chiangmai-7-amphoe", "lang-khrueang-sak-pha-lae-lang-air-combo"],
  blocks: [
    {
      type: "p",
      text: "清迈市区周边的 6 个服务区——San Kamphaeng（山甘烹）、San Sai（山赛）、Hang Dong（杭东）、Saraphi（沙拉披）、Doi Saket（堆沙革）与 Mae On（湄安）——以独栋住宅、双拼房和联排别墅为主，空调使用环境与市中心公寓明显不同。单户通常装有 2 至 5 台空调，并直接受到周边工地施工、果园或农田扬尘的影响。",
    },
    {
      type: "p",
      text: `我的店面设在 San Kamphaeng，服务范围涵盖这 6 个周边区域及清迈市区（共 7 个区 55 个街道），均不加收路费。壁挂式 ${btu.washStd} BTU 空调同次清洗 3 台及以上，每台由 ${p.wash.std} 泰铢优惠至 ${p.wash.stdBulk} 泰铢。`,
    },
    {
      type: "h2",
      text: "周边住宅小区常见的 3 个空调现场问题",
    },
    {
      type: "ul",
      items: [
        "联排与双拼房侧院窄道外机闷热：室外机常并排贴墙安装在不足一米宽的侧道内，热风无法散出并回流进机器。只洗室内机而未冲洗室外机盘管时，午后仍容易感觉不够冷。",
        "扩建期小区的施工粉尘：San Klang、San Phra Net、Nong Chom、San Phak Wan 和 San Pu Loei 等仍在分期施工的区域，滤网积累水泥细粉与扬尘的速度比成熟小区更快。",
        "果园落叶与农田灰尘：Saraphi、Doi Saket、Chae Chang、Buak Khang 和 Mae On 靠近龙眼园或农田的住宅，室外机散热翅片常卡满干叶与植物碎屑。",
      ],
    },
    {
      type: "h2",
      text: "清迈周边 6 区具体覆盖范围",
    },
    {
      type: "table",
      caption: "清迈周边 6 区覆盖街道清单（全部零路费）",
      head: ["区域", "覆盖街道", "现场环境特点"],
      rows: [
        ["San Kamphaeng（7 个街道）", "San Kamphaeng、Ton Pao、San Klang、Sai Mun、Buak Khang、Chae Chang、Mae Pu Kha", "店铺所在地，1317 与 1006 沿线小区及老村落派工最快"],
        ["San Sai（12 个街道）", "San Phra Net、San Sai Luang、San Sai Noi、San Na Meng、San Pa Pao、Nong Chom、Nong Han（Maejo）、Pa Phai、Nong Yaeng、Mueang Len、Mae Faek、Mae Faek Mai", "环城与湄州大学沿线小区及学生宿舍"],
        ["Hang Dong（北部 4 个街道）", "San Phak Wan、Ban Waen、Nong Khwai、Hang Dong", "108 国道、运河路及 Kad Farang 周边住宅"],
        ["Saraphi（8 个街道）", "Yang Noeng、Tha Wang Tan、Nong Phueng、Nong Faek、Pa Bong、Chai Sathan、Chom Phu、Saraphi", "106 公路商铺、住宅区与果园周边房屋"],
        ["Doi Saket（南部 5 个街道）", "San Pu Loei、Talat Yai、Mae Khue、Samran Rat、Mae Hoi Ngoen", "118 公路住宅小区与农田村落"],
        ["Mae On（西部平地 3 个街道）", "On Nuea、On Klang、Ban Sahakon", "邻近 San Kamphaeng 的东部住宅与民宿"],
      ],
    },
    {
      type: "h2",
      text: "整栋多台洗空调与洗衣机一次预约完成",
    },
    {
      type: "p",
      text: `住宅小区家庭通常把整栋空调与洗衣机安排在同一次保养中完成。${btu.washStd} BTU 壁挂式满 3 台每台 ${p.wash.stdBulk} 泰铢；${btu.washBig} BTU 机型满 2 台由 ${p.wash.big} 泰铢降至每台 ${p.wash.bigBulk} 泰铢。如需同时拆洗洗衣机，可选单洗（上开式 ${p.washer.topLoad} 泰铢起、前开式 ${p.washer.frontLoad} 泰铢起）或组合套餐（上开式加 1 台空调 ${p.promo99.topLoadBundle} 泰铢、前开式加 1 台空调 ${p.promo99.frontLoadBundle} 泰铢）。`,
    },
    {
      type: "callout",
      tone: "tip",
      title: "住宅小区预约小提示",
      text: "如果室外机装在雨棚顶上或窄侧院内，请提前拍一张广角照片给我，以便带够长度合适的梯子与防水遮盖布；小区大门如需登记换证，预约时一并告知小区名称即可。",
    },
    {
      type: "cta",
      text: `需要预约清迈周边 6 区住宅小区洗空调？请通过 LINE ${site.lineId} 或致电 ${site.phone} 告知小区街道与台数。`,
    },
  ],
  faqs: [
    {
      q: "住在 San Sai、Hang Dong、Saraphi、Doi Saket 或 Mae On 会加收交通费吗？",
      a: "不会。只要在清单所列的 7 个区 55 个街道内，全部按统一公开价格收费，不加收油费或上门费。",
    },
    {
      q: "家里只有 2 台空调，还能按 3 台优惠价算吗？",
      a: `每台 ${p.wash.stdBulk} 泰铢适用于同次上门清洗 3 台及以上。如果家里只有 2 台，可约同条街邻居在同一天连续安排，我会合并为一趟路线按优惠价计算。`,
    },
    {
      q: "洗 3–4 台空调加 1 台洗衣机大概需要多久？",
      a: "标准清洗壁挂式空调每台约 45–60 分钟，洗衣机全拆桶约 3 小时。预约时我会根据台数告诉您准确的总耗时范围。",
    },
  ],
};
