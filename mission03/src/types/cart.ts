export interface CartItem {
  id: string;
  title: string;
  singer: string;
  price: string;
  img: string;
  amount: number;
}

// Cart Store 타입
export interface CartStore {
  // 상태
  cartItems: CartItem[];
  amount: number;
  total: number;
  // 액션
  increase: (id: string) => void;
  decrease: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  calculateTotals: () => void;
}

// Modal Store 타입
export interface ModalStore {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}