const CASES = [
  {
    img: '/assets/scan.png',
    alt: 'Mushroom Cultivation',
    status: null,
    title: 'Mushroom Cultivation',
    desc: 'Tracking volumetric growth and optimizing harvesting cycles with precision down to the millimeter.',
    delay: '0s',
  },
  {
    img: '/assets/berries_vine.png',
    alt: 'Berries & Vine Crops',
    status: 'COMING SOON',
    title: 'Berries & Vine Crops',
    desc: 'Monitoring color changes and sugar-density indicators enabling accurate maturity assessment at scale.',
    delay: '0.1s',
  },
  {
    img: '/assets/vertical_farming.png',
    alt: 'Vertical Farming',
    status: 'COMING SOON',
    title: 'Vertical Farming',
    desc: 'Measuring canopy density and environmental markers, providing insights into plant health and efficiency.',
    delay: '0.2s',
  },
];

export default function UseCases() {
  return (
    <section className="section-padding section-surface">
      <div className="container">
        <div className="section-header reveal">
          <span className="ecosystem-status">ADAPTABILITY</span>
          <h2>Designed for <span className="gradient-text">High-Value</span> Crops</h2>
          <p className="text-dim">
            Initially focused on mushroom cultivation, Zivi is engineered for
            cross-crop adaptability — ready to scale across diverse agricultural environments.
          </p>
        </div>

        <div className="grid-3">
          {CASES.map((c) => (
            <div
              key={c.title}
              className="glass-card usecase-card reveal"
              style={{ transitionDelay: c.delay }}
            >
              <div className="usecase-img-wrap">
                <img src={c.img} alt={c.alt} style={{ opacity: c.status ? 0.75 : 0.65 }} />
              </div>
              {c.status && (
                <span className="ecosystem-status" style={{ color: 'var(--color-text-dim)' }}>
                  {c.status}
                </span>
              )}
              <h4 className="usecase-card h4">{c.title}</h4>
              <p className="text-dim" style={{ fontSize: '0.875rem', marginTop: '0.4rem', lineHeight: 1.65 }}>
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
