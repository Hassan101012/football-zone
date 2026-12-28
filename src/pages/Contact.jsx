export default function Contact() {
  const phone = '252610846199'
  return <main className="page-shell section-pad"><div className="container">
    <div className="page-intro"><span className="eyebrow dark">WE'RE HERE FOR YOU</span><h1>LET'S TALK <em>FOOTBALL.</em></h1><p>Questions about sizing, products or an order? Get in touch.</p></div>
    <div className="contact-layout"><div className="contact-copy"><h2>GOOD GEAR.<br/><em>GOOD PEOPLE.</em></h2><p>Our team is ready to help you find the right football gear. Message us and we'll get back to you.</p><div className="contact-detail"><i className="bi bi-whatsapp"/><div><span>WHATSAPP</span><b>+{phone}</b></div></div><div className="contact-detail"><i className="bi bi-clock"/><div><span>OPENING HOURS</span><b>Saturday – Thursday · 9 AM – 8 PM</b></div></div><a href={`https://wa.me/${phone}?text=${encodeURIComponent('Hello FOOTBALL STORE! I need help with your products.')}`} target="_blank" rel="noreferrer" className="btn-primary-custom contact-cta">CHAT ON WHATSAPP <i className="bi bi-arrow-up-right"/></a></div>
      <div className="contact-card"><div className="contact-card-icon"><i className="bi bi-chat-dots"/></div><span className="eyebrow dark">CUSTOMER SUPPORT</span><h3>How can we<br/>help you today?</h3><p>Tap the button below to start a conversation with FOOTBALL STORE on WhatsApp.</p><a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" className="whatsapp-button"><i className="bi bi-whatsapp"/> Start a WhatsApp chat</a><small>WhatsApp: +{phone}</small></div>
    </div>
  </div></main>
}