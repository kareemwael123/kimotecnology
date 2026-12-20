// Pure browser catalog & localStorage helpers for static GitHub Pages builds.
// Mirrors the default content from server/catalog.js without server dependencies.
const baseTools = [
  [
    "clips",
    "Kimo Clips",
    "حوّل الفيديو الطويل لريلز، احذف السكوت وضيف عنوانك وشعارك من غير علامة مائية.",
    "video",
  ],
  [
    "images",
    "ضاغط الصور",
    "قلّل حجم الصور وعدّل أبعادها وحوّلها إلى WebP أو JPEG أو PNG.",
    "photo",
  ],
  [
    "qr",
    "صانع QR",
    "حوّل رابط أو نص إلى رمز QR بلون تختاره ونزّله كصورة عالية الجودة.",
    "qr",
  ],
  [
    "words",
    "محرر النصوص",
    "احسب الكلمات ووقت القراءة، ونظّف المسافات والسطور المكررة.",
    "text",
  ],
].map(([slug, title, summary, icon]) => ({
  id: slug,
  slug,
  title,
  summary,
  kind: "tool",
  icon,
  builtin: 1,
  lessons: [],
  paid: 0,
  price: 0,
  subdomain: 1,
  target: "",
}));

export const staticItems = [
  ...baseTools,
  {
    id: "first-reel",
    slug: "first-reel",
    title: "اصنع أول ريل بالموبايل",
    summary: "من فكرة بسيطة لملف جاهز للنشر، بتطبيق عملي داخل Kimo Clips.",
    kind: "course",
    icon: "film",
    builtin: 0,
    paid: 0,
    price: 0,
    subdomain: 1,
    target: "",
    lessons: [
      {
        title: "اختار فكرة قابلة للتصوير",
        body: "اختار نتيجة واحدة يقدر المشاهد يلاحظها. مثلًا لو بتبيع شنطة، ورّيه لابتوب وكشكول وزجاجة مياه داخلها بدل ما تقول إنها واسعة. اكتب سؤال افتتاحي، وحدّد لقطة واحدة تجاوب عليه.\n\nتطبيق عملي\nصوّر لقطة للشنطة وهي فاضية، ولقطة قريبة لكل غرض، ولقطة أخيرة وإنت بتقفلها. سيب ثانية زيادة قبل وبعد كل حركة عشان تسهّل القص.",
      },
      {
        title: "ظبّط الكادر والإضاءة",
        body: "امسح العدسة وثبّت الموبايل بشكل رأسي. خلّي مصدر نور واسع زي الشباك على جنب المنتج، وحط ورقة بيضا على الجانب التاني لو الضل غامق. جرّب لقطة مدتها 5 ثواني وراجع حواف الكادر.\n\nفي Kimo Clips اختار المقاس 9:16. مع الفيديو الأفقي حرّك موضع القص لحد ما المنتج يظهر بالكامل، أو اختار الخلفية الضبابية عشان تحافظ على كل التفاصيل.",
      },
      {
        title: "قصّ الفيديو ونزّل النتيجة",
        body: "افتح Kimo Clips واختار الفيديو من جهازك. اسحب طرفي التحديد لحد أول وآخر حركة. جرّب حذف السكوت واسمع النتيجة، ولو أول كلمة بتتقص قلّل حدّ الصوت باتجاه -50 dB.\n\nاكتب عنوان قصير زي «إيه اللي بيدخل فيها؟» وابعده عن الأطراف. صدّر نسخة 720p وراجعها بصوت ومن غير صوت. لو التفاصيل الصغيرة مهمة، جرّب نسخة 1080p وقارن النتيجتين.",
      },
    ],
  },
  {
    id: "content-plan",
    slug: "content-plan",
    title: "خطة محتوى لمشروعك",
    summary: "حدّد جمهورك وابنِ جدول نشر لأسبوع، وتعلّم تقيس نتيجة كل فكرة.",
    kind: "course",
    icon: "chart",
    builtin: 0,
    paid: 1,
    price: 0,
    subdomain: 1,
    target: "",
    lessons: [
      {
        title: "اسأل العميل قبل اختيار الفكرة",
        body: "اكتب آخر خمسة أسئلة من عملاء محتملين من غير أسمائهم. صنّف كل سؤال حسب هدفه، مقارنة أو استخدام أو قرار شراء. حدّد سؤال متكرر وتخيل عميل عنده دقيقة واحدة للإجابة.\n\nمثال لمحل أدوات قهوة\nالعميل بيسأل «هل محتاج ميزان؟». صوّر كوبين بنفس كمية المياه، واحد بملعقة تقديرية والتاني بوزن محدد. وضّح الفرق والتكلفة. اكتب سؤال مشروعك وإزاي هتوري الإجابة بصريًا.",
      },
      {
        title: "اكتب سيناريو من ثلاث لقطات",
        body: "ابدأ بأوضح نتيجة في ثانيتين، واعرض خطوات قابلة للتكرار في عشر ثواني. في النهاية اطلب فعل واحد مرتبط بالهدف زي حفظ الوصفة. اختبر السيناريو بكتم الصوت، وتأكد إن الصورة والعناوين لوحدها كفاية.\n\nاكتب لكل لقطة وصف الصورة، النص الظاهر، والمدة. اجمع المدد وحدّد جملة ممكن تستغنى عنها.",
      },
      {
        title: "وزّع الأفكار على أسبوع",
        body: "السبت سؤال شائع، الاثنين تجربة منتج، الأربعاء مقارنة بديلين، والجمعة إجابة عن تعليق وصل خلال الأسبوع. جمّع كل اللقطات اللي محتاجة نفس الخلفية في جلسة واحدة.\n\nاعمل جدول بأعمدة لليوم والهدف والفكرة والدعوة للفعل وحالة التصوير. جهّز عنوانين لكل فكرة وراجع إن كل عنوان واضح من غير ما تعتمد على ترند.",
      },
      {
        title: "احسب اللي نجح فعلًا",
        body: "اختار مؤشر مرتبط بهدفك وقارن بعد نفس مدة النشر. لو هدفك الحفظ، اقسم عدد مرات الحفظ على عدد المشاهدات واضرب في 100. فيديو اتشاف 2000 مرة واتحفظ 60 مرة نسبته 3%. فيديو اتشاف 5000 مرة واتحفظ 100 مرة نسبته 2%.\n\nثبّت الفكرة اللي نجحت وغيّر عنصر واحد الأسبوع الجاي، مثلًا لقطة الافتتاح. سجّل النتيجة وكرّر الاختبار قبل اتخاذ قرار دائم.",
      },
    ],
  },
];

const PROGRESS_KEY = "kt_progress";

const progressKey = (uid) => (uid ? PROGRESS_KEY + ":" + uid : PROGRESS_KEY);

function readProgressMap(uid) {
  try {
    const raw = JSON.parse(localStorage.getItem(progressKey(uid)) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

export function getLocalProgress(id, uid) {
  const list = readProgressMap(uid)[id];
  return Array.isArray(list) ? list : [];
}

export function setLocalProgress(id, idx, done, uid) {
  const all = readProgressMap(uid);
  const current = new Set(Array.isArray(all[id]) ? all[id] : []);
  if (done) current.add(idx);
  else current.delete(idx);
  all[id] = [...current].sort((a, b) => a - b);
  try {
    localStorage.setItem(progressKey(uid), JSON.stringify(all));
  } catch {}
  return all[id];
}

export function staticCatalog() {
  return staticItems.map(({ lessons, target, ...summary }) => ({
    ...summary,
    lessonCount: lessons.length,
  }));
}

export function staticItem(slug, uid) {
  const item = staticItems.find((entry) => entry.slug === slug);
  if (!item) {
    const err = new Error("المحتوى غير موجود.");
    err.status = 404;
    throw err;
  }
  return {
    ...item,
    lessonCount: item.lessons.length,
    progress: item.kind === "course" ? getLocalProgress(item.id, uid) : [],
    locked: false,
  };
}
