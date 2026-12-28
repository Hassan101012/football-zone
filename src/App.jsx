import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Dashboard from './pages/Dashboard'
import Contact from './pages/Contact'

function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo(0,0)},[pathname]);return null}

function StoreApp(){
  const [cart,setCart] = useState(()=>{try{return JSON.parse(localStorage.getItem('football-store-cart'))||[]}catch{return []}})
  const [toast,setToast] = useState('')
  useEffect(()=>localStorage.setItem('football-store-cart',JSON.stringify(cart)),[cart])
  const addToCart=(product,size='M',variant=product.variants?.[0])=>{
    setCart(current=>{const found=current.find(i=>i.id===product.id&&i.size===size&&i.variant===variant);return found?current.map(i=>i.id===product.id&&i.size===size&&i.variant===variant?{...i,qty:i.qty+1}:i):[...current,{...product,size,variant,qty:1}]})
    setToast(`${product.name} added to your bag`)
    window.clearTimeout(window.toastTimer);window.toastTimer=window.setTimeout(()=>setToast(''),2600)
  }
  const updateQty=(id,size,variant,delta)=>setCart(current=>current.map(i=>i.id===id&&i.size===size&&i.variant===variant?{...i,qty:i.qty+delta}:i).filter(i=>i.qty>0))
  const removeItem=(id,size,variant)=>setCart(current=>current.filter(i=>!(i.id===id&&i.size===size&&i.variant===variant)))
  const cartCount=cart.reduce((s,i)=>s+i.qty,0)
  return <BrowserRouter><ScrollToTop/><Navbar cartCount={cartCount}/>
    <Routes>
      <Route path="/" element={<Home onAdd={addToCart}/>}/>
      <Route path="/products" element={<Products onAdd={addToCart}/>}/>
      <Route path="/product/:id" element={<ProductDetails onAdd={addToCart}/>}/>
      <Route path="/cart" element={<Cart cart={cart} updateQty={updateQty} removeItem={removeItem}/>}/>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="*" element={<Home onAdd={addToCart}/>}/>
    </Routes>
    <Footer/>
    {toast&&<div className="toast-message"><i className="bi bi-check-circle-fill"/>{toast}</div>}
    <a className="floating-whatsapp" href="https://wa.me/252610846199" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><i className="bi bi-whatsapp"/></a>
  </BrowserRouter>
}
export default function App(){return <StoreApp/>}