import { create } from 'zustand';
import cartItemsMock from '../constants/cartItems';

export interface CartItem {
  id: string | number;
  title: string;
  singer?: string;
  price: string | number;
  img: string;
  amount: number;
}

interface CartState {
  cartItems: CartItem[];
  amount: number;
  total: number;
  
  // Modal state
  isModalOpen: boolean;
  modalType: 'clearCart' | 'post' | null;
  modalData: any | null;
}

interface CartActions {
  increase: (id: string | number) => void;
  decrease: (id: string | number) => void;
  removeItem: (id: string | number) => void;
  clearCart: () => void;
  calculateTotals: () => void;
  addItem: (item: any) => void;
  
  // Modal actions
  openModal: (payload: { type: 'clearCart' | 'post', data?: any }) => void;
  closeModal: () => void;
}

const calculateTotalsInternal = (items: CartItem[]) => {
  let amount = 0;
  let total = 0;
  items.forEach(item => {
    amount += item.amount;
    total += item.amount * Number(item.price);
  });
  return { amount, total };
};

const initialCartItems = (Array.isArray(cartItemsMock) ? cartItemsMock : []).map(item => ({
  ...item,
  amount: Number(item.amount) || 1
}));

const { amount: initialAmount, total: initialTotal } = calculateTotalsInternal(initialCartItems);

export const useStore = create<CartState & CartActions>((set) => ({
  // Initial State
  cartItems: initialCartItems,
  amount: initialAmount,
  total: initialTotal,
  isModalOpen: false,
  modalType: null,
  modalData: null,

  // Actions
  increase: (id) => set((state) => {
    const newItems = state.cartItems.map(item => 
      item.id === id ? { ...item, amount: item.amount + 1 } : item
    );
    return { 
      cartItems: newItems,
      ...calculateTotalsInternal(newItems)
    };
  }),

  decrease: (id) => set((state) => {
    let newItems = state.cartItems.map(item => 
      item.id === id ? { ...item, amount: item.amount - 1 } : item
    );
    
    // Auto-remove if amount < 1
    newItems = newItems.filter(item => item.amount >= 1);
    
    return { 
      cartItems: newItems,
      ...calculateTotalsInternal(newItems)
    };
  }),

  removeItem: (id) => set((state) => {
    const newItems = state.cartItems.filter(item => item.id !== id);
    return { 
      cartItems: newItems,
      ...calculateTotalsInternal(newItems)
    };
  }),

  clearCart: () => set({ 
    cartItems: [], 
    amount: 0, 
    total: 0 
  }),

  calculateTotals: () => set((state) => ({
    ...calculateTotalsInternal(state.cartItems)
  })),

  addItem: (item) => set((state) => {
    const existingItem = state.cartItems.find(i => i.id === item.id);
    let newItems;
    if (existingItem) {
      newItems = state.cartItems.map(i =>
        i.id === item.id ? { ...i, amount: i.amount + 1 } : i
      );
    } else {
      newItems = [...state.cartItems, {
        ...item,
        amount: 1,
        price: item.price || 0,
        img: item.img || item.thumbnail
      }];
    }
    return { 
      cartItems: newItems,
      ...calculateTotalsInternal(newItems)
    };
  }),

  openModal: (payload) => set({
    isModalOpen: true,
    modalType: payload.type,
    modalData: payload.data || null
  }),

  closeModal: () => set({
    isModalOpen: false,
    modalType: null,
    modalData: null
  })
}));
