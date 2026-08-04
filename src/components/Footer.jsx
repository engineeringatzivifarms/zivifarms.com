import { Link } from 'react-router-dom';

/* ── Links ─────────────────────────────────────────────────── */

const PRODUCT_LINKS = [
  { label: 'About Us',        href: '#what-we-do'      },

  { label: 'The Challenge',         href: '#challenge'    },

  { label: 'Intelligence Pipeline', href: '#how-it-works' },

  { label: 'Mushvision Spotlight',        href: '#hardware'      },
  { label: 'MushVision App',        href: '#the-app'      },
  { label: 'Future Crops',          href: '#future-crops' },
];

const COMPANY_LINKS = [
  { label: 'Book a Demo',           href: '#contact'                              },
  { label: 'hello@zivifarms.com',   href: 'mailto:hello@zivifarms.com', external: true },
];

const LEGAL_LINKS = [
  { label: 'Legal Agreements', to: '/legal' },
  { label: 'Privacy Policy',   to: '/legal' },
  { label: 'Terms of Service', to: '/legal' },
];

const SOCIAL_LINKS = [
  { icon: 'fa-linkedin-in',  href: 'https://www.linkedin.com/company/zivi-farms-private-limited/', label: 'LinkedIn'  },
  { icon: 'fa-twitter',      href: 'https://twitter.com/zivifarms',           label: 'Twitter'   },
  { icon: 'fa-instagram',    href: 'https://instagram.com/zivifarms',         label: 'Instagram' },
];

/* ── Component ─────────────────────────────────────────────── */

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">

          {/* ── Brand ── */}
          <div className="footer-brand">
            <Link
              to="/"
              className="logo footer-logo"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="logo-icon">
                <img src="/assets/logo.png" alt="Zivi Farms Logo" />
              </div>
              ZIVI FARMS
            </Link>

            <p>
              Zivi Farms Private Limited.<br />
              Adaptive Intelligence for High-Touch Agriculture.
            </p>

            {/* Social icons */}
            <div className="footer-social">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="footer-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={`fab ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Product ── */}
          <nav className="footer-nav">
            <h4>PRODUCT</h4>
            <ul className="footer-links">
              {PRODUCT_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Company ── */}
          <nav className="footer-nav">
            <h4>COMPANY</h4>
            <ul className="footer-links">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.href}>{l.label}</a>
                  ) : (
                    <a
                      href={l.href}
                      onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* ── Legal ── */}
          <nav className="footer-nav">
            <h4>LEGAL</h4>
            <ul className="footer-links">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Zivi Farms Private Limited. All rights reserved.</p>
          <a href="mailto:hello@zivifarms.com" className="footer-bottom-email">
            hello@zivifarms.com
          </a>
        </div>
      </div>
    </footer>
  );
}
