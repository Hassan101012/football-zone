import { Link } from 'react-router-dom'
import { products, categories } from '../data/products'
export default function Dashboard() {
  const totalValue = products.reduce((s,p)=>s+p.price,0)
  return <main className="page-shell section-pad"><div className="container">
    <div className="dashboard-heading"><div><span className="eyebrow dark">STORE OVERVIEW</span><h1>STORE <em>DASHBOARD</em></h1><p>A quick look at the FOOTBALL STORE collection.</p></div><Link to="/products" className="btn-primary-custom">VIEW STORE <i className="bi bi-arrow-up-right"/></Link></div>
    <div className="stats-grid"><div className="stat-card"><span>Total products</span><strong>{products.length}</strong><i className="bi bi-box-seam"/></div><div className="stat-card"><span>Categories</span><strong>{categories.length-1}</strong><i className="bi bi-grid"/></div><div className="stat-card"><span>Premium items</span><strong>{products.filter(p=>p.quality==='Premium').length}</strong><i className="bi bi-patch-check"/></div><div className="stat-card"><span>Catalog value</span><strong>${totalValue}</strong><i className="bi bi-currency-dollar"/></div></div>
    <div className="dashboard-content"><section className="dashboard-panel"><div className="panel-heading"><h3>Products by category</h3><span>CATALOG</span></div>{categories.slice(1).map(c=>{const count=products.filter(p=>p.category===c).length;return <div className="category-stat" key={c}><div><span>{c}</span><b>{count} products</b></div><div className="progress-track"><span style={{width:`${count/products.length*100}%`}}/></div></div>})}</section>
    <section className="dashboard-panel"><div className="panel-heading"><h3>Featured products</h3><Link to="/products">See all</Link></div>{products.slice(0,5).map(p=><div className="mini-product" key={p.id}><img src={p.images[0]} alt={p.name}/><div><b>{p.name}</b><span>{p.category}</span></div><strong>${p.price}</strong></div>)}</section></div>
    <div className="dashboard-footnote"><i className="bi bi-info-circle"/> This dashboard displays the product and category summary required for the front-end project. It is not a live sales or admin database.</div>
  </div></main>
}