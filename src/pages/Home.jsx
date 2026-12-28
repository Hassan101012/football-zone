import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

export default function Home({ onAdd }) {
  return <>
    <section className="hero">
      <div className="hero-bg" />
      <div className="container hero-content">
        <div className="hero-copy">
          <span className="eyebrow"><span /> THE GAME STARTS HERE</span>
          <h1>WEAR YOUR<br/><em>PASSION.</em></h1>
          <p>Football essentials made for the pitch, the stands and everywhere in between.</p>
          <div className="hero-buttons"><Link to="/products" className="btn-primary-custom">SHOP COLLECTION <i className="bi bi-arrow-up-right" /></Link><Link to="/contact" className="hero-link">Talk to our team <i className="bi bi-arrow-right" /></Link></div>
          <div className="hero-stats"><div><b>15+</b><span>Products</span></div><div><b>7</b><span>Categories</span></div><div><b>100%</b><span>Quality</span></div></div>
        </div>
        <div className="hero-stamp"><span>FOOTBALL</span><b>CLUB</b><small>EST. 2026</small></div>
      </div>
      <div className="hero-bottom-line"><span>PLAY WITH PURPOSE</span><span>01 / 03</span></div>
    </section>
    <section className="category-strip section-pad">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow dark">FIND YOUR KIT</span><h2>SHOP BY CATEGORY</h2></div><Link className="text-link" to="/products">View all products <i className="bi bi-arrow-up-right" /></Link></div>
        <div className="category-grid">{categories.slice(1).map((c,i)=><Link to={`/products?category=${encodeURIComponent(c)}`} className={`category-tile cat-${i}`} key={c}><span>0{i+1}</span><strong>{c}</strong><i className="bi bi-arrow-up-right" /></Link>)}</div>
      </div>
    </section>
    <section className="featured-section section-pad">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow dark">CURATED FOR THE PITCH</span><h2>FEATURED GEAR</h2></div><Link className="text-link" to="/products">Explore collection <i className="bi bi-arrow-up-right" /></Link></div>
        <div className="row g-4">{products.slice(0,4).map(p=><div className="col-6 col-lg-3" key={p.id}><ProductCard product={p} onAdd={onAdd}/></div>)}</div>
      </div>
    </section>
    <section className="promo-band"><div className="container promo-inner"><div><span className="eyebrow">YOUR NEXT MATCH STARTS NOW</span><h2>READY FOR<br/>KICK-OFF?</h2></div><Link to="/products" className="btn-light-custom">GET YOUR GEAR <i className="bi bi-arrow-up-right"/></Link></div></section>
  </>
}