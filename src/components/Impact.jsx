const STATS = [
  {
    value: '40%',
    label: 'Productivity Boost',
    desc: 'Increase in productivity for new labor within their first week on the platform.',
  },
  {
    value: '100%',
    label: 'Market Commitments',
    desc: 'Accurate forecasting ensures supply chain reliability and drastically reduced waste.',
  },
  {
    value: '24/7',
    label: 'Spatial Oversight',
    desc: 'Centralized command center to track performance and flag inefficiencies in real time.',
  },
];

const POINTS = [
  {
    icon: '🛡️',
    title: 'Precision Yield Forecasting',
    desc: 'Farms move from uncertain estimates to data-driven predictions, protecting the yield and ensuring consistent market delivery.',
    delay: '0s',
  },
  {
    icon: '🔄',
    title: 'Stabilized Operations',
    desc: 'The platform reduces operational risk while maximizing profitability across single or multi-room industrial facilities.',
    delay: '0.1s',
  },
];

export default function Impact() {
  return (
    <section id="impact" className="section-padding">
      <div className="container">
        <div className="section-header reveal">
          <span className="ecosystem-status">IMPACT &amp; ROI</span>
          <h2>Driving Measurable <span className="gradient-text">Impact</span></h2>
          <p className="text-dim">
            Zivi Farms delivers direct improvements in farm operations by addressing the
            two most critical variables: yield and labor efficiency.
          </p>
        </div>

        {/* Stats */}
        <div className="impact-stats reveal">
          {STATS.map((s) => (
            <div key={s.value} className="stat-card">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <p className="stat-desc">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Impact points */}
        <div className="impact-points">
          {POINTS.map((p) => (
            <div
              key={p.title}
              className="impact-point reveal"
              style={{ transitionDelay: p.delay }}
            >
              <div className="impact-point-icon">{p.icon}</div>
              <div>
                <h4>{p.title}</h4>
                <p className="text-dim" style={{ marginTop: '0.4rem', fontSize: '0.9rem' }}>
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
