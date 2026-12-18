import type { Article, ArticleCategory } from "@/lib/content-types";

import { article as airMaiYen } from "./air-mai-yen-sa-het";
import { article as airMenAp } from "./air-men-ap-chuea-ra";
import { article as airNamYot } from "./air-nam-yot-kae-yang-rai";
import { article as airPenNamKhaeng } from "./air-pen-nam-khaeng";
import { article as airPleungFai } from "./air-pleung-fai";
import { article as airSiangDang } from "./air-siang-dang";
import { article as airTatBoi } from "./air-tat-boi";
import { article as chekChang } from "./chek-chang-lang-air";
import { article as hongPlodFun } from "./hong-plod-fun-chiangmai";
import { article as inverterVs } from "./inverter-vs-thammada";
import { article as khopYangRa } from "./khop-yang-sak-pha-khuen-ra";
import { article as sakPhaBoi } from "./lang-khrueang-sak-pha-boi-kae-nai";
import { article as sakPhaEng } from "./lang-khrueang-sak-pha-eng-dai-mai";
import { article as khamnuanBtu } from "./khamnuan-btu";
import { article as langAirBoi } from "./lang-air-boi-kae-nai";
import { article as langAirEng } from "./lang-air-eng-dai-mai";
import { article as langAirVsPremium } from "./lang-air-thammada-vs-premium";
import { article as langThangSakPha } from "./lang-thang-sak-pha";
import { article as sakPhaFaNaVsFaBon } from "./sak-pha-fa-na-vs-fa-bon";
import { article as yaiAir } from "./yai-air-tong-ru-arai";
import { article as langAirRanAhan } from "./lang-air-ran-ahan-cafe";
import { article as namYa } from "./nam-ya-r32-r410a-r22";
import { article as pm25 } from "./pm25-lang-air-chiangmai";
import { article as rakhaLangAir } from "./rakha-lang-air-chiangmai-2569";
import { article as rakhaSomAir } from "./rakha-som-air";
import { article as khaTidTangAir } from "./kha-tid-tang-air-ruam-arai";
import { article as somRueSueMai } from "./som-rue-sue-mai";
import { article as sueAirOnline } from "./sue-air-online-check-arai";
// สามเรื่องเครื่องซักผ้า เพิ่ม 24 ก.ย. 2569 จากคำค้นจริงใน Search Console 90 วัน
import { article as rakhaLangThangSakPha } from "./rakha-lang-thang-sak-pha";
import { article as chekChangSakPha } from "./chek-chang-lang-khrueang-sak-pha";
import { article as sakPhaThuengBan } from "./lang-khrueang-sak-pha-thueng-ban";
import { article as langAirMueang } from "./lang-air-mueang-chiang-mai";
import { article as langAirMuban } from "./lang-air-muban-chat-san-chiangmai";
import { article as comboWasherAir } from "./lang-khrueang-sak-pha-lae-lang-air-combo";
import { article as sueAirMai } from "./sue-air-mai-phrom-tid-tang-chiangmai";
import { article as pm25SevenAmphoe } from "./pm25-chiangmai-7-amphoe";

/** เรียงตามความสำคัญเชิงกลยุทธ์ ตัวที่เป็นจุดต่างจากคู่แข่งขึ้นก่อน */
export const articles: Article[] = [
  pm25,
  pm25SevenAmphoe,
  hongPlodFun,
  chekChang,
  rakhaLangAir,
  langAirMueang,
  langAirMuban,
  rakhaSomAir,
  // วางไว้ต่อจากบทความราคาอีกสองเรื่อง เพราะกลุ่มคำติดตั้งยังอันดับต่ำกว่ากลุ่มล้างอยู่มาก
  khaTidTangAir,
  sueAirMai,
  // บทความดักคนก่อนกดสั่งช่วงแคมเปญ วางคู่กลุ่มติดตั้ง (30 ส.ค. 2569)
  sueAirOnline,
  namYa,
  langAirVsPremium,
  langAirBoi,
  langAirEng,
  langThangSakPha,
  // กลุ่มคำเครื่องซักผ้าคลิกดีที่สุดของเว็บ (CTR 18.6%) แต่การแสดงผลยังน้อย จึงดันขึ้นก่อน
  rakhaLangThangSakPha,
  comboWasherAir,
  chekChangSakPha,
  sakPhaThuengBan,
  sakPhaFaNaVsFaBon,
  sakPhaEng,
  sakPhaBoi,
  khopYangRa,
  langAirRanAhan,
  yaiAir,
  airMaiYen,
  airNamYot,
  airMenAp,
  airSiangDang,
  airTatBoi,
  airPenNamKhaeng,
  airPleungFai,
  khamnuanBtu,
  inverterVs,
  somRueSueMai,
];

export const categories: ArticleCategory[] = [
  "ฝุ่น PM2.5",
  "ปัญหาแอร์",
  "ดูแลรักษา",
  "ราคาและค่าใช้จ่าย",
  "เลือกซื้อแอร์",
  "เครื่องซักผ้า",
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function relatedArticles(a: Article) {
  return a.related.map(getArticle).filter((x): x is Article => Boolean(x));
}

export function articlesByCategory(cat: ArticleCategory) {
  return articles.filter((a) => a.category === cat);
}
