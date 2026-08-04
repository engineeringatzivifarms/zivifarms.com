export default function FutureCrops() {
  return (
    <section id="future-crops" className="section-padding future-crops-section">
      <div className="container">

        {/* Header */}
        <div className="section-header reveal">
          <span className="challenges-eyebrow">
            WHERE WE'RE HEADED
          </span>
          <h2>
            Starting With Mushrooms.<br />
            <span className="gradient-text">Built for Much More.</span>
          </h2>
          <p>
            Zivi's designed to adapt across crop types, mushrooms are just where we began.
          </p>
        </div>

        {/* 3-Column Card Row */}
        <div className="future-crops-grid">

          {/* Card 1: Mushroom Cultivation */}
          <div className="crop-card crop-card--live reveal" style={{ transitionDelay: '0s' }}>
            <div className="crop-card__img-wrap">
              <img
                src="/assets/crop_mushrooms.jpg"
                alt="Mushroom Cultivation"
                className="crop-card__img"
              />
            </div>
            {/* Label anchor — zero-height, sits exactly at the img/body boundary */}
            <div className="crop-card__label-anchor">
              <img src="/assets/crop1.png" alt="crop1" className="crop-card__label-img" />
            </div>
            <div className="crop-card__body">
              <h3 className="crop-card__title">Mushroom Cultivation</h3>
              <p className="crop-card__desc">
                Tracking volumetric growth and optimizing harvesting cycles with precision down to the millimeter.
              </p>
            </div>
          </div>

          {/* Card 2: Berries & Vine Crops */}
          <div className="crop-card crop-card--upcoming reveal" style={{ transitionDelay: '0.12s' }}>
            <div className="crop-card__img-wrap">
              <span className="crop-card__badge">COMING SOON</span>
              <img
                src="/assets/crop_berries.jpg"
                alt="Berries & Vine Crops"
                className="crop-card__img"
              />
            </div>
            <div className="crop-card__label-anchor">
              {/* mix-blend-mode removes the white background of crop2 */}
              <img src="/assets/crop2.png" alt="crop2" className="crop-card__label-img" />
            </div>
            <div className="crop-card__body">
              <h3 className="crop-card__title">Berries & Vine Crops</h3>
              <p className="crop-card__desc">
                Monitoring color and sugar-density to assess maturity at scale.
              </p>
            </div>
          </div>

          {/* Card 3: Vertical Farming */}
          <div className="crop-card crop-card--upcoming reveal" style={{ transitionDelay: '0.24s' }}>
            <div className="crop-card__img-wrap">
              <span className="crop-card__badge">COMING SOON</span>
              <img
                src="/assets/crop_vertical.jpg"
                alt="Vertical Farming"
                className="crop-card__img"
              />
            </div>
            <div className="crop-card__label-anchor">
              <img src="/assets/crop3.png" alt="crop3" className="crop-card__label-img" />
            </div>
            <div className="crop-card__body">
              <h3 className="crop-card__title">Vertical Farming</h3>
              <p className="crop-card__desc">
                Measuring canopy density and environmental markers to track plant health.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
