const PIPELINE = [
  {
    stage: "01",
    image: "/assets/p1.png",
    title: "Spatial Capture",
    body: "Creates a millimeter-accurate 3D map of every crop using LiDAR and RGB sensors.",
    tags: ["LiDAR", "RGB", "3D Point Cloud"],
    output: "3D Crop Map",
  },
  {
    stage: "02",
    image: "/assets/p2.png",
    title: "Biological CV",
    body: "AI models analyze growth stage, maturity, mass estimates, and anomalies.",
    tags: ["Growth", "Maturity", "Anomaly"],
    output: "Crop Intelligence",
  },
  {
    stage: "03",
    image: "/assets/p3.png",
    title: "PickPoint Guidance",
    body: "Projects precise AR harvest targets so every worker knows what to pick.",
    tags: ["AR", "Targeting", "Real-time"],
    output: "Harvest Targets",
  },
  {
    stage: "04",
    image: "/assets/p4.png",
    title: "Unified Data Layer",
    body: "Transforms every scan into dashboards, forecasts, and farm intelligence.",
    tags: ["Analytics", "Forecast", "API"],
    output: "Farm Intelligence Loop",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding hiw-section">
      <div className="container">

        {/* Header */}
        <div className="section-header reveal">
          <span className="challenges-eyebrow">
            INTELLIGENCE PIPELINE
          </span>

          <h2>
            From Raw Scan to{" "}
            <span className="gradient-text">
              Farm Intelligence
            </span>
          </h2>

          <p>
            Four tightly connected stages from capture to AI-driven harvest
            decisions.
          </p>
        </div>

        {/* Pipeline */}
        <div className="hiw-pipeline">

          {PIPELINE.map((item, index) => (

            <div
              key={item.stage}
              className="hiw-card reveal"
              style={{
                transitionDelay: `${index * 0.12}s`,
              }}
            >

              {/* Step */}
              <div className="hiw-card__stage">
                {item.stage}
              </div>

              {/* Illustration */}
              <div className="hiw-card__image">
                <img
                  src={item.image}
                  alt={item.title}
                />
              </div>

              {/* Content */}

              <h3 className="hiw-card__title">
                {item.title}
              </h3>

              <p className="hiw-card__body">
                {item.body}
              </p>

              <div className="hiw-card__tags">
                {item.tags.map(tag => (
                  <span
                    key={tag}
                    className="hiw-card__tag"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Output */}

              <div className="hiw-card__output">

                <span className="hiw-card__output-label">
                  OUTPUT
                </span>

                <div className="hiw-card__output-value">
                  {item.output}
                </div>

              </div>

            </div>

          ))}

        </div>

        <p className="hiw-note reveal">
          <span className="hiw-note__dot" />
          Every scan feeds the loop - system accuracy compounds with every harvest.
        </p>

      </div>
    </section>
  );
}