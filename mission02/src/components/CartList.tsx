import { useAppSelector, useAppDispatch } from '../hooks/reduxHooks';
import { openModal } from '../features/modal/modalSlice';
import CartItem from './CartItem';

const CartList = () => {
  const { cartItems, total, amount } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700">
          장바구니가 비어있습니다 🛒
        </h2>
      </div>
    );
  }

  return (
    <div className="px-8 py-6">
      <div>
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="mt-8 pt-6 border-t-2 border-gray-300">
        <div className="flex justify-between items-center text-lg font-semibold">
          <span>총 수량</span>
          <span>{amount}개</span>
        </div>
        <div className="flex justify-between items-center text-xl font-bold mt-2">
          <span>총 금액</span>
          <span>${total.toLocaleString()}</span>
        </div>
      </div>

      <div className="flex justify-center mt-8">
        {/* clearCart 직접 호출 ❌ → openModal 호출 ✅ */}
        <button
          onClick={() => dispatch(openModal())}
          className="px-6 py-2 border border-gray-400 rounded text-gray-700 hover:bg-gray-100 transition font-medium"
        >
          전체 삭제
        </button>
      </div>
    </div>
  );
};

export default CartList;