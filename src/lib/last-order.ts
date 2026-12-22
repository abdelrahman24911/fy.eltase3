export const LAST_ORDER_KEY = "fltase3.lastOrder.v1";

export interface LastOrderItem {
  product_id: string;
  slug?: string;
  name: string;
  price: number;
  quantity: number;
  personalization?: Record<string, string>;
}

export interface LastOrder {
  id: string;
  order_number: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  phone: string;
  full_name?: string;
  email?: string;
  governorate?: string;
  area?: string;
  delivery_address?: string;
  delivery_notes?: string;
  gift_message?: string;
  payment_method?: "cash_on_delivery" | "card";
  items?: LastOrderItem[];
  whatsapp_url?: string;
  created_at?: string;
}
