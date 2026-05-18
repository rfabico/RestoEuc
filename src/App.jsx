import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Link,
} from 'react-router-dom';

const pages = [
  { path: '/', label: 'Home' },
  { path: '/menu', label: 'Menu' },
  { path: '/contact', label: 'Contact' },
];

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="site-nav">
          <div className="brand">Sabor Ecuador</div>
          <div className="nav-links">
            {pages.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <p>© 2026 Sabor Ecuador — Taste Ecuadorian tradition.</p>
        </footer>
      </div>
    </Router>
  );
}

function HomePage() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Authentic Ecuadorian cuisine</p>
        <h1>Welcome to Sabor Ecuador</h1>
        <p>
          Discover warm coastal flavors, savory mountain stews, and fresh daily
          dishes crafted for every gathering.
        </p>
        <p className="hero-support">
          From traditional encebollado to citrusy ceviche, we celebrate the
          tastes of Ecuador with every plate.
        </p>
        <Link className="cta-button" to="/menu">
          Explore the menu
        </Link>
      </div>
      <div className="hero-visual">
        <img src="/hero.svg" alt="Warm Ecuadorian food hero illustration" />
      </div>
    </section>
  );
}

function MenuPage() {
  return (
    <section className="page-section">
      <div className="section-header">
        <p className="eyebrow">Menu Favorites</p>
        <h2>Signature Ecuadorian dishes</h2>
        <p>From coastal ceviches to mountain-style churrasco, every dish is made fresh daily.</p>
      </div>
      <div className="menu-grid">
        <article className="menu-card">
          <h3>Ceviche Mixto</h3>
          <p>Fresh shrimp, fish, and octopus in zesty lime and tomato broth.</p>
          <span>$16.50</span>
        </article>
        <article className="menu-card">
          <h3>Encebollado</h3>
          <p>Traditional fish stew with yuca, onions, cilantro, and plantain.</p>
          <span>$14.00</span>
        </article>
        <article className="menu-card">
          <h3>Churrasco</h3>
          <p>Grilled steak with rice, beans, fried egg, avocado, and salad.</p>
          <span>$18.00</span>
        </article>
        <article className="menu-card">
          <h3>Fanesca</h3>
          <p>Seasonal Ecuadorian soup with grains, corn, cheese, and dried cod.</p>
          <span>$15.75</span>
        </article>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="page-section">
      <div className="section-header">
        <p className="eyebrow">Visit Us</p>
        <h2>Book a table or send us a message</h2>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Location</h3>
          <p>123 Andes Lane, Quito, EC</p>
          <p>Open daily: 11am - 10pm</p>
        </div>
        <div className="contact-card">
          <h3>Contact</h3>
          <p>Phone: (02) 1234-567</p>
          <p>Email: hola@saborecuador.com</p>
        </div>
        <div className="contact-card contact-form">
          <h3>Send a note</h3>
          <form>
            <label>
              Name
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              Message
              <textarea placeholder="What would you like to order?" />
            </label>
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default App;
