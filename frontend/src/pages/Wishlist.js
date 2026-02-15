import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import { getWishlist, toggleWishlist } from '../services/api';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';
import './Wishlist.css';

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await getWishlist();
      setItems(res.data.results || res.data);
    } catch (err) {
      toast.error('Errore nel caricamento della wishlist');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await toggleWishlist(productId);
      setItems(items.filter(item => item.product.id !== productId));
      toast.success('Rimosso dalla wishlist');
    } catch (err) {
      toast.error('Errore nella rimozione');
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await addToCart(productId);
      toast.success('Aggiunto al carrello');
    } catch (err) {
      toast.error('Errore nell\'aggiunta al carrello');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(price);
  };

  if (loading) return <div className="loading">Caricamento...</div>;

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1>La mia Wishlist</h1>
        {items.length === 0 ? (
          <div className="wishlist-empty">
            <p>La tua wishlist è vuota.</p>
            <Link to="/products" className="btn-primary">Esplora i prodotti</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {items.map(item => (
              <div key={item.id} className="wishlist-card">
                <Link to={`/products/${item.product.slug}`}>
                  <img
                    src={item.product.primary_image || '/placeholder.jpg'}
                    alt={item.product.name}
                  />
                </Link>
                <div className="wishlist-card-info">
                  <div className="wishlist-brand">{item.product.brand_name}</div>
                  <Link to={`/products/${item.product.slug}`}>
                    <h3>{item.product.name}</h3>
                  </Link>
                  <div className="wishlist-price">{formatPrice(item.product.price)}</div>
                  <div className="wishlist-actions">
                    <button
                      className="btn-primary"
                      onClick={() => handleAddToCart(item.product.id)}
                    >
                      Aggiungi al carrello
                    </button>
                    <button
                      className="btn-remove"
                      onClick={() => handleRemove(item.product.id)}
                      title="Rimuovi"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
