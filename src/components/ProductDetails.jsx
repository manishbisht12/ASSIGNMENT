'use client';
import React from 'react';

export default function ProductDetails({ product, selectedColor, selectedSize, onColorSelect, onSizeSelect }) {
  const selectedVariant = product.variants.find(v => v.color === selectedColor);

  return (
    <div className="flex flex-col md:flex-row gap-8 p-8">
      {/* Product Image */}
      <div className="md:w-1/2 flex justify-center items-center bg-gray-100 rounded-lg overflow-hidden shadow-md">
        <img src={product.imageUrl} alt={product.name} className="w-full h-auto" />
      </div>

      {/* Product Info */}
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-4xl font-extrabold">{product.name}</h1>
        <p>{product.description}</p>
        <p className="text-2xl font-bold">${product.price}</p>

        {/* Color Selector */}
        <div>
          <h3 className="text-xl font-semibold mb-2">Color: {selectedColor}</h3>
          <div className="flex gap-2">
            {product.variants.map(v => (
              <button
                key={v.color}
                style={{ backgroundColor: v.hex }}
                className={`w-10 h-10 rounded-full border-2 ${selectedColor === v.color ? 'border-blue-500' : 'border-gray-300'}`}
                onClick={() => onColorSelect(v.color)}
                title={v.color}
              />
            ))}
          </div>
        </div>

        {/* Size Selector */}
        <div>
          <h3 className="text-xl font-semibold mb-2">Size: {selectedSize || 'Select a size'}</h3>
          <div className="flex gap-2 flex-wrap">
            {selectedVariant?.sizes.map(size => (
              <button
                key={size}
                className={`px-4 py-2 rounded border-2 font-medium ${selectedSize === size ? 'bg-blue-600 text-white border-blue-600' : 'bg-white border-gray-300'}`}
                onClick={() => onSizeSelect(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
