import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site } from "@/lib/site";

export const article: IntlArticle = {
  slug: "lang-air-muban-chat-san-chiangmai",
  title: "Chiang Mai Housing Estate AC Cleaning",
  h1: "Aircon and Washer Cleaning for Housing Estates Across Chiang Mai's 6 Surrounding Districts",
  description:
    `Home aircon cleaning across San Kamphaeng, San Sai, Hang Dong, Saraphi, Doi Saket, and Mae On. No travel fee, ${p.wash.stdBulk} THB per unit for 3+ units, plus tight-alley condenser and dust tips.`,
  category: "Aircon guides",
  updated: "2026-12-18",
  readMins: 7,
  image: {
    src: "/work/lang-air-thammada-001.jpg",
    alt: "Technician cleaning a wall-mounted aircon unit inside a suburban Chiang Mai home",
  },
  excerpt:
    `Homes in housing estates across Chiang Mai's 6 surrounding districts typically run 3 to 5 aircons and face narrow side-fence condensers, active construction dust, or orchard debris. Here is how to maintain them in one visit.`,
  keywords: [
    "aircon cleaning San Kamphaeng",
    "aircon cleaning San Sai Chiang Mai",
    "aircon cleaning Hang Dong",
    "aircon service Saraphi Doi Saket",
    "housing estate AC cleaning Chiang Mai",
  ],
  relatedService: "lang-air",
  relatedPrice: { href: "/en/pricing", label: "View multi-unit cleaning rates" },
  relatedCases: ["san-kamphaeng-midea-multi-wash-2569-06", "saraphi-daikin-install-2569-05"],
  relatedDistricts: ["san-kamphaeng", "san-sai", "hang-dong", "saraphi", "doi-saket", "mae-on"],
  related: ["lang-air-mueang-chiang-mai", "pm25-chiangmai-7-amphoe", "lang-khrueang-sak-pha-lae-lang-air-combo"],
  blocks: [
    {
      type: "p",
      text: "Detached houses, semi-detached homes, and townhomes in Chiang Mai's six surrounding service districts—San Kamphaeng, San Sai, Hang Dong, Saraphi, Doi Saket, and Mae On—have very different aircon maintenance needs from city condos. Most houses run 2 to 5 units and deal with site-specific dust from nearby construction phases, longan orchards, or open agricultural fields.",
    },
    {
      type: "p",
      text: `My shop is based in San Kamphaeng, and I cover all six surrounding districts alongside Mueang Chiang Mai (7 districts, 55 tambons in total) with no extra travel fee. When cleaning 3 or more wall-mounted ${btu.washStd} BTU units in a single visit, the rate drops from ${p.wash.std} THB to ${p.wash.stdBulk} THB per unit.`,
    },
    {
      type: "h2",
      text: "3 Common Maintenance Issues in Suburban Estates",
    },
    {
      type: "ul",
      items: [
        "Tight side-alley condenser placement: Townhomes and twin houses often line condensers up along a narrow boundary wall under 1 metre wide, causing hot exhaust air to recirculate. Washing only the indoor coil rarely restores afternoon cooling unless the outdoor condenser coil is pressure-washed too.",
        "Active construction dust in growing zones: Estates in San Klang, San Phra Net, Nong Chom, San Phak Wan, and San Pu Loei with ongoing new phases accumulate fine cement and soil dust much faster than settled neighbourhoods.",
        "Orchard leaves and field dust: Homes bordering longan orchards or rice fields in Saraphi, Doi Saket, Chae Chang, Buak Khang, and Mae On frequently collect dry leaves and seeds inside outdoor condenser fins.",
      ],
    },
    {
      type: "h2",
      text: "Coverage Across the 6 Surrounding Districts",
    },
    {
      type: "table",
      caption: "Covered tambons in the 6 outer Chiang Mai districts (no travel fee)",
      head: ["District", "Covered Tambons", "Typical Field Conditions"],
      rows: [
        ["San Kamphaeng (7 tambons)", "San Kamphaeng, Ton Pao, San Klang, Sai Mun, Buak Khang, Chae Chang, Mae Pu Kha", "Shop base; fast dispatch along Route 1317, 1006, and older village lanes"],
        ["San Sai (12 tambons)", "San Phra Net, San Sai Luang, San Sai Noi, San Na Meng, San Pa Pao, Nong Chom, Nong Han, Pa Phai, Nong Yaeng, Mueang Len, Mae Faek, Mae Faek Mai", "Ring-road and Maejo housing estates plus student dorms"],
        ["Hang Dong (4 northern tambons)", "San Phak Wan, Ban Waen, Nong Khwai, Hang Dong", "Estates along Route 108, Canal Road, and Kad Farang"],
        ["Saraphi (8 tambons)", "Yang Noeng, Tha Wang Tan, Nong Phueng, Nong Faek, Pa Bong, Chai Sathan, Chom Phu, Saraphi", "Route 106 shophouses, estates, and orchard-edge homes"],
        ["Doi Saket (5 lower tambons)", "San Pu Loei, Talat Yai, Mae Khue, Samran Rat, Mae Hoi Ngoen", "Route 118 estates and open-field residential zones"],
        ["Mae On (3 lowland tambons)", "On Nuea, On Klang, Ban Sahakon", "Eastern rural homes and homestays bordering San Kamphaeng"],
      ],
    },
    {
      type: "h2",
      text: "Combining Multi-Unit AC and Washer Cleaning in One Visit",
    },
    {
      type: "p",
      text: `Families in housing estates often book whole-house maintenance at once. Wall-mounted ${btu.washStd} BTU units are ${p.wash.stdBulk} THB each for 3 or more, and ${btu.washBig} BTU units drop from ${p.wash.big} THB to ${p.wash.bigBulk} THB each for 2 or more. You can also add full drum-disassembly washing machine cleaning (${p.washer.topLoad} THB top-load, ${p.washer.frontLoad} THB front-load) or choose a combo bundle (${p.promo99.topLoadBundle} THB top-load + 1 AC, ${p.promo99.frontLoadBundle} THB front-load + 1 AC) in the same appointment.`,
    },
    {
      type: "callout",
      tone: "tip",
      title: "Tips Before Scheduling an Estate Visit",
      text: "If outdoor condensers sit on a porch roof awning or inside a narrow side passage, send a wide photo beforehand so I bring the right ladder and splash sheeting. Also let me know your estate name if security requires ID exchange at the gate.",
    },
    {
      type: "cta",
      text: `Booking aircon cleaning in San Kamphaeng, San Sai, Hang Dong, Saraphi, Doi Saket, or Mae On? Message LINE ${site.lineId} or call ${site.phone} with your tambon and unit count.`,
    },
  ],
  faqs: [
    {
      q: "Do you charge extra travel fees for San Sai, Hang Dong, Saraphi, Doi Saket, or Mae On?",
      a: "No. All listed tambons across the 6 surrounding districts and Mueang Chiang Mai have identical published pricing with zero fuel or travel surcharge.",
    },
    {
      q: "My house only has 2 aircons. Can I still get the 3+ unit rate?",
      a: `The ${p.wash.stdBulk} THB rate applies to 3 or more units cleaned in one visit. If you have 2 units and a neighbour on the same street books back-to-back on the same day, I combine them into one route so both qualify.`,
    },
    {
      q: "How long does it take to clean 3–4 aircons plus 1 washing machine?",
      a: "A standard aircon clean takes about 45–60 minutes per unit, and a full washer drum disassembly takes roughly 3 hours. I confirm the total time window when booking so you can plan your day.",
    },
  ],
};
