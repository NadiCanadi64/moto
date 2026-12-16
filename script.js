{
/* ============ CONFIGURATION ============ */
const CONFIG = { whatsapp: "212600000000", taux: 0.09 };

/* ============ CATALOGUE ============ */
const PRODUITS = [
  { nom: "City 50", cat: "scooter", art: "scooter", cc: 50, prix: 9900, badge: "promo", ch: 3.5, vmax: 45, res: 4.5, poids: 82, cols: ["#e31b23", "#0b0b0c", "#ffffff"],
    fr: "Le scooter idéal pour la ville : léger, économique et facile à garer.", ar: "السكوتر المثالي للمدينة: خفيف، اقتصادي وسهل الركن." },
  { nom: "Urban 125", cat: "scooter", art: "scooter", cc: 125, prix: 15900, badge: "best", ch: 8.5, vmax: 90, res: 6, poids: 108, cols: ["#0b0b0c", "#e31b23", "#ffffff"],
    fr: "Moteur 4 temps fiable, grand coffre et freins à disque. Le choix préféré des livreurs.", ar: "محرك رباعي الأشواط موثوق، صندوق كبير وفرامل قرصية. الاختيار المفضل لعمال التوصيل." },
  { nom: "Maxi 250", cat: "scooter", art: "scooter", cc: 250, prix: 32900, badge: "new", ch: 18, vmax: 125, res: 12, poids: 165, cols: ["#0b0b0c", "#e31b23"],
    fr: "Maxi-scooter confortable pour la ville et la route : ABS, écran LCD, grand pare-brise.", ar: "سكوتر كبير ومريح للمدينة والطريق: نظام ABS، شاشة رقمية وزجاج أمامي كبير." },
  { nom: "Street 125", cat: "moto", art: "moto", cc: 125, prix: 13900, ch: 10, vmax: 95, res: 12, poids: 112, cols: ["#e31b23", "#0b0b0c"],
    fr: "Moto 125 robuste et économique, très facile d'entretien. Environ 2,5 L / 100 km.", ar: "دراجة 125 متينة واقتصادية وسهلة الصيانة. حوالي 2.5 لتر لكل 100 كم." },
  { nom: "Road 200", cat: "moto", art: "moto", cc: 200, prix: 19900, ch: 15, vmax: 110, res: 14, poids: 130, cols: ["#0b0b0c", "#e31b23"],
    fr: "Polyvalente et solide, à l'aise en ville comme sur nationale.", ar: "متعددة الاستعمالات وصلبة، مريحة في المدينة وعلى الطريق الوطنية." },
  { nom: "Naked 300", cat: "moto", art: "moto", cc: 300, prix: 34900, ch: 27, vmax: 140, res: 14, poids: 152, cols: ["#e31b23", "#0b0b0c", "#ffffff"],
    fr: "Roadster nerveux, bicylindre souple, éclairage full LED et double disque.", ar: "دراجة رودستر قوية بمحرك ثنائي الأسطوانة، إضاءة LED كاملة وقرصين أماميين." },
  { nom: "RS 300", cat: "sport", art: "sport", cc: 300, prix: 39900, ch: 29, vmax: 150, res: 13, poids: 158, cols: ["#e31b23", "#0b0b0c", "#ffffff"],
    fr: "Sportive carénée au look agressif. Injection, ABS double canal, écran TFT.", ar: "دراجة رياضية بتصميم جريء. حقن إلكتروني، ABS مزدوج وشاشة TFT." },
  { nom: "RR 600", cat: "sport", art: "sport", cc: 600, prix: 54900, badge: "new", ch: 58, vmax: 195, res: 16, poids: 198, cols: ["#e31b23", "#0b0b0c", "#ffffff"],
    fr: "Notre sportive phare : 600cc, fourche inversée, étriers radiaux, ABS.", ar: "دراجتنا الرياضية الرائدة: 600 سي سي، شوكة مقلوبة، مكابح شعاعية وABS." },
  { nom: "Naked 600", cat: "moto", art: "moto", cc: 600, prix: 57900, ch: 60, vmax: 190, res: 17, poids: 195, cols: ["#0b0b0c", "#e31b23"],
    fr: "Roadster grosse cylindrée, couple généreux, confortable sur les longs trajets.", ar: "رودستر بسعة كبيرة وعزم قوي، مريحة في الرحلات الطويلة." },
  { nom: "Cross 150", cat: "trail", art: "trail", cc: 150, prix: 17900, ch: 12, vmax: 95, res: 7, poids: 105, cols: ["#e31b23", "#ffffff"],
    fr: "Tout-terrain légère avec suspensions à grand débattement. Idéale pour la piste.", ar: "دراجة خفيفة للطرق الوعرة بنظام تعليق طويل. مثالية للمسالك." },
  { nom: "Trail 250", cat: "trail", art: "trail", cc: 250, prix: 27900, ch: 21, vmax: 120, res: 10, poids: 128, cols: ["#e31b23", "#0b0b0c"],
    fr: "Trail route et piste, robuste pour les routes du Maroc, de l'Atlas au désert.", ar: "دراجة للطريق والمسالك، متينة لطرق المغرب من الأطلس إلى الصحراء." },
  { nom: "Cargo 150", cat: "triporteur", art: "triporteur", cc: 150, prix: 26900, badge: "pro", ch: 10, vmax: 60, res: 10, poids: 260, charge: 500, cols: ["#e31b23", "#0b0b0c"],
    fr: "Triporteur de travail avec benne, 500 kg de charge utile. Idéal pour les commerçants.", ar: "دراجة ثلاثية للعمل بصندوق حمولة 500 كغ. مثالية للتجار." },
  { nom: "Cargo 200 Pro", cat: "triporteur", art: "triporteur", cc: 200, prix: 31900, badge: "pro", ch: 14, vmax: 65, res: 12, poids: 290, charge: 800, cols: ["#0b0b0c", "#e31b23"],
    fr: "Triporteur renforcé, benne basculante et marche arrière. 800 kg de charge utile.", ar: "دراجة ثلاثية معززة بصندوق قلاب ورجوع للخلف. حمولة 800 كغ." },
  { nom: "E-City", cat: "electrique", art: "escooter", cc: 0, prix: 11900, badge: "elec", ch: 2.7, vmax: 50, auto: 70, poids: 78, cols: ["#ffffff", "#e31b23", "#0b0b0c"],
    fr: "Scooter 100 % électrique, batterie lithium amovible, rechargeable à la maison.", ar: "سكوتر كهربائي 100%، بطارية ليثيوم قابلة للنزع وتُشحن في المنزل." },
  { nom: "E-Cargo", cat: "electrique", art: "triporteur", cc: 0, prix: 29900, badge: "elec", ch: 4, vmax: 45, auto: 80, poids: 280, charge: 500, cols: ["#e31b23", "#0b0b0c"],
    fr: "Triporteur électrique silencieux et économique pour les livraisons en ville.", ar: "دراجة ثلاثية كهربائية صامتة واقتصادية للتوصيل داخل المدينة." }
];

/* ============ TEXTES ============ */
const T = {
  fr: {
    cats: { all: "Tout", scooter: "Scooters", moto: "Motos", sport: "Sportives", trail: "Trail & Cross", triporteur: "Triporteurs", electrique: "Électrique" },
    badges: { promo: "Prix choc", best: "Best-seller", new: "Nouveau", pro: "Pro", elec: "Électrique" },
    models: n => `${n} modèle${n > 1 ? "s" : ""}`,
    cur: "DH", cc: "cc", ch: "ch", kmh: "km/h", kg: "kg", L: "L", km: "km", mois: "mois", parMois: "/ mois", elec: "Électrique", ttc: "TTC", garantie: "12 mois",
    rows: ["Catégorie", "Moteur", "Puissance", "Vitesse max", "Réservoir", "Autonomie", "Charge utile", "Poids", "Garantie"],
    charge: "kg de charge", auto: "km d'autonomie", colors: "Couleurs", order: "Commander sur WhatsApp", test: "Réserver un essai", choose: "— Choisir —",
    ticker: ["Scooters", "Motos 125cc", "300cc", "600cc", "Triporteurs", "Trail & Cross", "Électrique", "Pièces détachées"],
    msg: {
      hello: "Bonjour, je souhaite des informations sur vos motos.",
      rr600: "Bonjour, je suis intéressé(e) par la RR 600.",
      order: (p, prix) => `Bonjour, je suis intéressé(e) par le modèle ${p} (${prix}). Est-il disponible ?`,
      test: p => `Bonjour, je voudrais réserver un essai du ${p}.`,
      credit: (prix, a, n) => `Bonjour, je souhaite un financement : moto à ${prix}, apport ${a} %, sur ${n} mois.`,
      form: ["Bonjour, demande de devis :", "Nom", "Téléphone", "Ville", "Modèle", "Message"]
    }
  },
  ar: {
    cats: { all: "الكل", scooter: "سكوترات", moto: "دراجات نارية", sport: "رياضية", trail: "طرق وعرة", triporteur: "ثلاثية العجلات", electrique: "كهربائية" },
    badges: { promo: "سعر مميز", best: "الأكثر مبيعاً", new: "جديد", pro: "مهني", elec: "كهربائي" },
    models: n => `${n} ${n > 2 && n < 11 ? "موديلات" : "موديل"}`,
    cur: "درهم", cc: "سي سي", ch: "حصان", kmh: "كم/س", kg: "كغ", L: "لتر", km: "كم", mois: "شهراً", parMois: "/ شهر", elec: "كهربائي", ttc: "شامل الضرائب", garantie: "12 شهراً",
    rows: ["الفئة", "المحرك", "القوة", "السرعة القصوى", "الخزان", "الاستقلالية", "الحمولة", "الوزن", "الضمان"],
    charge: "كغ حمولة", auto: "كم استقلالية", colors: "الألوان", order: "اطلب عبر واتساب", test: "احجز تجربة", choose: "— اختر —",
    ticker: ["سكوترات", "دراجات 125", "300 سي سي", "600 سي سي", "ثلاثية العجلات", "طرق وعرة", "كهربائية", "قطع الغيار"],
    msg: {
      hello: "السلام عليكم، أريد معلومات عن دراجاتكم.",
      rr600: "السلام عليكم، أنا مهتم بدراجة RR 600.",
      order: (p, prix) => `السلام عليكم، أنا مهتم بموديل ${p} (${prix}). هل هو متوفر؟`,
      test: p => `السلام عليكم، أريد حجز تجربة لدراجة ${p}.`,
      credit: (prix, a, n) => `السلام عليكم، أريد تمويلاً: دراجة بثمن ${prix}، دفعة أولى ${a}%، على ${n} شهراً.`,
      form: ["السلام عليكم، طلب عرض سعر:", "الاسم", "الهاتف", "المدينة", "الموديل", "الرسالة"]
    }
  }
};

/* Textes fixes de la page en arabe (le français est lu dans le HTML) */
const AR = {
  nav1: "الكتالوج", nav2: "الورشة", nav3: "التمويل", nav4: "الخدمات", nav5: "اتصل بنا", wa: "واتساب",
  h_eye: "تُجمَّع في الدار البيضاء · توصيل لكل المغرب",
  h_title: '<span>الطريق</span><span class="accent">بالأحمر</span><span>والأسود.</span>',
  st_bar: "المعرض مفتوح · الإثنين – السبت · 9:00 – 19:00", st_country: "الدار البيضاء · المغرب", scroll: "مرّر",
  g_txt: "ست عائلات، من الدراجة الحضرية الصغيرة إلى الدراجة الثلاثية للعمل. اختر فئة لتصفية الكتالوج.",
  sh_mark: "الموديل الرائد · 01", sh_note: "صورة توضيحية",
  a_quote: "لا شيء يخرج من الورشة دون أن يُجرَّب على الطريق.",
  sv_txt: "الضمان، الصيانة، قطع الغيار والإجراءات: محاور واحد، في ورشتنا بالدار البيضاء.",
  q_eye: "أسئلة شائعة", q_title: "قبل زيارة الورشة", q_txt: "إجابات الأسئلة الأكثر تكراراً. لأي سؤال آخر، راسلنا على واتساب.",
  q1: "هل الدراجات جديدة؟", q1a: "نعم. جميع دراجاتنا جديدة، تُجمَّع في ورشتنا بقطع أصلية ثم تُفحص قبل تسليم المفاتيح.",
  q2: "هل يمكنني تجربة الدراجة قبل الشراء؟", q2a: "نعم، بموعد مسبق في ورشة الدار البيضاء. احجز تجربتك من بطاقة الموديل أو عبر واتساب.",
  q3: "ما الوثائق المطلوبة للتمويل؟", q3a: "عادةً بطاقة التعريف، ما يثبت الدخل وما يثبت السكن. يؤكد لكم شريكنا في القروض القائمة الدقيقة.",
  q4: "هل توصلون خارج الدار البيضاء؟", q4a: "نعم، نشحن إلى المدن الرئيسية في المغرب. المدة والتكلفة حسب الوجهة.",
  ft_h1: "استكشف", ft_h2: "اشترِ", ft_h3: "تجدوننا", ft_l1: "التشكيلة", ft_l2: "أسئلة شائعة", ft_top: "أعلى الصفحة ↑",
  h_lead: "سكوترات، دراجات نارية من 125 إلى 600 سي سي، دراجات الطرق الوعرة والدراجات ثلاثية العجلات. كل دراجة تُجمَّع وتُضبط وتُختبر في ورشتنا قبل تسليمها لكم.",
  h_b1: "تصفح الكتالوج", h_b2: "احسب القسط", s1: "موديل متوفر", s2: "شهراً ضمان", s3v: "48 س", s3: "توصيل في الدار البيضاء", from: "ابتداءً من",
  g_eye: "تشكيلتنا", g_title: "دراجة لكل طريق",
  sh_eye: "الموديل الرائد", sh_txt: "أقوى دراجة رياضية لدينا: محرك 600 سي سي، شوكة مقلوبة، مكابح شعاعية ونظام ABS. مُجمّعة ومضبوطة في الدار البيضاء.",
  u_cc: "سي سي", u_ch: "حصان", u_kmh: "كم/س", u_kg: "كغ", color: "اللون", want: "أريدها",
  c_eye: "الكتالوج", c_title: "اختر دراجتك", c_sub: "الأسعار شاملة الضرائب، مع التجميع والفحص.", c_search: "ابحث عن موديل…",
  o1: "الترتيب: المقترح", o2: "السعر تصاعدياً", o3: "السعر تنازلياً", o4: "السعة", c_empty: "لا يوجد موديل يطابق بحثك.",
  a_eye: "ورشتنا", a_title: "تُجمَّع هنا.<br/>تُفحَص هنا.",
  a_txt: "تصل دراجاتنا من أفضل المصانع الصينية. في ورشتنا بالدار البيضاء، يقوم ميكانيكيونا بتركيبها وضبطها واختبارها واحدة تلو الأخرى. أنت تشتري دراجة مفحوصة، وليس صندوقاً.",
  st1: "اختيار المصنع", st1t: "شراكات مباشرة مع مصنّعين معروفين في الصين وقطع أصلية.",
  st2: "التجميع", st2t: "الإطار، المحرك، الأسلاك الكهربائية والفرامل: كل شيء يركّبه ميكانيكيونا.",
  st3: "فحص من 50 نقطة", st3t: "اختبار المحرك، الفرامل، الإضاءة والشدّ. لا شيء يخرج دون موافقة.",
  st4: "تسليم المفاتيح", st4t: "توصيل أو استلام من الورشة، الأوراق جاهزة، والصيانة الأولى مجانية.",
  f_eye: "التمويل", f_title: "اركب الآن<br/>وادفع بالتقسيط", f_txt: "الدفع على أقساط شهرية مع شركائنا في القروض. الموافقة النهائية تتوقف على دراسة ملفكم.",
  f_c1: "دفعة أولى ابتداءً من 10%", f_c2: "من 6 إلى 36 شهراً", f_c3: "الرد خلال 48 ساعة",
  f_res: "القسط الشهري التقديري", f_l1: "ثمن الدراجة", f_l2: "الدفعة الأولى", f_l3: "المدة",
  f_note: "نسبة تقديرية 9% سنوياً. محاكاة غير ملزمة.", f_btn: "اطلب هذا التمويل",
  sv_eye: "الخدمات", sv_title: "بعد الشراء، نبقى معكم",
  sv1: "ضمان 12 شهراً", sv1t: "المحرك والقطع الرئيسية مضمونة، والإصلاح في ورشتنا.",
  sv2: "الصيانة والإصلاح", sv2t: "تغيير الزيت، المراجعة، الفرامل والكهرباء. لجميع العلامات الصينية.",
  sv3: "قطع الغيار", sv3t: "مخزون دائم: فلاتر، أقراص فرامل، سلاسل وهياكل.",
  sv4: "التوصيل في المغرب", sv4t: "48 ساعة في الدار البيضاء، وشحن إلى الرباط، مراكش، طنجة، أكادير وفاس.",
  sv5: "البطاقة الرمادية", sv5t: "نتكفل بتسجيل دراجتكم عند الطلب.",
  sv6: "أساطيل المهنيين", sv6t: "أسعار خاصة للكميات لعمال التوصيل والتجار والشركات.",
  ct_eye: "اتصل بنا", ct_title: "تعال وجرّبها<br/>في الدار البيضاء", ct_a: "العنوان", ct_av: "المنطقة الصناعية، الدار البيضاء",
  ct_t: "الهاتف", ct_h: "أوقات العمل", ct_hv: "الإثنين – السبت: 9:00 – 19:00",
  fm_t: "طلب عرض سعر", fm_n: "الاسم الكامل", fm_p: "الهاتف", fm_v: "المدينة", fm_m: "الموديل المطلوب", fm_msg: "رسالة",
  fm_b: "تحضير رسالة واتساب", fm_ok: "طلبك جاهز.", fm_open: "افتح واتساب لإرساله",
  ft: "تجميع وبيع الدراجات النارية والسكوترات والدراجات ثلاثية العجلات · الدار البيضاء، المغرب",
  ft_note: "نموذج للعرض: الموديلات والأسعار ومعلومات الاتصال للاستئناس فقط."
};

/* ============ ICÔNES ============ */
const ICONS = {
  factory: '<path d="M3 21V10l6 4V10l6 4V5h6v16z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8M14.7 6.3 13 4.6a4 4 0 0 0-5.6 5.6L3 14.6 9.4 21"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  doc: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',
  fleet: '<path d="M3 21V8l9-5 9 5v13"/><path d="M9 21v-6h6v6M8 11h8"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" stroke="#fff" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[k]}</svg>`;

/* ============ DESSINS DES MOTOS ============ */
const wheel = (x, y, r, rim = "#e31b23") => `
  <circle cx="${x}" cy="${y}" r="${r}" fill="#0b0b0c" stroke="#3a3a40" stroke-width="${r * .28}"/>
  <circle cx="${x}" cy="${y}" r="${r * .62}" fill="none" stroke="${rim}" stroke-width="2"/>
  <g class="spokes">${[0, 60, 120].map(a => `<line x1="${x}" y1="${y - r * .6}" x2="${x}" y2="${y + r * .6}" stroke="#666" stroke-width="2" transform="rotate(${a} ${x} ${y})"/>`).join("")}</g>
  <circle cx="${x}" cy="${y}" r="${r * .18}" fill="#888"/>`;

function art(type, c = "#e31b23") {
  const d = c === "#0b0b0c" ? "#26262b" : c;
  const hi = c === "#ffffff" ? "#e31b23" : "rgba(255,255,255,.35)";
  const sh = "rgba(0,0,0,.28)";
  const S = {
    sport: `${wheel(55, 112, 28)}${wheel(188, 112, 28)}
      <line x1="55" y1="112" x2="118" y2="100" stroke="#222" stroke-width="7" stroke-linecap="round"/>
      <line x1="188" y1="112" x2="170" y2="52" stroke="#a0a0a6" stroke-width="5"/>
      <rect x="98" y="82" width="44" height="28" rx="4" fill="#2c2c30"/>
      <path d="M120 106 L70 96 L62 88" stroke="#85858a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M38 56 L78 60 L92 74 L62 74Z" fill="${d}"/>
      <path d="M62 62 L112 56 L116 70 L90 74Z" fill="#111"/>
      <path d="M108 56 Q130 38 158 48 L152 72 L114 72Z" fill="${d}"/>
      <path d="M152 48 L180 46 L196 72 L178 98 L140 104 L126 76 L150 70Z" fill="${d}"/>
      <path d="M140 104 L178 98 L160 86Z" fill="${sh}"/>
      <path d="M118 52 Q134 42 152 47" stroke="${hi}" stroke-width="2" fill="none"/>
      <path d="M150 74 L188 70" stroke="${hi}" stroke-width="3"/>
      <path d="M166 46 L182 30 L188 46Z" fill="#3b3b40" opacity=".9"/>
      <path d="M186 58 L196 66 L186 68Z" fill="#fff"/>`,
    moto: `${wheel(55, 110, 28)}${wheel(188, 110, 28)}
      <line x1="55" y1="110" x2="115" y2="98" stroke="#222" stroke-width="7" stroke-linecap="round"/>
      <line x1="188" y1="110" x2="168" y2="46" stroke="#a0a0a6" stroke-width="5"/>
      <path d="M90 66 L150 60 L128 100 L100 100Z" fill="none" stroke="#444" stroke-width="4"/>
      <rect x="100" y="78" width="40" height="30" rx="4" fill="#2c2c30"/>
      <path d="M118 104 L75 104" stroke="#85858a" stroke-width="6" stroke-linecap="round"/>
      <path d="M44 62 L72 60 L82 70 L52 70Z" fill="${d}"/>
      <path d="M66 60 L106 56 L110 68 L80 70Z" fill="#111"/>
      <path d="M102 58 Q118 34 152 44 L156 62 L108 70Z" fill="${d}"/>
      <path d="M110 66 L156 60 L152 66Z" fill="${sh}"/>
      <path d="M112 52 Q124 40 146 45" stroke="${hi}" stroke-width="2" fill="none"/>
      <circle cx="176" cy="50" r="9" fill="#eee" stroke="#111" stroke-width="3"/>
      <line x1="158" y1="36" x2="176" y2="30" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>`,
    trail: `${wheel(55, 108, 30)}${wheel(192, 108, 30)}
      <line x1="55" y1="108" x2="118" y2="94" stroke="#222" stroke-width="7" stroke-linecap="round"/>
      <line x1="192" y1="108" x2="168" y2="36" stroke="#d4af37" stroke-width="6"/>
      <rect x="102" y="76" width="36" height="26" rx="4" fill="#2c2c30"/>
      <path d="M115 84 L90 70 L60 66" stroke="#85858a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M30 56 L70 56 L84 64 L40 64Z" fill="${d}"/>
      <path d="M60 52 L130 48 L134 58 L70 60Z" fill="#111"/>
      <path d="M118 50 L150 40 L160 62 L128 76Z" fill="${d}"/>
      <path d="M170 56 Q192 54 212 66 L206 70 Q190 62 172 64Z" fill="${d}"/>
      <rect x="160" y="30" width="16" height="22" rx="3" fill="#fff" transform="rotate(-18 168 41)"/>
      <line x1="150" y1="30" x2="172" y2="24" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>`,
    scooter: `${wheel(58, 118, 21)}${wheel(182, 118, 21)}
      <path d="M28 86 Q32 60 78 62 L122 62 Q126 92 142 94 L162 94 L172 54 L188 46 Q202 72 196 102 L172 108 L130 108 Q98 112 74 106 Q36 104 28 86Z" fill="${d}"/>
      <path d="M130 108 L172 108 L162 94 L142 94Z" fill="#111"/>
      <path d="M40 94 Q70 100 120 96 L122 104 Q80 108 46 102Z" fill="${sh}"/>
      <path d="M40 72 Q60 64 110 66" stroke="${hi}" stroke-width="2" fill="none"/>
      <path d="M56 61 Q86 46 124 56 L122 64 L58 65Z" fill="#111"/>
      <line x1="183" y1="48" x2="176" y2="26" stroke="#26262b" stroke-width="6"/>
      <line x1="164" y1="26" x2="192" y2="23" stroke="#111" stroke-width="4" stroke-linecap="round"/>
      <path d="M190 50 L200 58 L192 64Z" fill="#fff"/>
      <path d="M32 76 L22 78 L24 84 L32 82Z" fill="#ff3b30"/>`,
    escooter: `${wheel(58, 118, 21, "#4fc3ff")}${wheel(182, 118, 21, "#4fc3ff")}
      <path d="M28 86 Q32 60 78 62 L122 62 Q126 92 142 94 L162 94 L172 54 L188 46 Q202 72 196 102 L172 108 L130 108 Q98 112 74 106 Q36 104 28 86Z" fill="${d}"/>
      <path d="M130 108 L172 108 L162 94 L142 94Z" fill="#111"/>
      <path d="M56 61 Q86 46 124 56 L122 64 L58 65Z" fill="#111"/>
      <path d="M86 70 L74 88 L84 88 L78 102 L96 80 L86 80 L92 70Z" fill="${c === "#ffffff" ? "#e31b23" : "#fff"}"/>
      <line x1="183" y1="48" x2="176" y2="26" stroke="#26262b" stroke-width="6"/>
      <line x1="164" y1="26" x2="192" y2="23" stroke="#111" stroke-width="4" stroke-linecap="round"/>
      <path d="M190 50 L200 58 L192 64Z" fill="#7fd6ff"/>`,
    triporteur: `${wheel(84, 116, 18, "#555")}${wheel(66, 120, 20)}${wheel(194, 120, 20)}
      <rect x="18" y="48" width="112" height="56" rx="3" fill="#121214" stroke="${d}" stroke-width="3"/>
      <rect x="18" y="86" width="112" height="8" fill="${d}"/>
      ${[40, 62, 84, 106].map(x => `<line x1="${x}" y1="52" x2="${x}" y2="84" stroke="#2a2a2e" stroke-width="2"/>`).join("")}
      <path d="M130 100 L130 74 L150 70 L168 104Z" fill="#2a2a2e"/>
      <path d="M134 70 Q150 60 168 66 L166 74 L136 76Z" fill="#111"/>
      <path d="M166 104 L176 56 L192 48 Q208 76 204 106 L186 110Z" fill="${d}"/>
      <line x1="186" y1="50" x2="180" y2="26" stroke="#26262b" stroke-width="6"/>
      <line x1="168" y1="27" x2="196" y2="24" stroke="#111" stroke-width="4" stroke-linecap="round"/>
      <path d="M196 54 L206 62 L198 66Z" fill="#fff"/>`
  };
  return `<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${S[type]}</svg>`;
}

/* ============ OUTILS ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
let lang = "fr";
const t = () => T[lang];
const money = n => `⁦${n.toLocaleString("fr-FR").replace(/\s/g, " ")}⁩ ${t().cur}`;
const wa = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ============ LANGUE ============ */
const FR = {};
$$("[data-i18n]").forEach(el => FR[el.dataset.i18n] = el.innerHTML);
$$("[data-i18n-ph]").forEach(el => FR[el.dataset.i18nPh] = el.placeholder);

function setLang(l) {
  lang = l;
  const dict = l === "ar" ? AR : FR;
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(el => { if (dict[el.dataset.i18n] != null) el.innerHTML = dict[el.dataset.i18n]; });
  $$("[data-i18n-ph]").forEach(el => el.placeholder = dict[el.dataset.i18nPh]);
  $$(".lang button").forEach(b => b.classList.toggle("is-on", b.dataset.lang === l));
  try { localStorage.setItem("rm-lang", l); } catch (e) {}
  refresh();
}
$$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

/* ============ RENDU ============ */
let filtre = "all", showColor = "#e31b23";

function refresh() {
  const tx = t();
  $("#ticker").innerHTML = [...tx.ticker, ...tx.ticker].map(s => `<span>${s}</span><i></i>`).join("");
  $$(".js-price").forEach(el => el.textContent = money(+el.dataset.p));
  $("#types").innerHTML = ["scooter", "moto", "sport", "trail", "triporteur", "electrique"].map((k, i) => {
    const p = PRODUITS.find(x => x.cat === k);
    return `<button class="type" data-cat="${k}"><span>0${i + 1}</span><h3>${tx.cats[k]}</h3><small>${tx.models(PRODUITS.filter(x => x.cat === k).length)}</small>
      <div class="type__art">${art(p.art, p.cols[0])}</div></button>`;
  }).join("");
  $("#filters").innerHTML = Object.keys(tx.cats).map(k => `<button class="chip ${k === filtre ? "is-on" : ""}" data-f="${k}">${tx.cats[k]}</button>`).join("");
  $("#form-model").innerHTML = `<option value="">${tx.choose}</option>` + PRODUITS.map(p => `<option>${p.nom} — ${money(p.prix)}</option>`).join("");
  $$(".wa[data-wa]").forEach(a => { if (tx.msg[a.dataset.wa] && typeof tx.msg[a.dataset.wa] === "string") a.href = wa(tx.msg[a.dataset.wa]); });
  render(); calc();
}

function tags(p) {
  const tx = t();
  return [p.cc ? `${p.cc} ${tx.cc}` : tx.elec, `${p.ch} ${tx.ch}`, `${p.vmax} ${tx.kmh}`,
    p.charge ? `${p.charge} ${tx.charge}` : p.auto ? `${p.auto} ${tx.auto}` : null].filter(Boolean);
}

function render() {
  const tx = t(), q = $("#search").value.trim().toLowerCase(), s = $("#sort").value;
  const list = PRODUITS.filter(p => (filtre === "all" || p.cat === filtre) &&
    (!q || `${p.nom} ${p.cc} ${T.fr.cats[p.cat]} ${T.ar.cats[p.cat]}`.toLowerCase().includes(q)));
  if (s === "asc") list.sort((a, b) => a.prix - b.prix);
  if (s === "desc") list.sort((a, b) => b.prix - a.prix);
  if (s === "cc") list.sort((a, b) => b.cc - a.cc);
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" data-i="${PRODUITS.indexOf(p)}" tabindex="0" style="animation-delay:${i * 45}ms">
      <div class="card__img">${p.badge ? `<span class="badge ${p.badge === "new" ? "badge--w" : ""}">${tx.badges[p.badge]}</span>` : ""}${art(p.art, p.cols[0])}</div>
      <div class="card__body">
        <span class="card__cat">${tx.cats[p.cat]}</span>
        <h3>${p.nom}</h3>
        <div class="specs">${tags(p).map(x => `<span>${x}</span>`).join("")}</div>
        <div class="card__foot"><span class="price">${money(p.prix)}</span><span class="go">${icon("arrow")}</span></div>
      </div>
    </article>`).join("");
  $("#empty").hidden = list.length > 0;
}

/* Filtres */
$("#filters").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  filtre = b.dataset.f;
  $$(".chip").forEach(c => c.classList.toggle("is-on", c === b));
  render();
});
$("#types").addEventListener("click", e => {
  const b = e.target.closest(".type"); if (!b) return;
  filtre = b.dataset.cat;
  $$(".chip").forEach(c => c.classList.toggle("is-on", c.dataset.f === filtre));
  render();
  $("#catalogue").scrollIntoView({ behavior: "smooth" });
});
$("#search").addEventListener("input", render);
$("#sort").addEventListener("change", render);

/* ============ FICHE PRODUIT ============ */
const modal = $("#modal");
function openP(i) {
  const p = PRODUITS[i], tx = t(), r = tx.rows;
  const rows = [[r[0], tx.cats[p.cat]], [r[1], p.cc ? `${p.cc} ${tx.cc}` : tx.elec], [r[2], `${p.ch} ${tx.ch}`], [r[3], `${p.vmax} ${tx.kmh}`],
    p.res ? [r[4], `${p.res} ${tx.L}`] : null, p.auto ? [r[5], `${p.auto} ${tx.km}`] : null, p.charge ? [r[6], `${p.charge} ${tx.kg}`] : null,
    [r[7], `${p.poids} ${tx.kg}`], [r[8], tx.garantie]].filter(Boolean);
  $("#modal-body").innerHTML = `
    <div class="modal__img" id="m-art">${art(p.art, p.cols[0])}</div>
    <div class="modal__info">
      <span class="card__cat">${tx.cats[p.cat]}</span>
      <h3>${p.nom}</h3>
      <span class="price">${money(p.prix)} <small class="muted" style="font-size:.8rem">${tx.ttc}</small></span>
      <p>${p[lang]}</p>
      <div class="dots">${tx.colors} : ${p.cols.map(c => `<button style="background:${c}" data-c="${c}" aria-label="${c}"></button>`).join("")}</div>
      <table class="spec-table">${rows.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join("")}</table>
      <a class="btn btn--red btn--block" target="_blank" rel="noopener" href="${wa(tx.msg.order(p.nom, money(p.prix)))}">${tx.order}</a>
      <a class="btn btn--dark btn--block" target="_blank" rel="noopener" href="${wa(tx.msg.test(p.nom))}">${tx.test}</a>
    </div>`;
  $$(".dots button", modal).forEach(b => b.addEventListener("click", () => $("#m-art").innerHTML = art(p.art, b.dataset.c)));
  modal.showModal();
}
$("#grid").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openP(+c.dataset.i); });
$("#grid").addEventListener("keydown", e => { const c = e.target.closest(".card"); if (c && e.key === "Enter") openP(+c.dataset.i); });
$("#modal-x").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* ============ SHOWROOM ============ */
const showBike = $("#show-bike");
showBike.innerHTML = art("sport", showColor);
$("#swatches").addEventListener("click", e => {
  const b = e.target.closest("button[data-c]"); if (!b) return;
  $$("#swatches button").forEach(x => x.classList.toggle("is-on", x === b));
  showBike.style.opacity = 0;
  setTimeout(() => { showBike.innerHTML = art("sport", b.dataset.c); showBike.style.opacity = 1; }, 200);
});

/* ============ CRÉDIT ============ */
function calc() {
  const tx = t(), prix = +$("#c-price").value, a = +$("#c-down").value, n = +$("#c-months").value;
  const cap = prix * (1 - a / 100), r = CONFIG.taux / 12;
  const m = cap * r / (1 - Math.pow(1 + r, -n));
  $("#o-price").textContent = money(prix);
  $("#o-down").textContent = `${a} % · ${money(Math.round(prix * a / 100))}`;
  $("#o-months").textContent = `${n} ${tx.mois}`;
  $("#c-res").textContent = `${money(Math.round(m))} ${tx.parMois}`;
  $("[data-wa=credit]").href = wa(tx.msg.credit(money(prix), a, n));
}
$$("#calc input").forEach(i => i.addEventListener("input", calc));

/* ============ FORMULAIRE ============ */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), L = t().msg.form;
  const msg = [L[0], `${L[1]} : ${f.get("nom")}`, `${L[2]} : ${f.get("tel")}`,
    f.get("ville") && `${L[3]} : ${f.get("ville")}`, f.get("modele") && `${L[4]} : ${f.get("modele")}`,
    f.get("msg") && `${L[5]} : ${f.get("msg")}`].filter(Boolean).join("\n");
  $("#form-link").href = wa(msg);
  $("#form-ok").hidden = false;
});

/* ============ CARTE ============ */
$("#map").innerHTML = `<svg viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="300" fill="#101014"/>
  <path d="M0 0 H600 V40 Q520 70 450 60 Q380 50 320 85 Q250 125 170 110 Q90 95 0 140Z" fill="#0a1a24"/>
  <path d="M0 140 Q90 95 170 110 Q250 125 320 85 Q380 50 450 60 Q520 70 600 40" fill="none" stroke="#1e3a4a" stroke-width="2"/>
  <g stroke="#222228" stroke-width="2">${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 55}" y1="300" x2="${i * 55 + 60}" y2="70"/>`).join("")}
  ${Array.from({ length: 6 }, (_, i) => `<line x1="0" y1="${150 + i * 28}" x2="600" y2="${120 + i * 30}"/>`).join("")}</g>
  <path d="M40 280 Q200 200 300 190 Q420 180 590 120" fill="none" stroke="#3a3a42" stroke-width="7"/>
  <path d="M120 300 Q250 220 330 120" fill="none" stroke="#3a3a42" stroke-width="5"/>
  <text x="40" y="70" fill="#4a7a92" font-size="16" font-family="Inter, sans-serif">Océan Atlantique · المحيط الأطلسي</text>
  <circle cx="330" cy="190" r="34" fill="rgba(225,6,0,.15)"/><circle cx="330" cy="190" r="18" fill="rgba(225,6,0,.3)"/>
  <path d="M330 196 C315 178 312 168 312 162 a18 18 0 0 1 36 0 c0 6 -3 16 -18 34Z" fill="#e31b23" stroke="#fff" stroke-width="2"/>
  <circle cx="330" cy="162" r="6" fill="#fff"/>
  <rect x="352" y="140" width="150" height="40" rx="8" fill="#08080a" stroke="#e31b23"/>
  <text x="427" y="166" text-anchor="middle" fill="#fff" font-size="17" font-family="Oswald, sans-serif" font-weight="600">ROUGE MOTO</text>
  <text x="560" y="285" text-anchor="end" fill="#6a6a72" font-size="15" font-family="Inter, sans-serif">Casablanca · الدار البيضاء</text>
</svg>`;

/* ============ DIVERS ============ */
$$("[data-art]").forEach(el => el.innerHTML = art(el.dataset.art, el.dataset.color));
$$("[data-ico]").forEach(el => el.innerHTML = icon(el.dataset.ico));
$("#burger").addEventListener("click", () => $("#nav").classList.toggle("is-open"));
$$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("is-open")));
const header = $("#header");
const onScroll = () => header.classList.toggle("is-solid", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

let saved = "fr";
try { saved = localStorage.getItem("rm-lang") || "fr"; } catch (e) {}
setLang(saved);
}
