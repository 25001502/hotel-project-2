import { SectionHeader } from "./SectionHeader.jsx";

export function Experiences({ config }) {
  return (
    <section className="section section-deep" id="experiences">
      <div className="container">
        <SectionHeader
          eyebrow="Experiences"
          title="Designed around the way guests actually stay"
          copy="Short city breaks, business weeks, private dinners, and quiet celebrations all need a different rhythm."
        />
        <div className="experience-grid">
          {config.experiences.map((experience) => (
            <article className="experience-card" key={experience.title}>
              <img src={experience.image} alt={`${experience.title} at the hotel`} loading="lazy" />
              <div>
                <h3>{experience.title}</h3>
                <p>{experience.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
