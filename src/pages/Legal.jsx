import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';

const SECTIONS = [
  {
    icon: 'fa-globe',
    title: '1. GLOBAL / STANDARD AGREEMENT',
    points: [
      {
        heading: '1. Data Ownership & Intellectual Property',
        text: 'All data generated through the MushVision application, including 3D point clouds, LiDAR meshes, metadata, and captured frames, are the exclusive property of Zivi Farms Private Limited. Users acknowledge they have no claim of ownership over digitized representations of mushroom beds once processed by Zivi Farms infrastructure.',
      },
      {
        heading: '2. Perpetual Data Usage License',
        text: `The User grants Zivi Farms an irrevocable, perpetual, worldwide, royalty-free license to use, reproduce, modify, and aggregate raw scan data to refine algorithms and commercialize agricultural data. This license survives the termination of a user's account.`,
      },
      {
        heading: '3. Limitation of Liability',
        text: 'The MushVision application is provided on an "As-Is" basis. Zivi Farms makes no guarantees regarding the accuracy of spatial assessments, yield estimations, or side-by-side comparative analyses. Zivi Farms is not liable for loss of crops, financial revenue, or business opportunities.',
      },
      {
        heading: '4. Professional Conduct & Non-Compete',
        text: 'The application is for professional agricultural use only. Users are prohibited from using MushVision to develop or benchmark a competing mushroom documentation service. Unauthorized reverse engineering or interception of LiDAR data streams is strictly prohibited.',
      },
      {
        heading: '5. Data Aggregation & Monetization',
        text: 'Zivi Farms reserves the right to anonymize and aggregate User data. Aggregated data is the sole property of Zivi Farms and may be sold or exploited for commercial gain without further notice.',
      },
      {
        heading: '6. Indemnification',
        text: 'The User agrees to indemnify, defend, and hold harmless Zivi Farms Private Limited from any third-party claims, losses, or damages arising from the User\'s misuse of the application or violation of these terms.',
      },
      {
        heading: '7. Termination of Access',
        text: 'Zivi Farms may suspend or terminate access at any time for violations. Upon termination, access to historical scan data ceases immediately, while Zivi Farms\' license to use previously uploaded data survives.',
      },
    ],
  },
  {
    icon: 'fa-map-marker-alt',
    title: '2. INDIA JURISDICTION',
    points: [
      {
        heading: '1. Digital Personal Data Protection (India)',
        text: 'In accordance with the Digital Personal Data Protection Act (DPDP), users consent to the processing of agricultural data. Dispute resolution is subject to the exclusive jurisdiction of the courts in Bangalore, Karnataka.',
      },
      {
        heading: '2. All Other Sections',
        text: 'All terms stated in the Global Standard Agreement (Sections 1 through 7) apply in their entirety to the India Jurisdiction.',
      },
    ],
  },
  {
    icon: 'fa-shield-alt',
    title: '3. EUROPEAN UNION (GDPR)',
    points: [
      {
        heading: '1. GDPR Compliance (EU Specific)',
        text: 'Zivi Farms Private Limited acts as the Data Controller for users in the European Economic Area (EEA). Personal data is processed under the legal basis of "Contractual Necessity." Users retain the right to "Data Portability" for personal account information only.',
      },
      {
        heading: '2. Data De-identification & Erasure',
        text: 'While Zivi Farms maintains a perpetual license for scan data, such data will be fully de-identified and anonymized if a user exercises their "Right to Erasure" (Right to be Forgotten) under GDPR.',
      },
      {
        heading: '3. Data Residency',
        text: 'Personal data may be processed on secure servers outside the EEA. Zivi Farms utilizes Standard Contractual Clauses (SCCs) to ensure a level of data protection equivalent to EU standards.',
      },
      {
        heading: '4. All Other Sections',
        text: 'Sections 1, 3, 4, 5, 6, and 7 of the Global Standard Agreement apply in their entirety.',
      },
    ],
  },
  {
    icon: 'fa-flag-usa',
    title: '4. NORTH AMERICA (USA & CANADA)',
    highlight: 'BINDING ARBITRATION AND CLASS ACTION WAIVER: ANY DISPUTE OR CLAIM RELATING IN ANY WAY TO THE USE OF MUSHVISION WILL BE RESOLVED BY BINDING ARBITRATION, RATHER THAN IN COURT. THE USER WAIVES THE RIGHT TO PARTICIPATE IN A CLASS ACTION LAWSUIT OR CLASS-WIDE ARBITRATION.',
    points: [
      {
        heading: '2. Disclaimer of Warranties and Limitation of Liability',
        text: 'THE MUSHVISION APPLICATION AND ALL INFORMATION, CONTENT, AND DATA ARE PROVIDED BY ZIVI FARMS ON AN "AS IS" AND "AS AVAILABLE" BASIS. ZIVI FARMS DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED.',
      },
      {
        heading: '3. California Privacy Rights (CCPA/CPRA)',
        text: 'California residents have the right to request access to their personal data and to opt-out of the "sale" or "sharing" of personal information as defined by state law.',
      },
      {
        heading: '4. All Other Sections',
        text: 'Sections 1, 2, 4, 6, and 7 of the Global Standard Agreement apply in their entirety.',
      },
    ],
  },
];

export default function Legal() {
  useReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page section-padding">
      <div className="container">
        <div className="legal-header-bar reveal">
          <span className="ecosystem-status">GOVERNANCE</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '0.75rem' }}>
            Legal <span className="gradient-text">Agreements</span>
          </h1>
          <p className="text-dim">
            Regional variations of the MushVision End User License Agreement (EULA).
          </p>
        </div>

        {SECTIONS.map((sec) => (
          <section key={sec.title} className="legal-section-block reveal">
            <div className="jurisdiction-title">
              <i className={`fas ${sec.icon}`} />
              {sec.title}
            </div>
            <div className="glass-card">
              {sec.highlight && (
                <div className="highlight-box">
                  <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.75rem' }}>
                    BINDING ARBITRATION AND CLASS ACTION WAIVER
                  </h4>
                  <p style={{ fontSize: '0.85rem', letterSpacing: '0.03em' }}>{sec.highlight}</p>
                </div>
              )}
              {sec.points.map((p) => (
                <div key={p.heading} className="legal-point">
                  <h4>{p.heading}</h4>
                  <p className="text-dim">{p.text}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div
          className="reveal text-center"
          style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)' }}
        >
          <p className="text-dim" style={{ marginBottom: '1.25rem' }}>
            © 2024–2026 Zivi Farms Private Limited. All Rights Reserved.
          </p>
          <Link to="/" className="btn btn-outline">
            <i className="fas fa-arrow-left" /> Return to Homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
