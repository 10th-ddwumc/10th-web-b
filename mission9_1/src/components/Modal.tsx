import { useDispatch } from "react-redux";
import { closeModal } from "../features/modal/modalSlice";
import { clearCart } from "../features/cart/cartSlice";

const Modal = () => {
    const dispatch = useDispatch();

    return (
        <aside className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full mx-4 transform animate-in zoom-in-95 duration-200">
                <h4 className="text-xl font-bold text-gray-900 text-center mb-6 leading-relaxed">
                    장바구니의 모든 상품을<br />정말 삭제하시겠습니까?
                </h4>
                <div className="flex gap-4">
                    <button 
                        type="button"
                        onClick={() => dispatch(closeModal())}
                        className="flex-1 py-3 px-6 bg-gray-100 text-gray-600 rounded-2xl font-black hover:bg-gray-200 transition-all active:scale-95"
                    >
                        아니요
                    </button>
                    <button 
                        type="button"
                        onClick={() => {
                            dispatch(clearCart());
                            dispatch(closeModal());
                        }}
                        className="flex-1 py-3 px-6 bg-red-500 text-white rounded-2xl font-black hover:bg-red-600 transition-all shadow-lg shadow-red-200 active:scale-95"
                    >
                        네
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Modal;
