// Shapes of the database rows used across the gateway modules.

export interface OrderRow {
  id: string;
  order_no: string;
  user_id: string | null;
  customer_name: string;
  email: string;
  phone: string;
  address: {
    door?: string;
    address?: string;
    city?: string;
    state?: string;
    pincode?: string;
    notes?: string;
  };
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  currency: string;
  coupon_code: string | null;
  payment_method: 'cod' | 'upi' | 'card' | 'bank_transfer' | 'razorpay';
  payment_status: string;
  status: string;
  notes: string;
  admin_notes?: string;
  placed_at: string;
  delivered_at: string | null;
  cancelled_at: string | null;
  stock_reserved_until?: string | null;
  updated_at: string;
}

export interface OrderItemRow {
  id: string;
  order_id: string;
  product_id: string;
  name: string;
  variant: string;
  qty: number;
  unit_price: number;
  line_total: number;
  image: { src?: string; alt?: string } | null;
}

export interface ShipmentRow {
  id: string;
  order_id: string;
  carrier: string;
  tracking_number: string;
  tracking_url: string;
  status: string;
  shipped_at: string | null;
  delivered_at: string | null;
  notes: string;
  created_at?: string;
  updated_at?: string;
}

export interface ReturnRow {
  id: string;
  return_no: string;
  order_id: string;
  order_item_id: string | null;
  user_id: string | null;
  email: string;
  reason: string;
  details: string;
  status: string;
  admin_note: string;
  refund_amount: number | null;
  refund_reference: string | null;
  created_at: string;
  resolved_at: string | null;
  updated_at: string;
}

export interface RepairRequestRow {
  id: string;
  repair_no: string;
  user_id: string | null;
  name: string;
  email: string | null;
  phone: string | null;
  order_no: string | null;
  product_id: string | null;
  craft: string;
  item: string;
  issue: string;
  details: string;
  photo_urls: string[];
  status: string;
  admin_note: string;
  quote_amount: number | null;
  created_at: string;
  updated_at: string;
  resolved_at: string | null;
}

export interface ContactMessageRow {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  admin_note: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentRow {
  id: string;
  order_id: string;
  provider: 'razorpay' | 'upi' | 'bank_transfer' | 'manual' | 'cod';
  amount: number;
  status: string;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  razorpay_signature: string | null;
  upi_id: string | null;
  utr: string | null;
  bank_reference: string | null;
  proof_url: string | null;
  notes: string;
  verified_by: string | null;
  verified_at: string | null;
  raw: unknown;
  created_at: string;
  updated_at: string;
}
