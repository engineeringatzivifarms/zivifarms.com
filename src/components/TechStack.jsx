const LAYERS = [
  {
    icon: 'fa-microchip',
    title: 'Hardware Layer',
    desc: 'LiDAR and RGB sensors capture detailed spatial and visual data directly from the growing environment with millimeter precision.',
    delay: '0s',
  },
  {
    icon: 'fa-brain',
    title: 'Neural Framework',
    desc: 'Advanced neural networks trained specifically for biological environments form the backbone of our Biological Computer Vision system.',
    delay: '0.08s',
  },
  {
    icon: 'fa-cloud',
    title: 'Computational Layer',
    desc: 'Cloud-based GPU infrastructure handles large-scale data processing and model inference in real time — scaling with every new scan.',
    delay: '0.16s',
  },
];

export default function TechStack() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="section-header reveal">
          <span className="ecosystem-status">PLATFORM ARCHITECTURE</span>
          <h2>Built on a <span className="gradient-text">Deep-Tech</span> Foundation</h2>
          <p className="text-dim">
            Integrating cutting-edge technologies into a unified, continuously learning platform
            for unmatched scalability and precision.
          </p>
        </div>

        <div className="grid-3">
          {LAYERS.map((l) => (
            <div
              key={l.title}
              className="glass-card tech-card reveal"
              style={{ transitionDelay: l.delay }}
            >
              <div className="tech-icon-wrap">
                <i className={`fas ${l.icon}`} />
              </div>
              <h4>{l.title}</h4>
              <p className="text-dim">{l.desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal text-center" style={{ marginTop: 'var(--space-lg)' }}>
          <p className="text-dim" style={{ maxWidth: 620, margin: '0 auto', lineHeight: 1.75 }}>
            This tightly integrated hardware-software loop ensures continuous learning —
            where every scan improves the system's accuracy and performance over time.
          </p>
        </div>
      </div>
    </section>
  );
}
