import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'

export default function Products({ onAdd }) {
  const [params] = useSearchParams()
  const [search,setSearch] = useState('')
  const [category,setCategory] = useState(params.get('category') || 'All')
  const [quality,setQuality] = useState('All')
  const [maxPrice,setMaxPrice] = useState(100)
  const [sort,setSort] = useState('featured')
  const filtered = useMemo(() => {
    let list = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) && (category==='All'||p.category===category) && (quality==='All'||p.quality===quality) && p.price<=maxPrice)
    if(sort==='low') list.sort((a,b)=>a.price-b.price)
    if(sort==='high') list.sort((a,b)=>b.price-a.price)
    return list
  },[search,category,quality,maxPrice,sort])
  return <main className="page-shell section-pad">
    <div className="container">
      <div className="page-intro"><span className="eyebrow dark">THE FOOTBALL STORE COLLECTION</span><h1>ALL <em>PRODUCTS</em></h1><p>Find the gear that moves with your game.</p></div>
      <div className="shop-toolbar">
        <div className="search-box"><i className="bi bi-search"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products by name..." /></div>
        <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select>
      </div>
      <div className="shop-layout">
        <aside className="filters">
          <div className="filter-title">FILTER PRODUCTS <i className="bi bi-sliders"/></div>
          <label>Category</label>
          {categories.map(c=><button key={c} className={`filter-option ${category===c?'active':''}`} onClick={()=>setCategory(c)}>{c}<span>{c==='All'?products.length:products.filter(p=>p.category===c).length}</span></button>)}
          <div className="filter-divider"/>
          <label htmlFor="priceRange">Maximum price <b>${maxPrice}</b></label>
          <input id="priceRange" type="range" min="10" max="100" step="1" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/>
          <div className="range-labels"><span>$10</span><span>$100</span></div>
          <div className="filter-divider"/>
          <label>Quality</label>
          {['All','Premium','Standard'].map(q=><button key={q} className={`filter-option ${quality===q?'active':''}`} onClick={()=>setQuality(q)}>{q}</button>)}
          <button className="clear-filters" onClick={()=>{setSearch('');setCategory('All');setQuality('All');setMaxPrice(100);setSort('featured')}}>Clear all filters</button>
        </aside>
        <div className="products-area"><div className="results-count"><span><b>{filtered.length}</b> products found</span><span>Quality gear. Better game.</span></div>
          {filtered.length ? <div className="row g-4">{filtered.map(p=><div className="col-6 col-xl-4" key={p.id}><ProductCard product={p} onAdd={onAdd}/></div>)}</div> : <div className="empty-state"><i className="bi bi-search"/><h3>No products found</h3><p>Try changing your search or filters.</p><button className="btn-primary-custom" onClick={()=>{setSearch('');setCategory('All');setQuality('All');setMaxPrice(100)}}>Reset filters</button></div>}
        </div>
      </div>
    </div>
  </main>
}