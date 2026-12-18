import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site, airPackageFrom } from "@/lib/site";

export const article: IntlArticle = {
  slug: "sue-air-mai-phrom-tid-tang-chiangmai",
  title: "New Inverter AC + Install Chiang Mai",
  h1: "Buying a New Inverter Aircon with Full-Vacuum Installation in Chiang Mai",
  description:
    `New wall-mounted inverter AC packages with standard installation in Chiang Mai from ${airPackageFrom} THB. BTU sizing, vacuuming step, 1-year vs 6-month warranty, and 7-district coverage.`,
  category: "Aircon guides",
  updated: "2026-12-18",
  readMins: 7,
  image: {
    src: "/work/tid-tang-air-021.jpg",
    alt: "Technician completing a new wall-mounted aircon installation with neat white pipe trunking",
  },
  excerpt:
    `Buying a new inverter aircon with installation included aligns unit sizing, standard piping, full vacuuming, and a 1-year workmanship warranty in one place—starting from ${airPackageFrom} THB across all 7 Chiang Mai districts.`,
  keywords: [
    "new inverter AC with installation Chiang Mai",
    "aircon installation price Chiang Mai",
    "buy air conditioner Chiang Mai",
    "AC vacuum installation Chiang Mai",
    "BTU sizing Chiang Mai",
  ],
  relatedService: "tid-tang-air",
  relatedPrice: { href: "/en/installation", label: "View AC installation prices & scope" },
  relatedCases: ["saraphi-daikin-install-2569-05", "midea-chione-install-2569-06"],
  relatedDistricts: ["mueang-chiang-mai", "san-sai", "san-kamphaeng", "saraphi", "doi-saket", "hang-dong", "mae-on"],
  related: ["kha-tid-tang-air-ruam-arai", "khamnuan-btu", "inverter-vs-thammada"],
  blocks: [
    {
      type: "p",
      text: "When an older aircon becomes uneconomical to repair or you are fitting out a new room in Chiang Mai, you can either buy a unit yourself and hire an installer or purchase a new inverter unit bundled with installation from the technician who handles the job. Beyond the unit price, the real differences are BTU sizing accuracy, proper vacuuming, and installation warranty terms.",
    },
    {
      type: "p",
      text: `New inverter wall-mounted AC packages with standard installation start from ${airPackageFrom} THB, including the unit, outdoor bracket, up to 4 metres of insulated copper pipe, drain line, trunking, and full system vacuuming. If you already bought your own unit, installation-only rates are ${p.install.small} THB for ${btu.installSmall} BTU and ${p.install.large} THB for ${btu.installLarge} BTU.`,
    },
    {
      type: "h2",
      text: "Sizing BTU for Chiang Mai Homes and Condos",
    },
    {
      type: "table",
      caption: "Practical BTU sizing guide by room exposure",
      head: ["Room Type", "Sizing Formula", "Field Note"],
      rows: [
        ["Standard bedroom (minimal afternoon sun)", "Area (sq.m.) × 700", "12–15 sq.m. suits 9,000 BTU; 16–18 sq.m. steps up to 12,000 BTU"],
        ["West-facing or top-floor room under roof", "Area (sq.m.) × 800", "Top-floor rooms without attic insulation should step up one BTU size"],
        ["Living room, café, or high-ceiling space", "Area (sq.m.) × 800–900", "Frequent door opening or wide glass panels require sizing review before ordering"],
      ],
    },
    {
      type: "h2",
      text: "Installation Warranty: Shop-Supplied vs Customer-Supplied Unit",
    },
    {
      type: "table",
      caption: "Comparison of installation pricing and warranty terms",
      head: ["Item", "Bought With Me (Unit + Install)", "Customer-Supplied / Online Unit"],
      rows: [
        ["Pricing", `From ${airPackageFrom} THB (unit + standard install)`, `${btu.installSmall} BTU ${p.install.small} THB / ${btu.installLarge} BTU ${p.install.large} THB`],
        ["Installation workmanship warranty", "1 full year", "6 months"],
        ["Equipment warranty", "Manufacturer warranty per brand terms", "Manufacturer or original seller warranty"],
        ["Standard materials included", "Bracket, up to 4 m pipe, drain, trunking, vacuum", "Bracket, up to 4 m pipe, drain, trunking, vacuum"],
      ],
    },
    {
      type: "callout",
      tone: "warn",
      title: "Why Full System Vacuuming Is Mandatory on Every Job",
      text: "Vacuuming removes air and moisture from the copper lines and indoor coil before releasing R32 refrigerant. Skipping this step still feels cold on day one, but trapped moisture degrades compressor oil and shortens unit lifespan. I vacuum and leak-test every installation as standard with no separate fee.",
    },
    {
      type: "h2",
      text: "Old Unit Removal, Trade-In Checks, and 7-District Service",
    },
    {
      type: "ul",
      items: [
        `Removing an old unit is ${p.install.removeOnly} THB, and relocating an existing unit to a new spot is ${p.install.relocate} THB.`,
        "Trade-ins are welcome subject to physical inspection; send a photo and the model sticker on LINE for an initial estimate before the visit.",
        "If piping runs beyond the included 4 metres or electrical breaker upgrades are needed, I measure on site and confirm the exact extra cost before drilling.",
        `Service covers all 7 Chiang Mai districts (Mueang Chiang Mai, San Sai, San Kamphaeng, Saraphi, Doi Saket, Hang Dong, and Mae On) with zero travel surcharge, and full company tax invoices are available under ${site.legalNameEn}.`,
      ],
    },
    {
      type: "cta",
      text: `Planning a new aircon installation in Chiang Mai? Message LINE ${site.lineId} or call ${site.phone} with your room size and preferred model for an up-to-date quote.`,
    },
  ],
  faqs: [
    {
      q: "What is included in the standard installation package?",
      a: "It includes labour, outdoor wall bracket, up to 4 metres of insulated refrigerant pipe, drain pipe, white trunking, full system vacuuming, and leak/cooling checks. Any extra length beyond 4 metres is measured and quoted before starting.",
    },
    {
      q: "Why is the installation warranty 1 year for shop-bought units vs 6 months for own units?",
      a: "When you buy the unit through me, I inspect the model match, box condition, and accessories from the start, allowing a full 1-year installation warranty. Customer-supplied units still receive full vacuuming and standard materials with a 6-month installation warranty.",
    },
    {
      q: "Can I order a specific model not listed on the website?",
      a: `Yes. Send the brand and model code to LINE ${site.lineId} and I will check current pricing and availability, and verify whether the BTU rating matches your room.`,
    },
  ],
};
