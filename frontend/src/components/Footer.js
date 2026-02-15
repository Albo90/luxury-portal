import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaPinterest } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>LUXURY PORTAL</h3>
            <p>Il tuo accesso esclusivo al mondo del lusso. Prodotti selezionati dai migliori brand internazionali.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="Pinterest"><FaPinterest /></a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Shop</h4>
            <ul>
              <li><Link to="/products">Tutti i Prodotti</Link></li>
              <li><Link to="/new-arrivals">Nuovi Arrivi</Link></li>
              <li><Link to="/featured">In Evidenza</Link></li>
              <li><Link to="/categories">Categorie</Link></li>
              <li><Link to="/brands">Brand</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Assistenza</h4>
            <ul>
              <li><Link to="/shipping">Spedizioni</Link></li>
              <li><Link to="/returns">Resi e Cambi</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contattaci</Link></li>
              <li><Link to="/size-guide">Guida Taglie</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Il Nostro Brand</h4>
            <ul>
              <li><Link to="/about">Chi Siamo</Link></li>
              <li><Link to="/sustainability">Sostenibilità</Link></li>
              <li><Link to="/careers">Lavora con Noi</Link></li>
              <li><Link to="/press">Press</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Ricevi offerte esclusive e novità</p>
            <form className="newsletter-footer">
              <input type="email" placeholder="La tua email" />
              <button type="submit">Iscriviti</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <p>&copy; 2026 Luxury Portal. Tutti i diritti riservati.</p>
            <div className="legal-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Termini e Condizioni</Link>
              <Link to="/cookies">Cookie Policy</Link>
            </div>
          </div>
          <div className="payment-methods">
            <span>Pagamenti sicuri</span>
            <div className="payment-icons">
              <img src="/visa.svg" alt="Visa" />
              <img src="/mastercard.svg" alt="Mastercard" />
              <img src="/paypal.svg" alt="PayPal" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
