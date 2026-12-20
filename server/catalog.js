import { insist } from "./auth.js";
export const kinds = ["tool", "course", "site"];
export const icons = [
  "video",
  "qr",
  "photo",
  "text",
  "book",
  "code",
  "globe",
  "brush",
  "bolt",
  "chart",
  "film",
  "layers",
];
export const reserved = [
  "www",
  "mail",
  "smtp",
  "ftp",
  "cdn",
  "api",
  "admin",
  "assets",
  "support",
  "login",
  "auth",
  "clips",
  "qr",
  "images",
  "words",
  "app",
  "status",
  "webmail",
  "ns1",
  "ns2",
  "dev",
  "localhost",
  "static",
  "dashboard",
  "blog",
  "shop",
  "test",
  "mx",
  "store",
  "help",
  "docs",
  "beta",
  "cpanel",
];
const base = [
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
  slug,
  title,
  summary,
  kind: "tool",
  icon,
  builtin: 1,
  lessons: [],
  paid: 0,
}));
export const seed = [
  ...base,
  {
    slug: "first-reel",
    title: "اصنع أول ريل بالموبايل",
    summary: "من فكرة بسيطة لملف جاهز للنشر، بتطبيق عملي داخل Kimo Clips.",
    kind: "course",
    icon: "film",
    paid: 0,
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
    slug: "content-plan",
    title: "خطة محتوى لمشروعك",
    summary: "حدّد جمهورك وابنِ جدول نشر لأسبوع، وتعلّم تقيس نتيجة كل فكرة.",
    kind: "course",
    icon: "chart",
    paid: 1,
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
export function url(value) {
  if (!value) return "";
  let parsed;
  try {
    parsed = new URL(value);
  } catch {}
  insist(
    parsed?.protocol === "https:" &&
      !parsed.username &&
      !parsed.password &&
      parsed.href.length <= 2048,
    400,
    "استخدم رابط HTTPS صحيحًا.",
  );
  return parsed.href;
}
function str(value, max, min = 0) {
  const s = String(value ?? "").trim();
  insist(
    s.length <= max && s.length >= min,
    400,
    "راجع الحقول المطلوبة وأطوال النصوص.",
  );
  return s;
}
export function cleanItem(body) {
  const { kind, icon } = body;
  insist(kinds.includes(kind) && icons.includes(icon));
  const slug = str(body.slug, 48, 2).toLowerCase();
  insist(
    /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) && !reserved.includes(slug),
    400,
    "اسم الرابط محجوز أو غير صالح. استخدم حروف إنجليزية وأرقام وشرطات.",
  );
  const lessons = [];
  if (kind === "course") {
    insist(
      Array.isArray(body.lessons) &&
        body.lessons.length > 0 &&
        body.lessons.length <= 40,
      400,
      "أضف من درس واحد إلى 40 درس.",
    );
    for (const l of body.lessons) {
      const lesson = {
        title: str(l.title, 120, 1),
        body: str(l.body, 8000),
        url: url(l.url),
      };
      insist(lesson.url || lesson.body, 400, "أضف نص أو رابط لكل درس.");
      lessons.push(lesson);
    }
  }
  const target = kind === "course" ? "" : url(body.target);
  insist(kind === "course" || target, 400, "أدخل رابط الموقع أو الأداة.");
  const paid = body.paid ? 1 : 0,
    price = paid ? Number(body.price || 0) : 0;
  insist(
    Number.isSafeInteger(price) && price >= 0 && price <= 1000000,
    400,
    "السعر لازم يكون رقم صحيح بالجنيه.",
  );
  return {
    slug,
    kind,
    title: str(body.title, 75, 2),
    summary: str(body.summary, 220, 5),
    icon,
    paid,
    price,
    lessons,
    target,
    subdomain: body.subdomain ? 1 : 0,
    hidden: body.hidden ? 1 : 0,
  };
}
