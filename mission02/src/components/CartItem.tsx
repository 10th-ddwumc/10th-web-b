import { useAppDispatch } from '../hooks/reduxHooks';
import { increase, decrease } from '../features/cart/cartSlice';
import type { CartItem as CartItemType } from '../types/cart';

interface Props {
  item: CartItemType;
}

const CartItem = ({ item }: Props) => {
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center justify-between py-5 border-b border-gray-200">
      <div className="flex items-center gap-5 flex-1">
        <img
          src={item.img}
          alt={item.title}
          className="w-20 h-20 object-cover rounded"
        />
        <div className="flex flex-col">
          <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
          <p className="text-sm text-gray-500 mt-1">{item.singer}</p>
          <p className="text-base font-semibold text-gray-800 mt-1">
            ${item.price}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => dispatch(decrease({ id: item.id }))}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded font-bold transition"
        >
          -
        </button>
        <div className="w-10 h-8 flex items-center justify-center border border-gray-300 rounded">
          {item.amount}
        </div>
        <button
          onClick={() => dispatch(increase({ id: item.id }))}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded font-bold transition"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default CartItem;