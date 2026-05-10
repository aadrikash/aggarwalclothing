import { Link } from 'react-router-dom';
import { openWhatsApp, generalEnquiryMessage, STORE_ADDRESS, MAPS_URL, IG_URL } from '../lib/whatsapp';

export default function About() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <p className="section-label">Our Story</p>
          <h1 className="page-header__title">About Agarwal Cloth Store</h1>
        </div>
      </div>

      <section className="section" id="about-story">
        <div className="container about-layout">
          <div className="about-image">
            <img src="/collection-women.jpg" alt="Agarwal Cloth Store ethnic wear collection" />
          </div>
          <div className="about-content">
            <p className="section-label">Est. in Sodala, Jaipur</p>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Crafted with Care, Worn with Pride</h2>
            <p>Agarwal Cloth Store has been a trusted name for ethnic wear in the heart of Sodala, Jaipur. Nestled near Ramnagar Metro Station, we bring together the best of traditional Rajasthani craftsmanship and contemporary fashion sensibility.</p>
            <p style={{ marginTop: '1rem' }}>From lightweight Sanganeri block-print shirts to richly embroidered festive lehengas — every piece in our collection is handpicked with an eye for quality, comfort and style. We believe that the right outfit has the power to transform how you feel, which is why we curate designs for every occasion, every budget and every body.</p>
            <p style={{ marginTop: '1rem' }}>With over 988 followers on Instagram and a growing family of loyal customers from across Jaipur, our little store is driven by one simple belief: <em>fashion should feel personal.</em></p>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/shop" className="btn-primary" id="about-shop-btn">Shop the Collection</Link>
              <button className="btn-whatsapp" onClick={() => openWhatsApp(generalEnquiryMessage())} id="about-wa-btn">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.044 23.956l6.278-1.647A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 0 1-5.006-1.366l-.359-.214-3.728.978.995-3.636-.233-.373A9.82 9.82 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
                </svg>
                WhatsApp Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="quote-strip" id="about-stats">
        <div className="container about-stats">
          {[
            { num: '176+', label: 'Posts Shared' },
            { num: '988+', label: 'Instagram Followers' },
            { num: '8', label: 'Highlight Collections' },
            { num: '1', label: 'Store in Jaipur' },
          ].map(s => (
            <div key={s.label} className="about-stat">
              <span className="about-stat__num">{s.num}</span>
              <span className="about-stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Store info */}
      <section className="section" id="about-location">
        <div className="container" style={{ maxWidth: '700px' }}>
          <p className="section-label">Find Us</p>
          <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Visit the Store</h2>
          <address style={{ fontStyle: 'normal', lineHeight: 2, color: 'var(--charcoal-light)' }}>
            {STORE_ADDRESS}
          </address>
          <p style={{ marginTop: '1rem', color: 'var(--charcoal-light)' }}>Open Monday – Sunday · 10:00 AM – 9:00 PM</p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary" id="about-maps-btn">Get Directions</a>
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary" id="about-ig-btn">Follow on Instagram</a>
          </div>
        </div>
      </section>
    </>
  );
}
