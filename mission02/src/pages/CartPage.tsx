import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { calculateTotals } from '../features/cart/cartSlice';
import CartList from '../components/CartList';
import Modal from '../components/Modal';

const CartPage = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.cartItems);

  useEffect(() => {
    dispatch(calculateTotals());
  }, [cartItems, dispatch]);

  return (
    <>
      <CartList />
      <Modal />
    </>
  );
};

export default CartPage;