import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site } from "@/lib/site";

export const article: IntlArticle = {
  slug: "pm25-chiangmai-7-amphoe",
  title: "Pre-Smoke AC Prep Across 7 Chiang Mai Zones",
  h1: "Preparing Aircons for Chiang Mai's Burning Season Across All 7 Service Districts",
  description:
    `Plan pre-burning-season aircon cleaning across Chiang Mai's 7 districts before Feb–Apr queues peak. Compare foothill smoke vs farmland dust, filter washing cadence, and ${p.wash.std}/${p.wash.stdBulk} THB cleaning rates.`,
  category: "Aircon guides",
  updated: "2026-12-18",
  readMins: 7,
  image: {
    src: "/work/air-2569-14.jpg",
    alt: "Two aircon mesh filters coated in thick grey soot before washing",
  },
  excerpt:
    `During Chiang Mai's February–April smoke haze season, aircons run with closed windows all day—but foothill zones, open farmland belts, and growing eastern estates collect different types of grime. Cleaning in January avoids both clogged coils and peak-season waitlists.`,
  keywords: [
    "PM2.5 aircon cleaning Chiang Mai",
    "burning season aircon prep Chiang Mai",
    "clean aircon filters smoke season Chiang Mai",
    "Chiang Mai haze aircon maintenance",
    "dust free room aircon Chiang Mai",
  ],
  relatedService: "lang-air",
  relatedPrice: { href: "/en/pricing", label: "View AC cleaning & strip-down prices" },
  relatedCases: ["mueang-samsung-wash-2569-05", "haier-outdoor-coil-wash-2569-05"],
  relatedDistricts: ["mueang-chiang-mai", "san-sai", "san-kamphaeng", "saraphi", "doi-saket", "hang-dong", "mae-on"],
  related: ["pm25-lang-air-chiangmai", "hong-plod-fun-chiangmai", "lang-air-mueang-chiang-mai"],
  blocks: [
    {
      type: "p",
      text: "Every year from February through April, Chiang Mai's burning season coincides with rising daytime heat. Households and cafés keep doors and windows shut and run air conditioners alongside HEPA purifiers all day. When indoor coils still carry soot and dust from earlier months, airflow drops and electricity use climbs right as technician schedules across the city book out.",
    },
    {
      type: "h2",
      text: "How Dust and Smoke Exposure Differ Across the 7 Districts",
    },
    {
      type: "table",
      caption: "Observed dust and soot patterns across Chiang Mai's 7 service districts",
      head: ["Zone Group", "Main Districts and Areas", "Typical Build-Up Seen on Site"],
      rows: [
        [
          "Foothill and urban basin",
          "Mueang Chiang Mai (Suthep, Mae Hia, Nimman, Old City) and Hang Dong (Nong Khwai, San Phak Wan)",
          "Trapped smoke along Doi Suthep–Pui foothills combined with urban road dust clogs street-facing bedroom filters rapidly",
        ],
        [
          "Open-field and orchard belt",
          "San Sai, lower Doi Saket, and Saraphi",
          "Post-harvest farmland dust, dry orchard leaves, and seasonal smoke pack both indoor filters and outdoor condenser fins",
        ],
        [
          "Eastern growth corridor",
          "San Kamphaeng and lowland Mae On",
          "Active housing estate construction dust along Route 1317 mixed with eastern valley smoke haze",
        ],
      ],
    },
    {
      type: "h2",
      text: "Filter Maintenance vs Pre-Season Coil Cleaning",
    },
    {
      type: "steps",
      items: [
        {
          title: "January to early February: Book a full pre-season wash",
          detail: `Clear indoor coils, outdoor condensers, blower wheels, and drain lines before queues tighten (${btu.washStd} BTU ${p.wash.std} THB, or ${p.wash.stdBulk} THB each for 3+ units). If the unit already smells musty from mould, step up to a full strip-down clean (${p.pm25} THB depending on BTU size).`,
        },
        {
          title: "February to April: Wash mesh filters yourself every 2 weeks",
          detail: "Manufacturers recommend rinsing indoor mesh filters with plain water every 2 weeks (at most every 4 weeks) during heavy haze and drying them completely before reinstalling. No technician visit is needed for filter rinsing.",
        },
        {
          title: "May to June: Post-smoke wash before rainy humidity",
          detail: "Once the rains begin, soot left on a damp coil quickly feeds mould growth and drain-line slime. A post-season wash prevents rainy-season odours and indoor dripping.",
        },
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "Do Not Tape Fine HEPA Sheets Over Standard Aircon Filters",
      text: "Residential split-system fan motors are not engineered to pull air through high-resistance HEPA media. Taping fine filter sheets onto an indoor unit restricts airflow, causes coil icing, and strains the fan motor. Keep windows sealed, run a clean aircon, and use a standalone HEPA purifier for PM2.5 filtration.",
    },
    {
      type: "h2",
      text: "Equal Rates Across All 7 Districts",
    },
    {
      type: "p",
      text: `Pre-season and post-season aircon cleaning covers all 7 districts (55 tambons: Mueang Chiang Mai, San Sai, San Kamphaeng, Saraphi, Doi Saket, Hang Dong, and Mae On) with zero travel surcharge. Full company tax invoices are available under ${site.legalNameEn} for homes, cafés, and offices.`,
    },
    {
      type: "cta",
      text: `Want your aircons cleaned before burning season queues fill up? Message LINE ${site.lineId} or call ${site.phone} with your district and unit count.`,
    },
  ],
  faqs: [
    {
      q: "When is the best month to clean aircons before Chiang Mai's smoke season?",
      a: "January through early February is ideal: technicians still have open slots, and your coils enter February–April completely clean before peak heat and haze arrive.",
    },
    {
      q: `Does every aircon need the ${p.pm25} THB full strip-down clean?`,
      a: `No. If a unit is cleaned regularly and has no musty smell, a standard ${p.wash.std} THB clean (${p.wash.stdBulk} THB each for 3+ units) is enough. I inspect the unit first and only recommend a strip-down (${p.pm25} THB depending on BTU size) when mould has settled inside the blower wheel.`,
    },
    {
      q: "Do standard aircon filters block PM2.5 on their own?",
      a: "No. Factory mesh filters trap coarse dust and hair to protect the coil, not 2.5-micron particles. However, running a clean aircon lets you keep windows closed to block outdoor smoke while a dedicated HEPA air purifier filters indoor PM2.5.",
    },
  ],
};
