import type { IntlArticle } from "@/lib/content-types";
import { p, btu, site } from "@/lib/site";

export const article: IntlArticle = {
  slug: "lang-air-mueang-chiang-mai",
  title: "Aircon Cleaning Mueang Chiang Mai Guide",
  h1: "Aircon Cleaning in Mueang Chiang Mai Across All 16 Tambons: Condos, Shophouses, and Cafés",
  description:
    `Aircon cleaning across all 16 tambons of Mueang Chiang Mai with no travel fee. Wall-mounted ${p.wash.std} THB, ${p.wash.stdBulk} THB each for 3+ units, plus condo, Old City, and Nimman booking notes.`,
  category: "Aircon guides",
  updated: "2026-12-18",
  readMins: 7,
  image: {
    src: "/work/air-2569-02.jpg",
    alt: "Technician pressure-washing an indoor wall-mounted aircon coil with waterproof tarps and catch bag in place",
  },
  excerpt:
    `Aircon jobs in Mueang Chiang Mai span Nimman and Suthep condos, Old City and Chang Moi shophouses, and cafés needing off-hours slots. Here is how site access works and what I charge across all 16 tambons.`,
  keywords: [
    "aircon cleaning Mueang Chiang Mai",
    "AC service Nimman Chiang Mai",
    "condo aircon cleaning Chiang Mai",
    "AC repair Chiang Mai Old City",
    "cafe aircon cleaning Chiang Mai",
  ],
  relatedService: "lang-air",
  relatedPrice: { href: "/en/pricing", label: "View full aircon cleaning prices" },
  relatedCases: ["mueang-four-units-wash-2569-06", "nong-pa-khrang-ceiling-unit-check-2569-06"],
  relatedDistricts: ["mueang-chiang-mai", "nimman", "wat-ket", "chang-khlan", "pa-daet", "mae-hia"],
  related: ["pm25-chiangmai-7-amphoe", "rakha-lang-air-chiangmai-2569", "lang-air-ran-ahan-cafe"],
  blocks: [
    {
      type: "p",
      text: "Within Mueang Chiang Mai district, building layouts change dramatically over just a few kilometres—from high-rise condos around Nimman, Suthep, and Nong Pa Khrang to narrow shophouses in the Old City, Chang Moi, Wat Ket, and Chang Khlan, plus suburban estates in Pa Daet, Mae Hia, and San Phi Suea. Cleaning an aircon in the city depends as much on balcony access, condenser height, and building entry rules as on BTU size.",
    },
    {
      type: "p",
      text: `I cover all 16 tambons of Mueang Chiang Mai with no extra travel fee. Standard cleaning for wall-mounted units of ${btu.washStd} BTU is ${p.wash.std} THB per unit, dropping to ${p.wash.stdBulk} THB each when cleaning 3 or more units in the same visit, and you can pair an AC clean with washing machine drum cleaning in one appointment.`,
    },
    {
      type: "h2",
      text: "4 Common Property Types in Mueang Chiang Mai",
    },
    {
      type: "table",
      caption: "Site conditions in Mueang Chiang Mai and what to share before booking",
      head: ["Property Type / Zone", "Common Site Constraint", "What to Share Before Booking"],
      rows: [
        [
          "Condos and dorms (Nimman, Suthep, Chang Phueak, Nong Pa Khrang)",
          "Tight balconies where hot exhaust recirculates; juristic office hours and advance technician registration",
          "Building name, floor, allowed work window, and outdoor unit location",
        ],
        [
          "Shophouses and hostels (Phra Sing, Si Phum, Hai Ya, Chang Moi, Wat Ket, Chang Khlan)",
          "No side alley; outdoor condensers are often mounted high on rear walls or awnings",
          "Condenser location and approximate height so I bring the right ladder and hose length",
        ],
        [
          "Cafés and restaurants (Nimman, Old City, Tha Sala)",
          "Cooking grease binds dust on suspended or 4-way cassette coils; daytime cleaning disrupts guests",
          "Unit type, unit count, and preferred pre-opening or post-closing window",
        ],
        [
          "Detached homes and estates (Pa Daet, Mae Hia, Nong Hoi, Fa Ham, Pa Tan, San Phi Suea)",
          "Multiple units per home; foothill smoke near Doi Suthep and Canal Road traffic dust clog filters faster",
          "Total unit count, BTU sizes, and number of floors for a single-visit schedule",
        ],
      ],
    },
    {
      type: "h2",
      text: "Aircon Cleaning and Combo Rates in Mueang Chiang Mai",
    },
    {
      type: "table",
      caption: "Published cleaning and combo rates across all 16 tambons",
      head: ["Service", "Rate", "Scope Included"],
      rows: [
        [`Wall-mounted ${btu.washStd} BTU (1–2 units)`, `${p.wash.std} THB / unit`, "2-layer tarp, indoor and outdoor coils, drain flush, disinfectant spray, 30-day leak warranty"],
        [`Wall-mounted ${btu.washStd} BTU (3+ units)`, `${p.wash.stdBulk} THB / unit`, "Applies across multiple rooms in one home or neighbouring condo units booked together"],
        [`Wall-mounted ${btu.washBig} BTU`, `${p.wash.big} THB (${p.wash.bigBulk} THB for 2+)`, "Common in wide shophouse halls and open living rooms"],
        ["Ceiling-suspended / 4-way cassette", `From ${p.wash.suspended} / ${p.wash.cassette} THB`, "Confirmed by ceiling height and grease build-up before starting"],
        ["Premium Full Wash (full strip-down)", `${p.wash.premium} THB (depends on BTU size)`, "Removes blower wheel and drain tray for separate wash; 60-day leak warranty"],
        ["Combo: Top-load washer + 1 AC", `${p.promo99.topLoadBundle} THB`, "Full drum disassembly clean (up to 15 kg) plus 1 standard wall-mounted AC clean"],
        ["Combo: Front-load washer + 1 AC", `${p.promo99.frontLoadBundle} THB`, "Full front-load drum disassembly clean plus 1 standard wall-mounted AC clean"],
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Building Registration, Off-Hours Access, and Tax Invoices",
      text: `Standard working hours are Monday to Saturday, ${site.hoursOpen}–${site.hoursClose} (appointments outside normal hours carry an extra charge, quoted in advance). For condos requiring ID registration or cafés needing early-morning slots, send the details ahead of time. Full company tax invoices are available in the name of ${site.legalNameEn}.`,
    },
    {
      type: "h2",
      text: "How to Prepare Before I Arrive",
    },
    {
      type: "steps",
      items: [
        {
          title: "Confirm your tambon and building access rules",
          detail: "Share your condo name or street, parking access, and any juristic office sign-in requirements.",
        },
        {
          title: "Send photos of both the indoor and outdoor units",
          detail: "Wide-angle photos of the indoor wall and balcony or rear awning help me bring the right ladder and protective sheeting.",
        },
        {
          title: "Group 3+ units to unlock the multi-unit rate",
          detail: `Whether inside one home or shared with a neighbour in the same condo building on the same day, 3 or more standard units qualify for ${p.wash.stdBulk} THB per unit.`,
        },
      ],
    },
    {
      type: "cta",
      text: `Need aircon cleaning in Mueang Chiang Mai? Message LINE ${site.lineId} or call ${site.phone} with your tambon, unit count, and photos for a clear upfront quote.`,
    },
  ],
  faqs: [
    {
      q: "Is there any travel surcharge for tambons across Mueang Chiang Mai?",
      a: "No. All 16 tambons in Mueang Chiang Mai—including Nimman, Suthep, Old City, Wat Ket, Chang Khlan, Pa Daet, Mae Hia, and Nong Pa Khrang—have the exact same rates with zero travel fee.",
    },
    {
      q: "My condo has only 1 AC unit. Can I book with a neighbour to get the 3+ unit rate?",
      a: `Yes. If 3 or more wall-mounted units in the same condo building are booked consecutively on the same day, each standard unit is billed at ${p.wash.stdBulk} THB.`,
    },
    {
      q: "Can cafés or offices in Nimman and Old City book before opening hours or get a tax invoice?",
      a: `Yes. Standard hours are Monday to Saturday ${site.hoursOpen}–${site.hoursClose}, and off-hours slots can be arranged with an advance quote for the extra fee. Full company tax invoices are available in the name of ${site.legalNameEn}.`,
    },
  ],
};
