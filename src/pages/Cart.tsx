import { Link } from 'react-router-dom';
import { useCartStore } from '../lib/cart-store';
import { openWhatsApp, cartWhatsAppMessage } from '../lib/whatsapp';

export default function Cart() {
  const { items, removeItem, updateQty, clearCart, totalPrice } = useCartStore();

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;
    openWhatsApp(cartWhatsAppMessage(items, totalPrice()));
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty" id="cart-empty">
        <div className="container" style={{ textAlign: 'center', padding: '6rem 2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛍</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem' }}>Your cart is empty</h1>
          <p style={{ color: 'var(--charcoal-light)', marginBottom: '2rem' }}>Explore our collection and find something you love.</p>
          <Link to="/shop" className="btn-primary" id="cart-empty-shop-btn">Shop the Collection</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page" id="cart-page">
      <h1 className="cart-title">Your Cart</h1>

      <div className="cart-layout">
        {/* Line Items */}
        <div className="cart-items">
          {items.map(item => (
            <div key={`${item.slug}-${item.size}`} className="cart-item" id={`cart-item-${item.slug}-${item.size}`}>
              <div className="cart-item__image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item__info">
                <Link to={`/products/${item.slug}`} className="cart-item__name">{item.name}</Link>
                <p className="cart-item__size">Size: {item.size}</p>
                <p className="cart-item__price">₹{item.price.toLocaleString('en-IN')}</p>
              </div>
              <div className="cart-item__controls">
                <div className="qty-stepper">
                  <button onClick={() => item.quantity > 1 ? updateQty(item.slug, item.size, item.quantity - 1) : removeItem(item.slug, item.size)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQty(item.slug, item.size, item.quantity + 1)}>+</button>
                </div>
                <p className="cart-item__subtotal">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                <button className="cart-item__remove" onClick={() => removeItem(item.slug, item.size)} title="Remove">✕</button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="cart-summary" id="cart-summary">
          <h2 className="cart-summary__title">Order Summary</h2>
          <div className="cart-summary__row">
            <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
            <span>₹{totalPrice().toLocaleString('en-IN')}</span>
          </div>
          <div className="cart-summary__row">
            <span>Shipping</span>
            <span style={{ color: 'var(--terracotta)' }}>Free in Jaipur · ₹99 elsewhere</span>
          </div>
          <hr className="divider" style={{ margin: '1rem 0' }} />
          <div className="cart-summary__row cart-summary__total">
            <span>Total</span>
            <span>₹{totalPrice().toLocaleString('en-IN')}</span>
          </div>

          <button className="btn-whatsapp" style={{ width: '100%', marginTop: '1.5rem' }} onClick={handleWhatsAppCheckout} id="cart-checkout-wa-btn">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.044 23.956l6.278-1.647A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.82 9.82 0 0 1-5.006-1.366l-.359-.214-3.728.978.995-3.636-.233-.373A9.82 9.82 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/>
            </svg>
            Order via WhatsApp
          </button>
          <p style={{ fontSize: '0.75rem', color: 'var(--charcoal-light)', marginTop: '0.75rem', textAlign: 'center' }}>
            Your cart details will be sent as a WhatsApp message to confirm your order.
          </p>
          <button className="btn-secondary" style={{ width: '100%', marginTop: '0.75rem' }} onClick={clearCart} id="cart-clear-btn">
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}
