'use client';

import Image from 'next/image';
import { Product } from '@/lib/products';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/product/${product.id}`);
  };

  return (
    <div 
      className="cursor-pointer group hover:shadow-lg transition-shadow duration-200"
      onClick={handleClick}
    >
      <div className="aspect-square relative overflow-hidden rounded-lg bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-200"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
        />
      </div>
      <div className="mt-2 text-center">
        <h3 className="text-xs font-medium text-gray-900 truncate">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          ${product.price}
        </p>
      </div>
    </div>
  );
}
