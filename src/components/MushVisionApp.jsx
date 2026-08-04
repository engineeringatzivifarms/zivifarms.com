import { useState } from 'react';

const TABS = [
  {
    id: 'measure',
    label: 'Measure & Pick',
    title: 'Know Exactly When to Pick',
    bullets: [
      {
        head: 'Sub-millimetre accuracy',
        body: 'Measure mushroom caps with precision using your phone\'s LiDAR sensor.',
      },
      {
        head: 'Custom size ranges',
        body: 'Set your own thresholds the app instantly flags every cap that\'s ready.',
      },
      {
        head: 'On-screen scan guides',
        body: 'Visual overlays keep you at the right distance and angle, every time.',
      },
    ],
    // Path to your real screenshot — see notes below for where to place the file
    screenshot: '/assets/mobile1.webp',
    screenshotAlt: 'MushVision app screen showing LiDAR scan and cap measurement',
  },
  {
    id: 'organise',
    label: 'Organise & Track',
    title: 'Keep Every Shelf on Record',
    bullets: [
      {
        head: 'Full facility hierarchy',
        body: 'Sort scans by Room, Rack, Shelf, and Bed nothing slips through the cracks.',
      },
      {
        head: 'Growth comparisons',
        body: 'Compare scans over time to track development shelf by shelf, flush by flush.',
      },
      {
        head: 'Instant search',
        body: 'Pull up any past scan, note, or reading in seconds.',
      },
    ],
    screenshot: '/assets/mobile2.webp',
    screenshotAlt: 'MushVision app screen showing shelf and flush tracking',
  },
  {
    id: 'ai',
    label: 'AI Harvest Assistant',
    title: 'An Expert Looking Over Your Shoulder',
    bullets: [
      {
        head: 'Context-aware tips',
        body: 'Get harvest recommendations based on exactly what you scan, right now.',
      },
      {
        head: 'Faster harvest decisions',
        body: 'Know which mushrooms are ready to pick without guessing or waiting.',
      },
      {
        head: 'Always improving',
        body: 'The assistant gets smarter with every update, no retraining required on your end.',
      },
    ],
    screenshot: '/assets/p3.jpeg',
    screenshotAlt: 'MushVision AI harvest assistant screen',
  },
];

const APP_STORE_URL = 'https://apps.apple.com/in/app/mushvision/id6764491143';

export default function MushVisionApp() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = TABS[activeTab];

  return (
    <section id="the-app" className="mushvision-section section-padding">
      <div className="container">

        {/* ── Top header (centered) ── */}
        <div className="mushvision-header reveal">
          <span className="challenges-eyebrow">THE APP</span>
          <h2 className="mushvision-headline">
            Everything You Need,<br />
            <span className="gradient-text">In One Scan</span>
          </h2>
          <p className="mushvision-subhead">
            MushVision turns your iPhone into a precision harvesting tool,
            no extra hardware required.
          </p>
        </div>

        {/* ── Two-column body ── */}
        <div className="mushvision-body reveal">

          {/* ── Left: phone mockup ── */}
          <div className="mushvision-phone-wrap">
            <div className="mv-phone">
              {/* Side buttons */}
              <div className="mv-phone__vol-up" />
              <div className="mv-phone__vol-dn" />
              <div className="mv-phone__power" />

              {/* Screen */}
              <div className="mv-screen">
                {/* Status bar */}
                <div className="mv-screen__bar">
                  {/* <span>9:41</span> */}
                  {/* <span className="mv-screen__bar-icons">
                    <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
                      <rect x="0" y="3" width="3" height="7" rx="1" fill="currentColor" opacity=".5"/>
                      <rect x="4.5" y="2" width="3" height="8" rx="1" fill="currentColor" opacity=".7"/>
                      <rect x="9" y="0" width="3" height="10" rx="1" fill="currentColor"/>
                      <rect x="13.5" y="1" width="2" height="8" rx=".5" fill="currentColor"/>
                    </svg>

                  </span> */}
                </div>

                {/* Dynamic island */}
                <div className="mv-screen__island" />

                {/* App content — now a real screenshot, swapped with active tab */}
                <div className="mv-screen__app mv-screen__app--image" key={activeTab}>
                  <img
                    src={tab.screenshot}
                    alt={tab.screenshotAlt}
                    className="mv-screen__img"
                    loading="lazy"
                  />
                </div>

                {/* Home indicator */}
                <div className="mv-screen__home" />
              </div>
            </div>
          </div>

          {/* ── Right: content panel ── */}
          <div className="mushvision-panel">

            {/* Tab switcher */}
            <div className="mv-tabs" role="tablist">
              {TABS.map((t, i) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={i === activeTab}
                  className={`mv-tab${i === activeTab ? ' mv-tab--active' : ''}`}
                  onClick={() => setActiveTab(i)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Content — fades on change */}
            <div className="mv-content" key={activeTab}>
              <h3 className="mv-content__title">{tab.title}</h3>
              <ul className="mv-bullets">
                {tab.bullets.map((b, i) => (
                  <li key={i} className="mv-bullet">
                    <span className="mv-bullet__dot" />
                    <span>
                      <strong className="mv-bullet__head">{b.head}</strong>
                      {' '}— {b.body}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA — direct App Store link */}
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mv-cta"
              >
                Download MushVision
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 17V3M6 11l6 6 6-6M3 21h18"/>
                </svg>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
