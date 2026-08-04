const PRODUCTS = [
  {
    img: '/assets/vision.png',
    alt: 'Zivi Vision Interface',
    status: 'ALPHA RELEASE',
    title: 'Zivi Vision',
    desc: 'High-precision scanning creating real-time 3D digital twins. Measures true volume, centroid, and diameter for mm-accurate forecasting.',
    cta: 'Learn More',
    delay: '0s',
  },
  {
    img: '/assets/pickpoint.png',
    alt: 'PickPoint System',
    status: 'IN-SILO R&D',
    title: 'PickPoint',
    desc: 'Augmented harvesting guidance. Projects targeted light indicators directly onto crops that meet specific harvesting criteria.',
    cta: 'Learn More',
    delay: '0.1s',
  },
  {
    img: '/assets/scan.png',
    alt: '3D Scan Data',
    status: 'QUALITY ASSURANCE',
    title: 'High-Precision Scan',
    desc: 'Instantly grade and sort harvested crops against standardized metrics. Compare pre and post harvest scans for AI model training.',
    cta: 'View Samples',
    delay: '0.2s',
  },
];

export default function Ecosystem() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
  };

  return (
    <section id="ecosystem" className="section-padding section-surface">
      <div className="container">
        <div className="section-header reveal">
          <span className="ecosystem-status">PRODUCT ECOSYSTEM</span>
          <h2>The Zivi <span className="gradient-text">Suite</span></h2>
          <p className="text-dim">
            Bridging the gap between biological growth and industrial data through
            precision tools built for the real world.
          </p>
        </div>

        <div className="grid-3">
          {PRODUCTS.map((p) => (
            <div
              key={p.title}
              className="glass-card ecosystem-card reveal"
              style={{ transitionDelay: p.delay }}
            >
              <div className="ecosystem-img-wrapper">
                <img src={p.img} alt={p.alt} className="ecosystem-img" />
              </div>
              <div className="ecosystem-body">
                <span className="ecosystem-status">{p.status}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a
                  href="#contact"
                  className="btn btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
                >
                  {p.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
