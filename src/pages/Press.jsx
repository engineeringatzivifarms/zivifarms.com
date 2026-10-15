import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { PRESS, formatPressDate } from '../data/press';

export default function Press() {
  useReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="press-page">
      <div className="container">

        <header className="press-page__header reveal">
          <h1>Zivi Farms in the Press</h1>
          <p className="press-page__intro">
            Stories, interviews and industry coverage of our work in AI powered
            agriculture.
          </p>
        </header>

        <ol className="press-items">
          {PRESS.map((item, i) => (
            <li key={item.id} className="press-item reveal" style={{ transitionDelay: `${i * 0.06}s` }}>

              <div className="press-item__brand">
                {/* The logo carries the brand; alt text covers screen readers,
                    so a visible caption underneath would just repeat it. */}
                <img src={item.logo} alt={item.outlet} loading="lazy" />
              </div>

              <div className="press-item__body">
                <p className="press-item__meta">
                  <time dateTime={item.date}>{formatPressDate(item.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{item.edition}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.language}</span>
                  {item.type && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="press-item__type">{item.type}</span>
                    </>
                  )}
                </p>

                <h2 className="press-item__title">
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.kicker && <span className="press-item__kicker">{item.kicker}: </span>}
                    {item.title}
                  </a>
                </h2>

                {item.excerpt && <p className="press-item__excerpt">{item.excerpt}</p>}

                <p className="press-item__links">
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    Read on {item.outlet}
                  </a>
                  {item.alsoIn?.map((ed) => (
                    <a key={ed.url} href={ed.url} target="_blank" rel="noopener noreferrer">
                      {ed.language} edition
                    </a>
                  ))}
                </p>
              </div>

            </li>
          ))}
        </ol>

        <section className="press-contact reveal">
          <div>
            <h2>Press enquiries</h2>
            <p>
              For interviews, imagery, or a demonstration of the app on a working
              growing bed, write to us and we will come back to you.
            </p>
          </div>
          <a className="btn btn-primary" href="mailto:engineering@zivifarms.com">
            engineering@zivifarms.com
          </a>
        </section>

        <p className="press-page__back reveal">
          <Link to="/">
            <i className="fas fa-arrow-left" /> Return to homepage
          </Link>
        </p>

      </div>
    </main>
  );
}
