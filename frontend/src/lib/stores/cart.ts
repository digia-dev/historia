import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  formulaId: string
  name: string
  size: '30ml' | '50ml' | '100ml'
  price: number
  engraving?: string
  capMaterial?: 'standard' | 'walnut' | 'marble'
  quantity: number
}

interface CartState {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (formulaId: string) => void
  updateQuantity: (formulaId: string, quantity: number) => void
  clearCart: () => void
  total: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.formulaId === item.formulaId
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.formulaId === item.formulaId
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i
              ),
            }
          }
          return { items: [...state.items, item] }
        }),
      removeItem: (formulaId) =>
        set((state) => ({
          items: state.items.filter((i) => i.formulaId !== formulaId),
        })),
      updateQuantity: (formulaId, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.formulaId === formulaId ? { ...i, quantity } : i
          ),
        })),
      clearCart: () => set({ items: [] }),
      total: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    { name: 'historia-cart' }
  )
)
