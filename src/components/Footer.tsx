import { Link } from 'react-router-dom';
import { openWhatsApp, generalEnquiryMessage, STORE_ADDRESS, WA_NUMBER_DISPLAY, MAPS_URL, IG_URL } from '../lib/whatsapp';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.044 23.956l6.278-1.647A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 0 1-5.006-1.366l-.359-.214-3.728.978.995-3.636-.233-.373A9.82 9.82 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <div className="footer__logo">
            <span>Agarwal</span>
            <span className="footer__logo-sub">Cloth Store</span>
          </div>
          <p className="footer__tagline">
            Men &amp; Women Clothing · Trendy &amp; High-Quality Designs · Jaipur, Rajasthan
          </p>
          <div className="footer__socials">
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="footer__social-link" id="footer-instagram-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
              @agarwal.clothstore
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Quick Links</h4>
          <nav className="footer__links">
            <Link to="/" id="footer-home-link">Home</Link>
            <Link to="/shop" id="footer-shop-link">Shop All</Link>
            <Link to="/shop?category=women" id="footer-women-link">Women's Wear</Link>
            <Link to="/shop?category=men" id="footer-men-link">Men's Wear</Link>
            <Link to="/shop?category=festive" id="footer-festive-link">Festive Edit</Link>
            <Link to="/about" id="footer-about-link">About Us</Link>
            <Link to="/contact" id="footer-contact-link">Contact</Link>
          </nav>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Visit Us</h4>
          <address className="footer__address">
            <p>{STORE_ADDRESS}</p>
          </address>
          <p className="footer__hours">Mon – Sun: 10am – 9pm</p>
          <div className="footer__contact-btns">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="footer__map-link" id="footer-maps-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              Get Directions
            </a>
            <button
              className="footer__wa-btn btn-whatsapp"
              onClick={() => openWhatsApp(generalEnquiryMessage())}
              id="footer-whatsapp-btn"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </button>
          </div>
          <p className="footer__phone">
            <a href="tel:+919460708781">+91 94607 08781</a>
            {' · '}
            <a href={`tel:+91${WA_NUMBER_DISPLAY.replace(/\s/g,'').replace('+91','')}`}>{WA_NUMBER_DISPLAY}</a>
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© 2026 Agarwal Cloth Store. All rights reserved. · Sodala, Jaipur, Rajasthan</p>
        </div>
      </div>
    </footer>
  );
}
