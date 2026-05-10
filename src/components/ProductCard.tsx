import { Link } from 'react-router-dom';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.slug}`} className="product-card" id={`product-card-${product.slug}`}>
      <div className="product-card__image-wrap">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
        />
        {product.isNew && <span className="badge-new">New</span>}
        {product.originalPrice && (
          <span className="badge-sale" style={{
            position: 'absolute', top: product.isNew ? '2.5rem' : '0.75rem',
            right: '0.75rem', background: 'var(--terracotta)', color: 'white',
            fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', padding: '0.2rem 0.5rem'
          }}>Sale</span>
        )}
      </div>
      <div className="product-card__info">
        <p className="product-card__sub">{product.subcategory}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">
          ₹{product.price.toLocaleString('en-IN')}
          {product.originalPrice && (
            <span style={{ marginLeft: '0.5rem', textDecoration: 'line-through', color: 'var(--charcoal-light)', fontSize: '0.85em' }}>
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}
