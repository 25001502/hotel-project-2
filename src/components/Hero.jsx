export function Hero({ config }) {
  return (
    <section className="hero-section" id="top" aria-label="Hotel overview">
      <div className="hero-media" aria-hidden="true">
        <img src={config.heroImage} alt="" />
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy-block reveal">
          <p className="eyebrow">{config.locationLabel}</p>
          <h1>{config.hotelName}</h1>
          <p className="hero-tagline">{config.tagline}</p>
          <p className="hero-copy">{config.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#booking">
              Reserve a stay
            </a>
            <a className="button button-ghost" href="#suites">
              Explore suites
            </a>
          </div>
        </div>
        <aside className="hero-feature reveal reveal-delay" aria-label="Featured suite">
          <img src={config.heroPortrait} alt="A refined hotel suite with premium linen" />
          <div>
            <span>Featured stay</span>
            <strong>Garden suite with private terrace</strong>
          </div>
        </aside>
      </div>
      <div className="hero-stats" aria-label="Hotel highlights">
        {config.stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
