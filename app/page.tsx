import Navbar from '@/app/components/Navbar';
import ProductGrid from '@/app/components/ProductGrid';
import CartDrawer from '@/app/components/CartDrawer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <div className="max-w-7xl mx-auto">
          <div className="px-4 py-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">All Products</h2>
            <ProductGrid />
          </div>
        </div>
      </main>
      <CartDrawer />
    </div>
  );
}


