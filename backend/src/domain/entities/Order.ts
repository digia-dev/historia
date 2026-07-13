import type { OrderStatus, PaymentMethod } from '@shared/types'
import { MoneyIDR } from '@domain/value-objects/MoneyIDR'

export class OrderItem {
  constructor(
    public readonly formulaId: string,
    public name: string,
    public size: '30ml' | '50ml' | '100ml',
    public price: MoneyIDR,
    public quantity: number,
    public engraving?: string
  ) {}
}

export class Order {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public items: OrderItem[],
    public total: MoneyIDR,
    public status: OrderStatus,
    public paymentMethod: PaymentMethod | null,
    public shippingAddress: string,
    public shippingCarrier: string | null,
    public shippingCost: MoneyIDR | null,
    public trackingCode: string | null,
    public paymentUrl: string | null,
    public paymentExpiry: Date | null,
    public paidAt: Date | null,
    public shippedAt: Date | null,
    public deliveredAt: Date | null,
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}
}
