import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import Modal from "../components/Modal";
import PostModal from "../components/PostModal";
import { useSidebar } from "../hooks/useSidebar";
import { useStore } from "../store/useStore";

const HomeLayout = () => {
  const { isOpen: isSidebarOpen, open, close } = useSidebar();
  const { isModalOpen, modalType } = useStore();

  return (
    <div className="h-screen flex flex-col">
      {isModalOpen && modalType === 'clearCart' && <Modal />}
      {isModalOpen && modalType === 'post' && <PostModal />}
      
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