import { SectionHeader } from "./SectionHeader.jsx";

export function Amenities({ config }) {
  return (
    <section className="section section-soft" id="amenities">
      <div className="container amenities-layout">
        <SectionHeader
          eyebrow="Amenities"
          title="Everything handled before you ask"
          copy="The essentials are quiet, reliable, and premium enough to disappear into the background."
        />
        <div className="amenity-grid">
          {config.amenities.map((amenity, index) => (
            <article className="amenity-item" key={amenity.label}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{amenity.label}</h3>
                <p>{amenity.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
