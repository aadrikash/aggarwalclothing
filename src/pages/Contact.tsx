import { openWhatsApp, generalEnquiryMessage, MAPS_URL, IG_URL, WA_NUMBER_DISPLAY } from '../lib/whatsapp';

const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.044 23.956l6.278-1.647A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 0 1-5.006-1.366l-.359-.214-3.728.978.995-3.636-.233-.373A9.82 9.82 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
  </svg>
);

export default function Contact() {
  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <p className="section-label">We're Here for You</p>
          <h1 className="page-header__title">Contact Us</h1>
          <p className="page-header__sub">Visit the store, call us or drop a WhatsApp — we're happy to help.</p>
        </div>
      </div>

      <div className="container contact-layout" id="contact-page">
        {/* Left — Contact Cards */}
        <div className="contact-cards">

          {/* WhatsApp Card */}
          <div className="contact-card contact-card--featured" id="contact-whatsapp-card">
            <div className="contact-card__icon contact-card__icon--green">
              <WhatsAppIcon size={28} />
            </div>
            <div className="contact-card__body">
              <h2 className="contact-card__title">Chat on WhatsApp</h2>
              <p className="contact-card__text">
                The fastest way to reach us — ask about products, check stock, place an order or get delivery updates.
              </p>
              <p className="contact-card__detail">{WA_NUMBER_DISPLAY}</p>
              <button
                className="btn-whatsapp"
                style={{ marginTop: '1rem' }}
                onClick={() => openWhatsApp(generalEnquiryMessage())}
                id="contact-wa-btn"
              >
                <WhatsAppIcon size={18} />
                Start WhatsApp Chat
              </button>
            </div>
          </div>

          {/* Phone Card */}
          <div className="contact-card" id="contact-phone-card">
            <div className="contact-card__icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.36 2 2 0 0 1 3.59 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.74a16 16 0 0 0 6.29 6.29l1.88-1.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="contact-card__body">
              <h2 className="contact-card__title">Call Us</h2>
              <p className="contact-card__text">Prefer to speak directly? Call us during store hours.</p>
              <div className="contact-card__phones">
                <a href="tel:+919460708781" className="contact-phone-link" id="contact-phone-1">+91 94607 08781</a>
                <a href="tel:+919530154314" className="contact-phone-link" id="contact-phone-2">+91 95301 54314</a>
              </div>
              <p className="contact-card__hours">Mon – Sun · 10:00 AM – 9:00 PM</p>
            </div>
          </div>

          {/* Visit Card */}
          <div className="contact-card" id="contact-visit-card">
            <div className="contact-card__icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className="contact-card__body">
              <h2 className="contact-card__title">Visit the Store</h2>
              <address className="contact-card__address">
                Shop No. 4, Near Ramnagar Metro Station,<br />
                Opp. Zudio Showroom, Sodala,<br />
                Jaipur, Rajasthan 302029
              </address>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginTop: '1rem' }}
                id="contact-maps-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Get Directions on Google Maps
              </a>
            </div>
          </div>

          {/* Instagram Card */}
          <div className="contact-card" id="contact-instagram-card">
            <div className="contact-card__icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </div>
            <div className="contact-card__body">
              <h2 className="contact-card__title">Follow on Instagram</h2>
              <p className="contact-card__text">See our latest arrivals, style reels and behind-the-scenes from the store.</p>
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ display: 'inline-block', marginTop: '1rem' }}
                id="contact-ig-btn"
              >
                @agarwal.clothstore
              </a>
            </div>
          </div>
        </div>

        {/* Right — Map */}
        <div className="contact-map-wrap" id="contact-map">
          <h2 className="contact-map__title">Find Us on the Map</h2>
          <iframe
            title="Agarwal Cloth Store on Google Maps"
            src="https://maps.google.com/maps?q=Ramnagar+Metro+Station+Sodala+Jaipur&output=embed"
            width="100%"
            height="450"
            style={{ border: 0, display: 'block', borderRadius: 'var(--radius)' }}
            allowFullScreen
            loading="lazy"
          />
          <p className="contact-map__note">
            Near Ramnagar Metro Station, opposite Zudio Showroom, Sodala, Jaipur.
          </p>

          {/* Quick WhatsApp CTA below map */}
          <div className="contact-quick-wa" id="contact-quick-wa">
            <div className="contact-quick-wa__text">
              <strong>Can't visit in person?</strong>
              <span>Send us a WhatsApp message — we'll share photos, confirm your order and arrange home delivery.</span>
            </div>
            <button
              className="btn-whatsapp"
              onClick={() => openWhatsApp(generalEnquiryMessage())}
              id="contact-quick-wa-btn"
            >
              <WhatsAppIcon size={18} />
              WhatsApp Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
