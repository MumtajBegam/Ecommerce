import React from 'react';

function CategoryFilter({ categories, selected, onSelect, onSearch }) {
  return (
    <div className="flex mb-4">
      <select
        className="border p-2 mr-2"
        value={selected}
        onChange={e => onSelect(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Search..."
        className="border p-2 flex-grow"
        onChange={e => onSearch(e.target.value)}
      />
    </div>
  );
}

export default CategoryFilter;
