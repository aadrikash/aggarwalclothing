import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getNewArrivals } from '../data/products';
import { instagramPosts } from '../data/instagram-posts';
import { openWhatsApp, generalEnquiryMessage, MAPS_URL } from '../lib/whatsapp';

export default function Home() {
  const newArrivals = getNewArrivals(4);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="hero" id="home-hero">
        <div className="hero__image-wrap">
          <img src="/hero-model.jpg" alt="Agarwal Cloth Store — Ethnic Wear Jaipur" className="hero__image" />
          <div className="hero__overlay" />
        </div>
        <div className="hero__content">
          <p className="hero__eyebrow">Agarwal Cloth Store · Sodala, Jaipur</p>
          <h1 className="hero__headline">Crafted in Jaipur.<br />Worn Everywhere.</h1>
          <p className="hero__sub">Men &amp; Women Ethnic Wear — Trendy, High-Quality, Every Occasion</p>
          <div className="hero__actions">
            <Link to="/shop" className="btn-primary" id="hero-shop-cta">Shop the Collection</Link>
            <button className="btn-whatsapp" onClick={() => openWhatsApp(generalEnquiryMessage())} id="hero-wa-cta">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.044 23.956l6.278-1.647A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 0 1-5.006-1.366l-.359-.214-3.728.978.995-3.636-.233-.373A9.82 9.82 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
              </svg>
              WhatsApp Us
            </button>
          </div>
        </div>
      </section>

      {/* ── FEATURED COLLECTIONS ─────────────────────────────── */}
      <section className="section" id="home-collections">
        <div className="container">
          <p className="section-label">Curated for You</p>
          <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>Featured Collections</h2>
          <div className="collections-grid">
            {[
              { label: "Women's Ethnic", sub: 'Kurtas · Anarkalis · Co-ord Sets', img: '/collection-women.jpg', href: '/shop?category=women' },
              { label: "Men's Wear", sub: 'Shirts · Kurtas · Waistcoats', img: '/collection-men.jpg', href: '/shop?category=men' },
              { label: 'Festive Edit', sub: 'Wedding · Occasion · Celebrations', img: '/collection-festive.jpg', href: '/shop?category=festive' },
            ].map(col => (
              <Link to={col.href} key={col.label} className="collection-card" id={`collection-${col.label.replace(/\W+/g,'-').toLowerCase()}`}>
                <div className="collection-card__img-wrap">
                  <img src={col.img} alt={col.label} loading="lazy" />
                  <div className="collection-card__overlay" />
                </div>
                <div className="collection-card__info">
                  <h3 className="collection-card__title">{col.label}</h3>
                  <p className="collection-card__sub">{col.sub}</p>
                  <span className="collection-card__cta">Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ─────────────────────────────────────── */}
      <section className="section section--alt" id="home-new-arrivals">
        <div className="container">
          <p className="section-label">Fresh Picks</p>
          <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>New Arrivals</h2>
          <div className="product-grid">
            {newArrivals.map(p => <ProductCard key={p.slug} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/shop" className="btn-secondary" id="home-view-all-btn">View All Products</Link>
          </div>
        </div>
      </section>

      {/* ── BRAND QUOTE STRIP ────────────────────────────────── */}
      <section className="quote-strip" id="home-quote">
        <div className="container">
          <blockquote className="quote-strip__text">
            "Men &amp; Women Clothing — Trendy &amp; High-Quality Designs — Perfect Outfits for Every Occasion."
          </blockquote>
          <p className="quote-strip__attr">— Agarwal Cloth Store, Sodala, Jaipur</p>
        </div>
      </section>

      {/* ── INSTAGRAM FEED ───────────────────────────────────── */}
      <section className="section" id="home-instagram">
        <div className="container">
          <div className="ig-header">
            <div>
              <p className="section-label">Follow Our Journey</p>
              <h2 className="section-title">@agarwal.clothstore</h2>
            </div>
            <a
              href="https://instagram.com/agarwal.clothstore"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              id="home-ig-follow-btn"
              style={{ alignSelf: 'flex-end' }}
            >
              Follow on Instagram
            </a>
          </div>
          <div className="ig-grid">
            {instagramPosts.map(post => (
              <a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ig-post"
                title={post.caption}
                id={`ig-post-${post.id}`}
              >
                <img src={post.image_url} alt={post.caption} loading="lazy" />
                <div className="ig-post__overlay">
                  <span className="ig-post__likes">♥ {post.likes}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISIT US ─────────────────────────────────────────── */}
      <section className="section section--alt" id="home-visit">
        <div className="container">
          <div className="visit-grid">
            <div className="visit-info">
              <p className="section-label">In-Store</p>
              <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Come Visit Us</h2>
              <p className="visit-address">Shop No. 4, Near Ramnagar Metro Station,<br />Opp. Zudio Showroom, Sodala, Jaipur,<br />Rajasthan 302029</p>
              <p className="visit-hours">Monday – Sunday · 10:00 AM – 9:00 PM</p>
              <p className="visit-phone">
                <a href="tel:+919460708781">+91 94607 08781</a> ·{' '}
                <a href="tel:+919530154314">+91 95301 54314</a>
              </p>
              <div className="visit-btns">
                <button
                  className="btn-whatsapp"
                  onClick={() => openWhatsApp(generalEnquiryMessage())}
                  id="home-visit-wa-btn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.044 23.956l6.278-1.647A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 0 1-5.006-1.366l-.359-.214-3.728.978.995-3.636-.233-.373A9.82 9.82 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
                  </svg>
                  WhatsApp Us
                </button>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary" id="home-maps-btn">
                  Get Directions
                </a>
              </div>
            </div>
            <div className="visit-map">
              <iframe
                title="Agarwal Cloth Store Location"
                src="https://maps.google.com/maps?q=Agarwal+Cloth+Store+Sodala+Jaipur&output=embed"
                width="100%"
                height="320"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
