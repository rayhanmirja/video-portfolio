import {
  person, mail, hero, projects, verticals, youtube, education, skills, process, quote,
} from "./content";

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

const icons = {
  Brief: <path d="M4 3h8l4 4v14H4zM12 3v4h4M7 11h6M7 15h6" />,
  Cut: <path d="M6 7a2.5 2.5 0 1 0 0-.01M6 17a2.5 2.5 0 1 0 0-.01M8 8l10 9M8 16 18 7" />,
  Grade: <path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8zM7.5 11.5h.01M10 7.5h.01M14.5 7.5h.01" />,
  Sound: <path d="M3 10v4M7 6v12M11 9v6M15 4v16M19 8v8" />,
  Deliver: <path d="M4 12 20 4l-6 16-3-7zM11 13l9-9" />,
};

function Video({ item, className = "" }) {
  return (
    <video className={className} controls playsInline preload="none" poster={item.poster} aria-label={item.title}>
      <source src={item.src} type="video/mp4" />
    </video>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#top">Skip to content</a>
      <header className="bar">
        <div className="wrap bar__in">
          <a className="bar__brand" href="#top">
            <span>{person.role}</span>
            <span>{person.city.split(",")[0]}, editing since 2020</span>
          </a>
          <nav className="bar__nav" aria-label="Main">
            <a href="#work">Work</a>
            <a href="#vertical">Vertical</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="bar__cta" href={mail}>
            Open to work <Spark />
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO: the giant word behind, the car film still in front, the name on the left, facts on the right */}
        <section className="hero" aria-labelledby="hero-h">
          <p className="hero__word" aria-hidden="true">EDITOR</p>
          <div className="hero__photo">
            <img src="/media/car-hero.jpg" alt="The red car's wheel, door and mirror in low evening light, from Rayhan's car film" width="600" height="800" fetchPriority="high" />
          </div>
          <div className="wrap hero__grid">
            <div className="hero__left">
              <p className="hello">Hello, I'm</p>
              <h1 id="hero-h">
                <span className="hero__name">{person.first}<br />{person.last}</span>{" "}
                <span className="hero__role">Video editor in Dhaka</span>
              </h1>
              <p className="hero__lead">{hero.lead}</p>
              <div className="actions">
                <a className="btn btn--red" href={mail}>Email me <Arrow /></a>
                <a className="btn btn--line" href="#work">Watch the reels</a>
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

        {/* SHOWREEL: the car film big */}
        <section className="band" aria-labelledby="film-h">
          <div className="wrap">
            <div className="head">
              <h2 id="film-h">The car film</h2>
              <span className="head__line" />
              <span className="head__meta">Edit, grade and sound design · 0:47</span>
            </div>
            <div className="frame frame--wide">
              <video controls playsInline preload="none" poster="/media/car-poster.jpg" aria-label="Car film, 47 seconds">
                <source src="/media/car-16x9.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </section>

        <section className="band" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="head">
              <h2 id="work-h">Selected work</h2>
              <span className="head__line" />
              <a className="head__link" href={person.youtube} target="_blank" rel="noopener">Carfinity on YouTube <Arrow /></a>
            </div>
            <div className="cards">
              {projects.map((p) => (
                <article className="card" key={p.n}>
                  <div className={`frame ${p.type === "four" ? "frame--four" : "frame--wide"}`}>
                    <Video item={p} />
                  </div>
                  <div className="card__body">
                    <span className="card__n">{p.n}</span>
                    <div>
                      <h3>{p.title}</h3>
                      <p className="card__meta">{p.meta}</p>
                      <p className="card__text">{p.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="vertical" aria-labelledby="vertical-h">
          <div className="wrap vert">
            <div className="vert__text">
              <h2 id="vertical-h">Vertical cuts</h2>
              <p>These are cut at 1080 by 1920 for Reels, Facebook and Shorts. The two breakdowns play the edit above its DaVinci Resolve timeline.</p>
            </div>
            {verticals.map((v) => (
              <div className="frame frame--tall" key={v.src}>
                <Video item={v} />
              </div>
            ))}
          </div>
        </section>

        <section className="band" id="youtube" aria-labelledby="yt-h">
          <div className="wrap">
            <div className="head">
              <h2 id="yt-h">Carfinity videos</h2>
              <span className="head__line" />
              <span className="head__meta">Reviews and explainers in Bangla</span>
            </div>
            <div className="tubes">
              {youtube.map((v) => (
                <a className="tube" key={v.id} href={`https://youtu.be/${v.id}`} target="_blank" rel="noopener">
                  <span className="tube__img">
                    <img src={`https://i.ytimg.com/vi/${v.id}/sddefault.jpg`} alt={`Thumbnail of ${v.title}`} width="640" height="480" loading="lazy" />
                  </span>
                  <span className="tube__row">
                    <span>
                      <span className="tube__title">{v.title}</span>
                      <span className="card__meta">{v.meta}</span>
                    </span>
                    <Arrow />
                  </span>
                </a>
              ))}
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
              <a className="quote__link" href={mail}>Email me about a reel <Arrow /></a>
            </figure>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-h">
          <div className="wrap contact__grid">
            <div>
              <h2 id="contact-h">Let's work<br />together <Spark /></h2>
              <p>I'm looking for a full-time editing role in Dhaka, and I take reels and YouTube edits too.</p>
              <div className="actions"><a className="btn btn--red" href={mail}>Email me <Arrow /></a></div>
            </div>
            <ul className="rows">
              <li>
                <span className="rows__icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 6 9-6" /></svg></span>
                <a href={mail}>{person.email}</a>
              </li>
              <li>
                <span className="rows__icon"><img src="/icons/youtube.svg" alt="" width="20" height="14" /></span>
                <a href={person.youtube} target="_blank" rel="noopener">youtube.com/@carfinityco</a>
              </li>
              <li>
                <span className="rows__icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></svg></span>
                <span>{person.city}</span>
              </li>
            </ul>
            <div className="screen">
              <img src="/media/bts-timeline.jpg" alt="The car film's DaVinci Resolve timeline, with stacked video and audio tracks" width="1280" height="720" loading="lazy" />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__in">
          <span>© 2026 {person.full}</span>
          <span>Product names and logos are trademarks of their owners</span>
        </div>
      </footer>
    </>
  );
}
