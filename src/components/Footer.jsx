export function Footer({ config }) {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div>
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark" aria-hidden="true">MV</span>
            <span>{config.shortName}</span>
          </a>
          <p>{config.tagline}</p>
        </div>
        <div className="footer-links">
          <a href="#suites">Suites</a>
          <a href="#amenities">Amenities</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>
        <p className="footer-small">Premium hotel website template. Built with Vite, React, and standard CSS.</p>
      </div>
    </footer>
  );
}
