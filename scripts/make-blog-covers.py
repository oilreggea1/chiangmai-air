#!/usr/bin/env python3
"""
สร้างภาพปกบทความสไตล์ภาพแอดระดับเอเจนซี (1200x630 WebP) ครบทั้ง 36 บทความ
- ใช้ภาพหน้างานจริงของช่างอาร์มจาก public/work/ ผสานเลย์เอาต์ Deep Navy + สีธีมประจำหมวด
- เรนเดอร์ด้วย Google Chrome Headless @ 2x DPR (2400x1260) ใช้ฟอนต์ Prompt + IBM Plex Sans Thai
  เพื่อให้สระ/วรรณยุกต์ภาษาไทยคมชัด 100% ไม่มีคำเพี้ยน แล้วลดขนาดด้วย Pillow LANCZOS เป็น WebP 1200x630
- ราคาทุกตัวเลขดึงตรงจากเงื่อนไขจริงใน lib/site.ts เท่านั้น
"""
import base64
import html
import os
import pathlib
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor, as_completed
from PIL import Image

ROOT = pathlib.Path("/Users/mac/chiangmai-air")
OUT_DIR = ROOT / "public" / "blog-covers"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

THEMES = {
    "danger": {
        "pill_bg": "#EF4444",
        "pill_fg": "#FFFFFF",
        "accent": "#FDE047",
        "accent2": "#FB923C",
        "glow": "rgba(239, 68, 68, 0.28)",
        "bar": "linear-gradient(90deg, #F97316, #EF4444)",
        "sub_bg": "rgba(251, 146, 60, 0.16)",
        "sub_border": "rgba(251, 146, 60, 0.45)",
        "sub_fg": "#FED7AA",
    },
    "price": {
        "pill_bg": "#10B981",
        "pill_fg": "#042F2E",
        "accent": "#6EE7B7",
        "accent2": "#FDE047",
        "glow": "rgba(16, 185, 129, 0.25)",
        "bar": "linear-gradient(90deg, #10B981, #38BDF8)",
        "sub_bg": "rgba(16, 185, 129, 0.18)",
        "sub_border": "rgba(52, 211, 153, 0.48)",
        "sub_fg": "#D1FAE5",
    },
    "pm25": {
        "pill_bg": "#F59E0B",
        "pill_fg": "#1C1917",
        "accent": "#FDE047",
        "accent2": "#38BDF8",
        "glow": "rgba(245, 158, 11, 0.28)",
        "bar": "linear-gradient(90deg, #F59E0B, #06B6D4)",
        "sub_bg": "rgba(245, 158, 11, 0.18)",
        "sub_border": "rgba(251, 191, 36, 0.5)",
        "sub_fg": "#FEF3C7",
    },
    "care": {
        "pill_bg": "#0EA5E9",
        "pill_fg": "#FFFFFF",
        "accent": "#7DD3FC",
        "accent2": "#6EE7B7",
        "glow": "rgba(14, 165, 233, 0.28)",
        "bar": "linear-gradient(90deg, #0EA5E9, #22D3EE)",
        "sub_bg": "rgba(56, 189, 248, 0.16)",
        "sub_border": "rgba(56, 189, 248, 0.45)",
        "sub_fg": "#E0F2FE",
    },
    "buy": {
        "pill_bg": "#6366F1",
        "pill_fg": "#FFFFFF",
        "accent": "#A5B4FC",
        "accent2": "#7DD3FC",
        "glow": "rgba(99, 102, 241, 0.28)",
        "bar": "linear-gradient(90deg, #6366F1, #38BDF8)",
        "sub_bg": "rgba(129, 140, 248, 0.18)",
        "sub_border": "rgba(165, 180, 252, 0.45)",
        "sub_fg": "#E0E7FF",
    },
    "washer": {
        "pill_bg": "#06B6D4",
        "pill_fg": "#042F2E",
        "accent": "#67E8F9",
        "accent2": "#6EE7B7",
        "glow": "rgba(6, 182, 212, 0.28)",
        "bar": "linear-gradient(90deg, #06B6D4, #10B981)",
        "sub_bg": "rgba(34, 211, 238, 0.16)",
        "sub_border": "rgba(34, 211, 238, 0.45)",
        "sub_fg": "#CFFAFE",
    },
}

# (slug, theme, badge, line1, line2, sub, photo_rel, is_washer)
ARTICLES = [
    # --- ปัญหาแอร์ (6) ---
    ("air-mai-yen-sa-het", "danger", "ปัญหาแอร์ยอดฮิต", "แอร์ไม่เย็น มีแต่ลม?", "เช็ก 10 สาเหตุก่อนเรียกช่าง", "ตรวจเช็ก 500.- หักคืนเมื่อซ่อม", "public/work/air-2569-09.jpg", False),
    ("air-men-ap-chuea-ra", "danger", "ระวังเชื้อราในแอร์", "แอร์เหม็นอับ กลิ่นเปรี้ยว", "แก้ให้หายขาด ไม่ต้องทนดม", "ล้างธรรมดา 500.- · ถอดล้าง 2,300–2,500.-", "public/work/lang-air-fang-fa-002.jpg", False),
    ("air-nam-yot-kae-yang-rai", "danger", "แก้ด่วนก่อนผนังพัง", "แอร์น้ำหยด ท่อตัน!", "รู้สาเหตุและวิธีแก้ให้จบ", "รับประกันงานล้างน้ำหยด 30 วัน", "public/work/air-2569-13.jpg", False),
    ("air-pen-nam-khaeng", "danger", "อาการนี้ห้ามฝืนเปิด", "แอร์เป็นน้ำแข็ง ไม่เย็น!", "เช็ก 5 สาเหตุ + วิธีแก้ไว", "ล้างแอร์ 500.- · วัดน้ำยาฟรีก่อนเติม", "public/work/lang-air-thod-lang-144.jpg", False),
    ("air-siang-dang", "danger", "เช็กก่อนคอมพัง", "แอร์เสียงดังครืด ๆ", "6 สาเหตุ แก้เองได้หรือเรียกช่าง?", "ส่งคลิปเสียงให้ช่างอาร์มประเมินฟรี", "public/work/lang-air-thod-lang-065.jpg", False),
    ("air-tat-boi", "danger", "ไฟกระพริบ เปิดไม่ติด", "แอร์ตัดบ่อย ขึ้น Error?", "อ่านรหัสไฟ + วิธีเช็กเบื้องต้น", "ช่างเชียงใหม่เข้าไวใน 24 ชม.", "public/work/air-2569-07.jpg", False),

    # --- ราคาและค่าใช้จ่าย (6) ---
    ("rakha-lang-air-chiangmai-2569", "price", "อัปเดตราคาปี 2570", "ราคาล้างแอร์เชียงใหม่", "เทียบราคากลางครบทุกประเภท", "ติดผนัง 500.- · 3 เครื่อง 450.-/เครื่อง", "public/work/lang-air-thammada-004.jpg", False),
    ("air-pleung-fai", "price", "ลดค่าไฟหน้าร้อน", "แอร์กินไฟผิดปกติ?", "ตั้งกี่องศา + ล้างแอร์ลดไฟได้ไหม", "ล้างสะอาด ลมแรง ประหยัดไฟกว่าเดิม", "public/work/lang-air-thod-lang-015.jpg", False),
    ("kha-tid-tang-air-ruam-arai", "price", "เช็กให้ชัดก่อนติด", "ค่าติดตั้งแอร์เชียงใหม่", "รวมอะไรบ้าง? จุดไหนมีส่วนเกิน", "9k–12k เริ่ม 3,000.- · รวมท่อ 4 ม. แวคคั่ม", "public/work/tid-tang-air-007.jpg", False),
    ("nam-ya-r32-r410a-r22", "price", "รู้ทัน ไม่โดนหลอกเติม", "น้ำยาแอร์ R32 R410A R22", "ต่างกันยังไง? เช็กก่อนจ่ายเงิน", "วัดฟรีก่อนเติม · R32/R410A ปอนด์ละ 25.-", "public/work/lang-air-thod-lang-112.jpg", False),
    ("rakha-lang-thang-sak-pha", "washer", "เทียบราคาก่อนเรียกช่าง", "ราคาล้างถังเครื่องซักผ้า", "เท่าไรถึงปกติ? เช็กครบทุกขั้นตอน", "ฝาบนเริ่ม 999.- · ฝาหน้าเริ่ม 1,299.-", "public/work/lang-thang-sak-pha-fa-bon-004.jpg", True),
    ("rakha-som-air", "price", "ดูราคาก่อนตกลงซ่อม", "ค่าซ่อมแอร์เชียงใหม่", "เท่าไรเรียกว่าแพง? เช็กตามอาการ", "ตรวจเช็ก 500.- หักคืนเต็มเมื่อซ่อม", "public/work/lang-air-thod-lang-135.jpg", False),

    # --- ฝุ่น PM2.5 (3) ---
    ("pm25-lang-air-chiangmai", "pm25", "รับมือหมอกควันเชียงใหม่", "ล้างแอร์สู้ฝุ่น PM2.5", "ควรล้างตอนไหนให้คุ้มที่สุด?", "ไม่มีค่าเดินทาง 7 อำเภอ 55 ตำบล", "public/work/air-2569-14.jpg", False),
    ("pm25-chiangmai-7-amphoe", "pm25", "เช็กคิว 7 อำเภอเชียงใหม่", "เตรียมแอร์รับ PM2.5", "วางแผนล้างก่อนคิวเต็มทั้งเมือง", "ล้างเริ่ม 450.- (3+ เครื่อง) · ประกัน 30 วัน", "public/work/air-2569-15.jpg", False),
    ("hong-plod-fun-chiangmai", "pm25", "คู่มือบ้านเชียงใหม่", "ทำห้องปลอดฝุ่น PM2.5", "ทำเองตรงไหน + จุดที่ช่างควรดู", "แอร์สะอาด + เครื่องฟอก = อากาศปลอดภัย", "public/work/air-2569-12.jpg", False),

    # --- ดูแลรักษา (8) ---
    ("chek-chang-lang-air", "care", "เช็กให้คุ้มทุกบาท", "ล้างแอร์ครบหรือแค่ฉีดผ่าน?", "7 จุดสำคัญที่เจ้าของบ้านต้องดู", "ล้างครบขั้นตอนจริง · ประกันน้ำหยด 30 วัน", "public/work/lang-air-thammada-002.jpg", False),
    ("lang-air-boi-kae-nai", "care", "ดูแลแอร์ให้เย็นนาน", "ควรล้างแอร์บ่อยแค่ไหน?", "บ้านเชียงใหม่ต้องล้างถี่กว่าไหม", "ช่วยลดกลิ่นอับ เชื้อรา และค่าไฟได้จริง", "public/work/lang-air-thod-lang-009.jpg", False),
    ("lang-air-eng-dai-mai", "care", "รู้ไว้ก่อนแอร์พัง", "ล้างแอร์เองได้ไหม?", "5 อย่างทำได้ · 4 อย่างทำแล้วพัง!", "เทียบชัดจุดปลอดภัย vs จุดที่ควรเรียกช่าง", "public/work/lang-air-thod-lang-046.jpg", False),
    ("lang-air-muban-chat-san-chiangmai", "care", "บ้านจัดสรร 7 อำเภอ", "ล้างแอร์หมู่บ้านจัดสรร", "ไม่มีค่าเดินทาง รอบเมืองเชียงใหม่", "ล้าง 3 เครื่องขึ้นไป เหลือเครื่องละ 450.-", "public/work/lang-air-thammada-001.jpg", False),
    ("lang-air-mueang-chiang-mai", "care", "โซนตัวเมืองเชียงใหม่", "ล้างแอร์อำเภอเมือง", "คอนโด ตึกแถว คาเฟ่ เข้าไวถึงที่", "ประสานนิติบุคคลให้ · คลุมผ้าใบกันเลอะ", "public/work/air-2569-02.jpg", False),
    ("lang-air-ran-ahan-cafe", "care", "สำหรับร้านอาหาร & คาเฟ่", "ล้างแอร์ร้านอาหาร คาเฟ่", "คราบไอมันสะสม ควรล้างบ่อยแค่ไหน", "นัดก่อนเปิด/หลังปิดร้านได้ · ออกใบกำกับภาษี", "public/work/lang-air-fang-fa-003.jpg", False),
    ("lang-air-thammada-vs-premium", "care", "เลือกให้คุ้มตรงอาการ", "ล้างธรรมดา 500.- vs ถอดล้าง", "ต่างกันตรงไหน? แบบไหนเหมาะกับบ้านคุณ", "ธรรมดา 500.- (30 วัน) · ถอดล้าง 2,300–2,500.-", "public/work/lang-air-fang-fa-001.jpg", False),
    ("yai-air-tong-ru-arai", "care", "เตรียมพร้อมก่อนย้าย", "ย้ายแอร์เชียงใหม่", "เตรียมตัวยังไง? กันจุดเสี่ยงพัง", "ย้ายครบจบ 3,500.- · เก็บน้ำยา + แวคคั่มครบ", "public/work/yai-air-008.jpg", False),

    # --- เลือกซื้อแอร์ (5) ---
    ("inverter-vs-thammada", "buy", "เปรียบเทียบชัดก่อนซื้อ", "แอร์ Inverter vs ธรรมดา", "ต่างกันยังไง? แบบไหนคุ้มกว่าจริง", "เทียบค่าไฟ ค่าซ่อม และการใช้งานจริง", "public/work/tid-tang-air-003.jpg", False),
    ("khamnuan-btu", "buy", "เลือกผิด = เปลืองไฟ", "วิธีคำนวณ BTU แอร์", "ห้องนอน ห้องนั่งเล่น ห้องโดนแดด", "เลือกขนาดเป๊ะ เย็นฉ่ำ คอมไม่ทำงานหนัก", "public/work/tid-tang-air-005.jpg", False),
    ("som-rue-sue-mai", "buy", "ตัดสินใจด้วยตัวเลขจริง", "แอร์เก่า ซ่อมหรือซื้อใหม่?", "เช็กจุดคุ้มทุนก่อนเสียเงินซ้ำซ้อน", "ช่างอาร์มประเมินตรงไปตรงมา ไม่เชียร์เกินจริง", "public/work/yai-air-009.jpg", False),
    ("sue-air-mai-phrom-tid-tang-chiangmai", "buy", "แอร์ใหม่พร้อมติดตั้ง", "ซื้อแอร์พร้อมติด เชียงใหม่", "วิธีเลือกรุ่น + เช็กลิสต์ตรวจรับงาน", "33 รุ่นอินเวอร์เตอร์ เริ่ม 10,290.- ประกัน 1 ปี", "public/work/tid-tang-air-021.jpg", False),
    ("sue-air-online-check-arai", "buy", "ช้อปออนไลน์ต้องอ่าน!", "ซื้อแอร์ Shopee / Lazada", "เช็ก 6 ข้อสำคัญก่อนกดสั่งซื้อ", "รับติดตั้งเครื่องลูกค้า เริ่ม 3,000.- แวคคั่มครบ", "public/work/tid-tang-air-009.jpg", False),

    # --- เครื่องซักผ้า (8) ---
    ("chek-chang-lang-khrueang-sak-pha", "washer", "เลือกช่างไม่ให้เครื่องพัง", "หาช่างล้างเครื่องซักผ้า", "ดูอะไรบ้างก่อนเรียกเข้าบ้าน?", "ถอดถังล้างทุกชิ้น · ทดสอบรั่วก่อนส่งมอบ", "public/work/lang-thang-sak-pha-fa-bon-005.jpg", True),
    ("khop-yang-sak-pha-khuen-ra", "washer", "ปัญหาฮิตเครื่องฝาหน้า", "ขอบยางฝาหน้าขึ้นราดำ!", "แก้ยังไง? ล้างออกได้แค่ไหน", "ถอดล้างฝาหน้าเริ่ม 1,299.- · ประกัน 30 วัน", "public/work/lang-thang-sak-pha-fa-na-001.jpg", True),
    ("lang-khrueang-sak-pha-boi-kae-nai", "washer", "ผ้าสะอาดไร้กลิ่นอับ", "ล้างเครื่องซักผ้าบ่อยแค่ไหน?", "ควรถอดล้างถังปีละกี่ครั้งดี", "ถอดถังฝาบน 999.- · ฝาหน้า 1,299.-", "public/work/lang-thang-sak-pha-fa-na-004.jpg", True),
    ("lang-khrueang-sak-pha-eng-dai-mai", "washer", "รู้ขีดจำกัดก่อนทำเอง", "ล้างเครื่องซักผ้าเองได้ไหม?", "ทำเองได้แค่ไหน · เมื่อไรต้องถอดถัง", "เทียบชัดผงล้างถัง vs ถอดถังขัดจริง", "public/work/lang-thang-sak-pha-fa-bon-006.jpg", True),
    ("lang-khrueang-sak-pha-lae-lang-air-combo", "washer", "แพ็กคู่สุดคุ้ม จบในรอบเดียว", "ล้างเครื่องซักผ้า + ล้างแอร์", "นัดรอบเดียว สะอาดทั้งบ้าน คุ้มกว่า", "ฝาบน+แอร์ 1,399.- · ฝาหน้า+แอร์ 1,699.-", "public/work/lang-thang-sak-pha-fa-bon-001.jpg", True),
    ("lang-khrueang-sak-pha-thueng-ban", "washer", "บริการถึงบ้านเชียงใหม่", "ถอดล้างเครื่องซักผ้าถึงบ้าน", "ใช้เวลากี่ชม.? เตรียมพื้นที่แค่ไหน", "ถอดล้างทุกชิ้น ~3 ชม. · ไม่ต้องยกไปร้าน", "public/work/lang-thang-sak-pha-fa-bon-002.jpg", True),
    ("lang-thang-sak-pha", "washer", "คราบดำติดเสื้อ ผ้าเหม็นอับ", "ซักผ้าแล้วมีกลิ่นอับ!", "เทน้ำยาล้างถังอย่างเดียวพอไหม?", "เปิดดูคราบเมือกใต้ถังจริงที่น้ำยาเข้าไม่ถึง", "public/work/lang-thang-sak-pha-fa-bon-003.jpg", True),
    ("sak-pha-fa-na-vs-fa-bon", "washer", "เทียบชัด 2 ระบบ", "เครื่องซักผ้าฝาหน้า vs ฝาบน", "ถอดล้างต่างกันยังไง? คราบซ่อนตรงไหน", "ฝาบน 999.- · ฝาหน้า 1,299.- ประกัน 30 วัน", "public/work/lang-thang-sak-pha-fa-na-002.jpg", True),
]


def img_data_uri(path: pathlib.Path) -> str:
    raw = path.read_bytes()
    mime = "image/webp" if path.suffix.lower() == ".webp" else "image/jpeg"
    return f"data:{mime};base64,{base64.b64encode(raw).decode('ascii')}"


def build_html(item) -> str:
    slug, theme_key, badge, line1, line2, sub, photo_rel, is_washer = item
    th = THEMES[theme_key]
    photo_uri = img_data_uri(ROOT / photo_rel)
    line_id = "@794xvrnm" if is_washer else "@iu3333"
    # Dynamic sizing by character length so every line stays crisp on 1 line with zero orphan wrap
    h1_size = 58 if len(line1) <= 21 else (50 if len(line1) <= 25 else 44)
    h2_size = 42 if len(line2) <= 26 else (36 if len(line2) <= 32 else 32)
    sub_size = 21 if len(sub) <= 38 else (19 if len(sub) <= 45 else 17)

    return f"""<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@500;600;700&family=Prompt:wght@700;800&display=swap" rel="stylesheet">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #081222;
    font-family: 'IBM Plex Sans Thai', -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }}
  .canvas {{
    position: relative;
    width: 1200px;
    height: 630px;
    background: #081222;
    overflow: hidden;
  }}
  /* Right real photo */
  .photo-wrap {{
    position: absolute;
    top: 0;
    right: 0;
    width: 650px;
    height: 630px;
    overflow: hidden;
  }}
  .photo-wrap img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    filter: brightness(1.06) contrast(1.06) saturate(1.1);
  }}
  /* Smooth editorial blend from Deep Navy left panel into real photo */
  .scrim {{
    position: absolute;
    inset: 0;
    background:
      radial-gradient(640px 420px at 14% 18%, {th["glow"]}, transparent 65%),
      linear-gradient(96deg, #081222 0%, #0B192C 45%, rgba(11, 25, 44, 0.93) 54%, rgba(11, 25, 44, 0.36) 70%, rgba(8, 18, 34, 0.1) 100%);
  }}
  /* Top accent bar */
  .top-bar {{
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 7px;
    background: {th["bar"]};
  }}
  /* Content column */
  .content {{
    position: relative;
    z-index: 2;
    width: 750px;
    height: 100%;
    padding: 46px 36px 38px 54px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}
  .top-row {{
    display: flex;
    align-items: center;
    gap: 14px;
  }}
  .badge {{
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 9px 20px;
    border-radius: 999px;
    background: {th["pill_bg"]};
    color: {th["pill_fg"]};
    font-family: 'Prompt', 'IBM Plex Sans Thai', sans-serif;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.01em;
    box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.45);
    white-space: nowrap;
  }}
  .loc-tag {{
    font-size: 18px;
    font-weight: 600;
    color: #CBD5E1;
    letter-spacing: 0.01em;
    white-space: nowrap;
  }}
  .headlines {{
    margin-top: 6px;
  }}
  .h1 {{
    font-family: 'Prompt', 'IBM Plex Sans Thai', sans-serif;
    font-size: {h1_size}px;
    font-weight: 800;
    line-height: 1.18;
    color: #FFFFFF;
    text-shadow: 0 6px 26px rgba(0, 0, 0, 0.58);
    letter-spacing: -0.01em;
    text-wrap: balance;
  }}
  .h2 {{
    margin-top: 12px;
    font-family: 'Prompt', 'IBM Plex Sans Thai', sans-serif;
    font-size: {h2_size}px;
    font-weight: 700;
    line-height: 1.24;
    color: {th["accent"]};
    text-shadow: 0 4px 20px rgba(0, 0, 0, 0.58);
    text-wrap: balance;
  }}
  .sub-pill {{
    margin-top: 24px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 12px 20px;
    border-radius: 16px;
    background: {th["sub_bg"]};
    border: 1.5px solid {th["sub_border"]};
    color: {th["sub_fg"]};
    font-size: {sub_size}px;
    font-weight: 700;
    backdrop-filter: blur(8px);
    max-width: 670px;
    white-space: nowrap;
  }}
  .sub-dot {{
    width: 10px;
    height: 10px;
    border-radius: 999px;
    background: {th["accent"]};
    flex-shrink: 0;
  }}
  .footer {{
    display: flex;
    align-items: center;
    gap: 16px;
    padding-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
  }}
  .brand-mark {{
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: linear-gradient(135deg, #0EA5E9, #0369A1);
    display: grid;
    place-items: center;
    color: #fff;
    font-family: 'Prompt', sans-serif;
    font-size: 24px;
    font-weight: 800;
    box-shadow: 0 8px 18px -4px rgba(14, 165, 233, 0.55);
    flex-shrink: 0;
  }}
  .brand-text {{
    display: flex;
    flex-direction: column;
    gap: 2px;
  }}
  .brand-name {{
    font-family: 'Prompt', 'IBM Plex Sans Thai', sans-serif;
    font-size: 21px;
    font-weight: 700;
    color: #FFFFFF;
    line-height: 1.2;
  }}
  .brand-meta {{
    font-size: 17px;
    font-weight: 600;
    color: #94A3B8;
  }}
  .brand-meta strong {{
    color: #E2E8F0;
  }}
  .line-chip {{
    margin-left: auto;
    padding: 10px 18px;
    border-radius: 12px;
    background: #06C755;
    color: #FFFFFF;
    font-family: 'Prompt', 'IBM Plex Sans Thai', sans-serif;
    font-size: 18px;
    font-weight: 700;
    white-space: nowrap;
    box-shadow: 0 8px 20px -6px rgba(6, 199, 85, 0.55);
  }}
  /* Subtle corner real-work badge over right photo */
  .photo-badge {{
    position: absolute;
    bottom: 24px;
    right: 24px;
    z-index: 3;
    padding: 8px 16px;
    border-radius: 999px;
    background: rgba(8, 18, 34, 0.78);
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: #E2E8F0;
    font-size: 15px;
    font-weight: 600;
    backdrop-filter: blur(8px);
  }}
</style>
</head>
<body>
  <div class="canvas">
    <div class="photo-wrap">
      <img src="{photo_uri}" alt="" />
    </div>
    <div class="scrim"></div>
    <div class="top-bar"></div>
    <div class="content">
      <div class="top-row">
        <span class="badge">{html.escape(badge)}</span>
        <span class="loc-tag">ช่างแอร์เชียงใหม่.com</span>
      </div>
      <div class="headlines">
        <div class="h1">{html.escape(line1)}</div>
        <div class="h2">{html.escape(line2)}</div>
        <div class="sub-pill">
          <span class="sub-dot"></span>
          <span>{html.escape(sub)}</span>
        </div>
      </div>
      <div class="footer">
        <div class="brand-mark">❄</div>
        <div class="brand-text">
          <div class="brand-name">โปรเฟรชแคร์ · ช่างอาร์ม</div>
          <div class="brand-meta">โทร <strong>065-365-7673</strong> · เชียงใหม่ 7 อำเภอ</div>
        </div>
        <div class="line-chip">LINE {html.escape(line_id)}</div>
      </div>
    </div>
    <div class="photo-badge">ภาพหน้างานจริง · เชียงใหม่</div>
  </div>
</body>
</html>"""


def render_one(item):
    slug = item[0]
    with tempfile.TemporaryDirectory() as td:
        html_path = pathlib.Path(td) / f"{slug}.html"
        png_path = pathlib.Path(td) / f"{slug}.png"
        html_path.write_text(build_html(item), encoding="utf-8")
        cmd = [
            CHROME,
            "--headless=new",
            "--disable-gpu",
            "--hide-scrollbars",
            "--no-sandbox",
            "--force-device-scale-factor=2",
            "--window-size=1200,630",
            "--virtual-time-budget=3000",
            f"--screenshot={png_path}",
            html_path.as_uri(),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
        if res.returncode != 0 or not png_path.exists():
            raise RuntimeError(f"Chrome failed for {slug}: {res.stderr[:300]}")
        out_webp = OUT_DIR / f"{slug}.webp"
        with Image.open(png_path) as im:
            im = im.convert("RGB").resize((1200, 630), Image.Resampling.LANCZOS)
            im.save(out_webp, "WEBP", quality=88, method=6)
        return slug, out_webp.stat().st_size


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    only = set(sys.argv[1:])
    targets = [a for a in ARTICLES if not only or a[0] in only]
    print(f"Generating {len(targets)} ad-style blog covers...")
    done = 0
    total_bytes = 0
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(render_one, item): item[0] for item in targets}
        for f in as_completed(futs):
            slug, sz = f.result()
            done += 1
            total_bytes += sz
            print(f"[{done}/{len(targets)}] {slug}.webp ({sz // 1024} KB)")
    print(f"DONE: {done} covers, total {total_bytes / 1024:.0f} KB (avg {total_bytes / max(done,1) / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
