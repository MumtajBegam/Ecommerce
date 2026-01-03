import React from 'react';
import ProductCard from './ProductCard';

function ProductList({ products, onSelect }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {products.map(prod => (
        <ProductCard key={prod.id} product={prod} onClick={() => onSelect(prod.id)} />
      ))}
    </div>
  );
}

export default ProductList;
