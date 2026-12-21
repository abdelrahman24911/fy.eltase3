import type { Metadata } from "next";
import { BRAND, FREE_DELIVERY_THRESHOLD, GOVERNORATES } from "./constants";
import { localePath, type Locale } from "./i18n";
import { formatEGP } from "./utils";

export const LEGAL_SLUGS = [
  "faq",
  "shipping",
  "returns",
  "contact",
  "privacy",
  "terms",
] as const;

export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export function isLegalSlug(value: string): value is LegalSlug {
  return (LEGAL_SLUGS as readonly string[]).includes(value);
}

export type LegalBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; headers: [string, string]; rows: { label: string; value: string }[] };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  helpTitle: string;
  helpText: string;
}

interface LegalCopy {
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

const p = (text: string): LegalBlock => ({ kind: "paragraph", text });
const list = (items: string[]): LegalBlock => ({ kind: "list", items });

const EN_HELP = {
  helpTitle: "Still need a hand?",
  helpText: "Message us on WhatsApp and a person will help you sort it out.",
};

const AR_HELP = {
  helpTitle: "محتاج مساعدة كمان؟",
  helpText: "راسلنا على واتساب وهيساعدك شخص حقيقي في ترتيب كل حاجة.",
};

const EN: Record<LegalSlug, LegalCopy> = {
  faq: {
    metaTitle: "FAQ",
    description:
      "Answers about ordering, personalised gifts, delivery across Egypt, payment, tracking and returns at FL Tase3.",
    eyebrow: "Help",
    title: "Frequently asked questions",
    intro: "The short answers to what people usually ask us before ordering.",
    sections: [
      {
        heading: "Ordering & personalisation",
        blocks: [
          p("Add your gifts to the cart and check out as a guest, or create an account if you would like to keep your order history in one place. An account is optional."),
          p("Personalisation fields such as names, printed text or gift messages are printed exactly as you type them. Please check spelling and wording before placing your order — we do not rewrite personalised text unless you ask us to on WhatsApp before production starts."),
        ],
      },
      {
        heading: "Delivery",
        blocks: [
          p("We deliver to all 27 governorates in Egypt. Orders in Cairo and Giza placed before 4pm can be delivered the same day; other governorates usually arrive within 1–3 working days. Orders placed after the cut-off, on a holiday or during a busy gifting season are processed on the next working day."),
          p(`Delivery fees depend on the governorate and start at ${formatEGP(60)}. Delivery is free when your order subtotal is ${formatEGP(FREE_DELIVERY_THRESHOLD)} or more. The exact fee is shown at checkout once you choose your governorate.`),
        ],
      },
      {
        heading: "Payment",
        blocks: [
          p("Cash on delivery is available across Egypt: you pay the delivery team when your gift arrives."),
          p("If you choose card payment, we send a secure payment link after you place the order. Card orders are prepared and dispatched once the payment is confirmed."),
        ],
      },
      {
        heading: "Tracking your order",
        blocks: [
          p("Use the Track order page with your order number and the phone number used at checkout. You can also find your latest order in your account if you checked out with an account."),
        ],
      },
      {
        heading: "Returns & damaged gifts",
        blocks: [
          p("Unopened, unused gifts in their original packaging can be returned within 7 days of delivery. Personalised items can only be returned if they arrive damaged or different from what you ordered."),
          p("If something arrives damaged, message us on WhatsApp with your order number and a photo and we will arrange a replacement or refund."),
        ],
      },
      {
        heading: "Bulk & corporate gifting",
        blocks: [
          p("For bulk orders, team gifts or a larger budget, message us on WhatsApp with the quantity, budget per gift and the date you need them. We will confirm what is possible and prepare a quote."),
        ],
      },
    ],
  },

  shipping: {
    metaTitle: "Shipping & delivery",
    description:
      "Delivery times, governorate fees and free-delivery threshold for FL Tase3 gift orders across Egypt.",
    eyebrow: "Help",
    title: "Shipping & delivery",
    intro: "Hand-wrapped gifts delivered to all 27 governorates in Egypt, with clear fees before you pay.",
    sections: [
      {
        heading: "Dispatch and delivery times",
        blocks: [
          list([
            "Cairo & Giza: same-day delivery for orders placed before 4pm, subject to order confirmation.",
            "All other governorates: usually 1–3 working days after dispatch.",
            "Orders placed after the daily cut-off, on holidays or during peak seasons are processed the next working day.",
            "Personalised items are prepared before dispatch. If an item will cause a delay, we will tell you on WhatsApp.",
          ]),
        ],
      },
      {
        heading: "Delivery fees",
        blocks: [
          p(`Delivery is free when your order subtotal reaches ${formatEGP(FREE_DELIVERY_THRESHOLD)}. Below that, the fee depends on your governorate:`),
          {
            kind: "table",
            headers: ["Governorate", "Delivery fee"],
            rows: GOVERNORATES.map((row) => ({ label: row.name, value: formatEGP(row.fee) })),
          },
        ],
      },
      {
        heading: "Address and phone number",
        blocks: [
          p("Please make sure your phone number is reachable and your address includes the area, street, building and any floor or apartment details. If you need to change delivery details, message us on WhatsApp as soon as possible; if the order has not left the studio we will update it."),
        ],
      },
      {
        heading: "Tracking",
        blocks: [
          p("You can follow your order from the Track order page using your order number and phone number. Delivery updates are also sent to the contact details you provided when we have them."),
        ],
      },
    ],
  },

  returns: {
    metaTitle: "Returns",
    description:
      "How to return or exchange an FL Tase3 gift, including the 7-day window and personalised items.",
    eyebrow: "Help",
    title: "Returns & exchanges",
    intro: "If a gift is not right, tell us within 7 days of delivery and we will help you sort it out.",
    sections: [
      {
        heading: "What can be returned",
        blocks: [
          list([
            "Unopened, unused gifts in their original packaging, reported within 7 days of delivery.",
            "Wrong or damaged items — send us a photo on WhatsApp so we can fix it quickly.",
            "Personalised items can only be returned if they arrive damaged or do not match what you ordered.",
          ]),
        ],
      },
      {
        heading: "How to start a return",
        blocks: [
          p(`Message us on WhatsApp at ${BRAND.whatsappDisplay} with your order number, the item you want to return and, for damaged or wrong items, a clear photo. We will confirm whether a replacement, exchange or refund is available and explain how to send the item back.`),
          p("Please do not send an item back before speaking to us, so we can give you the correct return instructions."),
        ],
      },
      {
        heading: "Refunds & exchanges",
        blocks: [
          p("Once the returned item is received and checked, we will issue your refund or send a replacement. Refunds are made using the same payment method where possible; for cash-on-delivery orders we will agree the refund method with you on WhatsApp."),
          p("Any delivery cost or deduction for a return will be confirmed with you before you send the item back."),
        ],
      },
    ],
  },

  contact: {
    metaTitle: "Contact us",
    description:
      "Reach FL Tase3 on WhatsApp, Instagram or TikTok for gift questions, orders and bulk enquiries.",
    eyebrow: "Help",
    title: "Contact us",
    intro: "A small team, not a call centre. WhatsApp is the fastest way to reach us.",
    sections: [
      {
        heading: "Before you message",
        blocks: [
          p("For an existing order, include your order number and the phone number used at checkout. For a damaged or wrong item, attach a photo. For a product question, send the product name or link so we can answer quickly."),
        ],
      },
      {
        heading: "Bulk & corporate orders",
        blocks: [
          p("Tell us the number of gifts, your budget per gift, any branding or personalisation and the date you need them. We will confirm availability and send a quote on WhatsApp."),
        ],
      },
      {
        heading: "Response times",
        blocks: [
          p("We reply as soon as we can during the day. If you message outside working hours, we will get back to you on the next working day."),
        ],
      },
    ],
  },

  privacy: {
    metaTitle: "Privacy",
    description:
      "What information FL Tase3 collects, why we collect it and how you can ask us to correct or delete it.",
    eyebrow: "Legal",
    title: "Privacy policy",
    intro: "This policy explains what we collect when you browse or order from FL Tase3, and how we use it.",
    sections: [
      {
        heading: "What we collect",
        blocks: [
          p("When you place an order we collect the details you enter: your name, phone number, delivery address, governorate and area, optional email address, order items, gift message and any delivery notes."),
          p("If you create an account, we store your email address and profile details, and Supabase Auth manages your sign-in credentials. If you subscribe to the newsletter, we collect the email address you submit."),
          p("Like most websites, our hosting provider may record basic technical information such as IP address, browser type and request times for security and troubleshooting."),
        ],
      },
      {
        heading: "How we use it",
        blocks: [
          list([
            "To prepare, deliver and support your order, including contacting you about delivery.",
            "To keep your account and order history if you choose to create an account.",
            "To send order notifications and, if you subscribe, occasional newsletter updates.",
            "To prevent fraud and abuse, and to meet our legal and accounting obligations.",
          ]),
        ],
      },
      {
        heading: "Who we share it with",
        blocks: [
          p("We do not sell or rent your personal data. We share only what is needed with the services that run the store: Supabase for the database and authentication, Vercel for hosting, and our email provider for order and newsletter emails. Delivery details are shared with the person delivering your order. If you contact us on WhatsApp or Instagram, that conversation is handled by those platforms under their own policies."),
        ],
      },
      {
        heading: "Cookies and browser storage",
        blocks: [
          p("Your cart, wishlist and latest order confirmation are kept in your browser's local storage so the store works across pages. We use essential cookies for account sessions. We do not use advertising cookies or sell data to advertisers."),
        ],
      },
      {
        heading: "Your choices",
        blocks: [
          p(`You can ask to see, correct or delete the personal data linked to your orders or account by contacting us on WhatsApp at ${BRAND.whatsappDisplay} or on Instagram at ${BRAND.instagramHandle}. You can also ask us to remove you from the newsletter at any time using the same contacts.`),
        ],
      },
    ],
  },

  terms: {
    metaTitle: "Terms",
    description:
      "The terms that apply when you order gifts from FL Tase3, including payment, delivery, personalised items and returns.",
    eyebrow: "Legal",
    title: "Terms of service",
    intro: "By using this website or placing an order with FL Tase3, you agree to these terms.",
    sections: [
      {
        heading: "Orders",
        blocks: [
          p("Submitting an order is a request to buy. We confirm your order when we accept it, and we may decline or cancel an order if an item is out of stock, if there is a pricing or description error, or if we cannot deliver to the details provided. If we cancel a paid order, we will refund the amount paid for the affected items."),
        ],
      },
      {
        heading: "Prices and payment",
        blocks: [
          p("Prices are shown in Egyptian pounds (EGP). The delivery fee is added at checkout and the full total is shown before you place your order. You can pay cash on delivery or choose card payment, in which case we send a secure payment link and dispatch after payment is confirmed."),
        ],
      },
      {
        heading: "Delivery",
        blocks: [
          p("Delivery times are estimates and are not guaranteed. We aim to meet the times shown on our shipping page, but delays can happen for reasons outside our control. Please give accurate delivery details and keep your phone reachable. Risk in the goods passes to you when the order is delivered."),
        ],
      },
      {
        heading: "Personalised items",
        blocks: [
          p("You are responsible for the names, messages and other details you submit for personalisation. We produce them as entered. Please proofread carefully before ordering. Personalised items cannot be returned unless they arrive damaged or are different from what you ordered."),
        ],
      },
      {
        heading: "Cancellations and returns",
        blocks: [
          p("You can cancel an order before it enters preparation by messaging us on WhatsApp. After dispatch, our Returns page explains how returns, replacements and refunds work."),
        ],
      },
      {
        heading: "Content and intellectual property",
        blocks: [
          p("The FL Tase3 name, logo, photographs, descriptions and website content belong to FL Tase3 or are used with permission. Please do not copy or reuse them without our written permission."),
        ],
      },
      {
        heading: "Liability and governing law",
        blocks: [
          p("Nothing in these terms limits rights you have under Egyptian consumer law. To the extent permitted by law, we are not responsible for indirect losses or for delays caused by events outside our control. These terms are governed by the laws of Egypt, and disputes are subject to the jurisdiction of the Egyptian courts."),
        ],
      },
    ],
  },
};

const AR: Record<LegalSlug, LegalCopy> = {
  faq: {
    metaTitle: "الأسئلة الشائعة",
    description:
      "إجابات عن الطلب، الهدايا المخصصة، التوصيل في مصر، الدفع، تتبع الطلب والإرجاع في FL Tase3.",
    eyebrow: "المساعدة",
    title: "الأسئلة الشائعة",
    intro: "إجابات قصيرة عن أكتر الأسئلة اللي بتوصلنا قبل الطلب.",
    sections: [
      {
        heading: "الطلب والتخصيص",
        blocks: [
          p("ضيف هداياك للسلة وأكمل الطلب كضيف، أو أنشئ حساب لو حابب تحتفظ بسجل طلباتك في مكان واحد. الحساب اختياري."),
          p("خانات التخصيص زي الاسم أو النص المطبوع أو رسالة الهدية بتتنفذ زي ما كتبتها بالظبط. راجع الإملاء والصياغة قبل تأكيد الطلب — مش بنعدل النص المخصص إلا لو طلبت مننا على واتساب قبل بدء التنفيذ."),
        ],
      },
      {
        heading: "التوصيل",
        blocks: [
          p("بنوصل لكل الـ 27 محافظة في مصر. الطلبات في القاهرة والجيزة اللي بتوصل قبل 4 العصر ممكن تتسلم في نفس اليوم، وباقي المحافظات عادة بتوصل خلال 1–3 أيام عمل. الطلبات اللي بعد الميعاد أو في يوم أجازة أو في موسم مزدحم بتتعامل معاها في يوم العمل التالي."),
          p(`رسوم التوصيل بتختلف حسب المحافظة وتبدأ من ${formatEGP(60)}. التوصيل مجاني لما مجموع الطلب يوصل ${formatEGP(FREE_DELIVERY_THRESHOLD)} أو أكتر. الرسوم النهائية بتظهر في صفحة إتمام الطلب بعد اختيار المحافظة.`),
        ],
      },
      {
        heading: "الدفع",
        blocks: [
          p("الدفع عند الاستلام متاح في كل أنحاء مصر: بتدفع لفريق التوصيل لما الهدية توصل."),
          p("لو اخترت الدفع بالبطاقة، بنبعتلك رابط دفع آمن بعد ما تعمل الطلب. طلبات البطاقة بتتجهز وتتشحن بعد تأكيد الدفع."),
        ],
      },
      {
        heading: "تتبع الطلب",
        blocks: [
          p("استخدم صفحة تتبع الطلب برقم الطلب ورقم الموبايل اللي استخدمته وقت الطلب. وتقدر كمان تلاقي آخر طلب في حسابك لو طلبت بحساب."),
        ],
      },
      {
        heading: "الإرجاع والهدايا التالفة",
        blocks: [
          p("الهدايا غير المفتوحة وغير المستخدمة وبعبوتها الأصلية ممكن ترجع خلال 7 أيام من الاستلام. الهدايا المخصصة مش ممكن ترجع غير لو وصلت تالفة أو مختلفة عن اللي طلبته."),
          p("لو حاجة وصلت تالفة، راسلنا على واتساب برقم الطلب وصورة وهنرتب استبدال أو استرجاع."),
        ],
      },
      {
        heading: "طلبات الجملة والشركات",
        blocks: [
          p("لطلبات الجملة أو هدايا الفريق أو الميزانيات الأكبر، راسلنا على واتساب بالكمية والميزانية لكل هدية والتاريخ اللي محتاجها. هنأكد المتاح ونبعت عرض سعر."),
        ],
      },
    ],
  },

  shipping: {
    metaTitle: "الشحن والتوصيل",
    description:
      "مواعيد التوصيل ورسوم المحافظات وحد التوصيل المجاني لطلبات FL Tase3 في مصر.",
    eyebrow: "المساعدة",
    title: "الشحن والتوصيل",
    intro: "هدايا مغلفة يدويًا وتوصل لكل الـ 27 محافظة في مصر، برسوم واضحة قبل الدفع.",
    sections: [
      {
        heading: "التجهيز ومواعيد التوصيل",
        blocks: [
          list([
            "القاهرة والجيزة: توصيل في نفس اليوم للطلبات قبل 4 العصر، حسب تأكيد الطلب.",
            "باقي المحافظات: عادة من 1–3 أيام عمل بعد الشحن.",
            "الطلبات اللي بعد ميعاد اليوم أو في الأجازات أو المواسم المزدحمة بتتعامل معاها في يوم العمل التالي.",
            "الهدايا المخصصة بتتجهز قبل الشحن. لو في حاجة هتأخر الطلب، هنبلغك على واتساب.",
          ]),
        ],
      },
      {
        heading: "رسوم التوصيل",
        blocks: [
          p(`التوصيل مجاني لما مجموع الطلب يوصل ${formatEGP(FREE_DELIVERY_THRESHOLD)}. أقل من كده، الرسوم بتختلف حسب المحافظة:`),
          {
            kind: "table",
            headers: ["المحافظة", "رسوم التوصيل"],
            rows: GOVERNORATES.map((row) => ({ label: row.nameAr, value: formatEGP(row.fee) })),
          },
        ],
      },
      {
        heading: "العنوان ورقم الموبايل",
        blocks: [
          p("اتأكد إن رقم الموبايل متاح والعنوان فيه المنطقة والشارع والعمارة وأي تفاصيل دور أو شقة. لو محتاج تعدل بيانات التوصيل، راسلنا على واتساب في أسرع وقت؛ لو الطلب لسه مخرجش من الاستوديو هنعدله."),
        ],
      },
      {
        heading: "تتبع الطلب",
        blocks: [
          p("تقدر تتابع طلبك من صفحة تتبع الطلب برقم الطلب ورقم الموبايل. وبنبعت تحديثات التوصيل على بيانات التواصل اللي كتبتها لما بتكون متاحة."),
        ],
      },
    ],
  },

  returns: {
    metaTitle: "الإرجاع",
    description: "طريقة إرجاع أو استبدال هدية من FL Tase3، ومدة الـ 7 أيام والهدايا المخصصة.",
    eyebrow: "المساعدة",
    title: "الإرجاع والاستبدال",
    intro: "لو الهدية مش مناسبة، كلمنا خلال 7 أيام من الاستلام وهنساعدك تحلها.",
    sections: [
      {
        heading: "إيه اللي ممكن يترجع",
        blocks: [
          list([
            "هدايا غير مفتوحة وغير مستخدمة وبعبوتها الأصلية، وبإبلاغ خلال 7 أيام من الاستلام.",
            "المنتجات الغلط أو التالفة — ابعتلنا صورة على واتساب وهنصلحها بسرعة.",
            "الهدايا المخصصة مش ممكن ترجع غير لو وصلت تالفة أو مش مطابقة لللي طلبته.",
          ]),
        ],
      },
      {
        heading: "إزاي تبدأ الإرجاع",
        blocks: [
          p(`راسلنا على واتساب ${BRAND.whatsappDisplay} برقم الطلب والمنتج اللي عايز ترجعه، ولو المنتج تالف أو غلط ابعت صورة واضحة. هنأكدلك لو فيه استبدال أو استرجاع أو استرداد ونوضح طريقة الإرجاع.`),
          p("من فضلك متبعتش المنتج قبل ما تكلمنا، عشان نديك تعليمات الإرجاع الصحيحة."),
        ],
      },
      {
        heading: "الاسترداد والاستبدال",
        blocks: [
          p("بعد استلام المنتج الراجع وفحصه، هنرجع المبلغ أو نبعت بديل. الاسترداد بيكون بنفس طريقة الدفع لو ممكن؛ ولطلبات الدفع عند الاستلام هنحدد طريقة الاسترداد معاك على واتساب."),
          p("أي تكلفة توصيل أو خصم خاص بالإرجاع هيتأكد معاك قبل ما تبعت المنتج."),
        ],
      },
    ],
  },

  contact: {
    metaTitle: "اتصل بنا",
    description: "تواصل مع FL Tase3 على واتساب أو إنستجرام أو تيك توك لأسئلة الهدايا والطلبات وطلبات الجملة.",
    eyebrow: "المساعدة",
    title: "اتصل بنا",
    intro: "فريق صغير مش كول سنتر. واتساب أسرع طريقة توصلنا بيها.",
    sections: [
      {
        heading: "قبل ما تراسل",
        blocks: [
          p("لو عندك طلب حالي، اكتب رقم الطلب ورقم الموبايل اللي استخدمته وقت الطلب. لو المنتج تالف أو غلط، ارفق صورة. ولو سؤال عن منتج، ابعت اسم المنتج أو اللينك عشان نقدر نرد بسرعة."),
        ],
      },
      {
        heading: "طلبات الجملة والشركات",
        blocks: [
          p("قولنا عدد الهدايا والميزانية لكل هدية وأي براندينج أو تخصيص والتاريخ اللي محتاجها. هنأكد المتاح ونبعت عرض سعر على واتساب."),
        ],
      },
      {
        heading: "وقت الرد",
        blocks: [
          p("بنرد بأسرع ما يمكن خلال اليوم. لو راسلتنا خارج ساعات العمل، هنرد عليك في يوم العمل التالي."),
        ],
      },
    ],
  },

  privacy: {
    metaTitle: "الخصوصية",
    description: "إيه البيانات اللي FL Tase3 بتجمعها، ليه بنجمعها، وإزاي تطلب تصحيحها أو حذفها.",
    eyebrow: "قانوني",
    title: "سياسة الخصوصية",
    intro: "السياسة دي بتوضح إيه اللي بنجمعه لما تتصفح أو تطلب من FL Tase3، وإزاي بنستخدمه.",
    sections: [
      {
        heading: "البيانات اللي بنجمعها",
        blocks: [
          p("لما تعمل طلب بنجمع البيانات اللي بتكتبها: الاسم، رقم الموبايل، عنوان التوصيل، المحافظة والمنطقة، البريد الإلكتروني لو كتبته، المنتجات المطلوبة، رسالة الهدية وأي ملاحظات توصيل."),
          p("لو أنشأت حساب، بنحفظ بريدك الإلكتروني وبيانات ملفك الشخصي، وSupabase Auth بيدير بيانات تسجيل الدخول. ولو اشتركت في النشرة البريدية، بنجمع البريد اللي بعته."),
          p("زي معظم المواقع، مزود الاستضافة ممكن يسجل معلومات فنية أساسية زي عنوان IP ونوع المتصفح ووقت الطلب للأمان وحل المشاكل."),
        ],
      },
      {
        heading: "استخدام البيانات",
        blocks: [
          list([
            "تجهيز طلبك وتوصيله ودعمه، بما في ذلك التواصل معاك بخصوص التوصيل.",
            "الاحتفاظ بحسابك وسجل طلباتك لو اخترت تنشئ حساب.",
            "إرسال إشعارات الطلبات، ولو مشترك، تحديثات النشرة البريدية من وقت للتاني.",
            "منع الاحتيال وإساءة الاستخدام والوفاء بالالتزامات القانونية والمحاسبية.",
          ]),
        ],
      },
      {
        heading: "مين بنشارك البيانات معاه",
        blocks: [
          p("إحنا مش بنبيع أو بنأجر بياناتك الشخصية. بنشارك بس اللي محتاجه الخدمات اللي بتشغل المتجر: Supabase لقاعدة البيانات وتسجيل الدخول، Vercel للاستضافة، ومزود البريد لإيميلات الطلبات والنشرة. بيانات التوصيل بتتشارك مع اللي بيوصل طلبك. ولو تواصلت معانا على واتساب أو إنستجرام، المحادثة بتتم على المنصات دي حسب سياساتهم."),
        ],
      },
      {
        heading: "الكوكيز والتخزين في المتصفح",
        blocks: [
          p("السلة وقائمة المفضلة وآخر تأكيد طلب بيتحفظوا في التخزين المحلي للمتصفح عشان المتجر يشتغل بين الصفحات. بنستخدم كوكيز أساسية لجلسات الحساب. مش بنستخدم كوكيز إعلانات ومش بنبيع البيانات للمعلنين."),
        ],
      },
      {
        heading: "اختياراتك",
        blocks: [
          p(`تقدر تطلب تشوف أو تصحح أو تمسح البيانات الشخصية المرتبطة بطلباتك أو حسابك بالتواصل معانا على واتساب ${BRAND.whatsappDisplay} أو إنستجرام ${BRAND.instagramHandle}. وتقدر كمان تطلب إزالة بريدك من النشرة البريدية في أي وقت بنفس الوسائل.`),
        ],
      },
    ],
  },

  terms: {
    metaTitle: "الشروط",
    description: "الشروط اللي بتنطبق لما تطلب هدايا من FL Tase3، بما فيها الدفع والتوصيل والتخصيص والإرجاع.",
    eyebrow: "قانوني",
    title: "شروط الخدمة",
    intro: "باستخدامك للموقع أو تقديم طلب لـ FL Tase3، إنت بتوافق على الشروط دي.",
    sections: [
      {
        heading: "الطلبات",
        blocks: [
          p("إرسال الطلب هو طلب شراء. بنأكد طلبك لما نقبله، وممكن نرفض أو نلغي طلب لو منتج مش متوفر أو في خطأ في السعر أو الوصف أو لو مش قادرين نوصل للبيانات المقدمة. لو ألغينا طلب مدفوع، هنرجع المبلغ المدفوع للمنتجات المتأثرة."),
        ],
      },
      {
        heading: "الأسعار والدفع",
        blocks: [
          p("الأسعار بالجنيه المصري (EGP). رسوم التوصيل بتتضاف في صفحة إتمام الطلب والإجمالي الكامل بيظهر قبل ما تأكد الطلب. تقدر تدفع عند الاستلام أو تختار الدفع بالبطاقة، وفي الحالة دي بنبعتلك رابط دفع آمن وبنشحن بعد تأكيد الدفع."),
        ],
      },
      {
        heading: "التوصيل",
        blocks: [
          p("مواعيد التوصيل تقديرية ومش مضمونة. بنحاول نلتزم بالمواعيد الموجودة في صفحة الشحن، لكن التأخير ممكن يحصل لأسباب خارجة عن إرادتنا. من فضلك اكتب بيانات توصيل صحيحة وخلي موبايلك متاح. مسؤولية المنتجات بتنتقل ليك عند التسليم."),
        ],
      },
      {
        heading: "المنتجات المخصصة",
        blocks: [
          p("إنت مسؤول عن الأسماء والرسائل وأي تفاصيل تبعتها للتخصيص. بننفذها زي ما اتكتبت. راجعها كويس قبل الطلب. المنتجات المخصصة مش ممكن ترجع غير لو وصلت تالفة أو مختلفة عن اللي طلبته."),
        ],
      },
      {
        heading: "الإلغاء والإرجاع",
        blocks: [
          p("تقدر تلغي الطلب قبل ما يبدأ التجهيز بالتواصل معانا على واتساب. بعد الشحن، صفحة الإرجاع بتوضح طريقة الإرجاع والاستبدال والاسترداد."),
        ],
      },
      {
        heading: "المحتوى والملكية الفكرية",
        blocks: [
          p("اسم FL Tase3 والشعار والصور والأوصاف ومحتوى الموقع ملك FL Tase3 أو مستخدمة بإذن. من فضلك متنسخش أو تعيد استخدامها من غير إذن كتابي مننا."),
        ],
      },
      {
        heading: "المسؤولية والقانون الحاكم",
        blocks: [
          p("مفيش حاجة في الشروط دي بتحد من حقوقك تحت قانون حماية المستهلك المصري. في حدود القانون، مش مسؤولين عن الخسائر غير المباشرة أو التأخير الناتج عن أحداث خارجة عن إرادتنا. الشروط دي محكومة بقوانين مصر، والمنازعات بتخضع لاختصاص المحاكم المصرية."),
        ],
      },
    ],
  },
};

const COPY: Record<Locale, Record<LegalSlug, LegalCopy>> = { en: EN, ar: AR };

export function getLegalDoc(locale: Locale, slug: LegalSlug): LegalDoc {
  return {
    ...COPY[locale][slug],
    ...(locale === "ar" ? AR_HELP : EN_HELP),
  };
}

export function legalMetadata(locale: Locale, slug: LegalSlug): Metadata {
  const doc = getLegalDoc(locale, slug);
  return {
    title: doc.metaTitle,
    description: doc.description,
    alternates: { canonical: localePath(locale, `/${slug}`) },
  };
}
