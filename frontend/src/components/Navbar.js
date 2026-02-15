import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser, FaHeart } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { user, isAuthenticated, logout } = useAuth();
  const { getItemsCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-top">
          <div className="navbar-brand">
            <Link to="/">
              <h1>LUXURY PORTAL</h1>
            </Link>
          </div>

          <div className="navbar-search">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Cerca prodotti di lusso..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">
                <FaSearch />
              </button>
            </form>
          </div>

          <div className="navbar-actions">
            {isAuthenticated ? (
              <>
                <Link to="/wishlist" className="nav-icon">
                  <FaHeart />
                </Link>
                <Link to="/cart" className="nav-icon cart-icon">
                  <FaShoppingCart />
                  {getItemsCount() > 0 && (
                    <span className="cart-badge">{getItemsCount()}</span>
                  )}
                </Link>
                <div className="user-menu">
                  <FaUser />
                  <div className="dropdown">
                    <Link to="/profile">Profilo</Link>
                    <Link to="/orders">Ordini</Link>
                    <button onClick={logout}>Logout</button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-link">Login</Link>
                <Link to="/register" className="btn-primary">Registrati</Link>
              </>
            )}
          </div>
        </div>

        <div className="navbar-menu">
          <Link to="/categories">Categorie</Link>
          <Link to="/brands">Brand</Link>
          <Link to="/new-arrivals">Nuovi Arrivi</Link>
          <Link to="/featured">In Evidenza</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
