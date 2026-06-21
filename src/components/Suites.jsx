import { SectionHeader } from "./SectionHeader.jsx";

export function Suites({ config }) {
  return (
    <section className="section" id="suites">
      <div className="container">
        <SectionHeader
          eyebrow="Suites"
          title="Rooms with space to arrive properly"
          copy="Each room is built for privacy, sleep quality, and a smooth stay from first check-in to final coffee."
        />
        <div className="suite-grid">
          {config.suites.map((suite) => (
            <article className="suite-card" key={suite.name}>
              <div className="suite-image">
                <img src={suite.image} alt={`${suite.name} interior`} loading="lazy" />
              </div>
              <div className="suite-content">
                <div>
                  <h3>{suite.name}</h3>
                  <p>{suite.description}</p>
                </div>
                <div className="feature-list" aria-label={`${suite.name} features`}>
                  {suite.features.map((feature) => (
                    <span key={feature}>{feature}</span>
                  ))}
                </div>
                <div className="suite-footer">
                  <span>From <strong>{config.currency}{suite.price}</strong> / night</span>
                  <a href="#booking">Enquire</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
