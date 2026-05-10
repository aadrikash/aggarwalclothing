import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useCartStore } from '../lib/cart-store';
import ProductCard from '../components/ProductCard';
import { openWhatsApp, productWhatsAppMessage } from '../lib/whatsapp';

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();

  const product = getProductBySlug(slug || '');
  const addItem = useCartStore(s => s.addItem);

  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const [accordion, setAccordion] = useState<string | null>(null);
  const [addedMsg, setAddedMsg] = useState(false);

  if (!product) {
    return (
      <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '1rem' }}>Product not found</h2>
        <Link to="/shop" className="btn-primary">Back to Shop</Link>
      </div>
    );
  }

  const related = getRelatedProducts(product, 4);

  const handleAddToCart = () => {
    if (!selectedSize) { alert('Please select a size'); return; }
    addItem(product, selectedSize, qty);
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2000);
  };

  const handleBuyWhatsApp = () => {
    if (!selectedSize) { alert('Please select a size first'); return; }
    openWhatsApp(productWhatsAppMessage(product.name, selectedSize, product.price));
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link to="/">Home</Link> <span>›</span>
          <Link to="/shop">Shop</Link> <span>›</span>
          <Link to={`/shop?category=${product.category}`} style={{textTransform:'capitalize'}}>{product.category}</Link> <span>›</span>
          <span>{product.name}</span>
        </div>
      </div>

      <div className="container pdp-layout" id="product-detail">
        {/* LEFT — Gallery */}
        <div className="pdp-gallery">
          <div className="pdp-gallery__main">
            <img src={product.images[selectedImg]} alt={product.name} id="pdp-main-image" />
          </div>
          {product.images.length > 1 && (
            <div className="pdp-gallery__thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`pdp-gallery__thumb${selectedImg === i ? ' pdp-gallery__thumb--active' : ''}`}
                  onClick={() => setSelectedImg(i)}
                  id={`pdp-thumb-${i}`}
                >
                  <img src={img} alt={`View ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT — Info */}
        <div className="pdp-info">
          <p className="pdp-subcategory">{product.subcategory}</p>
          <h1 className="pdp-name">{product.name}</h1>
          <p className="pdp-price">
            ₹{product.price.toLocaleString('en-IN')}
            {product.originalPrice && (
              <span className="pdp-original-price"> ₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </p>
          <hr className="divider" style={{ margin: '1.25rem 0' }} />
          <p className="pdp-description">{product.description}</p>

          {/* Size Selector */}
          <div className="pdp-sizes" id="pdp-size-selector">
            <p className="pdp-label">Size</p>
            <div className="pdp-size-btns">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`pdp-size-btn${selectedSize === size ? ' pdp-size-btn--active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                  id={`size-btn-${size}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="pdp-qty" id="pdp-qty-selector">
            <p className="pdp-label">Quantity</p>
            <div className="qty-stepper">
              <button onClick={() => setQty(Math.max(1, qty - 1))} id="qty-minus">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} id="qty-plus">+</button>
            </div>
          </div>

          {/* CTAs */}
          <div className="pdp-actions">
            <button className="btn-primary pdp-add-btn" onClick={handleAddToCart} id="pdp-add-to-cart">
              {addedMsg ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
            <button className="btn-whatsapp pdp-wa-btn" onClick={handleBuyWhatsApp} id="pdp-buy-whatsapp">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.044 23.956l6.278-1.647A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 0 1-5.006-1.366l-.359-.214-3.728.978.995-3.636-.233-.373A9.82 9.82 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
              </svg>
              Buy on WhatsApp
            </button>
          </div>

          {/* Accordion */}
          <div className="pdp-accordion" id="pdp-accordion">
            {[
              { id: 'fabric', title: 'Fabric & Care', content: `Fabric: ${product.fabric}\n\nCare: ${product.care}` },
              { id: 'shipping', title: 'Shipping & Returns', content: 'Free delivery within Jaipur. ₹99 shipping across India.\nDelivery in 3–7 business days. Contact us on WhatsApp for returns within 7 days of delivery.' },
            ].map(item => (
              <div key={item.id} className="pdp-accordion__item">
                <button
                  className="pdp-accordion__trigger"
                  onClick={() => setAccordion(accordion === item.id ? null : item.id)}
                  id={`accordion-${item.id}`}
                >
                  {item.title}
                  <span>{accordion === item.id ? '−' : '+'}</span>
                </button>
                {accordion === item.id && (
                  <div className="pdp-accordion__content">
                    {item.content.split('\n').map((line, i) => <p key={i}>{line}</p>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <p className="section-label">You May Also Like</p>
            <h2 className="section-title" style={{ marginBottom: '2rem' }}>Related Products</h2>
            <div className="product-grid">
              {related.map(p => <ProductCard key={p.slug} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
