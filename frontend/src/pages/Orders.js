import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getOrders, getOrder } from '../services/api';
import { toast } from 'react-toastify';
import './Orders.css';

const STATUS_LABELS = {
  pending: 'In Attesa',
  processing: 'In Elaborazione',
  shipped: 'Spedito',
  delivered: 'Consegnato',
  cancelled: 'Annullato',
};

const STATUS_COLORS = {
  pending: '#f0a500',
  processing: '#1a73e8',
  shipped: '#7b1fa2',
  delivered: '#2e7d32',
  cancelled: '#c62828',
};

const formatPrice = (price) =>
  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(price);

const formatDate = (date) =>
  new Date(date).toLocaleDateString('it-IT', { year: 'numeric', month: 'long', day: 'numeric' });

/* ── Dettaglio singolo ordine ── */
export const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder(id)
      .then(res => setOrder(res.data))
      .catch(() => toast.error('Ordine non trovato'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading">Caricamento...</div>;
  if (!order) return <div className="container"><p>Ordine non trovato.</p></div>;

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-header">
          <h1>Ordine #{order.order_number}</h1>
          <Link to="/orders" className="btn-link">← Tutti gli ordini</Link>
        </div>

        <div className="order-detail-layout">
          <div className="order-main">
            <div className="order-card">
              <div className="order-status-row">
                <span
                  className="order-status"
                  style={{ background: STATUS_COLORS[order.status] + '22', color: STATUS_COLORS[order.status] }}
                >
                  {STATUS_LABELS[order.status]}
                </span>
                <span className="order-date">{formatDate(order.created_at)}</span>
              </div>

              <h3>Prodotti</h3>
              {order.items.map(item => (
                <div key={item.id} className="order-item">
                  <div>
                    <div className="order-item-name">{item.product?.name}</div>
                    <div className="order-item-qty">Quantità: {item.quantity}</div>
                  </div>
                  <div className="order-item-price">{formatPrice(item.price * item.quantity)}</div>
                </div>
              ))}
            </div>

            <div className="order-card">
              <h3>Indirizzo di Spedizione</h3>
              <p>{order.shipping_name}</p>
              <p>{order.shipping_address}</p>
              <p>{order.shipping_city}, {order.shipping_postal_code}</p>
              <p>{order.shipping_country}</p>
              <p>{order.shipping_phone}</p>
            </div>
          </div>

          <div className="order-sidebar">
            <div className="order-card">
              <h3>Riepilogo</h3>
              <div className="summary-row"><span>Subtotale</span><span>{formatPrice(order.subtotal)}</span></div>
              <div className="summary-row"><span>Spedizione</span><span>{formatPrice(order.shipping_cost)}</span></div>
              <div className="summary-row"><span>IVA</span><span>{formatPrice(order.tax)}</span></div>
              <div className="summary-total"><span>Totale</span><span>{formatPrice(order.total)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Lista ordini ── */
const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders()
      .then(res => setOrders(res.data.results || res.data))
      .catch(() => toast.error('Errore nel caricamento degli ordini'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Caricamento...</div>;

  return (
    <div className="orders-page">
      <div className="container">
        <h1>I miei Ordini</h1>
        {orders.length === 0 ? (
          <div className="orders-empty">
            <p>Non hai ancora effettuato ordini.</p>
            <Link to="/products" className="btn-primary">Inizia lo Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <Link key={order.id} to={`/orders/${order.id}`} className="order-row">
                <div>
                  <div className="order-row-number">#{order.order_number}</div>
                  <div className="order-row-date">{formatDate(order.created_at)}</div>
                </div>
                <div className="order-row-items">{order.items?.length || 0} prodotti</div>
                <span
                  className="order-status"
                  style={{ background: STATUS_COLORS[order.status] + '22', color: STATUS_COLORS[order.status] }}
                >
                  {STATUS_LABELS[order.status]}
                </span>
                <div className="order-row-total">{formatPrice(order.total)}</div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
