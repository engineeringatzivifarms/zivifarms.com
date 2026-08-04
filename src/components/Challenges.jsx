const CHALLENGES = [
  {
    img: '/assets/challenge_labor.jpg',
    imgAlt: 'Farm workers harvesting mushrooms',
    title: 'Skilled Labor Shortage',
    desc: 'Great harvesting takes years of experience to learn. When experienced workers leave, quality and speed leave with them.',
  },
  {
    img: '/assets/challenge2.png',
    imgAlt: 'Farmers grading mushrooms inconsistently',
    title: 'Inconsistent Grading',
    desc: 'Two workers can grade the same crop differently. That inconsistency quietly eats into your margins, harvest after harvest.',
  },
  {
    img: '/assets/challenge_visibility.jpg',
    imgAlt: 'Farmer in grow room with limited visibility',
    title: 'Limited Visibility',
    desc: "The crop doesn't wait for you to notice. It moves on its own schedule, whether you're watching or not.",
  },
];

export default function Challenges() {
  return (
    <section className="challenges-section section-padding" id="challenge">
      <div className="container">

        {/* ── Section Header ────────────────────────────── */}
        <div className="challenges-header reveal">
          <span className="challenges-eyebrow">THE CHALLENGE</span>
          <h2 className="challenges-headline">
            Farming Runs on&nbsp;
            <span className="gradient-text">Guesswork.</span>
            <br />It Shouldn't.
          </h2>
          <p className="challenges-sub">
            Every season, farms lose money to the same problems - not because
            farmers aren't skilled, but because the tools haven't caught up.
          </p>
        </div>

        {/* ── 3-Column Card Grid ──────────────────────────── */}
        <div className="challenges-grid">
          {CHALLENGES.map((c, i) => (
            <article
              key={i}
              className= "chall-item reveal "
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {/* Image */}
              <div className="chall-item__img-wrap">
                <img src={c.img} alt={c.imgAlt} className="chall-item__img" />
              </div>

              {/* Text */}
              <div className="chall-item__body">
                <h3 className="chall-item__title">{c.title}</h3>
                <p  className="chall-item__desc">{c.desc}</p>
              </div>
            </article>
          ))}
        </div>

      </div>
      
      {/* SVG Clip Path for the first image cutout */}
      <svg width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
        <defs>
          <clipPath id="tab-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.05,0 
                     L 0.65,0 
                     C 0.75,0 0.80,0.15 0.85,0.15 
                     L 0.95,0.15 
                     A 0.05,0.05 0 0,1 1,0.2 
                     L 1,0.95 
                     A 0.05,0.05 0 0,1 0.95,1 
                     L 0.05,1 
                     A 0.05,0.05 0 0,1 0,0.95 
                     L 0,0.05 
                     A 0.05,0.05 0 0,1 0.05,0 Z" />
          </clipPath>
        </defs>
      </svg>
    </section>
  );
}
