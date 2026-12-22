import type { Locale } from "@/lib/i18n";

interface CategoryArabic {
  name: string;
  description: string;
}

const CATEGORY_AR: Record<string, CategoryArabic> = {
  "ramadan-2027": {
    name: "رمضان 2027",
    description: "فوانيس وتمر وبوكسات رمضان جاهزة للإهداء.",
  },
  winter: {
    name: "الشتاء",
    description: "مجات دافئة وكوفيات وبوكسات مريحة لليالي البرد.",
  },
  disney: {
    name: "ديزني",
    description: "هدايا الشخصيات لمحبي ديزني من كل الأعمار.",
  },
  stitch: {
    name: "ستيتش",
    description: "مفضلات ستيتش الناعمة والمرحة.",
  },
  zootopia: {
    name: "زووتوبيا",
    description: "هدايا مستوحاة من جودي ونيك وزووتوبيا.",
  },
  frozen: {
    name: "فروزن",
    description: "تذكارات ثلجية لمحبي فروزن.",
  },
  "thermal-mugs": {
    name: "المجات الحرارية",
    description: "مجات وزجاجات حرارية للمشروبات في أي مكان.",
  },
  "boxes-hampers": {
    name: "البوكسات والسلال",
    description: "بوكسات وسلال مختارة بعناية، مغلفة وجاهزة للإهداء.",
  },
  personalized: {
    name: "هدايا بتفاصيل شخصية",
    description: "أسماء ورسائل وتفاصيل تجعل الهدية شخصية.",
  },
};

const TAG_AR: Record<string, string> = {
  her: "لها",
  him: "له",
  friend: "صديق",
  partner: "الشريك",
  family: "العائلة",
  birthday: "عيد ميلاد",
  graduation: "تخرج",
  anniversary: "ذكرى سنوية",
  "just-because": "بدون مناسبة",
  other: "أخرى",
  cute: "لطيف",
  funny: "مضحك",
  romantic: "رومانسي",
  minimal: "بسيط",
  crazy: "جريء",
  luxury: "فخم",
};

interface ProductCopyOverride {
  name?: string;
  short?: string;
  description?: string;
}

const PRODUCT_EN_OVERRIDES: Record<string, ProductCopyOverride> = {
  "stitch-teddy": {
    short: "Soft blue Stitch plush toy",
    description:
      "A soft blue Stitch plush made for hugs, beds and desks. A cheerful gift for Stitch and Disney fans of every age.",
  },
  "coffee-lovers-set": {
    short: "For someone who can't start the day without coffee.",
  },
};

interface ProductArabic {
  name: string;
  short: string;
  description: string;
}

const PRODUCT_AR: Record<string, ProductArabic> = {
  "birthday-bliss-box": {
    name: "بوكس عيد الميلاد المبهج",
    short: "كل ما يحتاجونه للحظة عيد ميلاد مميزة.",
    description:
      "عيد ميلاد كامل في بوكس واحد: شمعة معطرة، كارت مكتوب بخط اليد، حلوى مفضلة، طقم احتفال صغير، وتذكار صغير سيبقى على رفهم. مغلف بشريطنا وجاهز للإهداء.",
  },
  "cute-little-things": {
    name: "أشياء صغيرة لطيفة",
    short: "أشياء صغيرة تمنح ابتسامة كبيرة.",
    description:
      "بوكس صغير فيه أشياء لطيفة جدًا: مجموعة ستيكرز، دمية صغيرة ناعمة، مشبك شعر، ورسالة منك. دليل أن الهدايا الصغيرة تترك أثرًا كبيرًا.",
  },
  "graduation-starter": {
    name: "بداية التخرج",
    short: "لقد نجحوا. امنحهم ما يقول ذلك.",
    description:
      "لمن ألقى قبعته للتو: دفتر ملاحظات أنيق، قلم فاخر، كارت تهنئة، وإطار تذكاري لصورة التخرج.",
  },
  "memory-box": {
    name: "صندوق الذكريات",
    short: "ذكرياتكم معروضة بشكل يليق بها.",
    description:
      "صندوق خشبي تملؤونه بالصور والتذاكر والملاحظات الصغيرة. نحفر التاريخ المهم على الغطاء ونغلفه بورق حريري وشريط.",
  },
  "couples-box": {
    name: "بوكس الثنائي",
    short: "لهما هما الاثنين.",
    description:
      "مجان متطابقان، بطاقات قائمة أمنيات مشتركة، شمعة للاثنين، ورسالة منك. مصمم للذكريات السنوية والخطوبة وهدايا الصلح.",
  },
  "self-care-sunday": {
    name: "أحد العناية بالنفس",
    short: "مساء كامل من الراحة في بوكس واحد.",
    description:
      "أملاح استحمام، ماسك وجه، وسادة عين ناعمة، شاي أعشاب، ولوح شوكولاتة لذيذ حقًا. مساء كامل للراحة، مغلف.",
  },
  "just-because-mini": {
    name: "بدون مناسبة الصغير",
    short: "أسهل هدية سترسلها على الإطلاق.",
    description:
      "بدون مناسبة وبدون عذر وبدون مشكلة. بوكس صغير فيه رسالة حلوة وسناك وشيء مرح بشكل غير متوقع.",
  },
  "personalized-name-mug": {
    name: "مج بالاسم المخصص",
    short: "اسمهم. مجهم.",
    description:
      "مج سيراميك مطبوع عليه اسمهم بخط الاستوديو المميز، داخل بوكس هدية أنيق. آمن لغسالة الأطباق وآمن للغرور أيضًا.",
  },
  "funny-gift-box": {
    name: "بوكس الهدية المضحكة",
    short: "مساحة مضمونة للضحك بصوت عالٍ.",
    description:
      "بوكس مصمم لجعلهم يضحكون: كارت نكتة، مج طريف، سناك غريب، وبطة مطاطية بموقف. مساحة مضمونة للضحك.",
  },
  "newborn-welcome-hamper": {
    name: "سلة استقبال المولود",
    short: "لأصغر إنسان وللوالدين المتعبين.",
    description:
      "أساسيات قطنية ناعمة، دمية، مجموعة بطاقات للمراحل، وهدية للوالدين الذين يحتاجون قهوة بالتأكيد. أكبر سلة لدينا.",
  },
  "anniversary-keepsake": {
    name: "تذكار الذكرى السنوية",
    short: "الشيء الذي سيحتفظون به للأبد.",
    description:
      "صندوق تذكارات مغلف بالكتان مع كتيب صور، قطعتان محفورتان، ورسالة تكتبها أنت (نرسل لك فكرة للبدء).",
  },
  "coffee-lovers-set": {
    name: "طقم محبي القهوة",
    short: "لمن لا يبدأ يومه من غير قهوة.",
    description:
      "حبوب قهوة مختصة، مطحنة يدوية، فلتر سيراميك، وكوب سفر متين. تحضير ممتاز وإطلالة رائعة على أي مكتب.",
  },
  "desk-goals-bundle": {
    name: "حزمة أهداف المكتب",
    short: "لمن يبدأ شيئًا جديدًا.",
    description:
      "لبد مكتب كتاني، قلم معدني، مجموعة علامات مغناطيسية، ونبتة صغيرة سينسون ريّها على الأرجح.",
  },
  "sweet-tooth-basket": {
    name: "سلة الحلويات",
    short: "سكر، لكن بلمسة مدروسة.",
    description:
      "سلة شوكولاتة لذيذة حقًا، ملبن، بسكويت، ومشروب غازي. بدون حلوى ماكينات البيع.",
  },
  "perfume-pamper-box": {
    name: "بوكس العطور والعناية",
    short: "تبدو غالية لأنها كذلك.",
    description:
      "عطر بحجم السفر، لوشن للجسم، ربطة شعر حريرية، وكريم يدين، داخل بوكس متين بشريط ساتان.",
  },
  "exam-stress-kit": {
    name: "طقم تخفيف توتر الامتحانات",
    short: "لأسبوعين الأخيرين من الترم.",
    description:
      "أقلام تحديد لا تجف، كارت قائمة تشغيل للتركيز، علكة، لعبة ضغط، ورسالة تخبرهم أنهم سينجحون.",
  },
  "she-said-yes-box": {
    name: "بوكس قالت نعم",
    short: "تهانينا مغلفة كما يليق.",
    description:
      "بوكس احتفال مع عصير فوار، مكان لصورة مؤطرة، كونفيتي، شمعة، وكارت للمخطوبين الجدد.",
  },
  "movie-night-kit": {
    name: "طقم ليلة الفيلم",
    short: "ليلة الجمعة، جاهزة.",
    description:
      "بهارات فشار، قناعان للعين، وشاح بطانية، بطاقة هدية للمشاهدة، وشوكولاتة. مساء كامل جاهز.",
  },
  "stitch-teddy": {
    name: "دبدوب ستيتش",
    short: "لعبة ستيتش قطنية زرقاء ناعمة",
    description:
      "دبدوب ستيتش أزرق ناعم مصنوع للأحضان والأسرّة والمكاتب. هدية مبهجة لمحبي ستيتش وديزني من كل الأعمار.",
  },
  "ramadan-2027-lantern-box": {
    name: "بوكس فانوس رمضان",
    short: "هدية رمضانية دافئة، مغلفة وجاهزة.",
    description:
      "بوكس رمضاني جاهز للإهداء فيه فانوس زينة، تمر فاخر، حلويات شرقية، وكارت مكتوب بخط اليد.",
  },
  "ramadan-2027-iftar-hostess-hamper": {
    name: "سلة مضيفة الإفطار الرمضانية",
    short: "شكر مدروس لمائدة الإفطار.",
    description:
      "سلة سخية لمضيفة الإفطار فيها تمر وحلويات وفانوس ومناديل وكارت شكر.",
  },
  "ramadan-2027-kids-lantern-gift": {
    name: "هدية فانوس رمضان للأطفال",
    short: "بهجة رمضانية مصممة للأيدي الصغيرة.",
    description:
      "هدية رمضانية للأطفال مع فانوس LED آمن وستيكرز ومجموعة تلوين ومكافأة صغيرة.",
  },
  "ramadan-2027-dates-sweets-tray": {
    name: "صينية تمر وحلويات رمضان",
    short: "تمر وحلويات بترتيب أنيق.",
    description: "صينية أنيقة من التمر الفاخر والتمر المحشي والحلويات الشرقية، جاهزة للمشاركة.",
  },
  "winter-warmth-box": {
    name: "بوكس دفء الشتاء",
    short: "كل ما تحتاجه لليلة شتاء دافئة.",
    description: "بوكس شتوي مريح فيه وشاح ناعم ومج حراري وشوكولاتة ساخنة وشمعة للدفء.",
  },
  "winter-cozy-scarf-mug-set": {
    name: "طقم وشاح ومج دافئ",
    short: "وشاح ومج حراري للأيام الباردة.",
    description: "وشاح شتوي ناعم مع مج حراري، داخل بوكس مع رسالة بخط اليد.",
  },
  "winter-hot-chocolate-night-kit": {
    name: "طقم ليلة الشوكولاتة الساخنة",
    short: "مساء شتوي هادئ وحلو في بوكس.",
    description: "شوكولاتة ساخنة ومارشملو ومج احتفالي وقائمة أنشطة لليلة دافئة في المنزل.",
  },
  "winter-thermal-flask": {
    name: "ترمس الشتاء الحراري",
    short: "يحفظ الشاي والقهوة ساخنين لساعات.",
    description: "ترمس ستانلس ستيل بالتفريغ يحفظ المشروبات ساخنة لساعات، داخل بوكس هدية شتوي.",
  },
  "disney-princess-charm-set": {
    name: "طقم أساور أميرات ديزني",
    short: "لمسة ديزني لامعة لمعصمها.",
    description: "طقم أساور بتعليقات أميرات ديزني، معروض داخل بوكس هدية.",
  },
  "disney-mickey-night-light": {
    name: "إضاءة ميكي الليلية",
    short: "توهج ودود وقت النوم.",
    description: "إضاءة ليلية ميكي بتوهج ناعم لطاولات السرير وغرف الأطفال.",
  },
  "disney-stitch-plush-backpack": {
    name: "حقيبة ظهر ستيتش القطنية",
    short: "خذ ستيتش معك في كل مكان.",
    description: "حقيبة ظهر ستيتش ناعمة بحواف قطنية وأحزمة قابلة للتعديل، جاهزة للمدرسة أو نهاية الأسبوع.",
  },
  "disney-stitch-mug": {
    name: "مج ستيتش الحراري",
    short: "ستيتش يحفظ مشروبك ساخنًا.",
    description: "مج حراري بتصميم ستيتش يحفظ المشروبات ساخنة في الطريق إلى المدرسة أو العمل.",
  },
  "zootopia-nick-judy-figure-set": {
    name: "طقم مجسمات نيك وجودي",
    short: "نيك وجودي معًا في طقم واحد.",
    description: "طقم مجسمات للاقتناء يضم نيك وايلد وجودي هوبس، داخل بوكس للعرض.",
  },
  "zootopia-judy-plush": {
    name: "دمية جودي هوبس",
    short: "أرنبة شجاعة للأحضان الكبيرة.",
    description: "دمية جودي هوبس ناعمة بتفاصيل تطريز وشريط قبعة شرطة.",
  },
  "zootopia-kids-water-bottle": {
    name: "زجاجة مياه زووتوبيا للأطفال",
    short: "ترطيب زووتوبيا في أي مكان.",
    description: "زجاجة مياه للأطفال مقاومة للتسريب بتصميم زووتوبيا وحلقة حمل سهلة.",
  },
  "frozen-story-box": {
    name: "بوكس حكاية فروزن",
    short: "حكاية ثلجية في بوكس واحد.",
    description: "بوكس هدية بثيم فروزن فيه كتاب قصص وتعليقات ثلجية وكيس شوكولاتة ساخنة وكارت تذكاري.",
  },
  "frozen-snow-queen-plush": {
    name: "دمية ملكة الثلج",
    short: "ملكة ثلج ناعمة لعناق الشتاء.",
    description: "دمية ملكة الثلج ناعمة بعباءة لامعة، جاهزة للأحضان.",
  },
  "frozen-kids-thermal-flask": {
    name: "ترمس فروزن الحراري للأطفال",
    short: "يحفظ المشروبات دافئة في مغامرات الثلج.",
    description: "ترمس ستانلس ستيل للأطفال بتصميم فروزن وغطاء مقاوم للانسكاب.",
  },
  "thermal-mug-midnight": {
    name: "المج الحراري منتصف الليل",
    short: "مج حراري أنيق لكل يوم.",
    description: "مج حراري بلون أزرق منتصف الليل المطفي للقهوة أو الشاي أو السحلب.",
  },
  "thermal-mug-rose-gold": {
    name: "المج الحراري روز جولد",
    short: "مشروب دافئ بلمسة لامعة.",
    description: "مج حراري بلون الذهب الوردي بغطاء محكم، للمشروبات الساخنة في أي مكان.",
  },
  "thermal-mug-ramadan-crescent": {
    name: "مج الهلال الرمضاني",
    short: "تذكار رمضاني للمشروبات الساخنة.",
    description: "مج حراري مزين بالهلال لمشروبات السحور والإفطار.",
  },
  "thermal-mug-custom-name": {
    name: "مج حراري بالاسم المخصص",
    short: "اسمهم على مج يبقى ساخنًا.",
    description: "مج حراري بتفاصيل شخصية مع اسم مطبوع بخط الاستوديو المميز.",
  },
};

export function localizeCategory<T extends { slug: string; name: string; description?: string | null }>(
  locale: Locale,
  category: T,
): T {
  if (locale !== "ar") return category;
  const translated = CATEGORY_AR[category.slug];
  if (!translated) return category;
  return { ...category, name: translated.name, description: translated.description };
}

export function localizeTagName(locale: Locale, slug: string, fallback: string): string {
  if (locale !== "ar") return fallback;
  return TAG_AR[slug] ?? fallback;
}

export function localizeTag<T extends { slug: string; name: string }>(locale: Locale, tag: T): T {
  if (locale !== "ar") return tag;
  const name = TAG_AR[tag.slug];
  return name ? { ...tag, name } : tag;
}

export function localizeProductName(locale: Locale, slug: string, fallback: string): string {
  if (locale !== "ar") return fallback;
  return PRODUCT_AR[slug]?.name ?? fallback;
}

const OPTION_AR: Record<string, string> = {
  "Gift message": "رسالة الهدية",
  "Name to print": "الاسم المراد طباعته",
  "Ribbon colour": "لون الشريط",
};

const OPTION_VALUE_AR: Record<string, string> = {
  Rose: "وردي",
  Ivory: "عاجي",
  Sage: "أخضر مريمي",
  Midnight: "كحلي",
};

function translateMapValue(map: Record<string, string>, value: string, locale: Locale): string {
  if (locale === "ar") return map[value] ?? value;
  const entry = Object.entries(map).find(([, localized]) => localized === value);
  return entry ? entry[0] : value;
}

export function localizePersonalizationEntry(
  locale: Locale,
  key: string,
  value: string,
): [string, string] {
  return [
    translateMapValue(OPTION_AR, key, locale),
    translateMapValue(OPTION_VALUE_AR, value, locale),
  ];
}

interface LocalizableOption {
  name: string;
  values?: { value: string }[];
}

function localizeOptions<T extends LocalizableOption>(locale: Locale, options: T[]): T[] {
  if (locale !== "ar") return options;
  return options.map((option) => ({
    ...option,
    name: OPTION_AR[option.name] ?? option.name,
    values: option.values?.map((value) => ({
      ...value,
      value: OPTION_VALUE_AR[value.value] ?? value.value,
    })),
  }));
}

function applyCopyOverride<
  T extends {
    name: string;
    short_description?: string | null;
    description?: string | null;
  },
>(product: T, override: ProductCopyOverride | undefined): T {
  if (!override) return product;
  const next: Record<string, unknown> = { ...product };
  if (override.name !== undefined) next.name = override.name;
  if (override.short !== undefined && "short_description" in product) {
    next.short_description = override.short;
  }
  if (override.description !== undefined && "description" in product) {
    next.description = override.description;
  }
  return next as T;
}

export function localizeProduct<
  T extends {
    slug: string;
    name: string;
    short_description?: string | null;
    description?: string | null;
    options?: LocalizableOption[];
  },
>(locale: Locale, product: T): T {
  const override = locale === "ar" ? PRODUCT_AR[product.slug] : PRODUCT_EN_OVERRIDES[product.slug];
  if (!override) return product;
  const localized = applyCopyOverride(product, override);
  if (locale === "ar" && product.options) {
    return { ...localized, options: localizeOptions(locale, product.options) };
  }
  return localized;
}

export function localizeProductSummary<
  T extends {
    slug: string;
    name: string;
    short_description?: string | null;
    categories?: { slug: string; name: string }[];
    tags?: { slug: string; name: string }[];
  },
>(locale: Locale, product: T): T {
  const localized = localizeProduct(locale, product);
  if (locale !== "ar") return localized;
  return {
    ...localized,
    categories: product.categories ? product.categories.map((c) => localizeCategory(locale, c)) : product.categories,
    tags: product.tags ? product.tags.map((t) => localizeTag(locale, t)) : product.tags,
  };
}
