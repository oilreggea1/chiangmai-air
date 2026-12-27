#!/usr/bin/env python3
"""
Generate 19 agency-grade service & pricing ad covers (1200x630 WebP):
  - 10 English covers -> public/ad-covers-en/<stem>.webp (Plus Jakarta Sans + Inter)
  - 9 Simplified Chinese covers -> public/ad-covers-zh/<stem>.webp (Noto Sans SC)

Exact pricing from lib/site.ts, real work photos from public/work/, zero Thai text.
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

# (lang, stem, theme, badge, line1, line2, sub, photo_rel, is_washer)
COVERS = [
    # --- English (10) ---
    ("en", "cleaning", "air", "AIRCON CLEANING", "Deep Clean, Cool Fast", "3+ Wall Units Only 450 THB", "Standard 500 THB · Full Strip 2,300–2,500", "public/work/lang-air-thammada-005.jpg", False),
    ("en", "repair", "repair", "AC REPAIR CHIANG MAI", "Not Cooling or Dripping?", "Measured First, Quoted Upfront", "500 THB check credited to repair · 30d warranty", "public/work/lang-air-thod-lang-010.jpg", False),
    ("en", "installation", "install", "AC INSTALLATION", "Pro Install With Full Vacuum", "Online-Bought Units Welcome", "9k–12k from 3,000 THB · 4m pipe + bracket", "public/work/tid-tang-air-001.jpg", False),
    ("en", "relocation", "install", "AC RELOCATION", "Move AC Without Gas Loss", "Pump-Down Recovery + Vacuum", "Remove only 700 THB · Full move 3,500 THB", "public/work/yai-air-001.jpg", False),
    ("en", "commercial", "air", "CAFÉS & OFFICES", "Ceiling & Cassette Cleaning", "Full Sheeting · VAT Invoice Ready", "Suspended from 1,300 · Cassette from 1,500 THB", "public/work/lang-air-khwaen-001.jpg", False),
    ("en", "buy-ac", "install", "NEW AC + INSTALL", "33 Inverter Models Fitted", "Factory + 1-Yr Install Warranty", "From 10,290 THB all-in · Zero travel fee", "public/work/tid-tang-air-002.jpg", False),
    ("en", "washing-machine", "washer", "WASHER DRUM CLEAN", "Full Drum Disassembly", "Clear Hidden Mold & Bad Odors", "Top-load 999 THB · Front-load 1,299 THB · 30d", "public/work/washer-top-deep-clean-05.webp", True),
    ("en", "pricing", "price", "2027 PUBLISHED RATES", "Transparent Chiang Mai Rates", "Same Price for Locals & Expats", "AC Wash 500 THB · Washer 999 THB · No travel fee", "public/work/air-2569-04.jpg", False),
    ("en", "condo", "air", "CONDO AC SERVICE", "Condo Cleaning · No Balcony", "Move-Out Photos & VAT Receipt", "Wall 500 THB · 3+ units 450 THB · Juristic OK", "public/work/air-2569-02.jpg", False),
    ("en", "airbnb", "pm25", "AIRBNB & RENTALS", "Turnover AC Cleaning", "Fresh Rooms · Better Reviews", "Fast 45–60 min slots · Photo proof + VAT invoice", "public/work/air-2569-14.jpg", False),

    # --- Simplified Chinese (9) ---
    ("zh", "cleaning", "air", "清迈空调清洗", "深度洗净 · 风力更足更制冷", "三台及以上仅 450 铢/台", "标准洗 500 铢 · 深度拆洗 2,300–2,500 铢", "public/work/lang-air-thammada-005.jpg", False),
    ("zh", "repair", "repair", "清迈空调维修", "不制冷、漏水或跳闸？", "先测数据给您看 · 再报总价", "检测 500 铢确认维修抵扣 · 保修 30 天", "public/work/lang-air-thod-lang-010.jpg", False),
    ("zh", "installation", "install", "清迈空调安装", "规范安装 · 全程抽真空", "欢迎自带网购空调预约安装", "9k–12k 3,000 铢起 · 含 4 米管与支架", "public/work/tid-tang-air-001.jpg", False),
    ("zh", "relocation", "install", "清迈空调移机", "空调拆装移机不浪费冷媒", "规范收氟 + 新位抽真空", "只拆不装 700 铢 · 完整移机 3,500 铢", "public/work/yai-air-001.jpg", False),
    ("zh", "commercial", "air", "商铺、咖啡店与办公", "吊顶机与四面出风嵌入机", "全程防尘遮盖 · 可开增值税发票", "吊顶机 1,300 铢起 · 嵌入机 1,500 铢起", "public/work/lang-air-khwaen-001.jpg", False),
    ("zh", "buy-ac", "install", "新机含标准安装", "33 款主流变频空调包安装", "原厂质保 + 安装保修 1 年", "含装 10,290 铢起 · 清迈 7 县免路费", "public/work/tid-tang-air-002.jpg", False),
    ("zh", "washing-machine", "washer", "清迈洗衣机拆桶洗", "全拆内桶深度除霉去异味", "约 3 小时上门完工无需搬走", "波轮 999 铢起 · 滚筒 1,299 铢起 · 保 30 天", "public/work/washer-top-deep-clean-05.webp", True),
    ("zh", "pricing", "price", "2027 公开价目表", "清迈空调与洗衣机透明价格", "本地与外籍客户完全同价", "洗空调 500 铢 · 洗洗衣机 999 铢 · 免路费", "public/work/air-2569-04.jpg", False),
    ("zh", "condo", "air", "清迈公寓空调清洗", "公寓上门洗 · 无阳台也能做", "配合物业登记 · 退租开税票", "单台 500 铢 · 3 台起 450 铢/台 · 保 30 天", "public/work/air-2569-02.jpg", False),
]


def img_data_uri(path: pathlib.Path) -> str:
    raw = path.read_bytes()
    mime = "image/webp" if path.suffix.lower() == ".webp" else "image/jpeg"
    return f"data:{mime};base64,{base64.b64encode(raw).decode('ascii')}"


def build_html(item) -> str:
    lang, stem, theme_key, badge, line1, line2, sub, photo_rel, is_washer = item
    th = THEMES[theme_key]
    photo_uri = img_data_uri(ROOT / photo_rel)
    line_id = "@794xvrnm" if is_washer else "@iu3333"

    if lang == "en":
        html_lang = "en"
        font_link = "https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap"
        body_font = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
        head_font = "'Plus Jakarta Sans', 'Inter', sans-serif"
        loc_tag = "Pro Fresh Care · Chiang Mai"
        brand_name = "Pro Fresh Care · Technician Arm"
        brand_meta = "Call <strong>065-365-7673</strong> · 7 Districts, Chiang Mai"
        photo_badge = "Real Job · Chiang Mai"
        h1_size = 54 if len(line1) <= 21 else (46 if len(line1) <= 26 else 40)
        h2_size = 36 if len(line2) <= 27 else (31 if len(line2) <= 33 else 27)
        sub_size = 19 if len(sub) <= 42 else (17 if len(sub) <= 49 else 15.5)
        badge_size = 17
    else:
        html_lang = "zh-CN"
        font_link = "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;700;900&display=swap"
        body_font = "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
        head_font = "'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif"
        loc_tag = "清迈空调与洗衣机上门服务"
        brand_name = "Pro Fresh Care · 技师 Arm"
        brand_meta = "电话 <strong>065-365-7673</strong> · 清迈 7 县上门"
        photo_badge = "清迈现场实拍"
        h1_size = 56 if len(line1) <= 11 else (48 if len(line1) <= 14 else 42)
        h2_size = 36 if len(line2) <= 14 else (31 if len(line2) <= 18 else 27)
        sub_size = 19 if len(sub) <= 24 else (17 if len(sub) <= 29 else 15.5)
        badge_size = 18

    return f"""<!doctype html>
<html lang="{html_lang}">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{font_link}" rel="stylesheet">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #081222;
    font-family: {body_font};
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
    width: 770px;
    height: 100%;
    padding: 46px 34px 38px 54px;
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
    padding: 9px 18px;
    border-radius: 999px;
    background: {th["pill_bg"]};
    color: {th["pill_fg"]};
    font-family: {head_font};
    font-size: {badge_size}px;
    font-weight: 800;
    letter-spacing: 0.03em;
    box-shadow: 0 8px 24px -6px rgba(0, 0, 0, 0.45);
    white-space: nowrap;
  }}
  .loc-tag {{
    font-size: 17px;
    font-weight: 600;
    color: #CBD5E1;
    white-space: nowrap;
  }}
  .headlines {{
    margin-top: 4px;
  }}
  .h1 {{
    font-family: {head_font};
    font-size: {h1_size}px;
    font-weight: 900;
    line-height: 1.15;
    color: #FFFFFF;
    text-shadow: 0 6px 26px rgba(0, 0, 0, 0.58);
    letter-spacing: -0.015em;
    text-wrap: balance;
  }}
  .h2 {{
    margin-top: 14px;
    font-family: {head_font};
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
    max-width: 700px;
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
    gap: 15px;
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
    font-family: {head_font};
    font-size: 20px;
    font-weight: 700;
    color: #FFFFFF;
    line-height: 1.2;
  }}
  .brand-meta {{
    font-size: 16px;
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
    font-family: {head_font};
    font-size: 17px;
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
        <span class="loc-tag">{html.escape(loc_tag)}</span>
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
          <div class="brand-name">{html.escape(brand_name)}</div>
          <div class="brand-meta">{brand_meta}</div>
        </div>
        <div class="line-chip">LINE {html.escape(line_id)}</div>
      </div>
    </div>
    <div class="photo-badge">{html.escape(photo_badge)}</div>
  </div>
</body>
</html>"""


def render_one(item):
    lang, stem = item[0], item[1]
    out_dir = ROOT / "public" / f"ad-covers-{lang}"
    for attempt in range(2):
        with tempfile.TemporaryDirectory() as td:
            html_path = pathlib.Path(td) / f"{lang}-{stem}.html"
            png_path = pathlib.Path(td) / f"{lang}-{stem}.png"
            html_path.write_text(build_html(item), encoding="utf-8")
            cmd = [
                CHROME,
                "--headless=new",
                "--disable-gpu",
                "--hide-scrollbars",
                "--no-sandbox",
                "--force-device-scale-factor=2",
                "--window-size=1200,630",
                "--virtual-time-budget=3500",
                f"--screenshot={png_path}",
                html_path.as_uri(),
            ]
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=35)
            if res.returncode == 0 and png_path.exists():
                out_webp = out_dir / f"{stem}.webp"
                with Image.open(png_path) as im:
                    im = im.convert("RGB").resize((1200, 630), Image.Resampling.LANCZOS)
                    im.save(out_webp, "WEBP", quality=88, method=6)
                return f"{lang}/{stem}", out_webp.stat().st_size
            if attempt == 1:
                raise RuntimeError(f"Chrome failed for {lang}/{stem}: {res.stderr[:300]}")


def main():
    (ROOT / "public" / "ad-covers-en").mkdir(parents=True, exist_ok=True)
    (ROOT / "public" / "ad-covers-zh").mkdir(parents=True, exist_ok=True)
    only = set(sys.argv[1:])
    targets = [c for c in COVERS if not only or c[1] in only or f"{c[0]}:{c[1]}" in only]
    print(f"Generating {len(targets)} EN/ZH service & pricing ad covers...")
    done = 0
    total_bytes = 0
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(render_one, item): item for item in targets}
        for f in as_completed(futs):
            key, sz = f.result()
            done += 1
            total_bytes += sz
            print(f"[{done}/{len(targets)}] {key}.webp ({sz // 1024} KB)")
    print(f"DONE: {done} covers, total {total_bytes / 1024:.0f} KB (avg {total_bytes / max(done, 1) / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
