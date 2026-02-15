import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../services/api';
import { toast } from 'react-toastify';
import './Checkout.css';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const profile = user?.profile || {};

  const [formData, setFormData] = useState({
    shipping_name: `${user?.first_name || ''} ${user?.last_name || ''}`.trim() || user?.username || '',
    shipping_address: profile.address || '',
    shipping_city: profile.city || '',
    shipping_country: profile.country || '',
    shipping_postal_code: profile.postal_code || '',
    shipping_phone: profile.phone || '',
    payment_method: 'card',
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  const formatPrice = (price) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(price);

  const subtotal = cart?.total || 0;
  const shipping = subtotal > 500 ? 0 : 20;
  const tax = subtotal * 0.22;
  const total = subtotal + shipping + tax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await createOrder(formData);
      await clearCart();
      toast.success('Ordine confermato!');
      navigate(`/orders/${res.data.id}`);
    } catch (err) {
      const msg = err.response?.data?.error || 'Errore nella creazione dell\'ordine';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Checkout</h1>
        <form onSubmit={handleSubmit} className="checkout-layout">

          {/* Left: form */}
          <div className="checkout-form-section">
            <div className="checkout-card">
              <h2>Dati di Spedizione</h2>
              <div className="form-group">
                <label>Nome completo</label>
                <input type="text" name="shipping_name" value={formData.shipping_name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Indirizzo</label>
                <input type="text" name="shipping_address" value={formData.shipping_address} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Città</label>
                  <input type="text" name="shipping_city" value={formData.shipping_city} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>CAP</label>
                  <input type="text" name="shipping_postal_code" value={formData.shipping_postal_code} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label>Paese</label>
                <input type="text" name="shipping_country" value={formData.shipping_country} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Telefono</label>
                <input type="tel" name="shipping_phone" value={formData.shipping_phone} onChange={handleChange} required />
              </div>
            </div>

            <div className="checkout-card">
              <h2>Metodo di Pagamento</h2>
              <div className="payment-options">
                {[
                  { value: 'card', label: 'Carta di Credito' },
                  { value: 'paypal', label: 'PayPal' },
                  { value: 'transfer', label: 'Bonifico Bancario' },
                ].map(opt => (
                  <label key={opt.value} className={`payment-option ${formData.payment_method === opt.value ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="payment_method"
                      value={opt.value}
                      checked={formData.payment_method === opt.value}
                      onChange={handleChange}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="checkout-card">
              <h2>Note</h2>
              <div className="form-group">
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Note aggiuntive per la spedizione (opzionale)"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Right: summary */}
          <div className="checkout-summary">
            <div className="checkout-card">
              <h2>Riepilogo Ordine</h2>
              <div className="summary-items">
                {cart.items.map(item => (
                  <div key={item.id} className="summary-item">
                    <span className="summary-item-name">
                      {item.product.name} <em>x{item.quantity}</em>
                    </span>
                    <span>{formatPrice(item.total)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-divider" />
              <div className="summary-row"><span>Subtotale</span><span>{formatPrice(subtotal)}</span></div>
              <div className="summary-row"><span>Spedizione</span><span>{shipping === 0 ? 'Gratuita' : formatPrice(shipping)}</span></div>
              <div className="summary-row"><span>IVA (22%)</span><span>{formatPrice(tax)}</span></div>
              <div className="summary-total"><span>Totale</span><span>{formatPrice(total)}</span></div>
              <button type="submit" className="btn-checkout" disabled={loading}>
                {loading ? 'Conferma in corso...' : 'Conferma Ordine'}
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Checkout;
