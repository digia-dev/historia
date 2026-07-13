export type Locale = 'id' | 'en'

export type UserRole =
  | 'customer'
  | 'gift_recipient'
  | 'vip'
  | 'content_editor'
  | 'perfumer'
  | 'support'
  | 'analyst'
  | 'admin'
  | 'super_admin'

export type PaymentMethod =
  | 'qris'
  | 'gopay'
  | 'ovo'
  | 'dana'
  | 'shopeepay'
  | 'linkaja'
  | 'virtual_account_bca'
  | 'virtual_account_mandiri'
  | 'virtual_account_bni'
  | 'virtual_account_bri'
  | 'bank_transfer'
  | 'alfamart'
  | 'indomaret'
  | 'gopay_later'
  | 'kredivo'
  | 'akulaku'
  | 'credit_card'

export type ShippingCarrier =
  | 'jne'
  | 'jt'
  | 'sicepat'
  | 'gosend'
  | 'grabexpress'
  | 'anteraja'
  | 'idexpress'

export type OrderStatus =
  | 'pending'
  | 'payment_pending'
  | 'confirmed'
  | 'processing'
  | 'in_production'
  | 'quality_check'
  | 'shipped'
  | 'in_transit'
  | 'delivered'
  | 'cancelled'
  | 'refunded'
  | 'returned'

export type RasaPhase =
  | 'SAPA'
  | 'CERITA'
  | 'EMOSI'
  | 'RASA'
  | 'CATATAN'
  | 'FORMULA'
  | 'REFLEKSI'
  | 'NAMA'
  | 'TUTUP'

export interface PaginationMeta {
  cursor: string | null
  hasMore: boolean
  total: number
}

export interface ApiResponse<T> {
  data: T
  meta?: PaginationMeta
  error?: { code: string; message: string; details?: unknown }
}
