import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ProductDetail({ id, onBack }) {
  const [prod, setProd] = useState(null);

  useEffect(() => {
    axios.get(`/api/products/${id}/`).then(res => setProd(res.data));
  }, [id]);

  if (!prod) return <div>Loading…</div>;

  return (
    <div>
      <button onClick={onBack} className="text-blue-500 mb-4">← Back</button>
      <div className="border rounded p-4">
        {prod.image_url && (
          <img src={prod.image_url} alt={prod.name} className="max-w-[300px] max-h-[300px] object-contain rounded-lg bg-white" />
        )}
        <h2 className="text-2xl font-bold">{prod.name}</h2>
        <p className="text-gray-600">{prod.category_name}</p>
        <p className="mt-2">${prod.price}</p>
        <p className="mt-4">{prod.description}</p>
      </div>
    </div>
  );
}

export default ProductDetail;
