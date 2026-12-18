import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site } from "@/lib/site";

export const article: IntlArticle = {
  slug: "lang-khrueang-sak-pha-lae-lang-air-combo",
  title: "Washer + AC Cleaning Combo Chiang Mai",
  h1: "Washing Machine Drum Disassembly + Aircon Cleaning Combo in Chiang Mai: One-Visit Guide",
  description:
    `Book washing machine full drum cleaning plus 1 wall-mounted aircon clean in one visit: ${p.promo99.topLoadBundle} THB (top-load + AC) or ${p.promo99.frontLoadBundle} THB (front-load + AC). 30-day warranty across 7 Chiang Mai districts.`,
  category: "Washing machines",
  updated: "2026-12-18",
  readMins: 6,
  image: {
    src: "/work/lang-thang-sak-pha-fa-bon-001.jpg",
    alt: "Top-load washing machine inner drum scrubbed clean after full disassembly before reassembly",
  },
  excerpt:
    `Get both your washing machine and aircon deep-cleaned in one 3.5–4 hour appointment: ${p.promo99.topLoadBundle} THB for a top-loader plus 1 AC, or ${p.promo99.frontLoadBundle} THB for a front-loader plus 1 AC, with a 30-day warranty and zero travel fee.`,
  keywords: [
    "AC and washing machine cleaning combo Chiang Mai",
    "washing machine and aircon cleaning Chiang Mai",
    "washer drum clean bundle Chiang Mai",
    "front load washer cleaning Chiang Mai",
    "top load washer cleaning Chiang Mai",
  ],
  relatedService: "lang-washing-machine",
  relatedPrice: { href: "/en/washing-machine", label: "View washer cleaning & combo rates" },
  relatedCases: ["sansai-lg-topload-2569-08", "mueang-four-units-wash-2569-06"],
  relatedDistricts: ["mueang-chiang-mai", "san-sai", "san-kamphaeng", "saraphi", "doi-saket", "hang-dong", "mae-on"],
  related: ["rakha-lang-thang-sak-pha", "lang-khrueang-sak-pha-thueng-ban", "rakha-lang-air-chiangmai-2569"],
  blocks: [
    {
      type: "p",
      text: "Many households in Chiang Mai notice the same two issues at the turn of the season: the aircon starts smelling musty or blowing weaker airflow, while laundry comes out of the washer with dark lint specks or a damp odour. Booking a separate washer technician and aircon technician means waiting around on two different days. The combo package handles both in a single visit.",
    },
    {
      type: "h2",
      text: "Combo Package Pricing and Exact Scope",
    },
    {
      type: "table",
      caption: "Washing machine drum disassembly + 1 wall-mounted AC cleaning combo rates",
      head: ["Combo Package", "Price", "What Is Included"],
      rows: [
        [
          `Top-load washer (up to 15 kg) + 1 AC (${btu.washStd} BTU)`,
          `${p.promo99.topLoadBundle} THB`,
          "Full top-load inner/outer drum disassembly clean + 1 standard wall-mounted AC clean (indoor, outdoor, drain flush, disinfectant)",
        ],
        [
          `Front-load washer + 1 AC (${btu.washStd} BTU)`,
          `${p.promo99.frontLoadBundle} THB`,
          "Full front-load drum, gasket, detergent drawer, and pump filter clean + 1 standard wall-mounted AC clean",
        ],
      ],
    },
    {
      type: "p",
      text: `For top-load washers larger than 15 kg (15.1–19 kg base ${p.washer.topLoadMid} THB, over 19 kg base ${p.washer.topLoadBig} THB) or homes with extra AC units (${p.wash.std} THB each, or ${p.wash.stdBulk} THB each for 3+ units), I confirm the exact combined total before scheduling.`,
    },
    {
      type: "h2",
      text: "Step-by-Step Workflow (Approx. 3.5–4 Hours Total)",
    },
    {
      type: "steps",
      items: [
        {
          title: "Pre-work inspection of both appliances",
          detail: "I run a quick spin and drain check on the washer and inspect the aircon before dismantling anything, flagging any pre-existing faults up front.",
        },
        {
          title: "Full washing machine drum disassembly (approx. 3 hours)",
          detail: "The inner drum is lifted out so the outer tub, pulsator or seal, detergent drawer, lint filter, and drain line can be scrubbed clean, then reassembled and levelled.",
        },
        {
          title: "Standard wall-mounted AC clean (approx. 45–60 minutes)",
          detail: "Two-layer protective tarps, indoor coil and blower wash until water runs clear, drain flush, outdoor condenser wash, disinfectant spray, and outlet air temperature check.",
        },
        {
          title: "Final test run and handover",
          detail: "I run a test cycle on the washer to verify balance and drainage alongside a cooling check on the aircon before cleanup and payment.",
        },
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Warranty, Off-Site Note, and 7-District Coverage",
      text: `Both services carry a 30-day warranty. Coverage spans all 7 Chiang Mai districts (Mueang Chiang Mai, San Sai, San Kamphaeng, Saraphi, Doi Saket, Hang Dong, and Mae On) with no travel fee. Only if space around a washer is too tight to disassemble on site is there a ${p.washer.offsiteSurcharge} THB off-site transport surcharge, always agreed beforehand.`,
    },
    {
      type: "h2",
      text: "How to Book a Combo Visit",
    },
    {
      type: "ul",
      items: [
        "Send a photo of your washing machine showing the brand, kg capacity (top-load or front-load), and surrounding workspace.",
        "Confirm how many AC units you want cleaned on the same day and any high condenser locations.",
        `Share your tambon and preferred day during ${site.hoursOpen}–${site.hoursClose}, Monday–Saturday (appointments outside normal hours carry an extra charge, quoted in advance).`,
        `Message LINE ${site.lineId2} (washer/combo) or LINE ${site.lineId} (aircon), or call ${site.phone} / ${site.phone2}.`,
      ],
    },
    {
      type: "cta",
      text: `Want both your washer and aircon cleaned in one visit? Send photos to LINE ${site.lineId2} or ${site.lineId} for an exact quote and available slot.`,
    },
  ],
  faqs: [
    {
      q: `Do the ${p.promo99.topLoadBundle} THB and ${p.promo99.frontLoadBundle} THB combo prices include travel?`,
      a: "Yes. Both rates include travel to any covered tambon across the 7 Chiang Mai districts with no extra fuel fee.",
    },
    {
      q: "What if I have 3 aircons and 1 washing machine to clean together?",
      a: `Additional wall-mounted AC units are added cleanly at published rates (${p.wash.stdBulk} THB each when cleaning 3+ AC units), and I give you the exact total before confirming the booking.`,
    },
    {
      q: "What warranty is included, and can you issue a tax invoice?",
      a: `A 30-day warranty applies to both the washing machine cleaning and AC anti-drip work. Full company tax invoices can be issued under ${site.legalNameEn}.`,
    },
  ],
};
