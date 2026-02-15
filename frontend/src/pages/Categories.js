import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCategories } from '../services/api';
import './Categories.css';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories()
      .then(res => setCategories(res.data.results || res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Caricamento...</div>;

  return (
    <div className="categories-page">
      <div className="container">
        <h1>Categorie</h1>
        <div className="categories-grid-full">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="category-card-full"
            >
              <div className="category-card-img">
                <img src={cat.image || '/placeholder.jpg'} alt={cat.name} />
              </div>
              <div className="category-card-body">
                <h2>{cat.name}</h2>
                {cat.description && <p>{cat.description}</p>}
                <span className="category-link">Esplora →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
