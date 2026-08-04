import { useState, useEffect, useRef, useCallback } from 'react';

const VIDEOS = [
  '/videos/v1.mp4',
  '/videos/v2.mp4',
  '/videos/v3.mp4',
  '/videos/v4.mp4',
  '/videos/v5.mp4',
];
const VIDEO_DURATION = 5000; // ms per clip

export default function Hero() {
  const [activeIdx, setActiveIdx]   = useState(0);
  const videoRefs  = useRef([]);
  const timerRef   = useRef(null);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
  };

  const playVideo = useCallback((idx) => {
    const vid = videoRefs.current[idx];
    if (!vid) return;
    vid.currentTime = 0;
    vid.play().catch(() => {});
  }, []);

  const goTo = useCallback((idx) => {
    clearInterval(timerRef.current);
    setActiveIdx(idx);
    playVideo(idx);
    timerRef.current = setInterval(() => {
      setActiveIdx(prev => {
        const next = (prev + 1) % VIDEOS.length;
        playVideo(next);
        return next;
      });
    }, VIDEO_DURATION);
  }, [playVideo]);

  useEffect(() => {
    playVideo(0);
    timerRef.current = setInterval(() => {
      setActiveIdx(prev => {
        const next = (prev + 1) % VIDEOS.length;
        playVideo(next);
        return next;
      });
    }, VIDEO_DURATION);
    return () => clearInterval(timerRef.current);
  }, [playVideo]);

  return (
    <section className="hero">

      {/* ── Video carousel background ──────────────────────────────── */}
      <div className="hero-video-bg">
        {VIDEOS.map((src, i) => (
          <video
            key={src}
            ref={el => { videoRefs.current[i] = el; }}
            src={src}
            muted
            playsInline
            preload={i === 0 ? 'auto' : 'metadata'}
            className={`hero-video${activeIdx === i ? ' hero-video--active' : ''}`}
          />
        ))}
        <div className="hero-video-overlay" />
      </div>

      {/* Fallback gradient (shows while videos load) */}
      <div className="hero-bg" />

      {/* ── Main content ──────────────────────────────────────────── */}
      <div className="container">
        <div className="hero-content reveal">

          {/* Badge */}
          <span className="badge">Smart Farm Technology</span>

          {/* Headline — 2 punchy lines */}
          <h1>
            See Your Crops. <br /> Know Your Yield.
            <br />
            <span className="gradient-text">Harvest Smarter.</span>
          </h1>

          {/* Bold sub-headline */}
          <p className="hero-subtitle">
            Simple Tools That Help You Farm With Confidence
          </p>

          {/* Body copy */}
          <p className="hero-tagline">
            Zivi Farms uses smart scanning technology to watch your crops grow,
            tell you exactly when to harvest, and help every worker - new or
            experienced, pick with precision. No guesswork. No wasted crop.
            Just better yields, every season.
          </p>

          {/* CTA buttons */}
          <div className="hero-cta">
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
            >
              <i className="fas fa-calendar-alt" /> Book a Demo
            </a>
            <a
              href="#platform"
              className="btn btn-outline"
              onClick={(e) => { e.preventDefault(); scrollTo('#platform'); }}
            >
              Explore Platform&nbsp;<i className="fas fa-arrow-right" style={{ fontSize: '0.8rem' }} />
            </a>
          </div>

          {/* Stats strip */}
          <div className="hero-stats">
            <div>
              <div className="hero-stat-value">40%</div>
              <div className="hero-stat-label">Productivity Boost</div>
            </div>
            <div className="hero-stat-divider" />
            <div>
              <div className="hero-stat-value">100%</div>
              <div className="hero-stat-label">Market Commitments</div>
            </div>
            <div className="hero-stat-divider" />
            <div>
              <div className="hero-stat-value">24/7</div>
              <div className="hero-stat-label">Crop Oversight</div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Video progress dots ───────────────────────────────────── */}
      <div className="hero-video-dots" role="tablist" aria-label="Video clips">
        {VIDEOS.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={activeIdx === i}
            aria-label={`Clip ${i + 1}`}
            className={`hero-video-dot${activeIdx === i ? ' active' : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

    </section>
  );
}
