export function Header({ config }) {
  const navItems = [
    ["Suites", "#suites"],
    ["Amenities", "#amenities"],
    ["Gallery", "#gallery"],
    ["Dining", "#dining"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header" aria-label="Site header">
      <a className="brand" href="#top" aria-label={`${config.hotelName} home`}>
        <span className="brand-mark" aria-hidden="true">MV</span>
        <span>{config.shortName}</span>
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map(([label, href]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#booking">
        Book now
      </a>
    </header>
  );
}
