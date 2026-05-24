import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import PostModal from "../components/PostModal";
import { useSidebar } from "../hooks/useSidebar";
import { useSelector } from "react-redux";
import type { RootState } from "../store/index";

const HomeLayout = () => {
  const { isOpen: isSidebarOpen, open, close } = useSidebar();
  const { isOpen, type } = useSelector((state: RootState) => state.modal);

  return (
    <div className="h-screen flex flex-col">
      {isOpen && type === 'clearCart' && <Modal />}
      {isOpen && type === 'post' && <PostModal />}
      
      <Navbar onMenuClick={open} />

      <div className="flex flex-1 overflow-hidden">    
        <Sidebar open={isSidebarOpen} onClose={close} />
        <main className="flex-1 p-4 overflow-auto">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default HomeLayout;