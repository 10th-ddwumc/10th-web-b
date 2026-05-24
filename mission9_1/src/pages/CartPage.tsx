import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/index";
import { removeItem, increase, decrease, calculateTotals } from "../features/cart/cartSlice";
import { openModal } from "../features/modal/modalSlice";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, ShoppingBag } from "lucide-react";

const CartPage = () => {
    const { cartItems, amount, total } = useSelector((state: RootState) => state.cart);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(calculateTotals());
    }, [cartItems, dispatch]);

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <ShoppingBag size={64} className="text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-500 mb-4">장바구니가 비어있습니다.</h2>
                <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">
                    음반 구경하러 가기
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">당신의 장바구니</h1>
                <button 
                    onClick={() => dispatch(openModal({ type: 'clearCart' }))}
                    className="text-red-500 border border-red-200 px-3 py-1 rounded-lg hover:bg-red-50 transition-colors text-sm font-bold"
                >
                    장바구니 비우기
                </button>
            </div>

            <div className="space-y-4">
                {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:border-blue-200 transition-all">
                        <div className="w-24 h-24 flex-shrink-0">
                            <img 
                                src={item.img} 
                                alt={item.title} 
                                className="w-full h-full object-cover rounded-xl"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-lg text-gray-900 truncate">{item.title}</h3>
                            <p className="text-gray-500 text-sm mb-2">{item.singer || 'Unknown Artist'}</p>
                            <p className="text-blue-600 font-black">
                                {Number(item.price).toLocaleString()}원
                            </p>
                        </div>
                        
                        <div className="flex flex-col items-center gap-2">
                             <div className="flex items-center bg-gray-50 rounded-xl p-1 border">
                                <button 
                                    onClick={() => dispatch(decrease(item.id))}
                                    className="p-1.5 hover:bg-white hover:text-blue-600 rounded-lg transition-all text-gray-400"
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="font-bold min-w-[32px] text-center text-gray-700">{item.amount}</span>
                                <button 
                                    onClick={() => dispatch(increase(item.id))}
                                    className="p-1.5 hover:bg-white hover:text-blue-600 rounded-lg transition-all text-gray-400"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                            <button 
                                onClick={() => dispatch(removeItem(item.id))}
                                className="text-xs text-gray-400 hover:text-red-500 font-bold transition-colors"
                            >
                                삭제하기
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 pt-8 border-t border-dashed border-gray-200">
                <div className="bg-gray-50 p-6 rounded-3xl space-y-4">
                    <div className="flex justify-between items-center text-gray-600 font-bold">
                        <span>총 수량</span>
                        <span className="text-gray-900">{amount}개</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                        <span className="text-xl font-bold text-gray-800">최종 결제 금액</span>
                        <span className="text-3xl font-black text-blue-600">{total.toLocaleString()}원</span>
                    </div>
                    <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 mt-4 active:scale-[0.98]">
                        주문하기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
