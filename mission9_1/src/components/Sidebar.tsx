import { Link, useLocation } from "react-router-dom";
import { Home, User, LogIn, UserPlus, X, ShoppingCart } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/index";
import { calculateTotals } from "../store/cartSlice";
import { useEffect } from "react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const Sidebar = ({ open, onClose }: SidebarProps) => {
  const location = useLocation();
  const { accessToken } = useAuth();
  const { amount, cartItems } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(calculateTotals());
  }, [cartItems, dispatch]);

  const menuItems = [
    { name: "홈", path: "/", icon: <Home size={20} /> },
    { name: "장바구니", path: "/cart", icon: <ShoppingCart size={20} />, count: amount },
    { name: "마이페이지", path: "/my", icon: <User size={20} />, protected: true },
  ];

  const authItems = [
    { name: "로그인", path: "/login", icon: <LogIn size={20} /> },
    { name: "회원가입", path: "/signup", icon: <UserPlus size={20} /> },
  ];

  const filteredItems = menuItems.filter(item => !item.protected || accessToken);

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <aside 
        className={`fixed md:static inset-y-0 left-0 w-64 bg-white border-r z-40 transform transition-transform duration-300 ease-in-out md:transform-none ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <h1 className="text-2xl font-black text-blue-600 tracking-tighter">ALBUM STORE</h1>
            <button onClick={onClose} className="md:hidden p-2 hover:bg-gray-100 rounded-lg">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 px-4 py-2 space-y-2">
            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-4 mb-4">
                MENU
            </div>
            {filteredItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center justify-between p-4 rounded-2xl font-bold transition-all ${location.pathname === item.path ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-gray-50 hover:text-blue-600'}`}
              >
                <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.name}</span>
                </div>
                {item.count !== undefined && item.count > 0 && (
                    <span className={`text-[10px] w-5 h-5 flex items-center justify-center rounded-full ${location.pathname === item.path ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'}`}>
                        {item.count}
                    </span>
                )}
              </Link>
            ))}

            {!accessToken && (
              <>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-4 mt-10 mb-4">
                    ACCOUNT
                </div>
                {authItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center gap-3 p-4 rounded-2xl font-bold transition-all ${location.pathname === item.path ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-gray-50 hover:text-blue-600'}`}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </Link>
                ))}
              </>
            )}
          </nav>

          <div className="p-6">
            <div className="p-4 bg-blue-50 rounded-3xl">
                <p className="text-xs font-bold text-blue-600 mb-1">New Arrivals</p>
                <p className="text-[10px] text-blue-400 font-medium">Check out latest albums</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
