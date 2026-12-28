import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'

export default function ProductDetails({ onAdd }) {
  const { id } = useParams()
  const product = products.find(p=>p.id===Number(id))
  const [selected,setSelected] = useState(0)
  const [size,setSize] = useState('M')
  const [variant,setVariant] = useState(product?.variants?.[0] || '')
  if(!product) return <div className="container section-pad"><h2>Product not found</h2><Link to="/products">Back to shop</Link></div>
  return <main className="section-pad page-shell"><div className="container">
    <div className="breadcrumbs"><Link to="/">Home</Link><i className="bi bi-chevron-right"/><Link to="/products">Products</Link><i className="bi bi-chevron-right"/>{product.name}</div>
    <div className="detail-layout">
      <div className="detail-gallery"><div className="main-product-image"><img src={product.images[selected]} alt={product.name}/></div><div className="thumbnail-row">{product.images.map((im,i)=><button className={selected===i?'selected':''} onClick={()=>setSelected(i)} key={im}><img src={im} alt={`${product.name} view ${i+1}`}/></button>)}</div></div>
      <div className="detail-info"><span className="eyebrow dark">{product.category.toUpperCase()}</span><h1>{product.name}</h1><div className="detail-rating"><span><i className="bi bi-star-fill"/> {product.rating} / 5</span><span>•</span><span>{product.quality} quality</span></div><div className="detail-price">${product.price.toFixed(2)}</div><p>{product.description}</p>
        <div className="detail-rule"/>
        {product.variants && <><label className="detail-label">SELECT KIT</label><div className="size-options variant-options">{product.variants.map((v,i)=><button key={v} className={variant===v?'chosen':''} onClick={()=>{setVariant(v);setSelected(i)}}>{v}</button>)}</div></>}
        <label className="detail-label">SELECT SIZE</label><div className="size-options">{['S','M','L','XL','XXL'].map(s=><button key={s} className={size===s?'chosen':''} onClick={()=>setSize(s)}>{s}</button>)}</div>
        <div className="quality-note"><i className="bi bi-patch-check"/> Quality: <b>{product.quality}</b></div>
        <button className="btn-primary-custom add-detail" onClick={()=>onAdd(product,size,variant)}>ADD TO CART <i className="bi bi-bag-plus"/></button>
        <div className="detail-perks"><span><i className="bi bi-truck"/> Delivery available</span><span><i className="bi bi-shield-check"/> Quality checked</span></div>
      </div>
    </div>
  </div></main>
}