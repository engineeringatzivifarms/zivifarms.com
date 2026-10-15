import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRESS, formatPressDate } from '../data/press';

const AUTOPLAY_MS = 4500;
const GLIDE_MS = 520;

/**
 * Tween scrollLeft by hand.
 *
 * Neither scrollTo({behavior:'smooth'}) nor CSS scroll-behavior animates this
 * container in every browser we tested — they silently do nothing, and the CSS
 * property even suppresses a plain scrollLeft assignment. A rAF tween always
 * works, and it lets reduced-motion jump straight to the target.
 */
function glideTo(el, target, instant) {
  if (!el) return;
  if (instant) { el.scrollLeft = target; return; }
  const from = el.scrollLeft;
  const delta = target - from;
  if (Math.abs(delta) < 1) return;
  const started = performance.now();
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const frame = (now) => {
    const t = Math.min(1, (now - started) / GLIDE_MS);
    el.scrollLeft = from + delta * easeOut(t);
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/**
 * Homepage press carousel.
 *
 * A scroll-snap rail that advances itself, with arrows for manual control.
 * Scrolling is absolute (scrollTo per index) rather than relative, because
 * relative steps drift once snap adjusts the landing position and the arrows
 * then fall out of step with what is on screen.
 *
 * Autoplay pauses on hover and on keyboard focus, so it never slides away from
 * someone mid-read, and is switched off entirely under prefers-reduced-motion.
 */
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function PressStrip() {
  const railRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const measure = useCallback(() => {
    const el = railRef.current;
    if (!el) return { stride: 0, max: 0 };
    const card = el.querySelector('.press-card');
    if (!card) return { stride: 0, max: 0 };
    const gap = parseFloat(getComputedStyle(el).columnGap || '0');
    const stride = card.offsetWidth + gap;
    const visible = Math.max(1, Math.floor((el.clientWidth + gap) / stride));
    return { stride, max: Math.max(0, PRESS.length - visible) };
  }, []);

  const scrollToIndex = useCallback((next) => {
    const el = railRef.current;
    if (!el) return 0;
    const { stride, max } = measure();
    const target = Math.min(Math.max(next, 0), max);
    setMaxIndex(max);
    glideTo(el, target * stride, prefersReducedMotion());
    return target;
  }, [measure]);

  const goTo = (next) => setIndex(scrollToIndex(next));

  useEffect(() => {
    const onResize = () => {
      const { max } = measure();
      setMaxIndex(max);
      setIndex((i) => Math.min(i, max));
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [measure]);

  // The interval reads the live index from a ref. Doing the scroll inside a
  // setState updater instead would be a side effect in a function React
  // expects to be pure, and it nests one setState in another, so it silently
  // does not run.
  const indexRef = useRef(0);
  useEffect(() => { indexRef.current = index; }, [index]);

  useEffect(() => {
    if (paused) return undefined;
    if (prefersReducedMotion()) return undefined;

    const id = setInterval(() => {
      const { max } = measure();
      // Wrap back to the first card rather than stalling at the end.
      const next = indexRef.current >= max ? 0 : indexRef.current + 1;
      setIndex(scrollToIndex(next));
    }, AUTOPLAY_MS);

    return () => clearInterval(id);
  }, [paused, measure, scrollToIndex]);

  if (PRESS.length === 0) return null;

  const hold = () => setPaused(true);
  const release = () => setPaused(false);

  return (
    <section id="press" className="press-strip">
      <div className="container">
        <h2 className="press-strip__title">Zivi Farms in the Press</h2>
      </div>

      <div
        className="press-rail-wrap"
        onMouseEnter={hold}
        onMouseLeave={release}
        onFocusCapture={hold}
        onBlurCapture={release}
      >
        <ul className="press-rail" ref={railRef}>
          {PRESS.map((item) => (
            <li key={item.id} className="press-card">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <span className="press-card__logo">
                  <img
                    src={item.logo}
                    alt={item.outlet}
                    loading="lazy"
                    style={item.logoScale ? { '--logo-scale': item.logoScale } : undefined}
                  />
                </span>

                <span className="press-card__headline">{item.title}</span>

                <span className="press-card__foot">
                  <span className="press-card__date">{formatPressDate(item.date)}</span>
                  <span className="press-card__cue">
                    Read <i className="fas fa-arrow-right" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="container">
        <div className="press-nav">
          <button
            type="button"
            className="press-nav__btn"
            onClick={() => goTo(index - 1)}
            disabled={index <= 0}
            aria-label="Previous articles"
          >
            <i className="fas fa-arrow-left" />
          </button>
          <button
            type="button"
            className="press-nav__btn"
            onClick={() => goTo(index + 1)}
            disabled={index >= maxIndex}
            aria-label="Next articles"
          >
            <i className="fas fa-arrow-right" />
          </button>
        </div>

        {/* <p className="press-strip__cta">
          <Link to="/press">
            View all coverage <i className="fas fa-arrow-right" />
          </Link>
        </p> */}
      </div>
    </section>
  );
}
