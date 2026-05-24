import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import cartItems from '../../constants/cartItems';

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
  amount: number; // 전체 수량
  total: number;  // 전체 금액
}

const initialState: CartState = {
  cartItems: (Array.isArray(cartItems) ? cartItems : []).map(item => ({
    ...item,
    amount: Number(item.amount) || 1
  })),
  amount: 0,
  total: 0,
};

const calculateTotalsInternal = (state: CartState) => {
  let amount = 0;
  let total = 0;
  state.cartItems.forEach(item => {
    amount += item.amount;
    total += item.amount * Number(item.price);
  });
  state.amount = amount;
  state.total = total;
};

// 초기값 계산
calculateTotalsInternal(initialState);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: (state) => {
      state.cartItems = [];
      state.amount = 0;
      state.total = 0;
    },
    removeItem: (state, action: PayloadAction<string | number>) => {
      state.cartItems = state.cartItems.filter(item => item.id !== action.payload);
      calculateTotalsInternal(state);
    },
    increase: (state, action: PayloadAction<string | number>) => {
      const item = state.cartItems.find(item => item.id === action.payload);
      if (item) {
        item.amount += 1;
      }
      calculateTotalsInternal(state);
    },
    decrease: (state, action: PayloadAction<string | number>) => {
      const item = state.cartItems.find(item => item.id === action.payload);
      if (item) {
        item.amount -= 1;
        if (item.amount < 1) {
            state.cartItems = state.cartItems.filter(i => i.id !== action.payload);
        }
      }
      calculateTotalsInternal(state);
    },
    calculateTotals: (state) => {
      calculateTotalsInternal(state);
    },
    addItem: (state, action: PayloadAction<any>) => {
        const existingItem = state.cartItems.find(item => item.id === action.payload.id);
        if (existingItem) {
            existingItem.amount += 1;
        } else {
            state.cartItems.push({
                ...action.payload,
                amount: 1,
                price: action.payload.price || 0,
                img: action.payload.img || action.payload.thumbnail
            });
        }
        calculateTotalsInternal(state);
    }
  },
});

export const { clearCart, removeItem, increase, decrease, calculateTotals, addItem } = cartSlice.actions;
export default cartSlice.reducer;
