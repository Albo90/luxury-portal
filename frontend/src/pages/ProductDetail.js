import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import { getProduct } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import './ProductDetail.css';

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await getProduct(slug);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.warning('Effettua il login per aggiungere prodotti al carrello');
      return;
    }

    try {
      await addToCart(product.id, quantity);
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

  if (loading) {
    return <div className="loading">Caricamento...</div>;
  }

  if (!product) {
    return <div className="error">Prodotto non trovato</div>;
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="product-detail">
          {/* Gallery */}
          <div className="product-gallery">
            <div className="main-image">
              <img
                src={product.images[selectedImage]?.image || product.primary_image || '/placeholder.jpg'}
                alt={product.name}
              />
            </div>
            <div className="thumbnails">
              {product.images.length > 0
                ? product.images.map((image, index) => (
                    <img
                      key={image.id}
                      src={image.image}
                      alt={`${product.name} ${index + 1}`}
                      className={selectedImage === index ? 'active' : ''}
                      onClick={() => setSelectedImage(index)}
                    />
                  ))
                : product.primary_image && (
                    <img
                      src={product.primary_image}
                      alt={product.name}
                      className="active"
                    />
                  )
              }
            </div>
          </div>

          {/* Info */}
          <div className="product-info-detail">
            <div className="product-brand-detail">{product.brand.name}</div>
            <h1>{product.name}</h1>
            <div className="product-category-detail">{product.category.name}</div>

            {product.average_rating && (
              <div className="product-rating-detail">
                {'★'.repeat(Math.round(product.average_rating))}
                {'☆'.repeat(5 - Math.round(product.average_rating))}
                <span>({product.total_reviews} recensioni)</span>
              </div>
            )}

            <div className="product-price-detail">
              {formatPrice(product.price)}
            </div>

            <div className="product-description">
              <h3>Descrizione</h3>
              <p>{product.description}</p>
            </div>

            {/* Specifiche */}
            <div className="product-specs">
              {product.material && (
                <div className="spec">
                  <strong>Materiale:</strong> {product.material}
                </div>
              )}
              {product.color && (
                <div className="spec">
                  <strong>Colore:</strong> {product.color}
                </div>
              )}
              {product.size && (
                <div className="spec">
                  <strong>Dimensioni:</strong> {product.size}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="product-actions">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>

              <button 
                className="btn-add-cart-large"
                onClick={handleAddToCart}
                disabled={!product.is_available || product.stock < quantity}
              >
                <FaShoppingCart /> Aggiungi al Carrello
              </button>

              <button className="btn-wishlist-large">
                <FaHeart /> Aggiungi ai Preferiti
              </button>
            </div>

            {product.stock < 10 && product.stock > 0 && (
              <div className="stock-warning">
                Solo {product.stock} pezzi disponibili!
              </div>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className="product-reviews">
          <h2>Recensioni</h2>
          {product.reviews.length > 0 ? (
            <div className="reviews-list">
              {product.reviews.map((review) => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <strong>{review.user_name}</strong>
                    <div className="review-rating">
                      {'★'.repeat(review.rating)}
                      {'☆'.repeat(5 - review.rating)}
                    </div>
                  </div>
                  <p>{review.comment}</p>
                  <small>{new Date(review.created_at).toLocaleDateString('it-IT')}</small>
                </div>
              ))}
            </div>
          ) : (
            <p>Nessuna recensione ancora</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
