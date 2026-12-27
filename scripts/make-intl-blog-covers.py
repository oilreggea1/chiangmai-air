#!/usr/bin/env python3
"""
Generate 72 agency-grade ad-style blog covers (1200x630 WebP):
  - 36 English covers -> public/blog-covers-en/<slug>.webp  (Plus Jakarta Sans + Inter)
  - 36 Simplified Chinese covers -> public/blog-covers-zh/<slug>.webp  (Noto Sans SC)

Uses the exact 36 real on-site work photos from public/work/ and exact pricing from lib/site.ts.
Zero Thai text appears in any EN or ZH cover.
Rendered via Headless Google Chrome @ 2x DPR (2400x1260) and downscaled via Pillow LANCZOS.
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
    "danger": {
        "pill_bg": "#EF4444",
        "pill_fg": "#FFFFFF",
        "accent": "#FDE047",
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
        "glow": "rgba(6, 182, 212, 0.28)",
        "bar": "linear-gradient(90deg, #06B6D4, #10B981)",
        "sub_bg": "rgba(34, 211, 238, 0.16)",
        "sub_border": "rgba(34, 211, 238, 0.45)",
        "sub_fg": "#CFFAFE",
    },
}

# Shared mapping: slug -> (theme, photo_rel, is_washer)
META = {
    "air-mai-yen-sa-het": ("danger", "public/work/air-2569-09.jpg", False),
    "air-men-ap-chuea-ra": ("danger", "public/work/lang-air-fang-fa-002.jpg", False),
    "air-nam-yot-kae-yang-rai": ("danger", "public/work/air-2569-13.jpg", False),
    "air-pen-nam-khaeng": ("danger", "public/work/lang-air-thod-lang-144.jpg", False),
    "air-siang-dang": ("danger", "public/work/lang-air-thod-lang-065.jpg", False),
    "air-tat-boi": ("danger", "public/work/air-2569-07.jpg", False),
    "rakha-lang-air-chiangmai-2569": ("price", "public/work/lang-air-thammada-004.jpg", False),
    "air-pleung-fai": ("price", "public/work/lang-air-thod-lang-015.jpg", False),
    "kha-tid-tang-air-ruam-arai": ("price", "public/work/tid-tang-air-007.jpg", False),
    "nam-ya-r32-r410a-r22": ("price", "public/work/lang-air-thod-lang-112.jpg", False),
    "rakha-lang-thang-sak-pha": ("washer", "public/work/lang-thang-sak-pha-fa-bon-004.jpg", True),
    "rakha-som-air": ("price", "public/work/lang-air-thod-lang-135.jpg", False),
    "pm25-lang-air-chiangmai": ("pm25", "public/work/air-2569-14.jpg", False),
    "pm25-chiangmai-7-amphoe": ("pm25", "public/work/air-2569-15.jpg", False),
    "hong-plod-fun-chiangmai": ("pm25", "public/work/air-2569-12.jpg", False),
    "chek-chang-lang-air": ("care", "public/work/lang-air-thammada-002.jpg", False),
    "lang-air-boi-kae-nai": ("care", "public/work/lang-air-thod-lang-009.jpg", False),
    "lang-air-eng-dai-mai": ("care", "public/work/lang-air-thod-lang-046.jpg", False),
    "lang-air-muban-chat-san-chiangmai": ("care", "public/work/lang-air-thammada-001.jpg", False),
    "lang-air-mueang-chiang-mai": ("care", "public/work/air-2569-02.jpg", False),
    "lang-air-ran-ahan-cafe": ("care", "public/work/lang-air-fang-fa-003.jpg", False),
    "lang-air-thammada-vs-premium": ("care", "public/work/lang-air-fang-fa-001.jpg", False),
    "yai-air-tong-ru-arai": ("care", "public/work/yai-air-008.jpg", False),
    "inverter-vs-thammada": ("buy", "public/work/tid-tang-air-003.jpg", False),
    "khamnuan-btu": ("buy", "public/work/tid-tang-air-005.jpg", False),
    "som-rue-sue-mai": ("buy", "public/work/yai-air-009.jpg", False),
    "sue-air-mai-phrom-tid-tang-chiangmai": ("buy", "public/work/tid-tang-air-021.jpg", False),
    "sue-air-online-check-arai": ("buy", "public/work/tid-tang-air-009.jpg", False),
    "chek-chang-lang-khrueang-sak-pha": ("washer", "public/work/lang-thang-sak-pha-fa-bon-005.jpg", True),
    "khop-yang-sak-pha-khuen-ra": ("washer", "public/work/lang-thang-sak-pha-fa-na-001.jpg", True),
    "lang-khrueang-sak-pha-boi-kae-nai": ("washer", "public/work/lang-thang-sak-pha-fa-na-004.jpg", True),
    "lang-khrueang-sak-pha-eng-dai-mai": ("washer", "public/work/lang-thang-sak-pha-fa-bon-006.jpg", True),
    "lang-khrueang-sak-pha-lae-lang-air-combo": ("washer", "public/work/lang-thang-sak-pha-fa-bon-001.jpg", True),
    "lang-khrueang-sak-pha-thueng-ban": ("washer", "public/work/lang-thang-sak-pha-fa-bon-002.jpg", True),
    "lang-thang-sak-pha": ("washer", "public/work/lang-thang-sak-pha-fa-bon-003.jpg", True),
    "sak-pha-fa-na-vs-fa-bon": ("washer", "public/work/lang-thang-sak-pha-fa-na-002.jpg", True),
}

# (slug, badge, line1, line2, sub)
EN_COPY = [
    # --- Aircon problems (6) ---
    ("air-mai-yen-sa-het", "COMMON AC ISSUE", "AC Blowing Warm Air?", "10 Causes to Check First", "500 THB check · Credited to repair"),
    ("air-men-ap-chuea-ra", "MOLD & ODOR ALERT", "Musty or Sour AC Smell?", "Why Sprays Never Fix It", "Wash 500 THB · Full Strip 2,300–2,500"),
    ("air-nam-yot-kae-yang-rai", "FIX BEFORE DAMAGE", "Aircon Dripping Water?", "Drain Blockage & Real Fixes", "30-day drip-free warranty included"),
    ("air-pen-nam-khaeng", "TURN OFF RIGHT AWAY", "Ice on Your AC Coil?", "5 Causes & What to Do Fast", "Wash 500 THB · Free gauge check"),
    ("air-siang-dang", "PREVENT FAILURE", "Grinding or Loud AC?", "6 Causes: Urgent vs Minor", "Send a sound clip on LINE for advice"),
    ("air-tat-boi", "BLINKING ERROR LIGHT", "AC Keeps Cutting Out?", "Read Blink Codes & Checks", "Fast Chiang Mai dispatch within 24h"),

    # --- Prices & costs (6) ---
    ("rakha-lang-air-chiangmai-2569", "2027 PRICE GUIDE", "AC Cleaning Prices", "Compare Rates in Chiang Mai", "Wall 500 THB · 3+ units 450 THB each"),
    ("air-pleung-fai", "CUT ELECTRIC BILLS", "High AC Power Bills?", "Best Temp & Cleaning Impact", "Clean coils cool faster with less power"),
    ("kha-tid-tang-air-ruam-arai", "TRANSPARENT QUOTE", "AC Installation Costs", "What's Included vs Extras", "9k–12k from 3,000 THB · 4m pipe + vacuum"),
    ("nam-ya-r32-r410a-r22", "REFRIGERANT GUIDE", "R32, R410A & R22 Gas", "How They Differ & Fair Rates", "Free pressure check · 25 THB / lb"),
    ("rakha-lang-thang-sak-pha", "WASHER PRICE GUIDE", "Washer Cleaning Costs", "Fair Rates & Full Breakdown", "Top-load 999 THB · Front-load 1,299 THB"),
    ("rakha-som-air", "CHECK BEFORE PAYING", "AC Repair Prices", "Fair Rates by Real Symptom", "500 THB check · 100% credited to repair"),

    # --- PM2.5 (3) ---
    ("pm25-lang-air-chiangmai", "BURNING SEASON", "PM2.5 & AC Cleaning", "Best Timing for Chiang Mai", "Zero travel fee · 7 districts covered"),
    ("pm25-chiangmai-7-amphoe", "7 DISTRICTS GUIDE", "Pre-Smoke AC Checklist", "Book Before Peak Haze Rush", "From 450 THB (3+ units) · 30-day warranty"),
    ("hong-plod-fun-chiangmai", "CLEAN AIR AT HOME", "PM2.5 Dust-Free Room", "DIY Steps vs Pro AC Service", "Clean AC + purifier = safer indoor air"),

    # --- Maintenance & care (8) ---
    ("chek-chang-lang-air", "QUALITY CHECKLIST", "Proper Wash or Rush Job?", "7 Points Every Owner Checks", "Full wash · 30-day drip-free warranty"),
    ("lang-air-boi-kae-nai", "CHIANG MAI CLIMATE", "How Often to Clean AC?", "Why Local Units Clog Faster", "Prevents mold, odors & high power bills"),
    ("lang-air-eng-dai-mai", "DIY SAFETY GUIDE", "Can You Clean AC Yourself?", "5 Safe Jobs vs 4 Risky Ones", "Know what's safe before you spray"),
    ("lang-air-muban-chat-san-chiangmai", "HOUSING ESTATES", "Estate AC Cleaning", "Zero Travel Fee · 6 Districts", "3+ wall units only 450 THB each"),
    ("lang-air-mueang-chiang-mai", "MUEANG CHIANG MAI", "City Condos & Cafés", "All 16 Tambons · Fast Visit", "Juristic coordination · Full drop sheets"),
    ("lang-air-ran-ahan-cafe", "SHOPS & CAFÉS", "Café & Restaurant AC", "Grease Buildup & Wash Cycle", "Off-hours slots · Full VAT invoice ready"),
    ("lang-air-thammada-vs-premium", "WHICH WASH TO PICK?", "Standard vs Strip Wash", "Exact Difference Explained", "Std 500 THB (30d) · Strip 2,300–2,500 (60d)"),
    ("yai-air-tong-ru-arai", "RELOCATION GUIDE", "Moving an Aircon?", "Steps You Must Never Skip", "Full move 3,500 THB · Gas recovery + vacuum"),

    # --- Buying & sizing (5) ---
    ("inverter-vs-thammada", "BUYER COMPARISON", "Inverter vs Fixed-Speed", "Which Saves More Long-Term?", "Real power bills & repair cost breakdown"),
    ("khamnuan-btu", "ROOM SIZING GUIDE", "How to Size AC BTU", "Formula & Chiang Mai Chart", "Right BTU cools fast without overworking"),
    ("som-rue-sue-mai", "HONEST COST MATH", "Repair or Replace AC?", "Decide with Real Numbers", "Honest advice · No pushy upselling"),
    ("sue-air-mai-phrom-tid-tang-chiangmai", "NEW AC + INSTALL", "New AC With Installation", "33 Models + Vacuum Checklist", "Inverter sets from 10,290 THB · 1-yr install"),
    ("sue-air-online-check-arai", "ONLINE BUYER GUIDE", "Buying AC Online?", "6 Things to Check First", "Customer-unit install from 3,000 THB"),

    # --- Washing machines (8) ---
    ("chek-chang-lang-khrueang-sak-pha", "WASHER CARE GUIDE", "Hiring a Washer Cleaner?", "6 Things to Check First", "Full drum strip · Leak test before handover"),
    ("khop-yang-sak-pha-khuen-ra", "FRONT-LOADER ISSUE", "Black Mold on Door Seal?", "What Cleans vs Won't Fade", "Front-load strip 1,299 THB · 30-day warranty"),
    ("lang-khrueang-sak-pha-boi-kae-nai", "FRESH LAUNDRY", "Washer Cleaning Cycle", "Base It on Real Laundry Load", "Top-load 999 THB · Front-load 1,299 THB"),
    ("lang-khrueang-sak-pha-eng-dai-mai", "DIY VS FULL STRIP", "DIY Washer Cleaning?", "What Works vs Drum Removal", "Tub powder vs full outer-drum scrub"),
    ("lang-khrueang-sak-pha-lae-lang-air-combo", "BEST VALUE COMBO", "Washer + AC Combo Deal", "One Visit · Whole Home Fresh", "Top+AC 1,399 THB · Front+AC 1,699 THB"),
    ("lang-khrueang-sak-pha-thueng-ban", "AT-HOME SERVICE", "On-Site Drum Disassembly", "Time Needed & How to Prep", "Full strip in ~3 hrs · No hauling away"),
    ("lang-thang-sak-pha", "MUSTY LAUNDRY FIX", "Clothes Smell After Wash?", "Hidden Slime Outside the Drum", "Why tub cleaner alone never clears buildup"),
    ("sak-pha-fa-na-vs-fa-bon", "FRONT VS TOP LOAD", "Front vs Top-Load Wash", "Steps, Mold Spots & Pricing", "Top 999 THB · Front 1,299 THB · 30d warranty"),
]

ZH_COPY = [
    # --- 空调故障 (6) ---
    ("air-mai-yen-sa-het", "空调常见故障", "空调只出风不制冷？", "叫技师前先查 10 个原因", "检测费 500 铢 · 确认维修全额抵扣"),
    ("air-men-ap-chuea-ra", "警惕空调霉菌", "空调吹出霉味、酸味？", "除味剂治标不治本的原因", "标准清洗 500 铢 · 全拆洗 2,300–2,500 铢"),
    ("air-nam-yot-kae-yang-rai", "尽快处理防损墙", "空调室内机滴水！", "排水管堵塞原因与根治方法", "清洗享 30 天不滴水质保"),
    ("air-pen-nam-khaeng", "请先关机勿硬开", "空调盘管结冰不制冷？", "5 大常见原因与应急处理", "标准清洗 500 铢 · 免费测压不乱加氟"),
    ("air-siang-dang", "预防压缩机损坏", "空调发出异响咔咔声？", "6 种原因：哪些必须立刻修", "LINE 发异响视频 · 技师 Arm 免费评估"),
    ("air-tat-boi", "闪灯报错故障", "空调频繁停机亮红灯？", "常见原因与故障灯自查指南", "清迈 7 县上门 · 24 小时内快速排期"),

    # --- 价格与费用 (6) ---
    ("rakha-lang-air-chiangmai-2569", "2027 最新价目", "清迈空调清洗价格表", "各机型透明参考价对比", "挂机 500 铢 · 3 台及以上 450 铢/台"),
    ("air-pleung-fai", "夏季省电指南", "空调特别费电怎么办？", "最佳温度设定 + 清洗省电实测", "清洗蒸发器后出风更强、耗电更低"),
    ("kha-tid-tang-air-ruam-arai", "装机前看清明细", "清迈空调安装费用", "含哪些配件？哪些另收费？", "9k–12k 3,000 铢起 · 含 4 米管与抽真空"),
    ("nam-ya-r32-r410a-r22", "防坑必读指南", "冷媒 R32 / R410A / R22", "区别在哪？加氟前先看气压表", "免费测压 · R32/R410A 仅 25 铢/磅"),
    ("rakha-lang-thang-sak-pha", "洗桶价格对比", "洗衣机拆桶清洗费用", "多少钱合理？完整步骤清单", "波轮 999 铢起 · 滚筒 1,299 铢起"),
    ("rakha-som-air", "先报价再决定", "清迈空调维修费用", "按故障症状核对合理价位", "上门检测 500 铢 · 同意维修全额抵扣"),

    # --- 雾霾 PM2.5 (3) ---
    ("pm25-lang-air-chiangmai", "应对清迈雾霾季", "防 PM2.5 空调清洗指南", "什么时候清洗最划算最有效？", "清迈 7 县 55 街道免上门交通费"),
    ("pm25-chiangmai-7-amphoe", "清迈 7 县排期", "雾霾季前空调保养清单", "抢在 2–4 月旺季爆单前预约", "3 台起 450 铢/台 · 30 天不滴水质保"),
    ("hong-plod-fun-chiangmai", "清迈居家防尘", "打造 PM2.5 防尘房间", "自己先做哪步 + 技师排查项", "干净空调 + 净化器 = 室内空气更安心"),

    # --- 保养与维护 (8) ---
    ("chek-chang-lang-air", "验收防敷衍", "空调洗全了吗还是走过场？", "屋主必看的 7 个验收关键点", "规范拆洗不敷衍 · 30 天滴水质保"),
    ("lang-air-boi-kae-nai", "清迈气候特点", "空调多久清洗一次？", "为什么清迈家庭需洗得更勤", "有效预防霉菌异味并减少电费支出"),
    ("lang-air-eng-dai-mai", "DIY 安全边界", "空调可以自己清洗吗？", "5 项能自己做 · 4 项容易弄坏", "分清安全操作与专业技师范围"),
    ("lang-air-muban-chat-san-chiangmai", "清迈周边 6 县小区", "住宅小区上门洗空调", "免上门交通费 · 多台更优惠", "3 台及以上挂机仅 450 铢/台"),
    ("lang-air-mueang-chiang-mai", "清迈市区 16 街道", "公寓、商铺与咖啡馆清洗", "协调物业登记 · 全程防尘遮盖", "市区快速上门 · 干湿隔离不弄脏墙面"),
    ("lang-air-ran-ahan-cafe", "餐饮与咖啡店", "餐厅与咖啡馆空调保养", "油烟灰尘积垢快 · 多久洗一次", "可约营业前/打烊后 · 支持开具税票"),
    ("lang-air-thammada-vs-premium", "按需求选方案", "标准洗 500 铢 vs 全拆洗", "步骤差别在哪？我家适合哪种", "标准 500 铢(保30天) · 全拆 2,300–2,500(保60天)"),
    ("yai-air-tong-ru-arai", "移机避坑必看", "清迈空调移机注意事项", "绝不能省的收氟与抽真空步骤", "标准移机 3,500 铢 · 完整收氟+抽真空"),

    # --- 选购与匹配 (5) ---
    ("inverter-vs-thammada", "购机对比指南", "变频空调 vs 定频空调", "长期使用哪种更省电更划算？", "对比电费、维修成本与清迈实测体验"),
    ("khamnuan-btu", "选错匹数更费电", "房间空调 BTU 计算方法", "面积对照表 + 清迈西晒房建议", "匹数选准制冷快 · 压缩机更耐用"),
    ("som-rue-sue-mai", "用真实数字决策", "旧空调该修还是换新？", "先算清投入产出比再花钱", "技师 Arm 如实评估 · 不修不强推"),
    ("sue-air-mai-phrom-tid-tang-chiangmai", "新机含标准安装", "清迈买新变频空调包安装", "33 款现货机型 + 抽真空验收清单", "含装 10,290 铢起 · 安装质保 1 年"),
    ("sue-air-online-check-arai", "网购空调必看", "Shopee / Lazada 买空调？", "下单前必核对的 6 项关键细节", "承接自购机安装 3,000 铢起 · 含抽真空"),

    # --- 洗衣机清洗 (8) ---
    ("chek-chang-lang-khrueang-sak-pha", "选技师防踩坑", "找人清洗洗衣机怎么选？", "预约前必问的 6 个关键问题", "全拆内桶刷洗 · 完工通水试漏验收"),
    ("khop-yang-sak-pha-khuen-ra", "滚筒常见难题", "滚筒门封胶圈长黑霉？", "能洗掉多少 + 哪些已渗色", "滚筒全拆洗 1,299 铢起 · 质保 30 天"),
    ("lang-khrueang-sak-pha-boi-kae-nai", "告别衣物发臭", "洗衣机多久洗一次桶？", "按洗衣频率判断而不是死看月份", "波轮全拆 999 铢 · 滚筒全拆 1,299 铢"),
    ("lang-khrueang-sak-pha-eng-dai-mai", "清洁剂 vs 拆桶", "洗衣机能自己洗干净吗？", "日常保养范围 vs 必须拆桶刷洗", "槽清洁剂够不到的内桶外壁黑垢真相"),
    ("lang-khrueang-sak-pha-lae-lang-air-combo", "超值组合套餐", "洗衣机拆洗 + 空调清洗", "一次上门全搞定 · 组合立省", "波轮+空调 1,399 铢 · 滚筒+空调 1,699 铢"),
    ("lang-khrueang-sak-pha-thueng-ban", "清迈上门服务", "洗衣机上门全拆桶清洗", "需耗时多久？家里要准备什么", "约 3 小时全拆洗净 · 无需搬走机器"),
    ("lang-thang-sak-pha", "洗完衣服有霉味", "衣服越洗越臭有黑渣？", "污垢藏在清洁剂泡不到的外壁", "现场实拍内桶外壁泥垢全拆刷洗"),
    ("sak-pha-fa-na-vs-fa-bon", "滚筒 vs 波轮", "滚筒与波轮拆洗大不同", "步骤难度、藏垢死角与价格对比", "波轮 999 铢 · 滚筒 1,299 铢 · 质保 30 天"),
]


def img_data_uri(path: pathlib.Path) -> str:
    raw = path.read_bytes()
    mime = "image/webp" if path.suffix.lower() == ".webp" else "image/jpeg"
    return f"data:{mime};base64,{base64.b64encode(raw).decode('ascii')}"


def build_html(lang: str, slug: str, badge: str, line1: str, line2: str, sub: str) -> str:
    theme_key, photo_rel, is_washer = META[slug]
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
        h1_size = 54 if len(line1) <= 20 else (47 if len(line1) <= 25 else 42)
        h2_size = 38 if len(line2) <= 26 else (33 if len(line2) <= 32 else 29)
        sub_size = 20 if len(sub) <= 38 else (18 if len(sub) <= 46 else 16)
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
        h1_size = 58 if len(line1) <= 10 else (50 if len(line1) <= 13 else 44)
        h2_size = 38 if len(line2) <= 14 else (33 if len(line2) <= 18 else 29)
        sub_size = 20 if len(sub) <= 22 else (18 if len(sub) <= 27 else 16)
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
    width: 760px;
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
    max-width: 685px;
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


def render_one(task):
    lang, slug, badge, line1, line2, sub = task
    out_dir = ROOT / "public" / f"blog-covers-{lang}"
    with tempfile.TemporaryDirectory() as td:
        html_path = pathlib.Path(td) / f"{lang}-{slug}.html"
        png_path = pathlib.Path(td) / f"{lang}-{slug}.png"
        html_path.write_text(build_html(lang, slug, badge, line1, line2, sub), encoding="utf-8")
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
        if res.returncode != 0 or not png_path.exists():
            raise RuntimeError(f"Chrome failed for {lang}/{slug}: {res.stderr[:300]}")
        out_webp = out_dir / f"{slug}.webp"
        with Image.open(png_path) as im:
            im = im.convert("RGB").resize((1200, 630), Image.Resampling.LANCZOS)
            im.save(out_webp, "WEBP", quality=88, method=6)
        return f"{lang}/{slug}", out_webp.stat().st_size


def main():
    (ROOT / "public" / "blog-covers-en").mkdir(parents=True, exist_ok=True)
    (ROOT / "public" / "blog-covers-zh").mkdir(parents=True, exist_ok=True)

    assert len(EN_COPY) == 36 and len(ZH_COPY) == 36
    assert {x[0] for x in EN_COPY} == set(META.keys())
    assert {x[0] for x in ZH_COPY} == set(META.keys())

    only = set(a for a in sys.argv[1:] if a != "--missing")
    skip_existing = "--missing" in sys.argv[1:]
    tasks = []
    for item in EN_COPY:
        out_p = ROOT / "public" / "blog-covers-en" / f"{item[0]}.webp"
        if skip_existing and out_p.exists() and out_p.stat().st_size > 5000:
            continue
        if not only or item[0] in only or f"en:{item[0]}" in only or "en" in only:
            tasks.append(("en", *item))
    for item in ZH_COPY:
        out_p = ROOT / "public" / "blog-covers-zh" / f"{item[0]}.webp"
        if skip_existing and out_p.exists() and out_p.stat().st_size > 5000:
            continue
        if not only or item[0] in only or f"zh:{item[0]}" in only or "zh" in only:
            tasks.append(("zh", *item))

    print(f"Generating {len(tasks)} international ad-style blog covers...")
    done = 0
    total_bytes = 0
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(render_one, t): t for t in tasks}
        for f in as_completed(futs):
            key, sz = f.result()
            done += 1
            total_bytes += sz
            print(f"[{done}/{len(tasks)}] {key}.webp ({sz // 1024} KB)")
    print(f"DONE: {done} covers, total {total_bytes / 1024:.0f} KB (avg {total_bytes / max(done, 1) / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
