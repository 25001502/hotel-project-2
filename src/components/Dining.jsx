export function Dining({ config }) {
  const { dining } = config;

  return (
    <section className="section dining-section" id="dining">
      <div className="container dining-layout">
        <div className="dining-image">
          <img src={dining.image} alt="Hotel dining room with warm lighting" loading="lazy" />
        </div>
        <div className="dining-copy">
          <p className="eyebrow">Dining</p>
          <h2>{dining.title}</h2>
          <p>{dining.copy}</p>
          <div className="feature-list">
            {dining.highlights.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <a className="button button-outline" href="#contact">
            Plan a private dinner
          </a>
        </div>
      </div>
    </section>
  );
}
