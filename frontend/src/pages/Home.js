import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getFeaturedProducts, getNewArrivals, getCategories } from '../services/api';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [featured, arrivals, cats] = await Promise.all([
        getFeaturedProducts(),
        getNewArrivals(),
        getCategories()
      ]);
      
      setFeaturedProducts(featured.data);
      setNewArrivals(arrivals.data);
      setCategories(cats.data.results);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Caricamento...</div>;
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-abstract" aria-hidden="true">
          <span className="ha-orb ha-orb-1"></span>
          <span className="ha-orb ha-orb-2"></span>
          <span className="ha-orb ha-orb-3"></span>
          <span className="ha-stroke ha-stroke-1"></span>
          <span className="ha-stroke ha-stroke-2"></span>
          <span className="ha-dot ha-dot-1"></span>
          <span className="ha-dot ha-dot-2"></span>
          <span className="ha-dot ha-dot-3"></span>
        </div>
        <div className="hero-content">
          <h1>Benvenuto nel Mondo del Lusso</h1>
          <p>Scopri prodotti esclusivi dai migliori brand internazionali</p>
          <Link to="/products" className="btn-hero">
            Esplora la Collezione
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2>Categorie</h2>
          <div className="categories-grid">
            {categories.slice(0, 6).map((category) => (
              <Link 
                key={category.id} 
                to={`/products?category=${category.slug}`}
                className="category-card"
              >
                <img 
                  src={category.image || '/placeholder.jpg'} 
                  alt={category.name}
                />
                <h3>{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2>Prodotti in Evidenza</h2>
            <Link to="/featured" className="view-all">Vedi tutti</Link>
          </div>
          <div className="products-grid">
            {featuredProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="products-section bg-light">
        <div className="container">
          <div className="section-header">
            <h2>Nuovi Arrivi</h2>
            <Link to="/new-arrivals" className="view-all">Vedi tutti</Link>
          </div>
          <div className="products-grid">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="container">
          <h2>Resta Aggiornato</h2>
          <p>Iscriviti alla newsletter per ricevere offerte esclusive</p>
          <form className="newsletter-form">
            <input type="email" placeholder="La tua email" />
            <button type="submit" className="btn-primary">Iscriviti</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
