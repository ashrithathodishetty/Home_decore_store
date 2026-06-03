import { useEffect, useMemo, useState } from "react";

const logo = "/assets/ashritha-aura-logo.jpeg";
const phone = "9652407989";
const email = "ashrithathodishetty@gmail.com";

const services = [
  {
    title: "Luxury Living Room",
    text: "Elegant seating, lighting, rugs, and statement decor planning.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Dream Bedroom Styling",
    text: "Soft fabrics, calm palettes, wall art, and cozy premium layers.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Dining Decor Set",
    text: "Table styling, pendant lights, centerpieces, and classy finishes.",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Wall Art & Accents",
    text: "Mirrors, frames, shelves, textures, and decor pieces for depth.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Home Styling Consult",
    text: "Personalized moodboard, layout guidance, and shopping direction.",
    image: "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Full Home Makeover",
    text: "Complete room-by-room transformation with luxury visual harmony.",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=80",
  },
];

const plans = [
  ["Starter", "Room Styling", "Rs. 4,999", "Moodboard, color palette, and decor direction for one room."],
  ["Popular", "Premium Makeover", "Rs. 14,999", "Layout, shopping list, lighting ideas, and full styling plan."],
  ["Luxury", "Full Home Plan", "Rs. 39,999", "Complete home concept, room-by-room decor, and premium guidance."],
];

const navItems = [
  ["home", "Home"],
  ["services", "Services"],
  ["pricing", "Pricing"],
  ["about", "About"],
  ["reviews", "Reviews"],
  ["contact", "Contact"],
];

function getRoute() {
  return window.location.hash.replace("#/", "") || "home";
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(getRoute);
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  function enterSite() {
    setLoading(true);
    window.setTimeout(() => {
      setEntered(true);
      setLoading(false);
      window.location.hash = "/home";
    }, 900);
  }

  function navigate(nextRoute) {
    setMenuOpen(false);
    window.location.hash = `/${nextRoute}`;
  }

  const Page = useMemo(() => {
    const pages = {
      home: <HomePage onNavigate={navigate} />,
      services: <ServicesPage onNavigate={navigate} />,
      pricing: <PricingPage onNavigate={navigate} />,
      about: <AboutPage />,
      reviews: <ReviewsPage />,
      contact: <ContactPage />,
    };
    return pages[route] || pages.home;
  }, [route]);

  return (
    <>
      {!entered && <IntroScreen onEnter={enterSite} />}
      {loading && <Loader />}

      <div className={`site-shell ${entered ? "is-visible" : ""}`} aria-hidden={!entered}>
        <AnimatedBg />
        <Navbar
          route={route}
          theme={theme}
          menuOpen={menuOpen}
          onNavigate={navigate}
          onMenu={() => setMenuOpen((value) => !value)}
          onTheme={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
        />
        <main className="page-wrap">{Page}</main>
        <Footer onNavigate={navigate} />
      </div>
    </>
  );
}

function IntroScreen({ onEnter }) {
  return (
    <section className="splash" aria-label="Ashritha Aura logo intro">
      <div className="splash-particles" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, index) => (
          <span key={index}></span>
        ))}
      </div>
      <button className="splash-card" type="button" onClick={onEnter}>
        <img src={logo} alt="Ashritha Aura luxury home decor logo" />
        <span>Click logo to enter</span>
      </button>
    </section>
  );
}

function Loader() {
  return (
    <section className="loader" aria-label="Loading Ashritha Aura">
      <div className="loader-mark">
        <img src={logo} alt="" />
      </div>
      <p>Preparing your luxury space</p>
      <span className="loader-line"></span>
    </section>
  );
}

function AnimatedBg() {
  return (
    <div className="animated-bg" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}

function Navbar({ route, theme, menuOpen, onNavigate, onMenu, onTheme }) {
  return (
    <header className="navbar">
      <button className="brand" type="button" onClick={() => onNavigate("home")}>
        <img src={logo} alt="" />
        <span>Ashritha Aura</span>
      </button>

      <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {navItems.map(([key, label]) => (
          <button
            className={route === key ? "is-active" : ""}
            key={key}
            type="button"
            onClick={() => onNavigate(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        <button className="theme-toggle" type="button" onClick={onTheme}>
          {theme === "dark" ? "Moon" : "Sun"}
        </button>
        <button className="nav-cta" type="button" onClick={() => onNavigate("contact")}>
          Book Consult
        </button>
        <button className="menu-toggle" type="button" onClick={onMenu} aria-expanded={menuOpen}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

function HomePage({ onNavigate }) {
  return (
    <>
      <section className="hero page-section">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1762529716272-b316f61502e7?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=75&w=2400"
        >
          <source
            src="https://videos.pexels.com/video-files/5744424/5744424-hd_1920_1080_30fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content reveal-now">
          <p className="eyebrow">Interior Design - Home Decor - Luxury Living</p>
          <h1>Elevate every space with Ashritha Aura.</h1>
          <p>
            Premium decor styling, elegant room planning, and curated pieces for
            homes that feel warm, refined, and unforgettable.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" type="button" onClick={() => onNavigate("services")}>
              Explore Services
            </button>
            <button className="secondary-btn" type="button" onClick={() => onNavigate("contact")}>
              Tell Us Your Room
            </button>
          </div>
        </div>
        <aside className="hero-stat">
          <span>Signature Style</span>
          <strong>Black, gold, marble, and soft luxury details.</strong>
        </aside>
      </section>
      <StatsStrip />
    </>
  );
}

function StatsStrip() {
  return (
    <section className="stats-strip page-section">
      <Stat value="75+" label="Styled room concepts" />
      <Stat value="6" label="Premium decor services" />
      <Stat value="5/5" label="Client review score" />
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <strong>{value}</strong>
      <p>{label}</p>
    </div>
  );
}

function ServicesPage({ onNavigate }) {
  return (
    <section className="content-page">
      <PageHeading eyebrow="Products & Services" title="Choose a premium decor experience." />
      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <img src={service.image} alt={service.title} />
            <div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <button type="button" onClick={() => onNavigate("contact")}>Explore</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PricingPage({ onNavigate }) {
  return (
    <section className="content-page">
      <PageHeading eyebrow="Money Details" title="Transparent starting prices." />
      <div className="pricing-grid">
        {plans.map(([badge, title, price, text], index) => (
          <article className={`pricing-card ${index === 1 ? "featured-price" : ""}`} key={title}>
            <span>{badge}</span>
            <h3>{title}</h3>
            <strong>{price}</strong>
            <p>{text}</p>
            <button type="button" onClick={() => onNavigate("contact")}>Choose Plan</button>
          </article>
        ))}
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <section className="about-section content-page">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1100&q=80"
          alt="Luxury home interior"
        />
      </div>
      <div className="about-copy">
        <p className="eyebrow">About Us</p>
        <h2>Designing homes that feel personal, polished, and peaceful.</h2>
        <p>
          Ashritha Aura is a home decor and interior styling brand focused on
          elegant spaces, warm materials, practical layouts, and premium details.
        </p>
        <div className="about-points">
          <span>Custom moodboards</span>
          <span>Color and lighting plans</span>
          <span>Furniture and decor curation</span>
        </div>
      </div>
    </section>
  );
}

function ReviewsPage() {
  const reviews = [
    ["Priya M.", "Living room makeover", "Our living room finally feels complete. The palette and decor pieces made the space look premium."],
    ["Nisha R.", "Bedroom styling", "Ashritha Aura gave us a clear moodboard, shopping list, and layout plan."],
    ["Kavya S.", "Full home decor", "The design felt warm and elegant. Every small detail matched the overall look."],
  ];

  return (
    <section className="content-page">
      <PageHeading eyebrow="Testimonials" title="Clients love the calm luxury." />
      <div className="review-grid">
        {reviews.map(([name, project, text]) => (
          <article className="review-card" key={name}>
            <div className="stars">5.0 / 5</div>
            <p>"{text}"</p>
            <strong>{name}</strong>
            <span>{project}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function ContactPage() {
  const [status, setStatus] = useState("");

  async function submitForm(event) {
    event.preventDefault();
    setStatus("Sending enquiry...");
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      setStatus(result.message);
      if (result.ok) event.currentTarget.reset();
    } catch {
      setStatus("Backend is not running. Start it with: npm run backend");
    }
  }

  return (
    <section className="contact-section content-page">
      <div className="contact-copy">
        <p className="eyebrow">Contact</p>
        <h2>Tell us about your dream room.</h2>
        <p>
          Share your room type, preferred style, and budget. The React form posts
          to the local backend endpoint.
        </p>
        <div className="contact-details">
          <a href={`https://wa.me/91${phone}`} target="_blank" rel="noreferrer">WhatsApp: +91 {phone}</a>
          <a href={`tel:+91${phone}`}>Call: +91 {phone}</a>
          <a href={`mailto:${email}`}>Gmail: {email}</a>
          <span>Hyderabad, India - Mon to Sat, 10 AM to 6 PM</span>
        </div>
      </div>
      <form className="contact-form" onSubmit={submitForm}>
        <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
        <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
        <label>Phone<input name="phone" type="tel" placeholder="+91 96524 07989" /></label>
        <label>
          Service
          <select name="service">
            {services.map((service) => <option key={service.title}>{service.title}</option>)}
          </select>
        </label>
        <label>
          Budget
          <select name="budget">
            {plans.map((plan) => <option key={plan[1]}>{plan[2]} - {plan[1]}</option>)}
          </select>
        </label>
        <label>Message<textarea name="message" placeholder="Tell us your style, room size, and dream look."></textarea></label>
        <button type="submit">Send Enquiry</button>
        <p className="form-status">{status}</p>
      </form>
    </section>
  );
}

function PageHeading({ eyebrow, title }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>
        Premium layouts, clear spacing, strong typography, responsive grids, and
        polished interactions built with React components.
      </p>
    </div>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <img src={logo} alt="" />
        <div>
          <strong>Ashritha Aura</strong>
          <p>Interior design, home decor, and luxury living styling.</p>
        </div>
      </div>
      <div className="footer-links">
        {navItems.map(([key, label]) => (
          <button key={key} type="button" onClick={() => onNavigate(key)}>{label}</button>
        ))}
      </div>
      <div className="social-links" aria-label="Contact links">
        <a href={`https://wa.me/91${phone}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a8.6 8.6 0 0 0-7.3 13.2L4 21l4.9-1.3A8.6 8.6 0 1 0 12 3z"></path>
            <path d="M9.3 8.1c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.2 3 1.3 3.2c.2.2 2.3 3.6 5.7 4.8 2.8 1 3.4.8 4 .8.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.7-.4l-2.1-1c-.3-.1-.6-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.4-.2-1.5-.5-2.8-1.7-1-1-1.7-2.1-1.9-2.5-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2.1-.4 0-.6l-.9-1.8z"></path>
          </svg>
        </a>
        <a href={`tel:+91${phone}`} aria-label="Call">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4h3l1.5 4-2 1.2c.9 1.8 2.4 3.4 4.3 4.3l1.2-2 4 1.5v3c0 1.1-.9 2-2 2C9.8 19 5 14.2 5 7c0-1.1.9-2 2-2z"></path>
          </svg>
        </a>
        <a href={`mailto:${email}`} aria-label="Gmail">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16v12H4z"></path>
            <path d="m4 7 8 6 8-6"></path>
          </svg>
        </a>
      </div>
    </footer>
  );
}
