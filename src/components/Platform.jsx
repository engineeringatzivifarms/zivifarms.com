import { useEffect, useRef } from 'react';

const FEATURES = [
  {
    icon: 'fa-cube',
    title: 'Multimodal Spatial Intelligence',
    desc: 'LiDAR and RGB data are fused to generate high-fidelity, real-time 3D representations of the growing environment — capturing depth, volume, and spatial relationships that 2D imaging systems miss.',
  },
  {
    icon: 'fa-brain',
    title: 'Biological Computer Vision (BCV)',
    desc: 'Neural models engineered for organic, highly variable environments. They identify subtle biological markers — growth stages, health conditions, and quality deviations — surpassing manual human observation.',
  },
  {
    icon: 'fa-network-wired',
    title: 'Unified Data Layer',
    desc: 'Standardize decision-making across farms. Whether deployed in a single growing room or scaled across industrial facilities, the platform acts as a central intelligence system.',
  },
];

const NODES = [
  { icon: 'fa-mobile-alt', label: 'iPhone\nLiDAR' },
  { icon: 'fa-cloud',      label: 'Cloud/GPU\nLayer' },
  { icon: 'fa-chart-line', label: 'Dashboard\nPriority' },
];

export default function Platform() {
  const nodesRef = useRef([]);
  const timerRef = useRef(null);
  let activeNode = useRef(0);

  useEffect(() => {
    const highlight = () => {
      nodesRef.current.forEach((node, i) => {
        if (!node) return;
        if (i === activeNode.current) {
          node.style.borderColor = 'var(--color-primary)';
          node.style.boxShadow = '0 0 20px var(--color-primary-glow)';
        } else {
          node.style.borderColor = 'var(--glass-border)';
          node.style.boxShadow = 'none';
        }
      });
      activeNode.current = (activeNode.current + 1) % NODES.length;
    };

    highlight();
    timerRef.current = setInterval(highlight, 2000);
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <section id="platform" className="section-padding">
      <div className="container">
        <div className="grid-2">
          {/* Left: Text content */}
          <div className="reveal platform-intro">
            <span className="ecosystem-status">UNIVERSAL DATA LAYER</span>
            <h2>
              The Zivi Platform:{' '}
              <span className="gradient-text">Adaptive Intelligence</span>{' '}
              for Living Systems
            </h2>
            <p className="text-dim" style={{ marginBottom: '0.5rem', lineHeight: 1.75 }}>
              At the core of Zivi Farms lies a proprietary platform designed to digitize the
              physical world of agriculture — converting biological complexity into structured,
              actionable intelligence. Unlike isolated agri-tech tools, Zivi functions as a
              continuously learning system.
            </p>

            <ul className="feature-list">
              {FEATURES.map((f) => (
                <li key={f.title} className="feature-item">
                  <div className="feature-icon">
                    <i className={`fas ${f.icon}`} />
                  </div>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Orbit diagram */}
          <div className="reveal">
            <div className="loop-wrapper">
              <div className="loop-container">
                {/* Center hub */}
                <div className="loop-center">
                  <span>Core AI</span>
                  <h4>Zivi<br />Engine</h4>
                </div>

                {/* Orbiting nodes */}
                {NODES.map((node, i) => (
                  <div key={i} className="node-rotator" data-node={String(i + 1)}>
                    <div
                      className="loop-node"
                      ref={(el) => (nodesRef.current[i] = el)}
                    >
                      <i className={`fas ${node.icon}`} />
                      <span style={{ whiteSpace: 'pre-line' }}>{node.label}</span>
                    </div>
                  </div>
                ))}

                <div className="loop-orbit" />
                <div className="loop-particle" />
              </div>

              <p className="loop-caption">THE HARDWARE-SOFTWARE LOOP</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
