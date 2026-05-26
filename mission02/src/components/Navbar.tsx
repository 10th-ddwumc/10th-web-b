import { useAppSelector } from '../hooks/reduxHooks';

const Navbar = () => {
  const amount = useAppSelector((state) => state.cart.amount);

  return (
    <nav className="bg-slate-800 text-white px-8 py-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Ohtani Ahn</h1>
      <div className="relative flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <span className="text-lg font-semibold">{amount}</span>
      </div>
    </nav>
  );
};

export default Navbar;