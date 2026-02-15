import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, updateItem, removeItem, loading } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  const handleQuantityChange = async (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await updateItem(itemId, newQuantity);
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await removeItem(itemId);
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  if (loading) {
    return <div className="loading">Caricamento...</div>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="container">
          <h2>Il tuo carrello è vuoto</h2>
          <p>Inizia lo shopping e aggiungi prodotti esclusivi al tuo carrello</p>
          <Link to="/products" className="btn-primary">
            Continua lo Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Carrello</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img 
                    src={item.product.primary_image || '/placeholder.jpg'} 
                    alt={item.product.name}
                  />
                </div>

                <div className="item-info">
                  <h3>{item.product.name}</h3>
                  <p className="item-brand">{item.product.brand_name}</p>
                  <p className="item-price">{formatPrice(item.product.price)}</p>
                </div>

                <div className="item-quantity">
                  <button 
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>
                    +
                  </button>
                </div>

                <div className="item-total">
                  {formatPrice(item.total)}
                </div>

                <button 
                  className="item-remove"
                  onClick={() => handleRemove(item.id)}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Riepilogo Ordine</h3>
            
            <div className="summary-row">
              <span>Subtotale</span>
              <span>{formatPrice(cart.total)}</span>
            </div>

            <div className="summary-row">
              <span>Spedizione</span>
              <span>{cart.total > 500 ? 'Gratuita' : formatPrice(20)}</span>
            </div>

            <div className="summary-row">
              <span>IVA (22%)</span>
              <span>{formatPrice(cart.total * 0.22)}</span>
            </div>

            <div className="summary-total">
              <span>Totale</span>
              <span>
                {formatPrice(
                  cart.total + 
                  (cart.total > 500 ? 0 : 20) + 
                  (cart.total * 0.22)
                )}
              </span>
            </div>

            <button 
              className="btn-checkout"
              onClick={() => navigate('/checkout')}
            >
              Procedi al Checkout
            </button>

            <Link to="/products" className="continue-shopping">
              Continua lo Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
