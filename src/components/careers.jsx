import { useEffect } from 'react';
import { useReveal } from '../hooks/useReveal';
// Set OPEN_ROLES to an array of role objects to show them, or [] for the general callout
const OPEN_ROLES = [];

export default function Careers() {
  useReveal();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="careers-page">
      <div className="careers-container">

        {/* ── Header ── */}
        <div className="careers-header reveal">
          <span className="careers-eyebrow">Careers</span>
          <h1 className="careers-headline">
            Help Us Build the<br />
            <span className="gradient-text">Future of Farming</span>
          </h1>
          <p className="careers-intro">
            Zivi Farms is a small team working on a real problem bringing precision and
            consistency to an industry that's run on guesswork for too long. We're
            early-stage, move fast, and every person who joins shapes what this company
            becomes. If you care about agritech, hardware, computer vision, or just
            building things that matter, we'd love to hear from you.
          </p>
        </div>

        {/* ── Divider ── */}
        <div className="careers-divider reveal" />

        {/* ── Open Roles ── */}
        <div className="careers-roles reveal">
          <h2 className="careers-roles-label">Open Roles</h2>

          {OPEN_ROLES.length > 0 ? (
            <div className="careers-role-list">
              {OPEN_ROLES.map((role) => (
                <div key={role.title} className="careers-role-card">
                  <div className="careers-role-card__left">
                    <h3 className="careers-role-card__title">{role.title}</h3>
                    <p className="careers-role-card__desc">{role.description}</p>
                    <span className="careers-role-card__tag">{role.tag}</span>
                  </div>
                  <a
                    href={`mailto:careers@zivifarms.com?subject=Application%20-%20${encodeURIComponent(role.title)}&body=Hi%20Zivi%20Farms%20team%2C%0D%0A%0D%0AI'd%20like%20to%20apply%20for...`}
                    className="careers-apply-link"
                    aria-label={`Apply for ${role.title}`}
                  >
                    Apply <i className="fas fa-arrow-right" />
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <div className="careers-no-roles reveal">
              <div className="careers-no-roles__icon">
                <i className="fas fa-seedling" />
              </div>
              <p className="careers-no-roles__text">
                We don't have specific openings listed right now, but we're always open
                to meeting people who'd be a great fit. If that's you, don't wait for a
                posting - just reach out.
              </p>
            </div>
          )}
        </div>

        {/* ── General CTA ── */}
        <div className="careers-cta-block reveal">
          <p className="careers-cta-label">Don't see your role listed?</p>
          <a
            href="mailto:hello@zivifarms.com?subject=Application%20-%20%5BRole%5D&body=Hi%20Zivi%20Farms%20team%2C%0D%0A%0D%0AI'd%20like%20to%20apply%20for..."
            className="careers-cta-btn"
            aria-label="Apply to Zivi Farms"
          >
            Get in Touch
            <i className="fas fa-arrow-right careers-cta-btn__arrow" />
          </a>
          <p className="careers-fine-print">We typically respond within a few business days.</p>
        </div>

        {/* ── Values strip ── */}
        <div className="careers-values reveal">
          {[
            { icon: 'fas fa-microscope',    label: 'Science-first',     desc: 'We build on real data, not assumptions.' },
            { icon: 'fas fa-rocket',         label: 'Move fast',         desc: 'Small team. High ownership. Real impact.' },
            { icon: 'fas fa-leaf',           label: 'Purpose-driven',    desc: 'Every feature feeds a real farm.' },
          ].map((v) => (
            <div key={v.label} className="careers-value-card">
              <span className="careers-value-icon"><i className={v.icon} /></span>
              <strong className="careers-value-label">{v.label}</strong>
              <p className="careers-value-desc">{v.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
