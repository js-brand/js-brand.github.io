/* =====================================================================
   J'S — OWNER SETTINGS
   Edit this file only. Anything left as null shows a safe
   "confirmed on WhatsApp" message instead of a made-up value.
   ===================================================================== */
window.JS_CONFIG = {
  brand: {
    name: "J'S",
    descriptor: "THE LITTLE TREAT BRAND",
    tagline: "A LITTLE SOMETHING GOOD.",
    campaign: "LITTLE TREATS. BIG MOODS."
  },
  contact: { whatsappIntl: "201284184425", whatsappDisplay: "01284184425" },
  payment: { method: "InstaPay", instapayAlias: "01284184425" },
  social: {
    instagramHandle: "@js__brand",
    instagramUrl: "https://www.instagram.com/js__brand"   // نفس اللينك اللي في صفحة /links
  },
  /* الموسم — هيرو الكريسماس بيظهر لحد التاريخ ده وبعدين بيختفي لوحده (الموقع بيرجع زي ما كان). null = يفضل ظاهر */
  season: { product: "cinnamon-sushi", until: "2027-01-08T00:00:00+02:00" },
  /* اخبز في البيت — اكتبي المعلومة هنا لما تتأكد. طول ما هي null الموقع بيقول «J'S بتبعتها مع الطلب» */
  bake: {
    sizes: [],                  // مثال: ["رول ميني", "رول كلاسيك"] → بتظهر كاختيارات في الفورم
    minQty: null,               // أقل عدد رولز في الطلب الخاص
    leadDays: null,             // محتاجين كام يوم قبل ميعاد التسليم
    storage: null,              // التخزين: تلاجة/فريزر ولمدة قد إيه
    oven: null,                 // درجة الحرارة والوقت
    proof: null                 // محتاجة تخمّر قبل الفرن ولا لأ
  },
  /* ناس بتشتريهم مع بعض — ضغطة واحدة بتضيف الاتنين. من غير خصم غير لو كتبتيه */
  bundles: [
    { id: "gift", title: "هدية جاهزة", items: ["cinnamon-sushi", "cinnamon-bears"], line: "سوشي للكريسماس… ودببة تضحّكهم." },
    { id: "study", title: "ليلة المذاكرة", items: ["big-mood-box", "cinnamon-bears"], line: "الكلاسيك للشلة، والدب القافش للي عنده امتحان." },
    { id: "night", title: "سهرة الشلة", items: ["squad-box", "cinnamon-sushi"], line: "12 رول للكل… والتشوبستيكس للي بيتخانق." }
  ],
  /* التتبع — حطّي الأرقام لما يبقى عندك حسابات. null = مفيش أي كود تتبع بيتحمّل */
  analytics: { ga4: null, metaPixel: null },
  delivery: {
    city: "Alexandria",
    cityAr: "إسكندرية",
    exceptAr: ["العجمي"],         // مناطق التوصيل مش شامل فيها (من كلامها: "بس ما عدا العجمي")
    fee: null,                  // fee for items that DON'T include delivery. All three boxes already include it.
    areas: [],                  // e.g. ["Smouha", "Sporting"] → turns the area field into a dropdown
    eta: null,                  // بالعامية، مثلاً: "بيوصل في نفس اليوم للطلبات قبل 5 العصر" — بس لو أكيد
    pickup: null                // مثلاً: "ينفع تستلم من ..." — null = مش متاح على الموقع
  },
  launch: {                     // The First Drop — leave null unless real
    deadline: null,             // ISO date, e.g. "2026-12-05T20:00:00+02:00" → shows a countdown
    limitedQuantity: null       // number of boxes in the drop, e.g. 40 → "Only 40 boxes in this drop"
  },
  founder: { name: "Jana Negm", nameAr: "جنى نجم", photo: "assets/photos/founder-jana-negm.webp", bio: null },
  community: { name: "Little Treats with J'S" },   // اسم الكوميونتي اللي بنعمل فيها منشن للزباين   // photo: "assets/images/founder-jana.jpg"; bio: Jana's own words
  /* Product media. Photos in assets/photos/ are J'S brand shots; box images are 3D renders
     until real box photos exist — set the path to replace any of them. */
  photos: {
    hero: "assets/photos/roll-hero.webp",
    rollWide: "assets/photos/roll-wide.webp",
    rollPlate: "assets/photos/roll-plate.webp",
    boxOpen: null,              // e.g. "assets/photos/box-open.webp" — replaces the 3D render
    boxTop: null,
    boxClosed: null,
    shared: null
  },
  occasions: [
    { id: "study", label: "Study night", ar: "ليلة مذاكرة", line: "المذاكرة عايزة سكر… والسكر عايز رول." },
    { id: "girls", label: "Girls' night", ar: "قعدة البنات", line: "القعدة مش هتكمل من غير بوكس." },
    { id: "birthday", label: "Birthday surprise", ar: "مفاجأة عيد ميلاد", line: "مفاجأة على السريع… ومحدش هيتوقعها." },
    { id: "office", label: "Office treat", ar: "تريت للشغل", line: "هات بوكس للمكتب… وهتبقى نجم اليوم." },
    { id: "justbecause", label: "Just because", ar: "من غير سبب", line: "من غير سبب… وده أحلى سبب." }
  ],
  order: { maxQtyPerItem: 10 },
  showSetupNotice: false         // set to false when the details above are filled in
};

/* Products. Add more objects later — the cart, menu and checkout pick them up automatically. */
window.JS_PRODUCTS = [
  /* ================= الجديد =================
     price: null = الموقع بيقول «السعر بيتأكد على الواتساب» ومش بيخترع رقم.
     أول ما تكتبي السعر هنا بيظهر في كل حتة لوحده (الكارت، الصفحة، السلة، رسالة الواتساب). */
  {
    id: "cinnamon-sushi",
    slug: "cinnamon-sushi",
    name: "J'S Cinnamon Sushi",
    nameAr: "سينامون سوشي",
    subtitle: "Christmas Box",
    subtitleAr: "ميني رولز + تشوبستيكس + كوباية أيسينج",
    description: "Mini cinnamon rolls you eat with branded chopsticks and dip in cream cheese icing.",
    descriptionAr: "ميني رولز سينامون بتتاكل بالتشوبستيكس، وبتتغمس في كوباية أيسينج كريم تشيز. شكلها سوشي… وطعمها J'S.",
    tagAr: "إصدار الكريسماس",
    pieces: null,               // عدد الرولز في البوكس — اكتبيه لما يتأكد
    unitLabel: "box",
    price: null,
    deliveryIncluded: false,    // خليها true لو السعر شامل التوصيل
    image: "assets/drops/sushi-open.webp",
    imageAlt: "بوكس سينامون سوشي مفتوح وفيه ميني رولز وتشوبستيكس وأيسينج",
    thumb: "assets/drops/thumb-sushi.webp",
    category: "drops",
    availability: "available",  // "available" | "sold-out" | "coming-soon"
    confirm: true,              // التوفر والسعر بيتأكدوا على الواتساب
    featured: false,
    option: { label: "يتكتب إيه على التاج؟", hint: "مثال: To: Mariam — From: Nour", placeholder: "To / From", key: "التاج" },
    pairs: ["cinnamon-bears", "big-mood-box"],
    gallery: [
      { src: "assets/drops/sushi-lift.webp", ar: "الغمسة", alt: "تشوبستيكس بترفع رول متغطية أيسينج فوق كوباية الدِب", render: true },
      { src: "assets/drops/sushi-open.webp", ar: "البوكس مفتوح", alt: "بوكس سينامون سوشي مفتوح", render: true, contain: true },
      { src: "assets/drops/sushi-closed.webp", ar: "البوكس مقفول بالسليف", alt: "بوكس سينامون سوشي مقفول بسليف الكريسماس", render: true, contain: true },
      { src: "assets/drops/sushi-top.webp", ar: "من فوق", alt: "الرولز والتشوبستيكس والأيسينج من فوق", render: true, contain: true }
    ],
    details: { inside: "ميني رولز سينامون، تشوبستيكس J'S، وكوباية أيسينج كريم تشيز", ingredients: null, allergens: null, size: null }
  },
  {
    id: "cinnamon-bears",
    slug: "cinnamon-bears",
    name: "J'S Cinnamon Bears",
    nameAr: "الدببة",
    subtitle: "4 moods. 1 box.",
    subtitleAr: "رول سينامون… بوش ورجلين",
    description: "Fresh cinnamon rolls with a face and little cocoa feet. Every bear is a mood.",
    descriptionAr: "رول سينامون بوش ورجلين صغيرين. واحد مبسوط، واحد بيدلّع، واحد قافش، وواحد مالوش مود… إنت مين فيهم؟",
    tagAr: "جديد",
    pieces: null,               // عدد الدببة في البوكس (4 أو 6) — اكتبيه لما يتأكد
    unitLabel: "box",
    price: null,
    deliveryIncluded: false,
    image: "assets/drops/bears-real.webp",
    imageAlt: "أربع دببة سينامون من J'S، كل واحد بمود",
    thumb: "assets/drops/thumb-bears.webp",
    category: "drops",
    availability: "available",
    confirm: true,
    featured: false,
    option: { label: "عايز مود معين؟", hint: "اكتب المود وJ'S هتأكد لو متاح.", placeholder: "مثال: كلهم قافشين", key: "مود الدببة" },
    pairs: ["big-mood-box", "cinnamon-sushi"],
    gallery: [
      { src: "assets/drops/bears-real.webp", ar: "الدببة الحقيقية", alt: "صورة حقيقية لأربع دببة سينامون من J'S" },
      { src: "assets/drops/bears-box.webp", ar: "البوكس بالودان", alt: "بوكس الدببة بشباك شفاف وودان", render: true, contain: true },
      { src: "assets/drops/bears-kiss.webp", ar: "اللي بيدلّع", alt: "دب سينامون بيبعت بوسة" },
      { src: "assets/drops/bears-grumpy.webp", ar: "القافش", alt: "دب سينامون قافش" }
    ],
    details: { inside: "رول سينامون على شكل دببة", ingredients: null, allergens: null, size: null }
  },
  {
    id: "bake-at-home",
    slug: "bake-at-home",
    name: "J'S Bake-at-Home",
    nameAr: "اخبزها في بيتك",
    subtitle: "Raw cinnamon rolls · special order",
    subtitleAr: "رول سينامون نَيّة… الفرن عليك",
    description: "Raw, unbaked cinnamon rolls, made to order. You bake them, your kitchen smells like J'S.",
    descriptionAr: "رول سينامون نَيّة بطلب خاص. تدخل الفرن عندك، وتطلع سخنة وقت ما تحب.",
    tagAr: "طلب خاص",
    pieces: null,
    unitLabel: "box",
    price: null,
    deliveryIncluded: false,
    image: "assets/drops/bake-open.webp",
    imageAlt: "بوكس اخبزها في بيتك وفيه رول سينامون نَيّة",
    category: "bake",
    availability: "special-order",   // مش بيدخل السلة — بيروح لفورم الطلب الخاص
    featured: false,
    details: { inside: "رول سينامون نَيّة", ingredients: null, allergens: null, size: null }
  },
  /* البوكسات — 3 أحجام لنفس الرول الكلاسيك. كل الأسعار شاملة التوصيل في إسكندرية ما عدا العجمي. */
  {
    id: "mini-box",
    slug: "mini-mood-box",
    name: "The Mini Mood Box",
    nameAr: "الميني بوكس",
    lid: "THE MINI MOOD BOX",
    subtitle: "3 Classic Cinnamon Rolls",
    subtitleAr: "3 رول سينامون كلاسيك",
    description: "Three Classic Cinnamon Rolls. A small box for a small mood — or just for you.",
    descriptionAr: "3 رول كلاسيك. بوكس صغير لمود صغير… أو ليك لوحدك.",
    tagAr: "لمود صغير",
    pieces: 3,
    unitLabel: "box",
    price: 210,                 // EGP — delivery in Alexandria included
    deliveryIncluded: true,
    image: "assets/photos/roll-hero.webp",
    imageAlt: "The Mini Mood Box with 3 Classic Cinnamon Rolls",
    category: "boxes",
    availability: "available",
    featured: false,
    details: { inside: "3 رول سينامون كلاسيك", ingredients: null, allergens: null, size: null }
  },
  {
    id: "big-mood-box",
    slug: "big-mood-box",
    name: "The Big Mood Box",
    nameAr: "البوكس الكبير",
    lid: "THE BIG MOOD BOX",
    subtitle: "6 Classic Cinnamon Rolls",
    subtitleAr: "6 رول سينامون كلاسيك",
    description: "Six Classic Cinnamon Rolls in one J'S box. Made for sharing, splitting with the group chat — or not sharing at all.",
    descriptionAr: "6 رول كلاسيك في بوكس واحد. للشلة، للبيت، أو ليك لوحدك… مش هنحكم.",
    tagAr: "التوقيع بتاعنا",
    pieces: 6,
    unitLabel: "box",
    price: 350,                 // EGP — delivery in Alexandria included
    deliveryIncluded: true,
    image: "assets/photos/roll-hero.webp",
    imageAlt: "The Big Mood Box open, with 6 Classic Cinnamon Rolls inside",
    category: "boxes",
    availability: "available",  // "available" | "sold-out" | "coming-soon"
    featured: true,
    details: { inside: "6 رول سينامون كلاسيك", ingredients: null, allergens: null, size: null }
  },
  {
    id: "squad-box",
    slug: "squad-box",
    name: "The Squad Box",
    nameAr: "بوكس الشلة",
    lid: "THE SQUAD BOX",
    subtitle: "12 Classic Cinnamon Rolls",
    subtitleAr: "12 رول سينامون كلاسيك",
    description: "Twelve Classic Cinnamon Rolls for the whole group chat. Nobody fights over the last roll.",
    descriptionAr: "12 رول كلاسيك للشلة كلها… ومحدش هيتخانق على آخر رول.",
    tagAr: "للشلة كلها",
    pieces: 12,
    unitLabel: "box",
    price: 600,                 // EGP — delivery in Alexandria included
    deliveryIncluded: true,
    image: "assets/photos/roll-hero.webp",
    imageAlt: "The Squad Box with 12 Classic Cinnamon Rolls",
    category: "boxes",
    availability: "available",
    featured: false,
    details: { inside: "12 رول سينامون كلاسيك", ingredients: null, allergens: null, size: null }
  },
  {
    id: "classic-roll",
    slug: "classic-cinnamon-roll",
    name: "Classic Cinnamon Roll",
    nameAr: "الرول الكلاسيك",
    subtitle: "Single roll",
    subtitleAr: "رول واحدة",
    description: "The roll inside every Big Mood Box: a soft cinnamon swirl finished with icing.",
    descriptionAr: "الرول اللي جوه كل بوكس: سينامون طري ومتغطي أيسينج.",
    pieces: 1,
    unitLabel: "roll",
    price: null,                // set a price and change availability to "available" to sell singles
    deliveryIncluded: false,
    image: "assets/photos/roll-wide.webp",
    imageAlt: "Classic Cinnamon Roll close-up",
    category: "rolls",
    availability: "coming-soon",
    featured: false,
    details: { inside: "رول سينامون كلاسيك واحدة", ingredients: null, allergens: null, size: null }
  }
];

window.JS_CATEGORIES = [
  { id: "drops", name: "New Drops", nameAr: "الجديد", status: "live" },
  { id: "bake", name: "Bake at Home", nameAr: "اخبزها في بيتك", status: "live" },
  { id: "boxes", name: "The Boxes", nameAr: "البوكسات", status: "live" },
  { id: "rolls", name: "The Rolls", nameAr: "الرولز", status: "live" },
  { id: "celebration", name: "Celebration Treats", nameAr: "حاجات الاحتفالات", status: "later", blurb: "For birthdays, wins and everything in between.", ar: "لأعياد الميلاد والنجاحات وكل حاجة بينهم." },
  { id: "more", name: "More Little Treats", nameAr: "تريتس تانية", status: "later", blurb: "New desserts and snacks, when they're ready.", ar: "حلويات جديدة… لما تبقى جاهزة." }
];
