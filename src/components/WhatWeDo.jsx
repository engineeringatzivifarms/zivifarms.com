export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="whatwedo-section">
      {/* Outer wrapper with rounded corners and page margin */}
      <div className="whatwedo-card">

        {/* ── Left panel: orange ── */}
        <div className="whatwedo-left">
          <div className="whatwedo-left__inner">
            <span className="whatwedo-eyebrow">WHAT WE DO</span>
            <h2 className="whatwedo-heading">
              Zivi —<br />
              Turning Growth<br />
              Into Data
            </h2>
            <p className="whatwedo-body">
              Every crop tells a story - its size, readiness, quality
              but that story is usually visible only to the experienced eyes.
              Zivi Farms brings that expertise to every farm. With
              a simple phone scan, our platform sees each crop in real time, tracks
              its growing, and tells you exactly when it's ready to harvest.
              What once took years of experience now takes seconds
              on a screen helping every farm work with more precision,
              less waste, and greater confidence in every harvest.
            </p>
          </div>

          {/* Cutout person — straddles the seam between panels */}
          <img
            src="/assets/whatwedo_cutout.png"
            alt="Zivi Farms scientist with tablet"
            className="whatwedo-cutout"
          />
        </div>

        {/* ── Right panel: full-bleed photo ── */}
        <div className="whatwedo-right">
          <img
            src="/assets/whatwedo_bg.jpg"
            alt="Inside a Zivi Farms grow facility"
            className="whatwedo-right__img"
          />
        </div>

      </div>
    </section>
  );
}
