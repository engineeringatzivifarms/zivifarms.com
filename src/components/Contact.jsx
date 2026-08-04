import { useState } from 'react';

const BUILT_FOR = [
  'Mushroom & Specialty Farms',
  'Vertical Farming Operations',
  'AgriTech Researchers & Labs',
];

export default function Contact() {
  const [form, setForm]   = useState({ name: '', email: '', message: '' });
  const [sent, setSent]   = useState(false);
  const [busy, setBusy]   = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setBusy(true);
    setTimeout(() => { setSent(true); setBusy(false); }, 600);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-cols">

          {/* ── LEFT ── */}
          <div className="contact-left reveal">

            <span className="contact-eyebrow">Get in Touch</span>

            <h2 className="contact-heading">
              Build the <span className="contact-heading__accent">Future</span> of<br />
              Precision Agriculture
            </h2>

            <p className="contact-body">
              We're actively working with farms, partners, and researchers.
              Connect with our team to deploy the platform or explore what's possible together.
            </p>

            {/* Email block */}
            <div className="contact-email-block">
              <div className="contact-email-icon">
                <i className="fas fa-envelope" />
              </div>
              <div>
                <p className="contact-email-label">Direct Email</p>
                <a href="mailto:hello@zivifarms.com" className="contact-email-addr">
                  hello@zivifarms.com
                </a>
              </div>
            </div>

            {/* Trust card */}
            <div className="contact-trust-card">
              <p className="contact-trust-label">Built For</p>
              <ul className="contact-trust-list">
                {BUILT_FOR.map((item) => (
                  <li key={item} className="contact-trust-item">
                    <span className="contact-check">
                      <i className="fas fa-check" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* ── RIGHT ── */}
          <div className="contact-right reveal" style={{ transitionDelay: '0.12s' }}>
            <div className="contact-card">

              {/* CTA buttons */}
              <div className="contact-btn-stack">
                <a
                  href="mailto:hello@zivifarms.com"
                  className="contact-btn contact-btn--primary"
                >
                  <i className="fas fa-calendar-alt" />
                  Book a Demo
                </a>
                <a
                  href="mailto:hello@zivifarms.com?subject=Partner%20Inquiry"
                  className="contact-btn contact-btn--outline"
                >
                  <i className="fas fa-handshake" />
                  Partner with Us
                </a>
              </div>

              {/* Divider */}
              <div className="contact-divider">
                <span>or send a message</span>
              </div>

              {/* Form / success */}
              {sent ? (
                <div className="contact-success">
                  <div className="contact-success__icon">
                    <i className="fas fa-check" />
                  </div>
                  <p className="contact-success__title">Message received!</p>
                  <p className="contact-success__body">We'll be in touch within one business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="cform-group">
                    <label className="cform-label" htmlFor="cf-name">Identifier</label>
                    <input
                      id="cf-name"
                      type="text"
                      name="name"
                      className="cform-input"
                      placeholder="Full Name / Company"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cform-group">
                    <label className="cform-label" htmlFor="cf-email">Email Address</label>
                    <input
                      id="cf-email"
                      type="email"
                      name="email"
                      className="cform-input"
                      placeholder="email@company.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="cform-group">
                    <label className="cform-label" htmlFor="cf-message">Inquiry Details</label>
                    <textarea
                      id="cf-message"
                      name="message"
                      className="cform-input cform-input--textarea"
                      placeholder="Detail your requirements…"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-btn contact-btn--primary contact-btn--submit"
                    disabled={busy}
                  >
                    {busy ? (
                      <><i className="fas fa-circle-notch fa-spin" /> Sending…</>
                    ) : (
                      <><i className="fas fa-paper-plane" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
