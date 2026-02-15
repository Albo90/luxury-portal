import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toggleWishlist } from '../services/api';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleToggleWishlist = async () => {
    if (!isAuthenticated) {
      toast.warning('Effettua il login per usare la wishlist');
      return;
    }
    try {
      const res = await toggleWishlist(product.id);
      toast.success(res.data.in_wishlist ? 'Aggiunto alla wishlist' : 'Rimosso dalla wishlist');
    } catch (error) {
      toast.error('Errore nella wishlist');
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.warning('Effettua il login per aggiungere prodotti al carrello');
      return;
    }

    try {
      await addToCart(product.id);
      toast.success('Prodotto aggiunto al carrello');
    } catch (error) {
      toast.error('Errore nell\'aggiunta al carrello');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <Link to={`/products/${product.slug}`}>
          <img 
            src={product.primary_image || '/placeholder.jpg'} 
            alt={product.name}
          />
        </Link>
        {product.is_featured && (
          <span className="badge-featured">In Evidenza</span>
        )}
        <button className="btn-wishlist" onClick={handleToggleWishlist}>
          <FaHeart />
        </button>
      </div>

      <div className="product-info">
        <div className="product-brand">{product.brand_name}</div>
        <Link to={`/products/${product.slug}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <div className="product-category">{product.category_name}</div>
        
        {product.average_rating && (
          <div className="product-rating">
            {'★'.repeat(Math.round(product.average_rating))}
            {'☆'.repeat(5 - Math.round(product.average_rating))}
            <span>({product.average_rating.toFixed(1)})</span>
          </div>
        )}

        <div className="product-footer">
          <div className="product-price">{formatPrice(product.price)}</div>
          <button 
            className="btn-add-cart"
            onClick={handleAddToCart}
            disabled={!product.is_available}
          >
            <FaShoppingCart /> Aggiungi
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
