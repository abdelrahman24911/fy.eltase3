import type {
  MovementType,
  OrderSource,
  OrderStatus,
  PaymentStatus,
  TagKind,
} from "@/lib/types";

export const BRAND = {
  name: "في التاسع",
  tagline: "The gift that says what you don't know how to say.",
  instagram: "https://www.instagram.com/fy.lts",
  instagramHandle: "@fy.lts",
  tiktok: "https://www.tiktok.com/@fy.ltas3",
  tiktokHandle: "@fy.ltas3",
  whatsapp: "https://wa.me/message/E727M54OW2JFC1",
  copyrightYear: 2026,
} as const;

/* -------------------------------------------------------------------------- */
/* whatsapp order handoff                                                       */
/* -------------------------------------------------------------------------- */

/**
 * PLACEHOLDER — the destination for new-order WhatsApp handoffs.
 * Replace with the shop's real WhatsApp number in international format,
 * digits only (country code + number, no "+" or spaces).
 */
export const ORDER_WHATSAPP_NUMBER = "201000000000";

/* -------------------------------------------------------------------------- */
/* delivery                                                                    */
/* -------------------------------------------------------------------------- */

export interface Governorate {
  slug: string;
  name: string;
  nameAr: string;
  fee: number;
  areas: string[];
  areasAr: string[];
}

export const GOVERNORATES: Governorate[] = [
  { slug: "cairo", name: "Cairo", nameAr: "القاهرة", fee: 60, areas: ["Maadi", "Heliopolis", "Nasr City", "Zamalek", "Dokki", "New Cairo", "6th of October", "Shubra"], areasAr: ["المعادي", "مصر الجديدة", "مدينة نصر", "الزمالك", "الدقي", "القاهرة الجديدة", "6 أكتوبر", "شبرا"] },
  { slug: "giza", name: "Giza", nameAr: "الجيزة", fee: 65, areas: ["Mohandessin", "Haram", "Sheikh Zayed", "Fifth Settlement", "Badr El Din"], areasAr: ["المهندسين", "الهرم", "الشيخ زايد", "التجمع الخامس", "بدر الدين"] },
  { slug: "alexandria", name: "Alexandria", nameAr: "الإسكندرية", fee: 70, areas: ["Smouha", "Sidi Bishr", "Montaza", "Mahmoudeya"], areasAr: ["سموحة", "سيدي بشر", "المنتزه", "المحمودية"] },
  { slug: "behera", name: "Behera", nameAr: "البحيرة", fee: 75, areas: ["Rousetta", "Damanhour", "Kafr El Dawwar"], areasAr: ["رشيد", "دمنهور", "كفر الدوار"] },
  { slug: "gharbia", name: "Gharbia", nameAr: "الغربية", fee: 75, areas: ["Tanta", "Mahalla", "Kafr El Zayat"], areasAr: ["طنطا", "المحلة", "كفر الزيات"] },
  { slug: "qalyubia", name: "Qalyubia", nameAr: "القليوبية", fee: 70, areas: ["Banha", "Shubra El Kheima", "Qalyub"], areasAr: ["بنها", "شبرا الخيمة", "قليوب"] },
  { slug: "sharqia", name: "Sharqia", nameAr: "الشرقية", fee: 80, areas: ["Zagazig", "10th of Ramadan", "Bilbeis"], areasAr: ["الزقازيق", "العاشر من رمضان", "بلبيس"] },
  { slug: "mansoura", name: "Dakahlia", nameAr: "الدقهلية", fee: 80, areas: ["Mansoura", "Talkha", "Agga"], areasAr: ["المنصورة", "طلخا", "أجا"] },
  { slug: "ismailia", name: "Ismailia", nameAr: "الإسماعيلية", fee: 85, areas: ["Ismailia", "Abu Suwayr"], areasAr: ["الإسماعيلية", "أبو صوير"] },
  { slug: "fayoum", name: "Fayoum", nameAr: "الفيوم", fee: 85, areas: ["Fayoum", "Tamia"], areasAr: ["الفيوم", "طامية"] },
  { slug: "minya", name: "Minya", nameAr: "المنيا", fee: 95, areas: ["Minya", "Beni Suef North"], areasAr: ["المنيا", "شمال بني سويف"] },
  { slug: "beni-suef", name: "Beni Suef", nameAr: "بني سويف", fee: 90, areas: ["Beni Suef", "New Beni Suef", "El Wasta", "Biba", "El Fashn"], areasAr: ["بني سويف", "بني سويف الجديدة", "الواسطى", "ببا", "الفشن"] },
  { slug: "monufia", name: "Monufia", nameAr: "المنوفية", fee: 75, areas: ["Shebin El Kom", "Menouf", "Ashmoun", "Quesna", "Birket El Sab"], areasAr: ["شبين الكوم", "منوف", "أشمون", "قويسنا", "بركة السبع"] },
  { slug: "assiut", name: "Assiut", nameAr: "أسيوط", fee: 100, areas: ["Assiut", "Dairut"], areasAr: ["أسيوط", "ديروط"] },
  { slug: "sohag", name: "Sohag", nameAr: "سوهاج", fee: 105, areas: ["Sohag", "Akhmim"], areasAr: ["سوهاج", "أخميم"] },
  { slug: "qena", name: "Qena", nameAr: "قنا", fee: 110, areas: ["Qena", "Luxor Road"], areasAr: ["قنا", "طريق الأقصر"] },
  { slug: "luxor", name: "Luxor", nameAr: "الأقصر", fee: 115, areas: ["Luxor", "Karnak"], areasAr: ["الأقصر", "الكرنك"] },
  { slug: "aswan", name: "Aswan", nameAr: "أسوان", fee: 120, areas: ["Aswan", "Elephantine"], areasAr: ["أسوان", "الفنتين"] },
  { slug: "red-sea", name: "Red Sea", nameAr: "البحر الأحمر", fee: 130, areas: ["Hurghada", "Safaga"], areasAr: ["الغردقة", "سفاجا"] },
  { slug: "new-valley", name: "New Valley", nameAr: "الوادي الجديد", fee: 140, areas: ["Kharga", "Dakhla"], areasAr: ["الخارجة", "الداخلة"] },
  { slug: "matrouh", name: "Matrouh", nameAr: "مطروح", fee: 130, areas: ["Marsa Matrouh", "El Alamein"], areasAr: ["مرسى مطروح", "العلمين"] },
  { slug: "sinai", name: "North Sinai", nameAr: "شمال سيناء", fee: 140, areas: ["Arish", "Bir al-Abd"], areasAr: ["العريش", "بئر العبد"] },
  { slug: "south-sinai", name: "South Sinai", nameAr: "جنوب سيناء", fee: 140, areas: ["Sharm El Sheikh", "Dahab", "Nuweiba", "El Tor"], areasAr: ["شرم الشيخ", "دهب", "نويبع", "الطور"] },
  { slug: "suez", name: "Suez", nameAr: "السويس", fee: 90, areas: ["Suez", "Ain Sokhna"], areasAr: ["السويس", "العين السخنة"] },
  { slug: "port-said", name: "Port Said", nameAr: "بورسعيد", fee: 90, areas: ["Port Said", "Port Fouad"], areasAr: ["بورسعيد", "بورفؤاد"] },
  { slug: "damietta", name: "Damietta", nameAr: "دمياط", fee: 90, areas: ["Damietta", "Ras El Bar"], areasAr: ["دمياط", "رأس البر"] },
  { slug: "kafr-el-sheikh", name: "Kafr El Sheikh", nameAr: "كفر الشيخ", fee: 85, areas: ["Kafr El Sheikh", "Sidi Salim"], areasAr: ["كفر الشيخ", "سيدي سالم"] },
];

export const FREE_DELIVERY_THRESHOLD = 1500;
export const DEFAULT_DELIVERY_FEE = 60;

/* -------------------------------------------------------------------------- */
/* orders                                                                      */
/* -------------------------------------------------------------------------- */

export const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "shipped",
  "delivered",
  "cancelled",
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparing: "Preparing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  "pending",
  "confirmed",
  "preparing",
  "shipped",
  "delivered",
];

export const ORDER_SOURCES: OrderSource[] = [
  "website",
  "instagram",
  "whatsapp",
  "store",
  "manual",
];

export const ORDER_SOURCE_LABELS: Record<OrderSource, string> = {
  website: "Website",
  instagram: "Instagram",
  whatsapp: "WhatsApp",
  store: "Store",
  manual: "Manual",
};

export const PAYMENT_STATUSES: PaymentStatus[] = [
  "pending",
  "paid",
  "failed",
  "cash_on_delivery",
];

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: "Pending",
  paid: "Paid",
  failed: "Failed",
  cash_on_delivery: "Cash on delivery",
};

export const MOVEMENT_TYPES: MovementType[] = [
  "sale",
  "restock",
  "adjustment",
  "cancellation",
  "return",
];

export const MOVEMENT_LABELS: Record<MovementType, string> = {
  sale: "Sale",
  restock: "Restock",
  adjustment: "Adjustment",
  cancellation: "Cancellation",
  return: "Return",
};

/* -------------------------------------------------------------------------- */
/* taxonomy                                                                    */
/* -------------------------------------------------------------------------- */

export const TAG_KINDS: TagKind[] = ["recipient", "occasion", "vibe", "general"];

export const TAG_KIND_LABELS: Record<TagKind, string> = {
  recipient: "Recipient",
  occasion: "Occasion",
  vibe: "Vibe",
  general: "Tag",
};

/* -------------------------------------------------------------------------- */
/* budgets                                                                     */
/* -------------------------------------------------------------------------- */

export interface BudgetTier {
  slug: string;
  label: string;
  min: number;
  max: number | null;
}

export const BUDGET_TIERS: BudgetTier[] = [
  { slug: "under-300", label: "Under 300 EGP", min: 0, max: 300 },
  { slug: "under-500", label: "Under 500 EGP", min: 0, max: 500 },
  { slug: "under-750", label: "Under 750 EGP", min: 0, max: 750 },
  { slug: "under-1000", label: "Under 1000 EGP", min: 0, max: 1000 },
  { slug: "over-1000", label: "Over 1000 EGP", min: 1000, max: null },
];

/* -------------------------------------------------------------------------- */
/* pagination                                                                  */
/* -------------------------------------------------------------------------- */

export const DEFAULT_PAGE_SIZE = 16;
export const ADMIN_PAGE_SIZE = 20;
