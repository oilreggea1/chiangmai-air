import type { IntlArticle } from "@/lib/content-types";

export const article: IntlArticle = {
  slug: "pm25-lang-air-chiangmai",
  title: "Aircon Cleaning for PM2.5 in Chiang Mai: When to Clean",
  h1: "Aircon cleaning for PM2.5 in Chiang Mai: why aircons get dirty so much faster in the smoke haze season",
  description:
    "Chiang Mai's smoke haze season, Feb–Apr, clogs aircon filters much faster. How much PM2.5 an aircon filters, when to clean it, and how to keep dust out.",
  category: "Aircon guides",
  updated: "2026-09-29",
  readMins: 8,
  image: { src: "/work/air-2569-14.jpg", alt: "Two air filters on the floor before washing, covered in a thick grey-black layer of dust" },
  excerpt:
    "The smoke haze months of February to April are when aircons in Chiang Mai work hardest all year. In the jobs I take during that period, coils and filters carry clearly more soot than in other seasons, and the units start losing performance from mid-season.",
  keywords: [
    "aircon cleaning PM2.5 Chiang Mai", "can an aircon filter PM2.5", "dust-free room",
    "smoke haze season aircon", "aircon filter for PM2.5",
  ],
  relatedService: "lang-air",
  relatedPrice: { href: "/en/pricing", label: "View AC cleaning & strip-down prices" },
  relatedCases: ["mueang-samsung-wash-2569-05", "haier-outdoor-coil-wash-2569-05"],
  relatedDistricts: ["mueang-chiang-mai", "san-sai", "san-kamphaeng", "saraphi", "doi-saket", "hang-dong", "mae-on"],
  related: ["lang-air-boi-kae-nai", "air-mai-yen-sa-het", "hong-plod-fun-chiangmai"],
  blocks: [
    {
      type: "p",
      text: "For anyone living in Chiang Mai, the weather from February to April is all too familiar. Visibility drops until you can no longer see Doi Suthep, and the dust readings in the apps stay in the red for weeks at a time. What most people do is close the doors and windows and run the aircon all day, which is the right approach. But there is a technical point that rarely gets mentioned: the aircon you are relying on builds up dirt much faster than usual, and once the coil clogs, its performance drops from mid-season.",
    },
    {
      type: "callout",
      tone: "warn",
      title: "Why this year is worse than usual",
      text: "Chiang Mai University's Climate Change Data Center (CCDC) reported 6,676 hotspots in Chiang Mai province between 1 January and 4 April 2026, up 67% from 3,996 in the same period of 2025. By the end of the season, Chiang Mai province put the total for 1 January to 31 May 2026 at 11,023 hotspots, mostly in forest areas, an increase of 6,314 on the same period of 2025. That means the amount of dust getting into buildings and passing through aircons has risen as well.",
    },

    { type: "h2", text: "Chiang Mai is different, because the dust has nowhere to go" },
    {
      type: "p",
      text: "Chiang Mai sits in a basin surrounded by mountains. In the dry season, a layer of warm air above traps the cooler air near the ground (a temperature inversion), a condition the Thai media call a lid over the city. As a result, smoke from burning in the area and in neighbouring countries cannot rise away, and it circulates in the city for weeks until the first rain arrives.",
    },
    {
      type: "p",
      text: "Compared with Bangkok, where the dust comes mainly from traffic and disperses more easily, the dust in Chiang Mai at this time is more concentrated and lingers longer. For an aircon that constantly draws room air back over the indoor coil, this means the amount of dust passing through the filter each day is clearly higher than in other seasons. In the jobs I take after the smoke haze season, most homes' coils have a clearly visible build-up of soot.",
    },

    { type: "h2", text: "Can a home aircon filter PM2.5?" },
    {
      type: "p",
      text: "The technically accurate answer is that the standard filter that comes with an aircon cannot filter PM2.5. It is designed to catch coarse dust, hair and pet fur to stop the indoor coil clogging, not to filter particles of 2.5 microns. If you have been told that running the aircon automatically keeps you safe from PM2.5, that information is not accurate.",
    },
    {
      type: "p",
      text: "Even so, the aircon plays an indirect role that matters more than many people think, because running it means keeping the doors and windows closed, which cuts off the main way dust gets in from outside. The Department of Disease Control's dust-free room guidance itself lists running a fan or aircon as one of the steps, because it helps circulate the air inside a sealed room.",
    },
    {
      type: "table",
      caption: "How well each type of equipment filters dust",
      head: ["Equipment", "Filters PM2.5?", "Its real role"],
      rows: [
        ["The filter that comes with the aircon", "No", "Catches coarse dust, stops the indoor coil clogging"],
        ["Add-on fine filter", "Partly", "Must be chosen to suit the model, otherwise the aircon has to work harder"],
        ["HEPA air purifier", "Yes", "The main equipment for filtering PM2.5 in the room"],
        ["Sealed room + aircon running", "Indirectly", "Cuts off the way outside dust gets in, which matters most"],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "What works is using all three together",
      text: "Seal the room well, use an aircon with a clean coil so it cools at full efficiency, and put a HEPA air purifier in the bedroom. The three do different jobs, and if any one is missing, the overall result drops straight away.",
    },

    { type: "h2", text: "What happens to your aircon during the smoke haze season" },
    {
      type: "p",
      text: "Although the standard filter does not catch PM2.5, smoke from burning also carries coarse dust, soot and ash, which stick very readily to the filter and the indoor coil fins. As they build up, less air passes through the coil, and the following happens.",
    },
    {
      type: "ul",
      items: [
        "The aircon cools more slowly, until you keep setting the temperature lower to feel as cool as before.",
        "Electricity bills go up, because the compressor has to run longer each cycle.",
        "Soot on the coil becomes a breeding ground for mould once it gets damp, and a musty smell follows.",
        "If it clogs so much that not enough air gets through, ice can form on the coil and then melt and drip.",
      ],
    },
    {
      type: "p",
      text: "The usual standard cleaning interval is every 6 months, which is based on how fast dust builds up under normal use. But for homes in Chiang Mai that go through a full smoke haze season every year, the amount of soot passing over the coil each day is clearly higher than normal, so my assessment is that cleaning should be more frequent than this standard.",
    },

    { type: "h2", text: "An aircon cleaning schedule that fits Chiang Mai's calendar" },
    {
      type: "p",
      text: "Rather than sticking rigidly to every 6 months, I recommend planning your aircon care around Chiang Mai's actual seasons, which works better in practice.",
    },
    {
      type: "table",
      caption: "The aircon care schedule I recommend for homes in Chiang Mai",
      head: ["Period", "What to do", "Why"],
      rows: [
        ["Jan – early Feb", "Thorough clean before the smoke haze season", "Go into the season with a clean coil, while bookings are not yet busy"],
        ["Feb – Apr", "Wash the filters yourself every 2 weeks as manufacturers recommend, and no longer than 4 weeks", "Dust is concentrated and filters clog much faster than usual"],
        ["May – Jun", "Second thorough clean", "Removes the soot built up over the season, before the very humid rainy season"],
        ["Jul – Oct", "Watch for smells and dripping", "High humidity makes mould grow fast; if a musty smell starts, go for a strip-down clean"],
        ["Nov – Dec", "A good time for repairs or installation", "Aircons are used less and bookings are light, so there is no long wait"],
      ],
    },
    {
      type: "callout",
      tone: "info",
      title: "Where customers' planning most often goes wrong",
      text: "Many homes wait until the aircon is no longer cooling well and then call a technician in April, the busiest month of the year for aircon work across Chiang Mai, when at times the wait for a slot can be a week or more. Booking your clean ahead in January is not only about health; it also means you do not have to wait for a slot in the hottest part of the year.",
    },

    { type: "h2", text: "Is a standard clean enough, or do you need a strip-down clean?" },
    {
      type: "p",
      text: "With Chiang Mai's dust, the difference between the two kinds of cleaning matters more than elsewhere, because the place where soot and mould build up most is the blower wheel, the cylindrical part deep inside the unit that spins to move the air. Spraying water through the front of the unit cannot reach the inner grooves of the blower wheel at all.",
    },
    {
      type: "ul",
      items: [
        "If the aircon is already cleaned regularly and has no smell, a standard clean is enough.",
        "If there is a musty or sour smell when you switch it on, mould has reached the blower wheel and you should choose a strip-down clean.",
        "If it has not been cleaned for more than a year, or has just been through a smoke haze season without cleaning, choose a strip-down clean.",
        "If anyone in the home has a dust allergy, or there are small children or elderly people, a strip-down clean is better value in the long run.",
      ],
    },

    { type: "h2", text: "What it takes to make a dust-free room that works" },
    {
      type: "p",
      text: "Cleaning the aircon is only part of the job. If the room still has gaps where dust can get in, it is not enough however clean the aircon is. The rest you can do entirely yourself without calling a technician.",
    },
    {
      type: "steps",
      items: [
        { title: "Choose one room as the main room", detail: "Usually the bedroom, because it is the room where you spend the longest unbroken stretch each day. There is no need to do the whole house." },
        { title: "Seal the gaps around frames and pipe holes", detail: "Use silicone or adhesive tape. The points most often overlooked are the aircon pipe hole through the wall and the gap under the door." },
        { title: "Have the aircon cleaned so the coil is clean", detail: "A clogged coil leaves too little air circulating in the room, and also releases mould spores back into the room you have sealed." },
        { title: "Put the air purifier in the right place", detail: "Place it in the middle of the room or near where you sleep, not against a wall or under furniture, where it cannot draw air from the whole room." },
        { title: "Wipe the floor with a damp cloth instead of sweeping", detail: "Sweeping stirs dust that has settled on the floor back up into the air." },
      ],
    },
    {
      type: "callout",
      tone: "danger",
      title: "Do not stick a fine filter over the original filter yourself",
      text: "Sticking a HEPA or other fine filter over an aircon's original filter is something I often find on jobs, and it is high risk, because home aircons are not designed to push air through that much resistance. The result is weaker airflow, ice forming on the indoor coil, and a motor working so hard it wears out early. If you want better filtration, ask a technician first how much your model can take.",
    },

    { type: "h2", text: "Summary" },
    {
      type: "ul",
      items: [
        "A standard aircon filter cannot filter PM2.5, but the aircon is still needed because it lets you keep the room closed.",
        "Chiang Mai's smoke haze season clogs filters and coils clearly faster than other seasons.",
        "Have a thorough clean before the season, in January, then wash the filters yourself every 2 weeks as manufacturers recommend, and no longer than 4 weeks during the season.",
        "Once a musty smell starts, it needs a strip-down clean, not a spray through the front cover.",
        "A dust-free room needs all three: a sealed room, a clean aircon and an air purifier.",
      ],
    },
    {
      type: "p",
      text: "I cover all 7 service districts in Chiang Mai (Mueang Chiang Mai, San Sai, San Kamphaeng, Saraphi, Doi Saket, Hang Dong, and Mae On) with no extra travel fee.",
    },
    {
      type: "cta",
      text: "If you would like me to assess how clogged the aircon at your home is and which kind of clean to choose before the smoke haze season, tell me the symptoms on LINE or by phone. I will give you a first assessment free of charge, and tell you honestly whether it is due for a clean or does not need one yet.",
    },
    {
      type: "sources",
      items: [
        { title: "Office of Disease Prevention and Control Region 1, Chiang Mai: PM2.5 warning and guidance on preparing the home", publisher: "Department of Disease Control, Ministry of Public Health (Thailand)", url: "https://www.ddc.moph.go.th/odpc1/news.php?deptcode=odpc1&news=49790", note: "Supports the advice on closing off air gaps, wet-wiping floors, running the aircon to circulate air and using an air filter (in Thai)" },
        { title: "What is a HEPA filter?", publisher: "United States Environmental Protection Agency", url: "https://www.epa.gov/indoor-air-quality-iaq/what-hepa-filter", note: "Explains the HEPA standard and how efficiently it traps particles" },
        { title: "Guide to Air Cleaners in the Home", publisher: "United States Environmental Protection Agency", url: "https://www.epa.gov/indoor-air-quality-iaq/guide-air-cleaners-home", note: "Explains choosing by HEPA/CADR, and the limitation that no single type of filter removes every kind of pollutant" },
        { title: "CCDC on Chiang Mai's 2026 smoke season: hotspots up 67%", publisher: "MGR Online, 6 Apr 2026 (in Thai)", url: "https://mgronline.com/greeninnovation/detail/9690000032792", note: "Data from Chiang Mai University's Climate Change Data Center (CCDC): Chiang Mai province, 1 Jan to 4 Apr 2026 = 6,676 hotspots, against 3,996 in the same period of 2025" },
        { title: "Chiang Mai sums up the 2026 fire season: 11,023 hotspots", publisher: "Chiang Mai News, 3 Jun 2026 (in Thai)", url: "https://www.chiangmainews.co.th/news/3944562/", note: "Figures reported to the Chiang Mai provincial forest-fire and PM2.5 committee on 2 Jun 2026: 11,023 hotspots from 1 Jan to 31 May 2026, an increase of 6,314 on the same period of 2025" },
        { title: "The 'lid over the city' is caused by a temperature inversion (in Thai)", publisher: "Thai PBS NOW (23 Jan 2025)", url: "https://www.thaipbs.or.th/now/content/2217", note: "A layer of warm air sits above cooler air near the ground, so dust cannot rise" },
        { title: "Smoke Shrouds Northern Thailand", publisher: "NASA Earth Observatory (23 Apr 2026)", url: "https://science.nasa.gov/earth/earth-observatory/smoke-shrouds-northern-thailand/", note: "Fires in the North increase from February to April, and the mountains create temperature inversions that trap the smoke haze" },
        { title: "Pollution Control Department: diesel vehicles are the main cause of PM2.5 (in Thai)", publisher: "Thai PBS (22 Nov 2020)", url: "https://www.thaipbs.or.th/news/content/298552", note: "PM2.5 in Bangkok comes mainly from diesel exhaust" },
        { title: "Can air purifiers and air conditioners protect against PM 2.5? (in Thai)", publisher: "Center of Safety, Occupational Health and Environment, Chulalongkorn University (13 Feb 2019)", url: "https://www.shecu.chula.ac.th/home/content.asp?Cnt=176", note: "Ordinary air conditioners only reduce dust particles larger than PM2.5" },
        { title: "Beat the heat this year: clean your aircon to cut your electricity bill (in Thai)", publisher: "Electricity Generating Authority of Thailand (11 May 2023)", url: "https://www.egat.co.th/home/20230511-art01/", note: "Cleaning the aircon every 6 months can save up to 10% on electricity" },
        { title: "Climate of Thailand (in Thai)", publisher: "Thai Meteorological Department", url: "https://www.tmd.go.th/info/ภูมิอากาศของประเทศไทย", note: "April is the hottest month of the year" },
        { title: "Using your aircon and remote control efficiently (in Thai)", publisher: "Siam Daikin Sales", url: "https://www.daikin.co.th/th/article/articleDetail/energysaving", note: "Recommends cleaning the filters every 2 weeks" },
        { title: "How to clean the air filter and PM 1.0 filter (in Thai)", publisher: "Samsung Thailand", url: "https://www.samsung.com/th/support/home-appliances/how-to-cleaning-process-of-air-filter-and-pm-1-filter/", note: "Recommends cleaning the air filter every two weeks" },
      ],
    },
  ],
  faqs: [
    {
      q: "When the dust is bad, is running the aircon all the time safer than opening the windows?",
      a: "Yes, it is safer. When outdoor dust readings are high, closing the room and running the aircon cuts off the main way dust gets in. But you need to be sure the aircon is clean, because if mould has built up on the coil, what you get instead of dust is mould spores, which is no better.",
    },
    {
      q: "How often should I clean the aircon during the smoke haze season?",
      a: "I recommend one thorough clean before the season, between January and early February. Then take the filters out and wash them yourself every 2 weeks as manufacturers recommend, and no longer than 4 weeks during the season, which you can do without calling a technician. Then have another thorough clean in May to June to remove the soot built up over the whole season.",
    },
    {
      q: "Can I add a PM2.5 filter to my aircon?",
      a: "You can, but it has to be chosen to suit the model. What I often find on jobs is a fine filter stuck on by the owner, which is only discovered later, once the airflow has dropped so much that ice has formed on the indoor coil and the motor has been overworked. So I recommend having a technician assess first how much extra resistance your unit can take.",
    },
    {
      q: "If my aircon was not cleaned all through the smoke haze season, how can I tell whether it is clogged?",
      a: "Look for three signs: the airflow is weaker than before, you have to set a lower temperature to feel as cool as before, and there is a musty smell just after switching it on. If you notice any one of these, it is due for a clean, and if you notice all three, I recommend a strip-down clean.",
    },
  ],
};
