import { getEnv } from '@config/env'
import type { PaymentMethod } from '@shared/types'

interface MidtransTransactionParams {
  orderId: string
  grossAmount: number
  customer: { firstName: string; email: string; phone: string }
  items: Array<{ id: string; price: number; quantity: number; name: string }>
  paymentMethod: PaymentMethod
}

export interface PaymentResult {
  paymentUrl: string | null
  transactionId: string
  expiry: Date
}

export class MidtransService {
  private snapUrl: string
  private serverKey: string

  constructor() {
    const env = getEnv()
    this.serverKey = env.MIDTRANS_SERVER_KEY ?? ''
    this.snapUrl =
      env.NODE_ENV === 'production'
        ? 'https://app.midtrans.com/snap/v1/transactions'
        : 'https://app.sandbox.midtrans.com/snap/v1/transactions'
  }

  async createTransaction(params: MidtransTransactionParams): Promise<PaymentResult> {
    const payload = {
      transaction_details: {
        order_id: params.orderId,
        gross_amount: params.grossAmount,
      },
      customer_details: {
        first_name: params.customer.firstName,
        email: params.customer.email,
        phone: params.customer.phone,
      },
      item_details: params.items,
      enabled_payments: this.resolvePaymentChannels(params.paymentMethod),
      expiry: { duration: 24, unit: 'hours' },
    }

    const response = await fetch(this.snapUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Basic ${Buffer.from(this.serverKey + ':').toString('base64')}`,
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Midtrans error: ${response.statusText}`)
    }

    const data = (await response.json()) as {
      redirect_url: string
      transaction_id: string
    }

    return {
      paymentUrl: data.redirect_url,
      transactionId: data.transaction_id,
      expiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
    }
  }

  private resolvePaymentChannels(method: PaymentMethod): string[] {
    const map: Record<PaymentMethod, string[]> = {
      qris: ['qris'],
      gopay: ['gopay'],
      ovo: ['ovo'],
      dana: ['dana'],
      shopeepay: ['shopeepay'],
      linkaja: ['linkaja'],
      virtual_account_bca: ['bca_va'],
      virtual_account_mandiri: ['mandiri_va'],
      virtual_account_bni: ['bni_va'],
      virtual_account_bri: ['bri_va'],
      bank_transfer: ['bca_va', 'mandiri_va', 'bni_va', 'bri_va'],
      alfamart: ['alfamart'],
      indomaret: ['indomaret'],
      gopay_later: ['gopay'],
      kredivo: ['kredivo'],
      akulaku: ['akulaku'],
      credit_card: ['credit_card'],
    }
    return map[method] ?? ['qris', 'gopay', 'bca_va', 'alfamart']
  }
}
