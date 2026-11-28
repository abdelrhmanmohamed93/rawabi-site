/* =====================================================================
   بيانات موقع روابي الإنشاءات — الملف ده هو اللي تعدّل فيه
   =====================================================================
   قواعد بسيطة:
   • أي نص يكون بين علامتين '...'  — لو النص فيه ' استخدم ’ بدلها.
   • كل سطر في القوائم ينتهي بفاصلة ,
   • ar = العربي ، en = الإنجليزي
   • عشان تخفي حاجة (رقم/حساب) خليها فاضية ''  وهتختفي من الموقع تلقائياً.
   • بعد أي تعديل: احفظ الملف وافتح الموقع واتأكد إن كله شغال.
   ===================================================================== */

const SITE = {

/* ---------- 1) بيانات التواصل ---------- */
  // رقم الواتساب: بالصيغة الدولية من غير + ومن غير مسافات (966 ثم الرقم من غير الصفر)
  whatsapp: '966507965206',
  whatsappShown: '+966 50 796 5206',      // الشكل اللي يظهر للزائر

  // رقم اتصال تاني (اتركه '' لو مش عايزه يظهر)
  phone2: '+966562332629',
  phone2Shown: '+966 56 233 2629',

  email: 'hjmakki208@gmail.com',

  address: { ar: 'جدة — حي الزهراء، شارع حلمي كتبي', en: 'Jeddah — Al-Zahraa, Helmi Kutbi St.' },
  // رابط خرائط جوجل: افتح موقعكم على جوجل ماب ← مشاركة ← نسخ الرابط والصقه هنا
  mapLink: 'https://www.google.com/maps/search/?api=1&query=%D8%AC%D8%AF%D8%A9%20%D8%AD%D9%8A%20%D8%A7%D9%84%D8%B2%D9%87%D8%B1%D8%A7%D8%A1%20%D8%B4%D8%A7%D8%B1%D8%B9%20%D8%AD%D9%84%D9%85%D9%8A%20%D9%83%D8%AA%D8%A8%D9%8A',

  cr: '4031265253',                       // السجل التجاري (يظهر أسفل الموقع)

  // سطر «صُنع بواسطة» الصغير في آخر الموقع (اتركه name: '' لإخفائه)
  credit: {
    name: { ar: 'م. عبدالرحمن صلاح', en: 'Eng. Abdelrahman Salah' },
    whatsapp: '966545541054',          // نفس صيغة رقم الواتساب فوق
    phoneShown: '+966 54 554 1054',
    email: 'abdelrhmanmohamedsalah93@gmail.com',
  },

/* ---------- 2) حسابات التواصل الاجتماعي ----------
   اكتب الرابط كامل. اللي رابطه فاضي '' مش هيظهر.
   handle = الاسم اللي يظهر جنب اسم المنصة. */
  social: [
    { name: 'TikTok',    handle: 'rawaby.construction', url: 'https://www.tiktok.com/@rawaby.construction' },
    { name: 'Instagram', handle: 'Makki_decorated',     url: 'https://www.instagram.com/makki_decorated' },
    { name: 'Snapchat',  handle: 'hm.207',              url: 'https://www.snapchat.com/add/hm.207' },
    { name: 'X',         handle: '',                    url: '' },
    { name: 'Facebook',  handle: '',                    url: '' },
    { name: 'YouTube',   handle: '',                    url: '' },
    { name: 'LinkedIn',  handle: '',                    url: '' },
  ],

/* ---------- 3) أرقام قسم «من نحن» ---------- */
  stats: {
    years: 20,              // سنوات الخبرة (بيظهر جنبه +)
    projectsMakkah: 14,     // عدد المشاريع في مكة
    projectsJeddah: 9,      // عدد المشاريع في جدة  (المجموع بيتحسب لوحده)
    membershipUntil: 2028,  // عضوية الهيئة السعودية للمقاولين سارية حتى
  },

/* ---------- 4) الخدمات ----------
   كل خدمة: عنوان + وصف + صور (أول صورة هي الأساسية، والباقي بيتبدّل لما الماوس يقف عليها).
   لإضافة خدمة: انسخ بلوك كامل من { لحد }, والصقه وعدّل فيه. */
  servicesTitle: { ar: 'ست حِرف، فريق واحد، مسؤولية واحدة.', en: 'Six trades. One team. One point of accountability.' },
  services: [
    { title: { ar: 'المقاولات العامة والإنشاء', en: 'General contracting & construction' },
      desc:  { ar: 'حفر وإحلال وتدعيم أسوار، قواعد خرسانية، أعمال عظم للمباني السكنية والإدارية والتجارية.',
               en: 'Excavation, soil replacement, shoring, concrete footings and shell works for residential, office and commercial buildings.' },
      images: ['img/struct.webp','img/g/steel-047.webp','img/screen.webp','img/g/villa-090.webp','img/hero.webp'] },
    { title: { ar: 'التشطيبات الداخلية', en: 'Interior finishing' },
      desc:  { ar: 'أسقف وإضاءة مخفية، أرضيات وجدران، دهانات وديكورات — تسليم جاهز للسكن.',
               en: 'Ceilings and concealed lighting, floors and walls, paint and décor — handed over ready to live in.' },
      images: ['img/living.webp','img/lounge.webp','img/g/villa-096.webp','img/dining.webp','img/g/villa-093.webp','img/g/villa-094.webp'] },
    { title: { ar: 'الواجهات الحجرية والإضاءة', en: 'Stone façades & lighting' },
      desc:  { ar: 'تكسيات الحجر والترافرتين، الكلادينج، وتصميم إضاءة الواجهات واللاندسكيب.',
               en: 'Stone and travertine cladding, composite cladding, and façade and landscape lighting.' },
      images: ['img/shati.webp','img/front.webp','img/hero.webp','img/top.webp','img/g/villa-000.webp'] },
    { title: { ar: 'الألمنيوم والزجاج السكوريت', en: 'Aluminium & tempered glass' },
      desc:  { ar: 'قطاعات سرايا وسوبر سرايا واستركشر، كرتن وول، شترات، وواجهات وغرف زجاج سكوريت.',
               en: 'Saraya, Super Saraya and Structure profiles, curtain walls, shutters, and tempered-glass façades and rooms.' },
      images: ['img/glass.webp','img/g/alu-043.webp','img/top.webp','img/lounge.webp'] },
    { title: { ar: 'الحدادة والسواتر المعدنية', en: 'Steelwork & metal screens' },
      desc:  { ar: 'هناجر ومستودعات، سواتر ومظلات سيارات وبرجولات، أسقف ساندوتش بنل وشينكو، وأبواب حديد خارجية.',
               en: 'Hangars and warehouses, screens, car shades and pergolas, sandwich-panel and corrugated roofs, and steel gates.' },
      images: ['img/g/steel-055.webp','img/g/steel-057.webp','img/screen2.webp','img/g/steel-066.webp','img/g/steel-053.webp','img/g/doors-019.webp','img/g/steel-005.webp'] },
    { title: { ar: 'النجارة والمشربيات', en: 'Joinery & mashrabiya' },
      desc:  { ar: 'مشربيات تراثية، أبواب وتكسيات خشبية، وتفاصيل تُصنع لكل مشروع على حدة.',
               en: 'Traditional mashrabiya, timber doors and cladding, details made for each project.' },
      images: ['img/mashrabiya.webp','img/g/wood-073.webp','img/g/wood-072.webp','img/g/wood-077.webp','img/g/doors-082.webp','img/g/doors-021.webp'] },
  ],
  // خدمات إضافية (بتظهر كشرائط صغيرة تحت الخدمات)
  moreServices: [
    { ar: 'الترميم والصيانة', en: 'Restoration & maintenance' },
    { ar: 'العزل المائي والحراري', en: 'Waterproofing & insulation' },
    { ar: 'الحدائق واللاندسكيب', en: 'Gardens & landscape' },
    { ar: 'الهناجر والمستودعات', en: 'Hangars & warehouses' },
    { ar: 'تجهيز الفعاليات', en: 'Event build-outs' },
    { ar: 'البنية التحتية وتمديد الكابلات', en: 'Infrastructure & cable laying' },
    { ar: 'التغذية الكهربائية (ضغط عالي)', en: 'High-voltage power feeds' },
    { ar: 'إدارة المعارض والمؤتمرات', en: 'Exhibitions & conferences management' },
    { ar: 'الأرضيات المطبوعة والإيبوكسي', en: 'Stamped concrete & epoxy floors' },
  ],

/* ---------- 5) المشاريع المختارة (الشريط اللي بيتحرك بالعرض) ----------
   img   = مسار الصورة
   tall  = true لو الصورة طولية (ممكن تسيبها false)
   done  = true يظهر عليها شارة «مكتمل»
   name / place / type = اسم المشروع، مكانه، نوع الشغل (place و type ممكن تسيبهم فاضيين) */
  projects: [
    { img: 'img/hero.webp', tall: false, done: true,
      name: { ar: 'فيلا البساتين', en: 'Al-Basateen Villa' },
      place: { ar: 'جدة · حي البساتين', en: 'Jeddah · Al-Basateen' },
      type:  { ar: 'سكني — إنشاء وتشطيب متكامل', en: 'Residential — full build & finish' } },
    { img: 'img/lounge.webp', tall: true, done: false,
      name: { ar: 'فيلا البساتين — الداخل', en: 'Al-Basateen Villa — interior' },
      place: { ar: '', en: '' },
      type:  { ar: 'تشطيبات، أسقف وإضاءة مخفية', en: 'Finishing, ceilings & concealed lighting' } },
    { img: 'img/g/villa-090.webp', tall: false, done: false,
      name: { ar: 'فلل درة العروس', en: 'Durrat Al-Arous Villas' },
      place: { ar: 'جدة · درة العروس', en: 'Jeddah · Durrat Al-Arous' },
      type:  { ar: 'سكني — إنشاء وتشطيب', en: 'Residential — build & finish' } },
    { img: 'img/g/villa-096.webp', tall: true, done: false,
      name: { ar: 'فلل درة العروس — الداخل', en: 'Durrat Al-Arous — interior' },
      place: { ar: '', en: '' },
      type:  { ar: 'تشطيبات داخلية وأثاث', en: 'Interior finishing & furnishing' } },
    { img: 'img/shati.webp', tall: true, done: false,
      name: { ar: 'فيلا الشاطئ', en: 'Al-Shati Villa' },
      place: { ar: 'جدة · حي الشاطئ', en: 'Jeddah · Al-Shati' },
      type:  { ar: 'واجهات، كلادينج، تشطيبات', en: 'Façades, cladding, finishing' } },
    { img: 'img/g/bld-1600.webp', tall: false, done: false,
      name: { ar: 'مبنى المغربي للعيون', en: 'Al-Maghribi Eye building' },
      place: { ar: 'مكة المكرمة', en: 'Makkah' },
      type:  { ar: 'تجاري — إنشاء وواجهات', en: 'Commercial — build & façades' } },
    { img: 'img/g/bld-0510.webp', tall: true, done: false,
      name: { ar: 'مبنى إداري تجاري', en: 'Office & commercial building' },
      place: { ar: 'مكة المكرمة', en: 'Makkah' },
      type:  { ar: 'تجاري — هيكل وإنشاء', en: 'Commercial — structure & build' } },
    { img: 'img/screen2.webp', tall: true, done: false,
      name: { ar: 'ساتر فيلا الروضة', en: 'Al-Rawdah Villa Screen' },
      place: { ar: 'جدة · حي الروضة', en: 'Jeddah · Al-Rawdah' },
      type:  { ar: 'حدادة — تصنيع وتركيب ساتر معدني', en: 'Steelwork — fabricated metal screen' } },
    { img: 'img/cladding.webp', tall: true, done: false,
      name: { ar: 'أبواب الكلادينج', en: 'Cladding doors' },
      place: { ar: '', en: '' },
      type:  { ar: 'فيلا الشاطئ — تفاصيل المدخل', en: 'Al-Shati Villa — entrance details' } },
  ],

/* ---------- 6) سجل الأعمال (القائمة في قسم «من الحفر إلى استديو تلفزيوني») ----------
   كل سطر: الاسم، المكان (ممكن فاضي)، والتصنيف. بالعربي وبالإنجليزي. */
  record: [
    { ar: ['تنفيذ أعمال ضمن مستشفى قوى الأمن', 'مكة المكرمة', 'حكومي'],  en: ['Works at the Security Forces Hospital', 'Makkah', 'Government'] },
    { ar: ['أعمال بنية تحتية — الغرفة التجارية', '', 'بنية تحتية'],  en: ['Infrastructure works — Chamber of Commerce', '', 'Infrastructure'] },
    { ar: ['تمديد كابلات وتغذية كهربائية ضغط عالي', '', 'كهرباء'],  en: ['Cable laying & high-voltage power feeds', '', 'Electrical'] },
    { ar: ['إدارة وتجهيز المعارض والمؤتمرات', '', 'فعاليات'],  en: ['Exhibitions & conferences management', '', 'Events'] },
    { ar: ['مبنى إداري تجاري', 'حي الهجرة · الطريق الدائري الثالث', 'تجاري'],  en: ['Office & commercial building', 'Al-Hijrah · Third Ring Road', 'Commercial'] },
    { ar: ['مبنى إداري تجاري', 'مكة المكرمة', 'إنشاء'],  en: ['Office & commercial building', 'Makkah', 'Construction'] },
    { ar: ['مبنى المغربي للعيون', '', 'تجاري'],  en: ['Al-Maghribi Eye building', '', 'Commercial'] },
    { ar: ['مطعمان على الواجهة البحرية — قواعد خرسانية وهيكل حديدي', 'جدة', 'إنشاء'],  en: ['Two waterfront restaurants — concrete footings & steel frame', 'Jeddah', 'Construction'] },
    { ar: ['صالة استديو للقاءات التلفزيونية لمعالي وزير الحج والعمرة', 'المشاعر المقدسة', 'تشطيبات'],  en: ['TV interview studio hall for the Minister of Hajj & Umrah', 'Holy Sites', 'Finishing'] },
    { ar: ['صيانة طارئة لمقر النقابة العامة للسيارات', 'طريق الجموم · مركز التفويج', 'صيانة'],  en: ['Emergency maintenance, General Car Syndicate HQ', 'Al-Jumum Road · Tafweej Center', 'Maintenance'] },
    { ar: ['تطوير حديقة خاصة بمبنى سكن معالي وزير الحج والعمرة', '', 'لاندسكيب'],  en: ['Private garden for the Minister of Hajj & Umrah\'s residence', '', 'Landscape'] },
    { ar: ['ترميم وتطوير شاليهات الأسطورة', '', 'ترميم'],  en: ['Restoration of Al-Ostoura chalets', '', 'Restoration'] },
    { ar: ['إنشاء وتشطيب 4 فلل سكنية', 'مكة المكرمة', 'سكني'],  en: ['Build & finish of 4 residential villas', 'Makkah', 'Residential'] },
    { ar: ['إنشاء فلتين دوبلكس تجارية', '', 'سكني'],  en: ['Two commercial duplex villas', '', 'Residential'] },
    { ar: ['عمارة شقق تمليك', 'حي النهضة · جدة', 'سكني'],  en: ['Owner-apartment building', 'Al-Nahda · Jeddah', 'Residential'] },
    { ar: ['عمارة سكنية', 'مخطط ولي العهد 5', 'سكني'],  en: ['Residential building', 'Wali Al-Ahd Plan 5', 'Residential'] },
    { ar: ['أعمال العزل لعمارة النهضة', 'حي النهضة', 'عزل'],  en: ['Insulation works, Al-Nahda building', 'Al-Nahda', 'Insulation'] },
    { ar: ['تجهيز مهرجان ماما أفريكا', 'جدة', 'فعاليات'],  en: ['Mama Africa festival build-out', 'Jeddah', 'Events'] },
  ],

/* ---------- 7) أقسام معرض الأعمال ----------
   key = كود القسم بالإنجليزي (حروف صغيرة بدون مسافات) — بتستخدمه في الصور تحت
   tab = اسم الزرار ، tag = الكلمة الصغيرة اللي بتظهر على الصورة */
  galleryTabs: [
    { key: 'villa', tab: { ar: 'فلل وتشطيبات', en: 'Villas & finishing' }, tag: { ar: 'فلل', en: 'Villas' } },
    { key: 'bld', tab: { ar: 'مباني ومشاريع عامة', en: 'Buildings & public works' }, tag: { ar: 'مباني', en: 'Buildings' } },
    { key: 'steel', tab: { ar: 'حدادة ومظلات', en: 'Steel & shades' }, tag: { ar: 'حدادة', en: 'Steel' } },
    { key: 'doors', tab: { ar: 'أبواب', en: 'Doors' }, tag: { ar: 'أبواب', en: 'Doors' } },
    { key: 'floors', tab: { ar: 'أرضيات مطبوعة', en: 'Stamped floors' }, tag: { ar: 'أرضيات', en: 'Floors' } },
    { key: 'wood', tab: { ar: 'نجارة وخزائن', en: 'Joinery' }, tag: { ar: 'نجارة', en: 'Joinery' } },
    { key: 'cafe', tab: { ar: 'مطاعم وكافيهات', en: 'Restaurants & cafés' }, tag: { ar: 'مطاعم', en: 'F&B' } },
  ],

/* ---------- 8) صور معرض الأعمال ----------
   لإضافة صورة: ارفعها في فولدر img/g/ ثم أضف سطر زي ده:
     {f:'villa', src:'img/g/اسم-الصورة.webp', ar:'الوصف بالعربي', en:'English caption'},
   f = كود القسم من القائمة اللي فوق
   big:1 = تظهر الصورة كبيرة (استخدمها لأحلى الصور بس)
   الترتيب هنا = ترتيب الظهور في الموقع. */
  gallery: [
  {f:'villa',big:1,src:'img/hero.webp',ar:'فيلا البساتين — الواجهة ليلاً · جدة',en:'Al-Basateen Villa at night · Jeddah'},
  {f:'villa',src:'img/g/villa-090.webp',ar:'فلل درة العروس — الواجهة ليلاً',en:'Durrat Al-Arous villas at night'},
  {f:'villa',src:'img/lounge.webp',ar:'فيلا البساتين — صالة المعيشة',en:'Al-Basateen Villa — lounge'},
  {f:'villa',src:'img/g/villa-096.webp',ar:'فلل درة العروس — المجلس',en:'Durrat Al-Arous — majlis'},
  {f:'villa',src:'img/front.webp',ar:'فيلا البساتين — الواجهة الأمامية',en:'Al-Basateen Villa — front elevation'},
  {f:'villa',src:'img/g/villa-093.webp',ar:'فلل درة العروس — غرفة النوم',en:'Durrat Al-Arous — bedroom'},
  {f:'villa',src:'img/living.webp',ar:'فيلا البساتين — أسقف وإضاءة مخفية',en:'Al-Basateen Villa — ceilings & concealed lighting'},
  {f:'villa',src:'img/shati.webp',ar:'فيلا الشاطئ — الواجهة',en:'Al-Shati Villa — façade'},
  {f:'villa',src:'img/g/villa-094.webp',ar:'فلل درة العروس — صالة الجلوس',en:'Durrat Al-Arous — living room'},
  {f:'villa',src:'img/dining.webp',ar:'فيلا البساتين — غرفة الطعام',en:'Al-Basateen Villa — dining room'},
  {f:'villa',src:'img/g/villa-000.webp',ar:'فيلا سكنية — إضاءة الواجهة',en:'Residential villa — façade lighting'},
  {f:'villa',src:'img/top.webp',ar:'فيلا البساتين — المدخل من الأعلى',en:'Al-Basateen Villa — entrance from above'},
  {f:'bld',big:1,src:'img/g/bld-1600.webp',ar:'مبنى المغربي للعيون — مكة المكرمة',en:'Al-Maghribi Eye building — Makkah'},
  {f:'bld',src:'img/g/bld-0410.webp',ar:'مبنى المغربي للعيون — الواجهة وقت الغروب',en:'Al-Maghribi Eye building — façade at sunset'},
  {f:'bld',src:'img/g/bld-0411.webp',ar:'مبنى المغربي للعيون — الإضاءة الليلية',en:'Al-Maghribi Eye building — night lighting'},
  {f:'bld',src:'img/g/bld-0400.webp',ar:'مبنى إداري تجاري — حي الهجرة، الطريق الدائري الثالث',en:'Office & commercial building — Al-Hijrah, Third Ring Road'},
  {f:'bld',src:'img/g/bld-0401.webp',ar:'مبنى المغربي للعيون — الواجهة الزجاجية',en:'Al-Maghribi Eye building — glass façade'},
  {f:'bld',src:'img/g/bld-0510.webp',ar:'مبنى إداري تجاري بمكة المكرمة — ليلاً',en:'Office & commercial building, Makkah — at night'},
  {f:'bld',src:'img/g/bld-0501.webp',ar:'مبنى إداري تجاري بمكة المكرمة — أعمال الهيكل',en:'Office & commercial building, Makkah — structure works'},
  {f:'bld',src:'img/g/bld-1300.webp',ar:'صالة استديو اللقاءات التلفزيونية لمعالي وزير الحج — المشاعر المقدسة',en:'TV interview studio hall for the Minister of Hajj — Holy Sites'},
  {f:'bld',src:'img/g/bld-1301.webp',ar:'صالة الاستديو — التشطيبات والأثاث',en:'Studio hall — finishing and furnishing'},
  {f:'bld',src:'img/g/bld-1100.webp',ar:'تطوير حديقة سكن معالي وزير الحج والعمرة',en:'Garden for the Minister of Hajj & Umrah residence'},
  {f:'bld',src:'img/g/bld-1110.webp',ar:'حديقة سكن معالي الوزير — تركيب البرجولة',en:'Minister’s residence garden — pergola installation'},
  {f:'bld',src:'img/g/bld-0611.webp',ar:'ترميم وتطوير شاليهات الأسطورة',en:'Restoration of Al-Ostoura chalets'},
  {f:'bld',src:'img/g/bld-0610.webp',ar:'شاليهات الأسطورة — الإضاءة والجلسات',en:'Al-Ostoura chalets — lighting and seating'},
  {f:'bld',src:'img/g/bld-1210.webp',ar:'مطعمان على الواجهة البحرية — هيكل حديدي',en:'Two waterfront restaurants — steel frame'},
  {f:'bld',src:'img/g/bld-1201.webp',ar:'مطعمان على الواجهة البحرية — قواعد خرسانية',en:'Two waterfront restaurants — concrete footings'},
  {f:'bld',src:'img/g/bld-0711.webp',ar:'صيانة طارئة لمقر النقابة العامة للسيارات — طريق الجموم',en:'Emergency maintenance, General Car Syndicate HQ'},
  {f:'bld',src:'img/g/bld-1000.webp',ar:'تجهيز مهرجان ماما أفريكا — جدة',en:'Mama Africa festival build-out — Jeddah'},
  {f:'bld',src:'img/g/bld-1001.webp',ar:'مهرجان ماما أفريكا — المسرح والواجهات',en:'Mama Africa festival — stage and façades'},
  {f:'bld',src:'img/g/bld-0901.webp',ar:'عمارة شقق تمليك — حي النهضة، جدة',en:'Owner-apartment building — Al-Nahda, Jeddah'},
  {f:'bld',src:'img/g/bld-0902.webp',ar:'عمارة سكنية — مخطط ولي العهد 5',en:'Residential building — Wali Al-Ahd Plan 5'},
  {f:'bld',src:'img/g/bld-1400.webp',ar:'إنشاء 4 فلل سكنية — مكة المكرمة',en:'Four residential villas — Makkah'},
  {f:'bld',src:'img/g/bld-1401.webp',ar:'فلل مكة المكرمة — أعمال العظم',en:'Makkah villas — shell works'},
  {f:'bld',src:'img/g/bld-1500.webp',ar:'فلتا دوبلكس تجارية',en:'Two commercial duplex villas'},
  {f:'steel',big:1,src:'img/g/steel-057.webp',ar:'مظلة حديد بتصميم معاصر',en:'Contemporary steel canopy'},
  {f:'steel',src:'img/g/steel-055.webp',ar:'برجولة حديد بزخارف مفرّغة — أثناء التنفيذ',en:'Laser-cut steel pergola — in fabrication'},
  {f:'steel',src:'img/g/steel-066.webp',ar:'مظلة وسواتر حديد',en:'Steel shade and screens'},
  {f:'steel',src:'img/g/steel-053.webp',ar:'هيكل مظلة حديد — التركيب في الموقع',en:'Steel canopy frame — on-site installation'},
  {f:'steel',src:'img/screen2.webp',ar:'ساتر معدني — فيلا الروضة',en:'Metal screen — Al-Rawdah Villa'},
  {f:'steel',src:'img/g/steel-052.webp',ar:'برجولة حديد على السطح',en:'Rooftop steel pergola'},
  {f:'steel',src:'img/g/steel-067.webp',ar:'مظلة حديد بسقف خشبي',en:'Steel canopy with timber roof'},
  {f:'steel',src:'img/g/steel-063.webp',ar:'برجولة حديد بأعمدة مزدوجة',en:'Steel pergola with twin columns'},
  {f:'steel',src:'img/g/steel-005.webp',ar:'سور حديد بتكسية خشبية',en:'Steel fence with timber-look cladding'},
  {f:'steel',src:'img/g/steel-051.webp',ar:'برجولة حديد بجوانب مفرّغة',en:'Steel pergola with perforated sides'},
  {f:'steel',src:'img/g/steel-056.webp',ar:'درج ومنصة حديد',en:'Steel stair and platform'},
  {f:'steel',src:'img/g/steel-058.webp',ar:'مظلة حديد للجلسات الخارجية',en:'Steel shade for outdoor seating'},
  {f:'steel',src:'img/g/steel-047.webp',ar:'هيكل حديد لملحق علوي',en:'Steel frame for a rooftop annex'},
  {f:'steel',src:'img/screen.webp',ar:'تركيب ساتر معدني — فريق روابي',en:'Installing a metal screen — Rawabi team'},
  {f:'doors',src:'img/g/doors-019.webp',ar:'بوابة حديد مفرّغة بلمسات ذهبية',en:'Laser-cut steel gate with gold accents'},
  {f:'doors',src:'img/g/doors-021.webp',ar:'باب مدخل بتكسية خشبية',en:'Entrance door with timber-look cladding'},
  {f:'doors',src:'img/g/doors-010.webp',ar:'باب حديد مقوّس مفرّغ',en:'Arched laser-cut steel door'},
  {f:'doors',src:'img/cladding.webp',ar:'أبواب كلادينج — فيلا الشاطئ',en:'Cladding doors — Al-Shati Villa'},
  {f:'doors',src:'img/g/doors-015.webp',ar:'بوابة حديد بيضاء وذهبية',en:'White and gold steel gate'},
  {f:'doors',src:'img/g/doors-024.webp',ar:'باب بتكسية حجرية ومقابض مميزة',en:'Stone-textured door with sculpted handles'},
  {f:'doors',src:'img/g/doors-022.webp',ar:'بوابة سور حديد مفرّغة',en:'Laser-cut boundary gate'},
  {f:'doors',src:'img/g/doors-023.webp',ar:'باب مدخل خشبي بإطار أسود',en:'Timber-look entrance door, black frame'},
  {f:'doors',src:'img/g/doors-082.webp',ar:'باب خشبي بنقشة متعاكسة',en:'Herringbone timber door'},
  {f:'doors',src:'img/g/doors-013.webp',ar:'بوابة سيارات حديد مفرّغة',en:'Laser-cut steel driveway gate'},
  {f:'doors',src:'img/g/doors-026.webp',ar:'باب مدخل داكن بمقابض نحاسية',en:'Dark entrance door with brass handles'},
  {f:'floors',src:'img/g/floors-033.webp',ar:'خرسانة مطبوعة — مواقف سيارات',en:'Stamped concrete — car park'},
  {f:'floors',src:'img/g/floors-040.webp',ar:'خرسانة مطبوعة حول نافورة',en:'Stamped concrete around a fountain'},
  {f:'floors',src:'img/g/floors-036.webp',ar:'أرضية مطبوعة حول المسبح',en:'Stamped deck around a pool'},
  {f:'floors',src:'img/g/floors-034.webp',ar:'خرسانة مطبوعة — مدخل عمارة',en:'Stamped concrete — building entrance'},
  {f:'floors',src:'img/g/floors-032.webp',ar:'ممرات خرسانة مطبوعة',en:'Stamped concrete walkways'},
  {f:'floors',src:'img/g/floors-030.webp',ar:'أرضيات إيبوكسي — مواقف',en:'Epoxy flooring — parking'},
  {f:'floors',src:'img/g/floors-029.webp',ar:'خرسانة مطبوعة — ساحة خارجية',en:'Stamped concrete — outdoor yard'},
  {f:'floors',src:'img/g/floors-037.webp',ar:'خرسانة مطبوعة بإضاءة ليلية',en:'Stamped concrete at night'},
  {f:'wood',src:'img/g/wood-073.webp',ar:'دولاب زجاجي بإضاءة مخفية',en:'Glass wardrobe with concealed lighting'},
  {f:'wood',src:'img/mashrabiya.webp',ar:'مشربية خشبية تراثية',en:'Traditional timber mashrabiya'},
  {f:'wood',src:'img/g/wood-072.webp',ar:'مطبخ خشبي كلاسيكي',en:'Classic timber kitchen'},
  {f:'wood',src:'img/g/wood-077.webp',ar:'غرفة ملابس خشبية',en:'Timber walk-in closet'},
  {f:'wood',src:'img/g/wood-079.webp',ar:'دواليب وتجهيز غرفة فندقية',en:'Wardrobes and hotel room fit-out'},
  {f:'wood',src:'img/g/wood-076.webp',ar:'وحدات مطبخ وتخزين',en:'Kitchen and storage units'},
  {f:'wood',src:'img/g/wood-080.webp',ar:'دولاب غرفة نوم',en:'Bedroom wardrobe'},
  {f:'cafe',type:'video',src:'video/rooby-cafe.mp4',poster:'img/g/cafe-poster.webp',ar:'كافيه روبي — قبل وبعد',en:'Rooby café — before & after'},
  {f:'cafe',src:'img/g/cafe-070.webp',ar:'تجهيز واجهة مطعم داخل مول',en:'Restaurant shopfront fit-out in a mall'},
  {f:'cafe',src:'img/g/cafe-071.webp',ar:'فريق روابي أثناء تجهيز كافيه',en:'Rawabi team fitting out a café'},
  {f:'villa',src:'img/glass.webp',ar:'غرفة زجاج سكوريت بإطار ألمنيوم',en:'Tempered-glass room, aluminium frame'},
  {f:'villa',src:'img/g/alu-043.webp',ar:'نوافذ ألمنيوم وتكسية خشبية',en:'Aluminium windows with timber cladding'}
  ],

/* ---------- 9) جهات نفّذنا لها أعمالاً (الشعارات) ----------
   logo = مسار الشعار في img/partners/ (لو مفيش شعار خليه '' وهيظهر الاسم بس)
   ar/en = اسم الجهة ، arS/enS = وصف الشغل */
  partners: [
  {logo:'img/partners/moi.webp',ar:'مستشفى قوى الأمن بمكة المكرمة',arS:'وزارة الداخلية',en:'Security Forces Hospital, Makkah',enS:'Ministry of Interior'},
  {logo:'img/partners/hajj.webp',ar:'وزارة الحج والعمرة',arS:'استديو تلفزيوني وحديقة سكن معالي الوزير',en:'Ministry of Hajj and Umrah',enS:'TV studio and the Minister\'s residence garden'},
  {logo:'img/partners/jeddah-chamber.webp',ar:'الغرفة التجارية بجدة',arS:'أعمال بنية تحتية',en:'Jeddah Chamber of Commerce',enS:'Infrastructure works'},
  {logo:'img/partners/car-syndicate.webp',ar:'النقابة العامة للسيارات',arS:'صيانة طارئة للمقر — طريق الجموم',en:'General Car Syndicate',enS:'Emergency HQ maintenance — Al-Jumum Rd'},
  {logo:'img/partners/magrabi.webp',ar:'المغربي للعيون',arS:'إنشاء مبنى تجاري — مكة المكرمة',en:'Magrabi',enS:'Commercial building — Makkah'},
  {logo:'img/partners/jeddah-season.webp',ar:'موسم جدة',arS:'تجهيز مهرجان ماما أفريكا',en:'Jeddah Season',enS:'Mama Africa festival build-out'}
  ],

};
