import { Link } from 'react-router-dom'
export default function Footer() {
  return <footer className="footer">
    <div className="container footer-inner">
      <div><Link className="brand footer-brand" to="/">FOOT<span>ZONE</span></Link><p>Gear up. Play hard. Own the game.</p></div>
      <div className="footer-links"><Link to="/products">Shop products</Link><Link to="/contact">Contact us</Link><Link to="/dashboard">Dashboard</Link></div>
      <div className="footer-social"><a href="https://instagram.com" target="_blank" rel="noreferrer"><i className="bi bi-instagram" /></a><a href="https://facebook.com" target="_blank" rel="noreferrer"><i className="bi bi-facebook" /></a><a href="https://wa.me/252610846199" target="_blank" rel="noreferrer"><i className="bi bi-whatsapp" /></a></div>
    </div>
    <div className="container copyright">© {new Date().getFullYear()} FOOTBALL STORE. Student front-end project.</div>
  </footer>
}