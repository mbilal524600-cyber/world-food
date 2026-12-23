import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'

const phone = '+442079460958'
const whatsappUrl = 'https://wa.me/442079460958?text=Hello%20London%20Bistro,%20I%20would%20like%20to%20book%20a%20table.'

function PageMeta({ title }) {
  useEffect(() => {
    document.title = title
  }, [title])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header className="header">
      <Link className="brand" to="/" aria-label="London Bistro home">
        <span>LB</span>
        <div>LONDON BISTRO<small>Indian & Halal Kitchen</small></div>
      </Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">☰</button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/reviews">Reviews</NavLink>
        <NavLink to="/book-table" className="nav-book">Book Table</NavLink>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div><h3>London Bistro</h3><p>A warm, modern Indian and halal dining experience in the heart of London.</p></div>
        <div><h3>Visit</h3><p>18 Brick Lane, London E1 6RF<br />Tue–Sun, 12pm–11pm</p></div>
        <div><h3>Contact</h3><p><a href={`tel:${phone}`}>+44 20 7946 0958</a><br /><a href="mailto:hello@londonbistro.co.uk">hello@londonbistro.co.uk</a></p></div>
      </div>
      <p className="copyright">© {new Date().getFullYear()} London Bistro. All rights reserved.</p>
    </footer>
  )
}

function Layout({ children }) {
  return <><Header /><main>{children}</main><Footer /><a className="whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a></>
}

function Home() {
  return (
    <Layout>
      <PageMeta title="Best Restaurant in London | London Bistro" />
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">HALAL • INDIAN • LONDON</p>
          <h1>Best Restaurant in London - Book Your Table</h1>
          <p>Bold Indian flavours, halal ingredients and heartfelt hospitality in Central London.</p>
          <div className="hero-actions"><Link className="btn primary" to="/book-table">Book Your Table</Link><Link className="btn ghost" to="/menu">Explore Menu</Link></div>
        </div>
      </section>
      <section className="intro section">
        <div>
          <p className="kicker">WELCOME TO LONDON</p>
          <h2>London's Finest Halal Indian Dining</h2>
          <p>Discover the Indian restaurant in London where cherished family recipes meet contemporary flair. Every dish is prepared with certified halal ingredients and served with genuine warmth.</p>
          <Link className="text-link" to="/menu">Discover our London menu →</Link>
        </div>
        <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85" alt="Indian dishes at London Bistro" />
      </section>
      <section className="features">
        <div><span>01</span><h3>Halal London Kitchen</h3><p>Carefully sourced halal ingredients, with full flavour and no compromise.</p></div>
        <div><span>02</span><h3>Indian London Flavours</h3><p>Regional favourites and signature grills, crafted for modern London tastes.</p></div>
        <div><span>03</span><h3>Warm London Service</h3><p>Thoughtful hospitality for celebrations, dates and relaxed dining.</p></div>
      </section>
      <section className="cta-band"><p>Ready to dine?</p><h2>Reserve at the Best Restaurant in London</h2><Link className="btn light" to="/book-table">Book a Table</Link></section>
    </Layout>
  )
}

const menuSections = [
  { name: 'Small Plates London', items: [['Samosa Chaat', 'Tamarind, yoghurt, chickpeas', '£8.50'], ['Chicken 65', 'Curry leaf, chilli, yoghurt', '£10'], ['Halloumi Tikka', 'Charred pepper, mint chutney', '£9']] },
  { name: 'Signature London Mains', items: [['Butter Chicken', 'Tomato, fenugreek, cream', '£19'], ['Lamb Rogan Josh', 'Kashmiri chilli, ginger', '£21'], ['Paneer Royale', 'Cashew, tomato, smoked spice', '£17']] },
  { name: 'From the Grill London', items: [['Chicken Tikka', 'Yoghurt, red chilli, lime', '£18'], ['Seekh Kebab', 'Cumin, herbs, onion', '£19'], ['King Prawns', 'Garlic, chilli, lemon', '£24']] },
]

function Menu() {
  return (
    <Layout>
      <PageMeta title="London Menu | Halal Indian Restaurant in London" />
      <section className="page-hero"><p className="kicker">TASTE LONDON</p><h1>London Restaurant Menu</h1><p>Halal Indian favourites, from small plates to signature grills.</p></section>
      <section className="menu section">
        {menuSections.map(section => (
          <div className="menu-category" key={section.name}>
            <h2>{section.name}</h2>
            {section.items.map(([name, desc, price]) => <div className="menu-item" key={name}><div><h3>{name}</h3><p>{desc}</p></div><strong>{price}</strong></div>)}
          </div>
        ))}
      </section>
      <section className="diet-note">All dishes are halal. Please tell our London team about allergies or dietary requirements.</section>
    </Layout>
  )
}

const reviews = [
  ['“The best restaurant in London for a relaxed evening.”', 'Aisha K.', 'Google • 5.0'],
  ['“Exceptional halal Indian food and genuinely warm service.”', 'Daniel R.', 'Tripadvisor • 5.0'],
  ['“We travelled across London for dinner and will absolutely return.”', 'Meera S.', 'Google • 5.0'],
]

function Reviews() {
  return (
    <Layout>
      <PageMeta title="London Restaurant Reviews | London Bistro" />
      <section className="page-hero"><p className="kicker">GUEST STORIES</p><h1>Reviews of Our London Restaurant</h1><p>Kind words from diners across London.</p></section>
      <section className="reviews section">
        {reviews.map(([quote, name, source]) => <article className="review" key={name}><div className="stars">★★★★★</div><blockquote>{quote}</blockquote><h3>{name}</h3><p>{source}</p></article>)}
      </section>
      <section className="review-score"><strong>4.9</strong><div><b>Guest rating</b><p>Based on 320+ reviews for London Bistro</p></div></section>
    </Layout>
  )
}

function BookTable() {
  const [sent, setSent] = useState(false)
  function submit(e) { e.preventDefault(); setSent(true) }
  return (
    <Layout>
      <PageMeta title="Book a Table in London | London Bistro" />
      <section className="page-hero"><p className="kicker">RESERVE IN LONDON</p><h1>Book a Table in London</h1><p>We look forward to welcoming you.</p></section>
      <section className="booking section">
        <div className="booking-form">
          {sent ? <div className="success"><h2>Thank you, London diner!</h2><p>Your request has been received. Our team will confirm shortly.</p></div> :
          <form onSubmit={submit}>
            <label>Name<input required name="name" /></label>
            <label>Email<input required type="email" name="email" /></label>
            <div className="form-row"><label>Date<input required type="date" name="date" /></label><label>Time<select name="time" defaultValue="19:00"><option>12:00</option><option>13:30</option><option>18:00</option><option>19:00</option><option>20:30</option></select></label></div>
            <label>Guests<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6+</option></select></label>
            <button className="btn primary" type="submit">Request Table</button>
          </form>}
        </div>
        <aside className="visit">
          <h2>Visit London Bistro</h2><p>18 Brick Lane<br />London E1 6RF</p>
          <p><b>Opening hours</b><br />Tue–Thu: 12pm–10pm<br />Fri–Sat: 12pm–11pm<br />Sun: 12pm–9pm</p>
          <a href="tel:+442079460958">+44 20 7946 0958</a>
        </aside>
      </section>
      <section className="map">
        <iframe title="London Bistro location map" src="https://www.google.com/maps?q=Brick%20Lane%20London&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </Layout>
  )
}

function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return <BrowserRouter><ScrollReset /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/menu" element={<Menu />} />
    <Route path="/reviews" element={<Reviews />} />
    <Route path="/book-table" element={<BookTable />} />
  </Routes></BrowserRouter>
}
