import React from 'react';

function ProductCard({ product, onClick }) {
  return (
    <div
      className="border rounded p-4 hover:shadow cursor-pointer"
      onClick={onClick}
    >
      {product.image_url && (
        <img src={product.image_url} alt={product.name} className="h-48 w-full object-cover mb-4" />
      )}
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-sm text-gray-600">{product.category_name}</p>
      <p className="mt-2 font-bold">${product.price}</p>
    </div>
  );
}

export default ProductCard;
