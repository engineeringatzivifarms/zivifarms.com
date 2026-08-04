const BULLETS = [
  {
    icon: 'fas fa-shield-alt',
    text: 'Built for the field : rugged, handheld, designed for daily grow-room conditions',
  },
  {
    icon: 'fas fa-braille',
    text: 'Instant multi-crop detection flags dozens of mushrooms at once, not one at a time',
  },
  {
    icon: 'fas fa-flask',
    text: 'From lab to harvest floor currently in active field testing with pilot partners',
  },
];

import mushroomBed from "/assets/image.png";

// // Detection dots: [x%, y%, color, size, delay, label]
// const DOTS = [
//   // top mushroom area
//   [18, 23, '#22c55e', 10, 0.0, 'Ready'],
// //   [34, 26, '#22c55e', 9, 0.2, 'Ready'],
// //   [50, 18, '#a855f7', 9, 0.4, 'Check'],
// //   [55, 23, '#22c55e', 11, 0.6, 'Ready'],

//   // center-left mushrooms
//   [17, 52, '#ef4444', 9, 0.8, 'Wait'],
//   [39, 49, '#f59e0b', 10, 1.0, 'Soon'],
// //   [44, 34, '#22c55e', 8, 1.1, 'Ready'],

//   // bottom mushroom bed
//   [26, 72, '#22c55e', 9, 1.2, 'Ready'],
//   [43, 79, '#a855f7', 10, 1.4, 'Check'],
//   [63, 82, '#22c55e', 9, 1.6, 'Ready'],
// ];

export default function HardwareDevice() {
  return (
    <section id="hardware" className="hardware-section section-padding">
      <div className="container">
        <div className="hardware-cols">

          {/* ── LEFT: content ── */}
          <div className="hardware-left reveal">

            <span className="hardware-badge">
              <span className="hardware-badge__dot" />
              In Development
            </span>

            <h2 className="hardware-heading">
              Built to See<br />
              <span className="gradient-text">What Experts See</span>
            </h2>

            <p className="hardware-subhead">
              Our next-generation scanning device, purpose-built for the growing room.
            </p>

            <p className="hardware-body">
              MushVision proved the concept: a phone can see what only years of experience used
              to reveal. Now we're building dedicated hardware designed from the ground up for
              daily use on the farm faster scans, tougher build, and detection accuracy that
              goes beyond what any phone sensor can deliver.
            </p>

            <p className="hardware-body hardware-body--gap">
              Every colored marker you see is a live read on crop readiness - size, maturity,
              and pick-priority, mapped in real time across the bed.
            </p>

            <ul className="hardware-bullets">
              {BULLETS.map((b) => (
                <li key={b.text} className="hardware-bullet">
                  <span className="hardware-bullet__icon">
                    <i className={b.icon} />
                  </span>
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>

            <div className="hardware-cta-row">
              <a
                href="mailto:hello@zivifarms.com?subject=Early%20Access%20-%20Hardware%20Device"
                className="btn hardware-cta-btn"
              >
                Get Early Access
                <i className="fas fa-arrow-right" />
              </a>
              {/* <p className="hardware-fine-print">
                Currently in field testing. Not yet available for general sale.
              </p> */}
            </div>

          </div>

          {/* ── RIGHT: detection visualization ── */}
          <div className="hardware-right reveal" style={{ transitionDelay: '0.12s' }}>
            <div
                className="hardware-viz"
                style={{
                backgroundImage: `url(${mushroomBed})`,
                }}
            >
                    {/* Optional dark overlay
                    <div className="hardware-viz__overlay" />

                    {/* Grid */}
                    {/* <div className="hardware-viz__grid" /> */}

                    {/* Scan line */}
                    {/* <div className="hardware-viz__scan" /> */}

                    {/* Label */}
                    {/* <div className="hardware-viz__label">
                    <span className="hardware-viz__label-dot" />
                    Live Detection Feed */}
                    </div>

                    {/* Corners */}
                    {/* <span className="hardware-viz__corner hardware-viz__corner--tl" />
                    <span className="hardware-viz__corner hardware-viz__corner--tr" />
                    <span className="hardware-viz__corner hardware-viz__corner--bl" />
                    <span className="hardware-viz__corner hardware-viz__corner--br" /> */}

                    {/* Detection dots */}
                    {/* {DOTS.map(([x, y, color, size, delay, label], i) => (
                    <span
                        key={i}
                        className="hw-dot"
                        style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        '--dot-color': color,
                        '--dot-size': `${size}px`,
                        '--dot-delay': `${delay}s`,
                        }}
                    >
                        <span className="hw-dot__ring" />
                        <span className="hw-dot__core" />
                        <span className="hw-dot__label">{label}</span>
                    </span>
                    ))} */} 

                {/* Legend
                <div className="hardware-viz__legend">
                {[
                    { color: '#22c55e', label: 'Ready' },
                    { color: '#f59e0b', label: 'Soon' },
                    { color: '#ef4444', label: 'Wait' },
                    { color: '#a855f7', label: 'Check' },
                ].map(({ color, label }) => (
                    <span key={label} className="hw-legend-item">
                    <span className="hw-legend-dot" style={{ background: color }} />
                    {label}
                    </span>
                ))}
                </div> */}
            </div>
            </div>
            </div>
          {/* </div> */}

    </section>
  );
}
