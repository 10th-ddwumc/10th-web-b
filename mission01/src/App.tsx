import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartPage from './pages/CartPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full">
        <CartPage />
      </main>
      <Footer />
    </div>
  );
}

export default App;