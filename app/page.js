import {
  person, mail, socials, hero, glance, launch, results, music, cars, youtube, bts,
  packages, education, skills, process, quote,
} from "./content";
import ContactForm from "./ContactForm";

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="arrow">
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Spark = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="spark">
    <path d="M8 0l1.6 6.4L16 8l-6.4 1.6L8 16l-1.6-6.4L0 8l6.4-1.6z" fill="currentColor" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="check">
    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const icons = {
  Brief: <path d="M4 3h8l4 4v14H4zM12 3v4h4M7 11h6M7 15h6" />,
  Scenes: <path d="M3 5h18v14H3zM3 9h18M8 5v4M13 5v4" />,
  Animate: <path d="M5 19c4-1 6-5 7-8s3-6 7-6M5 19h.01M12 11h.01M19 5h.01" />,
  Sound: <path d="M3 10v4M7 6v12M11 9v6M15 4v16M19 8v8" />,
  Deliver: <path d="M4 12 20 4l-6 16-3-7zM11 13l9-9" />,
};

function Video({ item }) {
  return (
    <video controls playsInline preload="none" poster={item.poster} aria-label={item.title}>
      <source src={item.src} type="video/mp4" />
    </video>
  );
}

function Info({ items, label = "More info" }) {
  return (
    <details className="info">
      <summary>
        <span>{label}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </summary>
      <ul>
        {items.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </details>
  );
}

function Head({ id, n, title, sub, children }) {
  return (
    <div className="head">
      {n && <span className="head__n">{n}</span>}
      <h2 id={id}>{title}</h2>
      <span className="head__line" />
      {children || <span className="head__meta">{sub}</span>}
    </div>
  );
}

function Card({ item, ratio = "wide" }) {
  return (
    <article className="card">
      <div className={`frame frame--${ratio}`}>
        <Video item={item} />
      </div>
      <div className="card__body">
        <p className="card__meta">{item.meta}</p>
        <h3>{item.title}</h3>
        {item.stat && <p className="card__stat"><Spark /> {item.stat}</p>}
        <p className="card__text">{item.text}</p>
        {item.info && <Info items={item.info} />}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#top">Skip to content</a>
      <header className="bar">
        <div className="wrap bar__in">
          <a className="bar__brand" href="#top">
            <span>Motion designer</span>
            <span>&amp; video editor</span>
          </a>
          <nav className="bar__nav" aria-label="Main">
            <a href="#motion">Motion</a>
            <a href="#music">Music</a>
            <a href="#cars">Cars</a>
            <a href="#behind">Behind the edit</a>
            <a href="#packages">Packages</a>
          </nav>
          <a className="bar__cta" href="#contact">Start a project <Spark /></a>
        </div>
      </header>

      <main id="top">
        {/* HERO: PORTFOLIO set across the page, Rayhan in front of it, the name lower left, the facts on the right */}
        <section className="hero" aria-labelledby="hero-h">
          <svg className="hero__word" viewBox="0 0 1000 300" preserveAspectRatio="xMidYMin meet" aria-hidden="true">
            <defs>
              <linearGradient id="word-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ef1f34" />
                <stop offset="0.55" stopColor="#a80f1d" />
                <stop offset="1" stopColor="#2a070b" />
              </linearGradient>
            </defs>
            <text x="500" y="290" textAnchor="middle" textLength="992" lengthAdjust="spacingAndGlyphs" fill="url(#word-fill)">PORTFOLIO</text>
          </svg>
          <div className="hero__photo">
            <img src="/media/rayhan.png" srcSet="/media/rayhan-600.png 600w, /media/rayhan.png 900w" sizes="(max-width: 720px) 86vw, 640px" alt="Rayhan Mirja in a black suit and shirt" width="900" height="1200" fetchPriority="high" />
          </div>
          <div className="wrap hero__grid">
            <div className="hero__left">
              <p className="hello">Hello, I'm</p>
              <h1 id="hero-h">
                <span className="hero__name">{person.first}<br />{person.last}</span><span className="sr">. </span>
                <span className="hero__role">{hero.role}</span>
              </h1>
              <p className="hero__lead">{hero.lead}</p>
              <div className="actions">
                <a className="btn btn--red" href="#contact">Start a project <Arrow /></a>
                <a className="btn btn--line" href="#motion">Watch the launch video</a>
              </div>
            </div>
            <div className="hero__right">
              <p className="hero__aside"><Spark /> {hero.aside}</p>
              <dl className="stats">
                {hero.stats.map((s) => (
                  <div key={s.value}>
                    <dt>{s.value}</dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* AT A GLANCE: one card per kind of work */}
        <section className="band band--glance" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <Head id="work-h" title="Selected work">
              <span className="head__meta">Motion, music videos and car films</span>
            </Head>
            <div className="glance">
              {glance.map((g) => (
                <a className="glance__card" href={g.href} key={g.n}>
                  <span className="glance__img"><img src={g.poster} srcSet={`${g.poster.replace(".jpg", "-320.jpg")} 320w, ${g.poster} 640w`} sizes="(max-width: 720px) 112px, 420px" alt="" width="640" height="360" loading="lazy" /></span>
                  <span className="glance__row">
                    <span className="glance__n">{g.n}</span>
                    <span><span className="glance__title">{g.title}</span><span className="glance__sub">{g.sub}</span></span>
                    <Arrow />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* MOTION DESIGN: the launch video, biggest on the page */}
        <section className="band" id="motion" aria-labelledby="motion-h">
          <div className="wrap">
            <Head id="motion-h" n="01" title="Motion design" sub="Launch videos for products and channels" />
            <div className="feature">
              <div className="frame frame--wide feature__video">
                <Video item={launch} />
              </div>
              <div className="feature__body">
                <p className="card__meta">{launch.meta}</p>
                <h3>{launch.title}</h3>
                <p className="card__text">{launch.text}</p>
                <Info items={launch.info} label="How it was made" />
                <a className="btn btn--red" href="#contact">Get a launch video <Arrow /></a>
              </div>
            </div>
          </div>
        </section>

        {/* RESULTS: Instagram numbers for the Smooth Criminal reel */}
        <section className="results" aria-labelledby="results-h">
          <div className="wrap results__grid">
            <div>
              <p className="label">Results</p>
              <h2 id="results-h">{results.title}</h2>
              <p className="results__note">{results.note}</p>
            </div>
            <dl className="results__nums">
              {results.numbers.map((r) => (
                <div key={r.label}><dt>{r.value}</dt><dd>{r.label}</dd></div>
              ))}
            </dl>
            <p className="results__account">{results.account}</p>
          </div>
        </section>

        <section className="band" id="music" aria-labelledby="music-h">
          <div className="wrap">
            <Head id="music-h" n="02" title="Music videos" sub="Lyrics, mattes and kinetic type" />
            <div className="cards cards--3">
              {music.map((m) => <Card item={m} key={m.title} />)}
            </div>
          </div>
        </section>

        <section className="band" id="cars" aria-labelledby="cars-h">
          <div className="wrap">
            <Head id="cars-h" n="03" title="Car films" sub="Edit, grade and sound" />
            <div className="cards cards--2">
              {cars.map((c) => <Card item={c} key={c.title} />)}
            </div>
            <div className="sub-head">
              <h3>YouTube edits for Carfinity</h3>
              <span className="head__line" />
            </div>
            <div className="tubes">
              {youtube.map((v) => (
                <a className="tube" key={v.id} href={`https://youtu.be/${v.id}`} target="_blank" rel="noopener">
                  <span className="tube__img">
                    <img src={`https://i.ytimg.com/vi/${v.id}/sddefault.jpg`} alt={`Thumbnail of ${v.title}`} width="640" height="480" loading="lazy" />
                  </span>
                  <span className="tube__row">
                    <span><span className="tube__title">{v.title}</span><span className="card__meta">{v.meta}</span></span>
                    <Arrow />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="behind" aria-labelledby="behind-h">
          <div className="wrap">
            <Head id="behind-h" n="04" title="Behind the edit" sub="The edit above its Resolve timeline" />
            <div className="bts">
              {bts.map((b) => (
                <div className={`frame frame--${b.type}`} key={b.src}>
                  <Video item={b} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="packages" aria-labelledby="packages-h">
          <div className="wrap">
            <Head id="packages-h" n="05" title="Packages" sub="Priced per project" />
            <div className="packs">
              {packages.map((p) => (
                <article className={`pack${p.featured ? " pack--featured" : ""}`} key={p.name}>
                  {p.featured && <p className="pack__tag">Most asked for</p>}
                  <h3>{p.name}</h3>
                  <p className="pack__for">{p.for}</p>
                  <ul>{p.items.map((i) => <li key={i}><Check /> {i}</li>)}</ul>
                  <p className="pack__price">Price on request</p>
                  <a className={`btn ${p.featured ? "btn--red" : "btn--line"}`} href="#contact">Get a quote <Arrow /></a>
                </article>
              ))}
              <article className="pack pack--custom">
                <h3>Something else?</h3>
                <p className="pack__for">If none of these fits, tell me what you have in mind and I'll quote it.</p>
                <a className="btn btn--line" href="#contact">Describe your project <Arrow /></a>
              </article>
            </div>
          </div>
        </section>

        {/* THREE COLUMNS: education and skills, process, the quote */}
        <section className="trio" id="process" aria-label="Education, skills and process">
          <div className="wrap trio__grid">
            <div className="trio__col">
              <h2>Education and skills</h2>
              <p className="label">Education</p>
              <ul className="edu">
                {education.map((e) => (
                  <li key={e.title}>
                    <span><strong>{e.title}</strong><span>{e.place}</span></span>
                    <span className="edu__year">{e.year}</span>
                  </li>
                ))}
              </ul>
              <p className="label">Skills</p>
              <ul className="chips">
                {skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div className="trio__col">
              <h2>How I work</h2>
              <ol className="steps">
                {process.map((s) => (
                  <li key={s.n}>
                    <span className="steps__n">{s.n}</span>
                    <span className="steps__icon"><svg viewBox="0 0 24 24" aria-hidden="true">{icons[s.title]}</svg></span>
                    <span><strong>{s.title}</strong><span>{s.text}</span></span>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="quote">
              <span className="quote__mark" aria-hidden="true">&ldquo;</span>
              <blockquote>{quote}</blockquote>
              <figcaption className="quote__sign">Rayhan</figcaption>
            </figure>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-h">
          <div className="wrap contact__grid">
            <div className="contact__intro">
              <h2 id="contact-h">Let's work together <Spark /></h2>
              <p>Tell me about the product or the video you need. The form comes straight to my inbox, and I reply by email.</p>
              <ul className="rows">
                <li>
                  <span className="rows__icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></svg></span>
                  <a href={mail}>{person.email}</a>
                </li>
                {socials.map((s) => (
                  <li key={s.name}>
                    <span className="rows__icon"><img className={s.ink ? "ink" : ""} src={s.icon} alt="" width="18" height="18" loading="lazy" /></span>
                    <a href={s.href} target="_blank" rel="noopener">{s.name} <span className="rows__handle">{s.handle}</span></a>
                  </li>
                ))}
                <li>
                  <span className="rows__icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></svg></span>
                  <span>{person.city}</span>
                </li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__in">
          <span>© 2026 {person.full}</span>
          <span className="foot__social">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={s.name}>
                <img className={s.ink ? "ink" : ""} src={s.icon} alt="" width="18" height="18" loading="lazy" />
              </a>
            ))}
          </span>
          <span>Product names and logos are trademarks of their owners</span>
        </div>
      </footer>
    </>
  );
}
