import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled,  setScrolled]  = useState(false);
  const [hidden,    setHidden]    = useState(false);
  const lastScrollY = useRef(0);

  const APP_STORE_URL = 'https://apps.apple.com/in/app/mushvision/id6764491143';

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 50);

      if (menuOpen) {
        lastScrollY.current = current;
        return;
      }

      if (current < 80) {
        setHidden(false);
      } else if (current > lastScrollY.current + 6) {
        setHidden(true);
      } else if (current < lastScrollY.current - 6) {
        setHidden(false);
      }

      lastScrollY.current = current;
    };

    const onMouseMove = (e) => {
      if (e.clientY < 20) setHidden(false);
    };

    window.addEventListener('scroll',    onScroll,    { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll',    onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [menuOpen]);

  const location = useLocation();
  const isHome = location.pathname === '/';

  const scrollTo = useCallback((id) => {
    setMenuOpen(false);
    if (isHome) {
      const el = document.querySelector(id);
      if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
    } else {
      window.location.href = `/${id}`;
    }
  }, [isHome]);

  const navClass = [
    'navbar',
    scrolled ? 'scrolled' : '',
    hidden   ? 'hidden'   : '',
  ].filter(Boolean).join(' ');

  return (
    <nav className={navClass}>
      <div className="container nav-content">

        {/* Logo */}
        <Link
          to="/"
          className="logo"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="logo-icon">
            <img src="/assets/logo.png" alt="Zivi Farms Logo" />
          </div>
          ZIVI FARMS
        </Link>

        {/* Nav links — all pointing to sections that actually exist on the page */}
        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          <li>
            <a href="#what-we-do" onClick={(e) => { e.preventDefault(); scrollTo('#what-we-do'); }}>
              What We Do
            </a>
          </li>
          
          <li>
            <a href="#hardware" onClick={(e) => { e.preventDefault(); scrollTo('#hardware'); }}>
              Mushvision Pro
            </a>
          </li>
          <li>
            <a href="#the-app" onClick={(e) => { e.preventDefault(); scrollTo('#the-app'); }}>
              Our App
            </a>
          </li>
          <li>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollTo('#how-it-works'); }}>
              How It Works
            </a>
          </li>
          {/* <li>
            <a href="#future-crops" onClick={(e) => { e.preventDefault(); scrollTo('#future-crops'); }}>
              Our Crops
            </a>
          </li> */}
          <li>
            <Link to="/press" onClick={() => setMenuOpen(false)}>
              Press
            </Link>
          </li>
          <li>
            <Link to="/careers" onClick={() => setMenuOpen(false)}>
              Careers
            </Link>
          </li>
          <li>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}>
              Contact
            </a>
          </li>
          <li className="nav-link-cta">
            <div className="qr-hover-wrapper">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn nav-cta"
                onClick={() => setMenuOpen(false)}
              >
                Download Mushvision
              </a>
            </div>
          </li>
        </ul>

        {/* Right side: CTA + mobile hamburger */}
        <div className="nav-actions">
          <div className="qr-hover-wrapper">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn nav-cta"
              style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem'}}
            >
              Download Mushvision
            </a>
          </div>

          <button
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(v => !v)}
          >
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`} />
          </button>
        </div>

      </div>
    </nav>
  );
}
