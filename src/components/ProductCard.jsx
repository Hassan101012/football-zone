import { Link } from 'react-router-dom'
export default function ProductCard({ product, onAdd }) {
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image">
      <img src={product.images[0]} alt={product.name} loading="lazy" />
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <span className="quick-view">View details <i className="bi bi-arrow-up-right" /></span>
    </Link>
    <div className="product-info">
      <div className="product-category">{product.category}</div>
      <div className="product-name-row"><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><span className="rating"><i className="bi bi-star-fill" /> {product.rating}</span></div>
      <div className="product-bottom"><strong>${product.price.toFixed(2)}</strong><button onClick={() => onAdd(product)} className="add-icon" aria-label={`Add ${product.name} to cart`}><i className="bi bi-plus-lg" /></button></div>
    </div>
  </article>
}