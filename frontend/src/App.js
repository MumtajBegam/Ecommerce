import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CategoryFilter from './components/CategoryFilter';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';

function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCat, setSelectedCat] = useState('');
  const [search, setSearch] = useState('');
  const [detailId, setDetailId] = useState(null);

  useEffect(() => {
    axios.get('/api/categories/').then(res => setCategories(res.data));
  }, []);

  useEffect(() => {
    let params = {};
    if (selectedCat) params.category = selectedCat;
    if (search) params.search = search;
    axios.get('/api/products/', { params }).then(res => setProducts(res.data));
  }, [selectedCat, search]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Product Catalog</h1>
      {detailId ? (
        <ProductDetail id={detailId} onBack={() => setDetailId(null)} />
      ) : (
        <>
          <CategoryFilter
            categories={categories}
            selected={selectedCat}
            onSelect={setSelectedCat}
            onSearch={setSearch}
          />
          <ProductList products={products} onSelect={setDetailId} />
        </>
      )}
    </div>
  );
}

export default App;
