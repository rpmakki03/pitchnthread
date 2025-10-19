'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { useCartStore } from '@/store/cart';
import { Product } from '@/lib/products';

interface AddToCartButtonProps {
  product: Product;
  selectedSize: string;
}

export default function AddToCartButton({ product, selectedSize }: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = async () => {
    if (!selectedSize) return;
    
    setIsAdding(true);
    addItem(product, selectedSize);
    
    // Show feedback
    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  return (
    <Button
      onClick={handleAddToCart}
      disabled={!selectedSize || isAdding}
      className="w-full"
    >
      {isAdding ? 'Adding...' : 'Add to Cart'}
    </Button>
  );
}

