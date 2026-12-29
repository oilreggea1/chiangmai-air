import { site, services, areas, heroPhotos, p, btu, coverage } from "./site";
import { tambonRoman } from "./intl";

const ID = `${site.url}/#business`;
export const PERSON_ID = `${site.url}/about#chang-arm`;

function priceNumber(value: string) {
  return Number.parseInt(value.replaceAll(",", ""), 10);
}

export type SchemaLang = "th" | "en" | "zh-CN";

const DISTRICT_EN: Record<string, string> = {
  "อ.เมืองเชียงใหม่": "Mueang Chiang Mai District, Chiang Mai",
  "อ.สันทราย": "San Sai District, Chiang Mai",
  "อ.สันกำแพง": "San Kamphaeng District, Chiang Mai",
  "อ.สารภี": "Saraphi District, Chiang Mai",
  "อ.ดอยสะเก็ด": "Doi Saket District, Chiang Mai",
  "อ.หางดง": "Hang Dong District, Chiang Mai",
  "อ.แม่ออน": "Mae On District, Chiang Mai",
};

const DISTRICT_ZH: Record<string, string> = {
  "อ.เมืองเชียงใหม่": "清迈府直辖县 (Mueang Chiang Mai)",
  "อ.สันทราย": "清迈府山赛县 (San Sai)",
  "อ.สันกำแพง": "清迈府山甘烹县 (San Kamphaeng)",
  "อ.สารภี": "清迈府沙拉披县 (Saraphi)",
  "อ.ดอยสะเก็ด": "清迈府堆沙革县 (Doi Saket)",
  "อ.หางดง": "清迈府杭东县 (Hang Dong)",
  "อ.แม่ออน": "清迈府湄安县 (Mae On)",
};

function districtAreaServed(lang: SchemaLang) {
  return coverage.map((c) => ({
    "@type": "AdministrativeArea",
    name:
      lang === "en"
        ? DISTRICT_EN[c.amphoe] ?? `${c.amphoe}, Chiang Mai`
        : lang === "zh-CN"
          ? DISTRICT_ZH[c.amphoe] ?? `${c.amphoe}，清迈`
          : `${c.amphoe} จ.เชียงใหม่`,
  }));
}

/** ตัวตนผู้ให้ความรู้และผู้รับผิดชอบงาน ช่วยเชื่อมประสบการณ์จริงกับบทความและธุรกิจ */
export function personSchema(lang: SchemaLang = "th") {
  const isEn = lang === "en";
  const isZh = lang === "zh-CN";
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: isEn ? "Arm (Lead Technician)" : isZh ? "Arm（主技师）" : site.leadTech,
    alternateName: isEn || isZh ? "Pro Fresh Care Chiang Mai" : "ช่างอาร์ม โปรเฟรชแคร์",
    jobTitle: isEn ? "Air Conditioner & Washing Machine Technician" : isZh ? "空调与洗衣机技师" : "ช่างเครื่องปรับอากาศ",
    description: isEn
      ? `Experienced aircon and washing machine technician at Pro Fresh Care (${site.legalNameEn}) serving Chiang Mai.`
      : isZh
        ? `清迈 Pro Fresh Care（${site.legalNameEn}）资深空调与洗衣机技师，亲自上门服务。`
        : `ช่าง${site.experience}ด้านงานล้าง ซ่อม ติดตั้ง และย้ายแอร์ ผู้รับผิดชอบงานของ${site.name}`,
    url: isEn ? `${site.url}/en/about` : isZh ? `${site.url}/zh/about` : `${site.url}/about`,
    // ดึงจาก heroPhotos.about ที่เดียว เพราะ Person schema ชี้ url ไปหน้า /about
    // ถ้าภาพใน schema กับภาพที่คนเห็นบนหน้าเป็นคนละใบ Google ถือว่าข้อมูลไม่ตรงกัน
    image: `${site.url}${heroPhotos.about.src}`,
    worksFor: { "@id": ID },
    knowsAbout: isEn
      ? ["Aircon cleaning", "AC repair", "AC installation", "AC relocation", "Washing machine drum cleaning"]
      : isZh
        ? ["空调清洗", "空调维修", "空调安装", "空调移机", "洗衣机拆桶清洗"]
        : services.map((service) => service.name),
  };
}

/**
 * ราคาของบริการเป็นช่วง ไม่ใช่ตัวเลขตายตัว
 * ถ้าประกาศเป็น price เดี่ยว Google จะเข้าใจว่าเป็นราคาสุดท้าย ซึ่งไม่ตรงกับตารางบนหน้าเว็บ
 */
function offerPrice(s: (typeof services)[number]) {
  if (s.slug === "lang-air") {
    return [
      {
        "@type": "UnitPriceSpecification",
        priceCurrency: "THB",
        price: priceNumber(p.wash.std),
        eligibleQuantity: {
          "@type": "QuantitativeValue",
          minValue: 1,
          maxValue: 2,
          unitText: "เครื่อง",
        },
        description: `ล้างแอร์ติดผนังเครื่องละ ${p.wash.std} บาท เมื่อใช้บริการ 1–2 เครื่อง`,
      },
      {
        "@type": "UnitPriceSpecification",
        priceCurrency: "THB",
        price: priceNumber(p.wash.stdBulk),
        eligibleQuantity: {
          "@type": "QuantitativeValue",
          minValue: 3,
          unitText: "เครื่อง",
        },
        description: `ล้างแอร์ติดผนังเครื่องละ ${p.wash.stdBulk} บาท เมื่อใช้บริการตั้งแต่ 3 เครื่องขึ้นไป`,
      },
      {
        "@type": "PriceSpecification",
        priceCurrency: "THB",
        minPrice: priceNumber(p.wash.premium.split("–")[0]),
        maxPrice: priceNumber(p.wash.premium.split("–")[1]),
        description: `Premium Full Wash ถอดล้าง 100% ราคา ${p.wash.premium} บาท ขึ้นอยู่กับขนาด BTU`,
      },
    ];
  }

  return {
    "@type": "PriceSpecification",
    priceCurrency: "THB",
    minPrice: s.priceFrom,
    ...(s.priceTo ? { maxPrice: s.priceTo } : {}),
    ...(s.priceNote ? { description: s.priceNote } : {}),
  };
}


/** LocalBusiness หลัก — ต้องตรงกับ Google Business Profile เป๊ะ ๆ (NAP consistency) */
export function localBusinessSchema(lang: SchemaLang = "th") {
  const isEn = lang === "en";
  const isZh = lang === "zh-CN";
  return {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "LocalBusiness"],
    "@id": ID,
    name: isEn || isZh ? "Pro Fresh Care" : site.name,
    legalName: isEn || isZh ? site.legalNameEn : site.legalName,
    alternateName: isEn
      ? [site.legalNameEn, "Pro Fresh Care Chiang Mai Aircon Service"]
      : isZh
        ? [site.legalNameEn, "清迈 Pro Fresh Care 空调清洗维修"]
        : [site.legalNameEn, "โปรเฟรชแคร์ ช่างแอร์เชียงใหม่", "ช่างแอร์เชียงใหม่"],
    // เลขทะเบียนนิติบุคคล 13 หลัก
    taxID: site.taxId,
    // จดทะเบียนภาษีมูลค่าเพิ่มแล้ว 24 ก.ย. 2569 เลขเดียวกับเลขประจำตัวผู้เสียภาษี
    ...(site.taxInvoice ? { vatID: site.taxId } : {}),
    description: isEn
      ? "Home aircon cleaning, AC repair, installation, relocation, and full washing machine drum cleaning across 7 districts of Chiang Mai with published prices, no travel fee, and 30-day warranty."
      : isZh
        ? "清迈 7 县上门空调清洗、维修、安装、移机及洗衣机全拆桶清洗服务，明码标价、无路费、保修 30 天，可开具公司增值税发票。"
        : "ช่างแอร์เชียงใหม่ รับล้างแอร์ ซ่อมแอร์ ติดตั้งแอร์ ย้ายแอร์ และล้างเครื่องซักผ้าถึงบ้าน ครอบคลุมอำเภอเมืองเชียงใหม่และสันทรายทุกตำบล หางดงฝั่งเหนือ สันกำแพง แม่ออน สารภี และดอยสะเก็ด แจ้งราคาก่อนเริ่มงาน รับประกันผลงาน ออกใบกำกับภาษีในนามบริษัทได้",
    url: isEn ? `${site.url}/en` : isZh ? `${site.url}/zh` : site.url,
    // เบอร์หลักไว้ใน telephone ให้ตรงกับ Google Business Profile เบอร์สำรองแยกไว้ใน contactPoint
    telephone: site.phoneRaw,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.phoneRaw,
        areaServed: "TH",
        availableLanguage: ["th", "en", "zh"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: site.phone2Raw,
        areaServed: "TH",
        availableLanguage: ["th", "en", "zh"],
      },
    ],
    knowsAbout: isEn
      ? ["Aircon cleaning", "AC repair", "AC installation", "AC relocation", "Washing machine drum cleaning"]
      : isZh
        ? ["空调清洗", "空调维修", "空调安装", "空调移机", "洗衣机拆桶清洗"]
        : services.map((s) => s.name),
    priceRange: site.priceRange,
    // Google อยากได้รูปหน้างานจริง ไม่ใช่กราฟิก OG
    image: [
      `${site.url}/work/air-2569-01.jpg`,
      `${site.url}/work/air-2569-02.jpg`,
      `${site.url}/work/air-2569-03.jpg`,
    ],
    logo: `${site.url}/icon`,
    address: {
      "@type": "PostalAddress",
      streetAddress: isEn || isZh ? "168/14 Moo 12, San Kamphaeng" : `${site.address.street} ${site.address.subDistrict}`,
      addressLocality: isEn || isZh ? "San Kamphaeng" : site.address.district,
      addressRegion: isEn || isZh ? "Chiang Mai" : site.address.province,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        // จันทร์–เสาร์ 08:00–18:00 (เจ้าของยืนยัน 29 ก.ย. 2569) นอกเวลานัดได้แต่มีค่าบริการเพิ่ม
        dayOfWeek: [
          "Monday", "Tuesday", "Wednesday",
          "Thursday", "Friday", "Saturday",
        ],
        opens: site.hoursOpen,
        closes: site.hoursClose,
      },
      // วันอาทิตย์ไม่ใช่เวลาทำการ (นัดนอกเวลาได้โดยมีค่าบริการเพิ่ม) จึงไม่ประกาศใน schema
    ],
    // googleBusinessUrl ยังว่างจนกว่าโปรไฟล์จะยืนยันผ่าน จึงกรองออกก่อน
    // ถ้าปล่อยสตริงว่างเข้าไป Rich Results Test จะฟ้องว่า URL ไม่ถูกต้องทั้งก้อน
    sameAs: [site.facebook, site.facebook2, site.lineUrl, site.lineUrl2, site.googleBusinessUrl].filter(Boolean),
    employee: { "@id": PERSON_ID },
    areaServed: districtAreaServed(lang),
    ...(lang === "th"
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "บริการช่างแอร์เชียงใหม่",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name, description: s.short },
              priceSpecification: offerPrice(s),
              url: `${site.url}/service/${s.slug}`,
            })),
          },
        }
      : {}),
  };
}

/** Service schema สำหรับหน้าบริการแต่ละหน้า */
export function serviceSchema(slug: string) {
  const s = services.find((x) => x.slug === slug);
  if (!s) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: `${site.url}/service/${s.slug}`,
    provider: { "@id": ID },
    areaServed: districtAreaServed("th"),
    offers: {
      "@type": "Offer",
      priceSpecification: offerPrice(s),
      availability: "https://schema.org/InStock",
    },
  };
}

export type IntlServiceKind = "cleaning" | "repair" | "installation" | "washing-machine";

/** Service schema ภาษาอังกฤษ/จีนสำหรับหน้าบริการ /en/* และ /zh/* (ห้ามมีข้อความไทยปน) */
export function intlServiceSchema(lang: "en" | "zh-CN", kind: IntlServiceKind) {
  const isEn = lang === "en";
  const path = `/${isEn ? "en" : "zh"}/${kind}`;
  const url = `${site.url}${path}`;

  const cfg: Record<IntlServiceKind, { name: string; serviceType: string; description: string; priceSpecification: unknown }> = {
    cleaning: {
      name: isEn ? "Aircon Cleaning in Chiang Mai" : "清迈上门空调清洗",
      serviceType: isEn ? "Air conditioner cleaning" : "空调清洗",
      description: isEn
        ? `Home wall-mounted aircon cleaning in Chiang Mai (${btu.washStd} BTU ${p.wash.std} THB, ${p.wash.stdBulk} THB for 3+ units; Premium Full Wash ${p.wash.premium} THB) with 30–60 day drip warranty and no travel fee across 7 districts.`
        : `清迈上门壁挂式空调清洗（${btu.washStd} BTU 每台 ${p.wash.std} 泰铢，3 台以上 ${p.wash.stdBulk} 泰铢；深度全拆洗 ${p.wash.premium} 泰铢），滴水保修 30–60 天，清迈 7 县免路费。`,
      priceSpecification: [
        {
          "@type": "UnitPriceSpecification",
          priceCurrency: "THB",
          price: priceNumber(p.wash.std),
          eligibleQuantity: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitText: isEn ? "unit" : "台" },
          description: isEn
            ? `Wall-mounted AC clean (${btu.washStd} BTU), ${p.wash.std} THB per unit (1–2 units)`
            : `壁挂式空调常规清洗（${btu.washStd} BTU），每台 ${p.wash.std} 泰铢（1–2 台）`,
        },
        {
          "@type": "UnitPriceSpecification",
          priceCurrency: "THB",
          price: priceNumber(p.wash.stdBulk),
          eligibleQuantity: { "@type": "QuantitativeValue", minValue: 3, unitText: isEn ? "unit" : "台" },
          description: isEn
            ? `Wall-mounted AC clean (${btu.washStd} BTU), ${p.wash.stdBulk} THB per unit (3+ units)`
            : `壁挂式空调常规清洗（${btu.washStd} BTU），每台 ${p.wash.stdBulk} 泰铢（3 台以上）`,
        },
        {
          "@type": "PriceSpecification",
          priceCurrency: "THB",
          minPrice: priceNumber(p.wash.premium.split("–")[0]),
          maxPrice: priceNumber(p.wash.premium.split("–")[1]),
          description: isEn
            ? `Premium Full Strip Wash ${p.wash.premium} THB depending on BTU`
            : `深度全拆洗 ${p.wash.premium} 泰铢，按 BTU 大小计价`,
        },
      ],
    },
    repair: {
      name: isEn ? "Air Conditioner Repair in Chiang Mai" : "清迈上门空调维修",
      serviceType: isEn ? "Air conditioner repair" : "空调维修",
      description: isEn
        ? `On-site AC repair and fault diagnosis in Chiang Mai. Diagnostic fee ${p.repair.diagnostic} THB (credited back if repaired), R32/R410A refrigerant ${p.repair.refrigerantPerLb} THB per lb, 30-day warranty.`
        : `清迈上门空调故障检测与维修。检测费 ${p.repair.diagnostic} 泰铢（确定维修全额抵扣），R32/R410A 冷媒每磅 ${p.repair.refrigerantPerLb} 泰铢，维修保修 30 天。`,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "THB",
        minPrice: priceNumber(p.repair.diagnostic),
        description: isEn
          ? `Diagnostic ${p.repair.diagnostic} THB (credited if repaired); R32/R410A refrigerant ${p.repair.refrigerantPerLb} THB per lb`
          : `检测费 ${p.repair.diagnostic} 泰铢（维修抵扣）；R32/R410A 冷媒每磅 ${p.repair.refrigerantPerLb} 泰铢`,
      },
    },
    installation: {
      name: isEn ? "Aircon Installation & Relocation in Chiang Mai" : "清迈空调安装与移机",
      serviceType: isEn ? "Air conditioner installation and relocation" : "空调安装与移机",
      description: isEn
        ? `Aircon installation in Chiang Mai (${btu.installSmall} BTU ${p.install.small} THB, ${btu.installLarge} BTU ${p.install.large} THB) with bracket, 4 m piping, trunking and full vacuum pull. Relocation ${p.install.relocate} THB, removal only ${p.install.removeOnly} THB.`
        : `清迈新空调安装（${btu.installSmall} BTU ${p.install.small} 泰铢，${btu.installLarge} BTU ${p.install.large} 泰铢），含支架、4 米铜管、线槽与完整抽真空。空调移机 ${p.install.relocate} 泰铢，只拆不装 ${p.install.removeOnly} 泰铢。`,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "THB",
        minPrice: priceNumber(p.install.small),
        maxPrice: priceNumber(p.install.large),
        description: isEn
          ? `${btu.installSmall} BTU ${p.install.small} THB · ${btu.installLarge} BTU ${p.install.large} THB · Relocation ${p.install.relocate} THB`
          : `${btu.installSmall} BTU ${p.install.small} 泰铢 · ${btu.installLarge} BTU ${p.install.large} 泰铢 · 移机 ${p.install.relocate} 泰铢`,
      },
    },
    "washing-machine": {
      name: isEn ? "Washing Machine Drum Cleaning in Chiang Mai" : "清迈洗衣机全拆内桶清洗",
      serviceType: isEn ? "Washing machine deep cleaning" : "洗衣机拆桶清洗",
      description: isEn
        ? `Full washing machine drum disassembly cleaning at home in Chiang Mai. Top loaders from ${p.washer.topLoad} THB, front loaders from ${p.washer.frontLoad} THB, 30-day warranty.`
        : `清迈上门洗衣机全拆内桶清洗。上开式（波轮）${p.washer.topLoad} 泰铢起，前开式（滚筒）${p.washer.frontLoad} 泰铢起，保修 30 天。`,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "THB",
        minPrice: priceNumber(p.washer.topLoad),
        maxPrice: priceNumber(p.washer.topLoadBig),
        description: isEn
          ? `Top loaders ${p.washer.topLoad}–${p.washer.topLoadBig} THB · Front loaders from ${p.washer.frontLoad} THB`
          : `上开式 ${p.washer.topLoad}–${p.washer.topLoadBig} 泰铢 · 前开式 ${p.washer.frontLoad} 泰铢起`,
      },
    },
  };

  const c = cfg[kind];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.name,
    serviceType: c.serviceType,
    description: c.description,
    url,
    provider: { "@id": ID },
    areaServed: districtAreaServed(lang),
    offers: {
      "@type": "Offer",
      priceSpecification: c.priceSpecification,
      availability: "https://schema.org/InStock",
    },
  };
}

export type AreaServiceSchemaOpts = {
  lang: "th" | "en" | "zh-CN";
  slug: string;
  areaName: string;
  areaFull: string;
  tambons?: string[];
  path?: string;
};

/**
 * Service schema สำหรับหน้าพื้นที่ (/area/[slug], /en/areas/[slug], /zh/areas/[slug])
 * รองรับทั้ง 3 ภาษา (ห้ามมีข้อความไทยในหน้า EN/ZH) พร้อม areaServed ระดับอำเภอ/ตำบล และ OfferCatalog ครบทุกบริการ + แพ็กคู่
 */
export function areaServiceSchema(opts: AreaServiceSchemaOpts) {
  const { lang, slug, areaName, areaFull } = opts;
  const entry = areas.find((x) => x.slug === slug);
  const cov = entry && entry.full.startsWith("อ.") ? coverage.find((c) => c.amphoe === entry.full) : undefined;
  const resolvedTambons =
    opts.tambons && opts.tambons.length > 0
      ? opts.tambons
      : cov
        ? cov.tambons.map((t) => (lang === "th" ? t : tambonRoman[t] ?? t))
        : [];

  const areaServed = [
    {
      "@type": "AdministrativeArea",
      name: lang === "th" ? `${areaFull} จ.เชียงใหม่` : lang === "en" ? `${areaFull}, Chiang Mai` : `${areaFull}，清迈`,
    },
    ...resolvedTambons.map((t) => ({
      "@type": "Place",
      name:
        lang === "th"
          ? `ต.${t.replace(/^ต\./, "")} ${areaFull} จ.เชียงใหม่`
          : lang === "en"
            ? `${t}, ${areaFull}, Chiang Mai`
            : `${t}，${areaFull}，清迈`,
    })),
  ];

  const defaultPath = lang === "th" ? `/area/${slug}` : lang === "en" ? `/en/areas/${slug}` : `/zh/areas/${slug}`;
  const url = `${site.url}${opts.path ?? defaultPath}`;

  if (lang === "en") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Aircon & Washing Machine Service in ${areaName}, Chiang Mai`,
      serviceType: "Aircon cleaning, repair, installation and washing machine drum cleaning",
      description: `Home aircon cleaning (${p.wash.std} THB, ${p.wash.stdBulk} THB for 3+), AC repair (diagnostic ${p.repair.diagnostic} THB), AC installation (${p.install.small}–${p.install.large} THB), washing machine drum cleaning (top loader from ${p.washer.topLoad} THB, front loader from ${p.washer.frontLoad} THB), and combo packages (${p.promo99.topLoadBundle} / ${p.promo99.frontLoadBundle} THB) in ${areaFull}, Chiang Mai with no travel fee.`,
      url,
      provider: { "@id": ID },
      areaServed,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Aircon & washing machine services in ${areaName}`,
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `Wall-mounted aircon cleaning (${btu.washStd} BTU)` },
            priceSpecification: [
              {
                "@type": "UnitPriceSpecification",
                priceCurrency: "THB",
                price: priceNumber(p.wash.std),
                eligibleQuantity: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitText: "unit" },
                description: `${p.wash.std} THB per unit (1–2 units), 30-day drip warranty`,
              },
              {
                "@type": "UnitPriceSpecification",
                priceCurrency: "THB",
                price: priceNumber(p.wash.stdBulk),
                eligibleQuantity: { "@type": "QuantitativeValue", minValue: 3, unitText: "unit" },
                description: `${p.wash.stdBulk} THB per unit (3+ units), 30-day drip warranty`,
              },
            ],
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Aircon repair & fault diagnosis" },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "THB",
              minPrice: priceNumber(p.repair.diagnostic),
              description: `Diagnostic ${p.repair.diagnostic} THB (credited back if repaired); R32/R410A refrigerant ${p.repair.refrigerantPerLb} THB per lb`,
            },
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Aircon installation" },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "THB",
              minPrice: priceNumber(p.install.small),
              maxPrice: priceNumber(p.install.large),
              description: `${btu.installSmall} BTU ${p.install.small} THB · ${btu.installLarge} BTU ${p.install.large} THB`,
            },
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Washing machine full drum disassembly clean" },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "THB",
              minPrice: priceNumber(p.washer.topLoad),
              description: `Top loader from ${p.washer.topLoad} THB · front loader from ${p.washer.frontLoad} THB, 30-day warranty`,
            },
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `Combo: top-load washer + 1 wall AC (${btu.washStd} BTU)` },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              priceCurrency: "THB",
              price: priceNumber(p.promo99.topLoadBundle),
              description: `${p.promo99.topLoadBundle} THB, 30-day warranty`,
            },
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `Combo: front-load washer + 1 wall AC (${btu.washStd} BTU)` },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              priceCurrency: "THB",
              price: priceNumber(p.promo99.frontLoadBundle),
              description: `${p.promo99.frontLoadBundle} THB, 30-day warranty`,
            },
            availability: "https://schema.org/InStock",
          },
        ],
      },
    };
  }

  if (lang === "zh-CN") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${areaName} 空调清洗维修安装及洗衣机拆洗（清迈）`,
      serviceType: "空调清洗、维修、安装及洗衣机拆桶清洗",
      description: `${areaFull}上门空调清洗（每台 ${p.wash.std} 泰铢，3 台以上 ${p.wash.stdBulk} 泰铢）、空调维修（检测费 ${p.repair.diagnostic} 泰铢）、空调安装（${p.install.small}–${p.install.large} 泰铢）、洗衣机拆桶清洗（波轮式 ${p.washer.topLoad} 泰铢起，滚筒式 ${p.washer.frontLoad} 泰铢起）及组合套餐（${p.promo99.topLoadBundle} / ${p.promo99.frontLoadBundle} 泰铢），不收路费。`,
      url,
      provider: { "@id": ID },
      areaServed,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${areaName} 空调与洗衣机上门服务`,
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `壁挂式空调清洗（${btu.washStd} BTU）` },
            priceSpecification: [
              {
                "@type": "UnitPriceSpecification",
                priceCurrency: "THB",
                price: priceNumber(p.wash.std),
                eligibleQuantity: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitText: "台" },
                description: `每台 ${p.wash.std} 泰铢（1–2 台），滴水保修 30 天`,
              },
              {
                "@type": "UnitPriceSpecification",
                priceCurrency: "THB",
                price: priceNumber(p.wash.stdBulk),
                eligibleQuantity: { "@type": "QuantitativeValue", minValue: 3, unitText: "台" },
                description: `每台 ${p.wash.stdBulk} 泰铢（3 台以上），滴水保修 30 天`,
              },
            ],
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "空调维修与故障检测" },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "THB",
              minPrice: priceNumber(p.repair.diagnostic),
              description: `检测费 ${p.repair.diagnostic} 泰铢（决定维修则全额抵扣）；R32/R410A 冷媒每磅 ${p.repair.refrigerantPerLb} 泰铢`,
            },
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "空调安装" },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "THB",
              minPrice: priceNumber(p.install.small),
              maxPrice: priceNumber(p.install.large),
              description: `${btu.installSmall} BTU ${p.install.small} 泰铢 · ${btu.installLarge} BTU ${p.install.large} 泰铢`,
            },
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "洗衣机全拆桶清洗" },
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "THB",
              minPrice: priceNumber(p.washer.topLoad),
              description: `波轮式 ${p.washer.topLoad} 泰铢起 · 滚筒式 ${p.washer.frontLoad} 泰铢起，保修 30 天`,
            },
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `组合套餐：波轮洗衣机 + 1 台壁挂空调（${btu.washStd} BTU）` },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              priceCurrency: "THB",
              price: priceNumber(p.promo99.topLoadBundle),
              description: `${p.promo99.topLoadBundle} 泰铢，保修 30 天`,
            },
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: `组合套餐：滚筒洗衣机 + 1 台壁挂空调（${btu.washStd} BTU）` },
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              priceCurrency: "THB",
              price: priceNumber(p.promo99.frontLoadBundle),
              description: `${p.promo99.frontLoadBundle} 泰铢，保修 30 天`,
            },
            availability: "https://schema.org/InStock",
          },
        ],
      },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `ช่างแอร์${areaName} ล้าง ซ่อม ติดตั้งแอร์ และล้างเครื่องซักผ้า`,
    serviceType: "ล้างแอร์ ซ่อมแอร์ ติดตั้งแอร์ และถอดล้างเครื่องซักผ้าถึงบ้าน",
    description: `บริการล้างแอร์ (${p.wash.std} บาท · 3 เครื่องขึ้นไป ${p.wash.stdBulk} บาท) ซ่อมแอร์ (ค่าตรวจเช็ค ${p.repair.diagnostic} บาท) ติดตั้งแอร์ (${p.install.small}–${p.install.large} บาท) ถอดล้างเครื่องซักผ้า (ฝาบนเริ่ม ${p.washer.topLoad} บาท · ฝาหน้าเริ่ม ${p.washer.frontLoad} บาท) และแพ็กคู่ (${p.promo99.topLoadBundle} / ${p.promo99.frontLoadBundle} บาท) ถึงบ้านใน ${areaFull} จ.เชียงใหม่ ไม่มีค่าเดินทางเพิ่ม`,
    url,
    provider: { "@id": ID },
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `บริการช่างแอร์และล้างเครื่องซักผ้าใน ${areaName}`,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `ล้างแอร์ติดผนัง ${btu.washStd} BTU` },
          priceSpecification: [
            {
              "@type": "UnitPriceSpecification",
              priceCurrency: "THB",
              price: priceNumber(p.wash.std),
              eligibleQuantity: { "@type": "QuantitativeValue", minValue: 1, maxValue: 2, unitText: "เครื่อง" },
              description: `เครื่องละ ${p.wash.std} บาท (1–2 เครื่อง) รับประกันน้ำหยด 30 วัน`,
            },
            {
              "@type": "UnitPriceSpecification",
              priceCurrency: "THB",
              price: priceNumber(p.wash.stdBulk),
              eligibleQuantity: { "@type": "QuantitativeValue", minValue: 3, unitText: "เครื่อง" },
              description: `เครื่องละ ${p.wash.stdBulk} บาท (3 เครื่องขึ้นไป) รับประกันน้ำหยด 30 วัน`,
            },
          ],
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "ซ่อมแอร์และตรวจเช็คอาการเสีย" },
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "THB",
            minPrice: priceNumber(p.repair.diagnostic),
            description: `ค่าตรวจเช็ค ${p.repair.diagnostic} บาท หักคืนเมื่อซ่อม · น้ำยา R32/R410A ปอนด์ละ ${p.repair.refrigerantPerLb} บาท`,
          },
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "ติดตั้งแอร์ใหม่" },
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "THB",
            minPrice: priceNumber(p.install.small),
            maxPrice: priceNumber(p.install.large),
            description: `${btu.installSmall} BTU ${p.install.small} บาท · ${btu.installLarge} BTU ${p.install.large} บาท`,
          },
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "ถอดล้างถังเครื่องซักผ้าทุกชิ้น" },
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "THB",
            minPrice: priceNumber(p.washer.topLoad),
            description: `ฝาบนเริ่ม ${p.washer.topLoad} บาท · ฝาหน้าเริ่ม ${p.washer.frontLoad} บาท รับประกันงาน 30 วัน`,
          },
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `แพ็กคู่ ล้างเครื่องซักผ้าฝาบน + ล้างแอร์ 1 เครื่อง (${btu.washStd} BTU)` },
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceCurrency: "THB",
            price: priceNumber(p.promo99.topLoadBundle),
            description: `${p.promo99.topLoadBundle} บาท รับประกันงานช่างและน้ำหยด 30 วัน`,
          },
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: `แพ็กคู่ ล้างเครื่องซักผ้าฝาหน้า + ล้างแอร์ 1 เครื่อง (${btu.washStd} BTU)` },
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceCurrency: "THB",
            price: priceNumber(p.promo99.frontLoadBundle),
            description: `${p.promo99.frontLoadBundle} บาท รับประกันงานช่างและน้ำหยด 30 วัน`,
          },
          availability: "https://schema.org/InStock",
        },
      ],
    },
  };
}

export function faqSchema(list: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${site.url}${t.path}`,
    })),
  };
}

export function websiteSchema(lang: SchemaLang = "th") {
  const inLanguage = lang === "en" ? "en" : lang === "zh-CN" ? "zh-CN" : "th-TH";
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: lang === "en" ? `${site.url}/en` : lang === "zh-CN" ? `${site.url}/zh` : site.url,
    name: lang === "th" ? site.name : "Pro Fresh Care",
    inLanguage,
    publisher: { "@id": ID },
  };
}

/**
 * วันที่คลิปทั้งชุดขึ้นเว็บนี้ (วันที่ไฟล์เข้าโปรเจกต์จริง ตรวจจาก git log)
 * uploadDate เป็นฟิลด์บังคับของ VideoObject ตามเอกสารของ Google
 * ที่ขาดไปทำให้รายงาน "การเพิ่มประสิทธิภาพ > วิดีโอ" ใน Search Console
 * ขึ้นว่าไม่ถูกต้องทั้ง 10 รายการ (ตรวจพบ 13 ก.ย. 2569)
 * ถ้าเพิ่มคลิปชุดใหม่ที่ขึ้นเว็บคนละวัน ต้องแยกวันที่ต่อคลิป ห้ามใช้ค่านี้เหมารวม
 */
const REEL_PUBLISHED = "2026-08-05";

/** คลิปที่ขึ้นเว็บคนละวันกับชุดแรก ใส่วันของตัวเองไว้ที่นี่ */
const REEL_PUBLISHED_BY_ID: Record<string, string> = {
  "wm-fa-na-khan-ton": "2026-09-13",
  "wm-fa-na-thot-lang": "2026-09-13",
  "wm-rakha-fa-na-vs-fa-bon": "2026-09-13",
  "wm-fa-bon-samsung": "2026-09-13",
  "wm-fa-bon-vs-fa-na": "2026-09-13",
  "wm-lang-thang-chiangmai": "2026-09-13",
  "wm-yot-rian-thot-lang": "2026-09-13",
  "wm-fa-na-thot-thang": "2026-09-13",
  "wm-thang-stainless-lang-nok": "2026-09-13",
  "wm-khrap-fang-nae-thang": "2026-09-13",
  "wm-khrap-phanang-thang": "2026-09-13",
  "wm-khat-lang-khrap-thang": "2026-09-13",
};

/**
 * ความยาวคลิปแบบ ISO 8601 วัดจากไฟล์จริงด้วย ffprobe แล้วปัดขึ้นเป็นวินาที
 * Google ใช้ค่านี้แสดงความยาวใต้ผลการค้นหา ไม่ใส่ก็ไม่ผิด แต่ใส่แล้วผลดูสมบูรณ์กว่า
 * ห้ามเดาค่า ถ้าเพิ่มคลิปใหม่ให้วัดจากไฟล์ก่อน
 */
const REEL_DURATION: Record<string, string> = {
  "1151370080220641": "PT53S",
  "1232175024939599": "PT24S",
  "1261789992704152": "PT29S",
  "1269611208233633": "PT1M33S",
  "1284322489799860": "PT1M9S",
  "1288260533386347": "PT27S",
  "1336389494094369": "PT29S",
  "1748747562375875": "PT44S",
  "3177769309038728": "PT38S",
  "3663347230638937": "PT35S",
  "wm-fa-na-khan-ton": "PT30S",
  "wm-fa-na-thot-lang": "PT30S",
  "wm-rakha-fa-na-vs-fa-bon": "PT2M11S",
  "wm-fa-bon-samsung": "PT1M29S",
  "wm-fa-bon-vs-fa-na": "PT1M6S",
  "wm-lang-thang-chiangmai": "PT2M13S",
  "wm-yot-rian-thot-lang": "PT53S",
  "wm-fa-na-thot-thang": "PT25S",
  "wm-thang-stainless-lang-nok": "PT33S",
  "wm-khrap-fang-nae-thang": "PT32S",
  "wm-khrap-phanang-thang": "PT41S",
  "wm-khat-lang-khrap-thang": "PT31S",
};

export function videoSchema(list: { id: string; title: string; desc?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@graph": list.map((video) => ({
      "@type": "VideoObject",
      "@id": `${site.url}/videos#video-${video.id}`,
      name: video.title,
      description: video.desc ?? `${video.title} ผลงานจริงของช่างอาร์ม โปรเฟรชแคร์ ในจังหวัดเชียงใหม่`,
      thumbnailUrl: `${site.url}/videos/reels/${video.id}.jpg`,
      contentUrl: `${site.url}/videos/reels/${video.id}.mp4`,
      embedUrl: `${site.url}/videos#video-${video.id}`,
      uploadDate: REEL_PUBLISHED_BY_ID[video.id] ?? REEL_PUBLISHED,
      ...(REEL_DURATION[video.id] ? { duration: REEL_DURATION[video.id] } : {}),
      inLanguage: "th-TH",
      publisher: { "@id": ID },
    })),
  };
}

/** HowTo schema — ขั้นตอนการทำงาน ช่วยให้ได้ rich result */
export function howToSchema(s: (typeof services)[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `ขั้นตอนการ${s.name}โดยช่างมืออาชีพ`,
    description: s.intro,
    // ใส่เวลาเฉพาะบริการที่หน้าเว็บระบุไว้จริง ที่เหลือไม่ประกาศ ดีกว่าประกาศตัวเลขที่เดาเอา
    ...(s.durationISO ? { totalTime: s.durationISO } : {}),
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "THB",
      minValue: s.priceFrom,
      ...(s.priceTo ? { maxValue: s.priceTo } : {}),
    },
    step: s.steps.map((st, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: st.title,
      text: st.detail,
    })),
  };
}

/** helper สำหรับฝัง JSON-LD ลงหน้า */
export function jsonLd(data: unknown) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}
