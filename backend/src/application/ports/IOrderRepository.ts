import type { Order } from '@domain/entities/Order'

export interface IOrderRepository {
  findById(id: string): Promise<Order | null>
  findByUserId(userId: string): Promise<Order[]>
  create(order: Order): Promise<Order>
  update(order: Order): Promise<Order>
}
