import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { calculateTotals } from '../store/slices/cartSlice';
import CartList from '../components/CartList';

const CartPage = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.cartItems);

  // cartItems가 변할 때마다 합계 자동 계산
  useEffect(() => {
    dispatch(calculateTotals());
  }, [cartItems, dispatch]);

  return <CartList />;
};

export default CartPage;