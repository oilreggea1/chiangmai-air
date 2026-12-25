#!/usr/bin/env python3
"""
สร้างภาพปกสไตล์ภาพแอดระดับเอเจนซี (1200x630 WebP) ครบทุกหน้าบริการแอร์–เครื่องซักผ้า, คู่มือซ่อม Error Code และหน้าราคา (21 ปก)
- ใช้ภาพหน้างานจริงจาก public/work/ ผสานเลย์เอาต์ Deep Navy + สีธีมประจำหมวด
- เรนเดอร์ด้วย Google Chrome Headless @ 2x DPR (2400x1260) ใช้ฟอนต์ Prompt + IBM Plex Sans Thai
- ราคาและเงื่อนไขทุกตัวเลขตรงกับ lib/site.ts 100%
"""
import base64
import html
import pathlib
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor, as_completed
from PIL import Image

ROOT = pathlib.Path("/Users/mac/chiangmai-air")
OUT_DIR = ROOT / "public" / "ad-covers"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

THEMES = {
    "air": {
        "pill_bg": "#0EA5E9",
        "pill_fg": "#FFFFFF",
        "accent": "#7DD3FC",
        "glow": "rgba(14, 165, 233, 0.30)",
        "bar": "linear-gradient(90deg, #0EA5E9, #22D3EE)",
        "sub_bg": "rgba(56, 189, 248, 0.17)",
        "sub_border": "rgba(56, 189, 248, 0.48)",
        "sub_fg": "#E0F2FE",
    },
    "repair": {
        "pill_bg": "#EF4444",
        "pill_fg": "#FFFFFF",
        "accent": "#FDE047",
        "glow": "rgba(239, 68, 68, 0.28)",
        "bar": "linear-gradient(90deg, #F97316, #EF4444)",
        "sub_bg": "rgba(251, 146, 60, 0.16)",
        "sub_border": "rgba(251, 146, 60, 0.45)",
        "sub_fg": "#FED7AA",
    },
    "install": {
        "pill_bg": "#6366F1",
        "pill_fg": "#FFFFFF",
        "accent": "#A5B4FC",
        "glow": "rgba(99, 102, 241, 0.30)",
        "bar": "linear-gradient(90deg, #6366F1, #38BDF8)",
        "sub_bg": "rgba(129, 140, 248, 0.18)",
        "sub_border": "rgba(165, 180, 252, 0.48)",
        "sub_fg": "#E0E7FF",
    },
    "price": {
        "pill_bg": "#10B981",
        "pill_fg": "#042F2E",
        "accent": "#6EE7B7",
        "glow": "rgba(16, 185, 129, 0.28)",
        "bar": "linear-gradient(90deg, #10B981, #38BDF8)",
        "sub_bg": "rgba(16, 185, 129, 0.18)",
        "sub_border": "rgba(52, 211, 153, 0.48)",
        "sub_fg": "#D1FAE5",
    },
    "pm25": {
        "pill_bg": "#F59E0B",
        "pill_fg": "#1C1917",
        "accent": "#FDE047",
        "glow": "rgba(245, 158, 11, 0.30)",
        "bar": "linear-gradient(90deg, #F59E0B, #06B6D4)",
        "sub_bg": "rgba(245, 158, 11, 0.18)",
        "sub_border": "rgba(251, 191, 36, 0.50)",
        "sub_fg": "#FEF3C7",
    },
    "washer": {
        "pill_bg": "#06B6D4",
        "pill_fg": "#042F2E",
        "accent": "#67E8F9",
        "glow": "rgba(6, 182, 212, 0.30)",
        "bar": "linear-gradient(90deg, #06B6D4, #10B981)",
        "sub_bg": "rgba(34, 211, 238, 0.17)",
        "sub_border": "rgba(34, 211, 238, 0.48)",
        "sub_fg": "#CFFAFE",
    },
}

# (filename_stem, theme, badge, line1, line2, sub, photo_rel, is_washer)
COVERS = [
    # --- 9 หน้าบริการ (แอร์ 6 + เครื่องซักผ้า 3) ---
    ("service-lang-air", "air", "บริการล้างแอร์เชียงใหม่", "ล้างแอร์สะอาด ลมแรง เย็นฉ่ำ", "3 เครื่องขึ้นไป เหลือ 450.-/เครื่อง", "ล้างธรรมดา 500.- · ถอดล้าง 2,300–2,500.-", "public/work/lang-air-thammada-005.jpg", False),
    ("service-som-air", "repair", "บริการซ่อมแอร์เชียงใหม่", "แอร์เสีย ไม่เย็น น้ำหยด?", "ตรวจละเอียด แจ้งราคาก่อนซ่อม", "ตรวจเช็ก 500.- หักคืนเมื่อซ่อม · ประกัน 30 วัน", "public/work/lang-air-thod-lang-010.jpg", False),
    ("service-tid-tang-air", "install", "บริการติดตั้งแอร์เชียงใหม่", "ติดตั้งแอร์มาตรฐาน แวคคั่มครบ", "เดินท่อสวย ตั้งระดับเป๊ะ กันน้ำหยด", "9k–12k เริ่ม 3,000.- · รวมท่อ 4 ม. ประกัน 1 ปี", "public/work/tid-tang-air-001.jpg", False),
    ("service-yai-air", "install", "บริการถอด–ย้ายแอร์เชียงใหม่", "ถอดแอร์ ย้ายแอร์ ไม่เสียน้ำยา", "เก็บน้ำยาเข้าคอม · แวคคั่มครบจบ", "ถอดอย่างเดียว 1,300.- · ย้ายครบชุด 3,500.-", "public/work/yai-air-001.jpg", False),
    ("service-lang-air-khwaen-cassette", "air", "แอร์แขวน & 4 ทิศทาง", "ล้างแอร์ร้านค้า ออฟฟิศ คาเฟ่", "คลุมกันเลอะ ออกใบกำกับภาษีได้", "แอร์แขวนเริ่ม 1,300.- · 4 ทิศทางเริ่ม 1,500.-", "public/work/lang-air-khwaen-001.jpg", False),
    ("service-khai-air", "install", "แอร์ใหม่พร้อมติดตั้ง", "แอร์อินเวอร์เตอร์ 33 รุ่น ครบยี่ห้อ", "เครื่องใหม่ประกันศูนย์ + ติดตั้ง 1 ปี", "เริ่ม 10,290.- รวมติดตั้งครบชุด ไม่มีค่าเดินทาง", "public/work/tid-tang-air-002.jpg", False),
    ("service-lang-washing-machine", "washer", "บริการล้างถังเครื่องซักผ้า", "ถอดล้างถังเครื่องซักผ้าถึงบ้าน", "ขจัดคราบเมือก-เชื้อรา หมดกลิ่นอับ", "ฝาบนเริ่ม 999.- · ฝาหน้าเริ่ม 1,299.- ประกัน 30 วัน", "public/work/washer-top-deep-clean-05.webp", True),
    ("service-lang-washing-machine-fa-bon", "washer", "ล้างเครื่องซักผ้าฝาบน", "ถอดจานซัก–ถังฝาบน ล้างทุกชิ้น", "เห็นคราบดำชัดก่อน-หลัง ~3 ชม.", "เริ่ม 999.- ถึงบ้าน 7 อำเภอ ไม่มีค่าเดินทาง", "public/work/lang-thang-sak-pha-fa-bon-007.jpg", True),
    ("service-lang-washing-machine-fa-na", "washer", "ล้างเครื่องซักผ้าฝาหน้า", "รื้อถังฝาหน้า ขัดขอบยางราดำ", "ล้างช่องน้ำยา+กรองปั๊ม ประกอบเป๊ะ", "เริ่ม 1,299.- ทดสอบรั่วก่อนส่งมอบ ประกัน 30 วัน", "public/work/lang-thang-sak-pha-fa-na-005.jpg", True),

    # --- 6 คู่มือซ่อม Error Code ---
    ("repair-inverter-air-chiangmai", "repair", "คู่มือซ่อมแอร์อินเวอร์เตอร์", "ซ่อมแอร์อินเวอร์เตอร์ เชียงใหม่", "วัดแผง-เซนเซอร์จริง ไม่เดาเปลี่ยน", "ค่าตรวจ 500.- หักคืนเต็มเมื่อซ่อม · ประกัน 30 วัน", "public/work/lang-air-thod-lang-020.jpg", False),
    ("repair-daikin-error-code", "repair", "Error Code แอร์ Daikin", "แอร์ Daikin ไฟกระพริบ Error?", "ตรวจโค้ดตรงรุ่น วัดจริงก่อนซ่อม", "ส่งรูปโค้ด+สติกเกอร์รุ่นให้ช่างประเมินฟรี", "public/work/lang-air-thod-lang-030.jpg", False),
    ("repair-mitsubishi-electric-error-code", "repair", "Error Code Mitsubishi", "แอร์ Mitsubishi ไฟกระพริบ!", "นับจังหวะไฟ เช็กตรงรุ่น ไม่เดาแผง", "ค่าตรวจ 500.- หักคืนเมื่อซ่อม · ถึงบ้าน 7 อำเภอ", "public/work/lang-air-thod-lang-040.jpg", False),
    ("repair-panasonic-error-code", "repair", "Error Code Panasonic", "แอร์ Panasonic ไฟ Timer กระพริบ", "เช็กโค้ดรีโมต + วัดอุปกรณ์จริง", "แจ้งราคาอะไหล่ก่อนซ่อม · รับประกัน 30 วัน", "public/work/lang-air-thod-lang-050.jpg", False),
    ("repair-lg-error-code", "repair", "Error Code แอร์ LG", "แอร์ LG ขึ้นรหัส CH / ไฟกระพริบ", "ตรวจตรงรุ่นปีผลิต จบไม่เสียซ้ำ", "ค่าตรวจ 500.- หักคืนเมื่อซ่อม · ช่างเชียงใหม่", "public/work/lang-air-thod-lang-060.jpg", False),
    ("repair-carrier-error-code", "repair", "Error Code แอร์ Carrier", "แอร์ Carrier ขึ้น Error Code?", "ตรวจไฟ-สายสื่อสาร-เซนเซอร์ครบ", "ถ่ายรูปโค้ดส่ง LINE ให้ช่างอาร์มดูเบื้องต้นฟรี", "public/work/air-2569-01.jpg", False),

    # --- 6 หน้าราคา & หน้าแคมเปญหลัก ---
    ("page-price", "price", "ตารางราคาปี 2570 ชัดเจนทุกจุด", "ราคาช่างแอร์ & ล้างถังซักผ้า", "ราคาที่แจ้งคือยอดจ่ายจริง ไม่มีบวกเพิ่ม", "ล้างแอร์ 500.- · ล้างถังซักผ้า 999.- · ฟรีค่าเดินทาง", "public/work/lang-air-thammada-006.jpg", False),
    ("page-price-washing-machine", "washer", "ตารางราคาล้างถังซักผ้า 2570", "ราคาล้างถังเครื่องซักผ้า เชียงใหม่", "ฝาบน 999.- · ฝาหน้าเริ่ม 1,299.-", "ถอดถังล้างทุกชิ้น ~3 ชม. · ประกัน 30 วัน", "public/work/lang-thang-sak-pha-fa-bon-008.jpg", True),
    ("page-price-air-install", "price", "ราคาแอร์ใหม่พร้อมติดตั้ง 2570", "แอร์อินเวอร์เตอร์พร้อมติดตั้ง", "33 รุ่นยอดนิยม เริ่มเพียง 10,290.-", "รวมขาแขวน ท่อ 4 ม. รางครอบ แวคคั่ม · ประกัน 1 ปี", "public/work/tid-tang-air-004.jpg", False),
    ("page-price-repair", "price", "ราคาซ่อมแอร์ & เติมน้ำยา 2570", "ค่าซ่อมแอร์เชียงใหม่ ตรงไปตรงมา", "ตรวจ 500.- หักคืน · น้ำยาปอนด์ละ 25.-", "วัดแรงดันให้ดูก่อน ไม่พร่องไม่เติม · ประกัน 30 วัน", "public/work/air-2569-03.jpg", False),
    ("page-pm25", "pm25", "รับมือหมอกควัน ก.พ.–เม.ย.", "ล้างแอร์สู้ฝุ่น PM2.5 เชียงใหม่", "จองคิวล้างใหญ่ก่อนคิวเต็มทั้งเมือง", "3+ เครื่อง เหลือ 450.-/เครื่อง · ถอดล้าง 2,300–2,500.-", "public/work/lang-air-fang-fa-004.jpg", False),
    ("page-duan", "repair", "นัดคิวนอกเวลาทำการได้", "ช่างแอร์เชียงใหม่ คิวเย็น / อาทิตย์", "จองล่วงหน้าได้ แจ้งยอดก่อนยืนยันนัด", "จันทร์–เสาร์ 08:00–18:00 · นอกเวลานัดล่วงหน้าได้", "public/work/tid-tang-air-006.jpg", False),
]


def img_data_uri(path: pathlib.Path) -> str:
    raw = path.read_bytes()
    mime = "image/webp" if path.suffix.lower() == ".webp" else "image/jpeg"
    return f"data:{mime};base64,{base64.b64encode(raw).decode('ascii')}"


def build_html(item) -> str:
    stem, theme_key, badge, line1, line2, sub, photo_rel, is_washer = item
    th = THEMES[theme_key]
    photo_uri = img_data_uri(ROOT / photo_rel)
    line_id = "@794xvrnm" if is_washer else "@iu3333"
    h1_size = 56 if len(line1) <= 22 else (48 if len(line1) <= 27 else 42)
    h2_size = 40 if len(line2) <= 27 else (35 if len(line2) <= 33 else 31)
    sub_size = 21 if len(sub) <= 38 else (18.5 if len(sub) <= 46 else 16.5)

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
  .scrim {{
    position: absolute;
    inset: 0;
    background:
      radial-gradient(640px 420px at 14% 18%, {th["glow"]}, transparent 65%),
      linear-gradient(96deg, #081222 0%, #0B192C 45%, rgba(11, 25, 44, 0.93) 54%, rgba(11, 25, 44, 0.36) 70%, rgba(8, 18, 34, 0.1) 100%);
  }}
  .top-bar {{
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 7px;
    background: {th["bar"]};
  }}
  .content {{
    position: relative;
    z-index: 2;
    width: 760px;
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
    padding: 9px 20px;
    border-radius: 999px;
    background: {th["pill_bg"]};
    color: {th["pill_fg"]};
    font-family: 'Prompt', 'IBM Plex Sans Thai', sans-serif;
    font-size: 20px;
    font-weight: 700;
    box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.45);
    white-space: nowrap;
  }}
  .loc-tag {{
    font-size: 18px;
    font-weight: 600;
    color: #CBD5E1;
    white-space: nowrap;
  }}
  .headlines {{ margin-top: 6px; }}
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
    max-width: 680px;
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
  .brand-text {{ display: flex; flex-direction: column; gap: 2px; }}
  .brand-name {{
    font-family: 'Prompt', 'IBM Plex Sans Thai', sans-serif;
    font-size: 21px;
    font-weight: 700;
    color: #FFFFFF;
    line-height: 1.2;
  }}
  .brand-meta {{ font-size: 17px; font-weight: 600; color: #94A3B8; }}
  .brand-meta strong {{ color: #E2E8F0; }}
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
    stem = item[0]
    with tempfile.TemporaryDirectory() as td:
        html_path = pathlib.Path(td) / f"{stem}.html"
        png_path = pathlib.Path(td) / f"{stem}.png"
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
            raise RuntimeError(f"Chrome failed for {stem}: {res.stderr[:300]}")
        out_webp = OUT_DIR / f"{stem}.webp"
        with Image.open(png_path) as im:
            im = im.convert("RGB").resize((1200, 630), Image.Resampling.LANCZOS)
            im.save(out_webp, "WEBP", quality=88, method=6)
        return stem, out_webp.stat().st_size


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    only = set(sys.argv[1:])
    targets = [c for c in COVERS if not only or c[0] in only]
    print(f"Generating {len(targets)} service/repair/price ad covers...")
    done = 0
    total_bytes = 0
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(render_one, item): item[0] for item in targets}
        for f in as_completed(futs):
            stem, sz = f.result()
            done += 1
            total_bytes += sz
            print(f"[{done}/{len(targets)}] {stem}.webp ({sz // 1024} KB)")
    print(f"DONE: {done} ad covers, total {total_bytes / 1024:.0f} KB (avg {total_bytes / max(done,1) / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
