import { useEffect } from 'react';
import { useCartStore } from '../stores/useCartStore';
import CartList from '../components/CartList';
import Modal from '../components/Modal';

const CartPage = () => {
  const cartItems = useCartStore((state) => state.cartItems);
  const calculateTotals = useCartStore((state) => state.calculateTotals);

  useEffect(() => {
    calculateTotals();
  }, [cartItems, calculateTotals]);

  return (
    <>
      <CartList />
      <Modal />
    </>
  );
};

export default CartPage;