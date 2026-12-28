import { NavLink, Link } from 'react-router-dom'

export default function Navbar({ cartCount }) {
  return <nav className="navbar navbar-expand-lg site-nav sticky-top">
    <div className="container">
      <Link className="navbar-brand brand" to="/"><span className="brand-mark"><i className="bi bi-dribbble" /></span> FOOT<span>ZONE</span></Link>
      <button className="navbar-toggler nav-toggle" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"><i className="bi bi-list" /></button>
      <div className="collapse navbar-collapse" id="mainNav">
        <div className="navbar-nav mx-auto nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
        <div className="nav-actions">
          <Link to="/products" className="nav-search" aria-label="Search products"><i className="bi bi-search" /></Link>
          <Link to="/cart" className="cart-link"><i className="bi bi-bag" /><span>Cart</span><b>{cartCount}</b></Link>
        </div>
      </div>
    </div>
  </nav>
}