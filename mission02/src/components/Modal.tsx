import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { closeModal } from '../features/modal/modalSlice';
import { clearCart } from '../features/cart/cartSlice';

const Modal = () => {
  const isOpen = useAppSelector((state) => state.modal.isOpen);
  const dispatch = useAppDispatch();

  if (!isOpen) return null;

  const handleConfirm = () => {
    dispatch(clearCart());
    dispatch(closeModal());
  };

  const handleCancel = () => {
    dispatch(closeModal());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg px-8 py-6 shadow-xl min-w-[320px]">
        <h2 className="text-lg font-semibold text-center text-gray-900">
          정말 삭제하시겠습니까?
        </h2>
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={handleCancel}
            className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded transition font-medium"
          >
            아니요
          </button>
          <button
            onClick={handleConfirm}
            className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded transition font-medium"
          >
            네
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;