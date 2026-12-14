import Portrait from "./Portrait";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="home-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span>Junior Developer</span>
            <span className="eyebrow-sep"> · </span>
            <span>Front-end / React</span>
          </p>
          <h1 id="home-title">
            <span>Guled</span>
            <span>Ahmed</span>
          </h1>
          <p className="lede">
            Front-end developer in London, learning React on a fast-track
            coding bootcamp since July 2026.
          </p>
          <div className="cta">
            <a className="button" href="#projects">
              View projects
            </a>
            <a className="text-link" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <div className="hero-aside">
          <Portrait />
          <ul className="meta">
            <li>
              <span>Based in</span>
              London, UK
            </li>
            <li>
              <span>Bootcamp</span>
              Since July 2026
            </li>
            <li>
              <span>Study</span>
              Civil engineering, one year
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
