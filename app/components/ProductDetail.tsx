'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Product, products } from '@/lib/products';
import { Button } from './ui/button';
import SizeSelector from './SizeSelector';
import AddToCartButton from './AddToCartButton';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState('');
  const router = useRouter();
  
  const currentIndex = products.findIndex(p => p.id === product.id);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < products.length - 1;

  const goToPrevious = () => {
    if (hasPrevious) {
      router.push(`/product/${products[currentIndex - 1].id}`);
    }
  };

  const goToNext = () => {
    if (hasNext) {
      router.push(`/product/${products[currentIndex + 1].id}`);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
        <Button variant="ghost" size="sm" onClick={onClose}>
          ✕
        </Button>
      </div>
      
      <div className="max-w-2xl mx-auto">
        {/* Image with navigation arrows */}
        <div className="relative">
          <div className="aspect-square relative overflow-hidden rounded-lg bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          
          {/* Navigation arrows */}
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrevious}
            disabled={!hasPrevious}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white/90 disabled:opacity-30"
          >
            ‹
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNext}
            disabled={!hasNext}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white/90 disabled:opacity-30"
          >
            ›
          </Button>
        </div>
        
        {/* Product details below image */}
        <div className="mt-6 space-y-6">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900">${product.price}</h3>
          </div>
          
          <div className="flex justify-center">
            <SizeSelector 
              selectedSize={selectedSize} 
              onSizeChange={setSelectedSize} 
            />
          </div>
          
          <div className="max-w-xs mx-auto">
            <AddToCartButton 
              product={product} 
              selectedSize={selectedSize} 
            />
          </div>
          
          <div className="text-sm text-gray-600 text-center space-y-1">
            <p>Free shipping on orders over $50</p>
            <p>30-day return policy</p>
          </div>
        </div>
      </div>
    </div>
  );
}
