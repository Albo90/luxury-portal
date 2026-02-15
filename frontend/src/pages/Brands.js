import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBrands } from '../services/api';
import './Categories.css';

const Brands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBrands()
      .then(res => setBrands(res.data.results || res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Caricamento...</div>;

  return (
    <div className="categories-page">
      <div className="container">
        <h1>Brand</h1>
        <div className="brands-grid">
          {brands.map(brand => (
            <Link
              key={brand.id}
              to={`/products?brand=${brand.slug}`}
              className="brand-card"
            >
              <div className="brand-logo">
                {brand.logo
                  ? <img src={brand.logo} alt={brand.name} />
                  : <span className="brand-initials">{brand.name.charAt(0)}</span>
                }
              </div>
              <div className="brand-info">
                <h2>{brand.name}</h2>
                {brand.country && <p className="brand-country">{brand.country}</p>}
                {brand.founded_year && <p className="brand-year">Est. {brand.founded_year}</p>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Brands;
