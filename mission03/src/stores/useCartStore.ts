import { create } from 'zustand';
import cartItems from '../constants/cartItems';
import type { CartStore } from '../types/cart';

export const useCartStore = create<CartStore>((set) => ({
  // 초기 상태
  cartItems: cartItems,
  amount: 0,
  total: 0,

  // 수량 증가
  increase: (id) =>
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.id === id ? { ...item, amount: item.amount + 1 } : item
      ),
    })),

  // 수량 감소 (0 이하면 자동 삭제)
  decrease: (id) =>
    set((state) => {
      const updated = state.cartItems
        .map((item) =>
          item.id === id ? { ...item, amount: item.amount - 1 } : item
        )
        .filter((item) => item.amount > 0);
      return { cartItems: updated };
    }),

  // 특정 아이템 삭제
  removeItem: (id) =>
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== id),
    })),

  // 전체 삭제
  clearCart: () => set({ cartItems: [], amount: 0, total: 0 }),

  // 합계 계산
  calculateTotals: () =>
    set((state) => {
      let amount = 0;
      let total = 0;
      state.cartItems.forEach((item) => {
        amount += item.amount;
        total += item.amount * Number(item.price);
      });
      return { amount, total };
    }),
}));