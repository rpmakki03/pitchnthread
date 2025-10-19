'use client';

import { useState } from 'react';
import { Button } from './ui/button';

interface SizeSelectorProps {
  selectedSize: string;
  onSizeChange: (size: string) => void;
}

const sizes = ['S', 'M', 'L', 'XL'];

export default function SizeSelector({ selectedSize, onSizeChange }: SizeSelectorProps) {
  return (
    <div className="space-y-2">
      <h4 className="text-sm font-medium text-gray-900">Size</h4>
      <div className="flex gap-2">
        {sizes.map((size) => (
          <Button
            key={size}
            variant={selectedSize === size ? "default" : "outline"}
            size="sm"
            onClick={() => onSizeChange(size)}
            className="w-10 h-10 p-0"
          >
            {size}
          </Button>
        ))}
      </div>
    </div>
  );
}

