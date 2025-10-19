'use client';

import { useParams, useRouter } from 'next/navigation';
import { products } from '@/lib/products';
import { Modal } from '@/app/components/ui/modal';
import ProductDetail from '@/app/components/ProductDetail';
import Navbar from '@/app/components/Navbar';
import CartDrawer from '@/app/components/CartDrawer';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const product = products.find(p => p.id === params.id);

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
          <button 
            onClick={() => router.push('/')}
            className="text-blue-600 hover:text-blue-800"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-7xl mx-auto">
        <ProductDetail 
          product={product} 
          onClose={() => router.push('/')} 
        />
      </main>
      <CartDrawer />
    </div>
  );
}


