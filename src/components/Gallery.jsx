import { SectionHeader } from "./SectionHeader.jsx";

export function Gallery({ config }) {
  return (
    <section className="section" id="gallery">
      <div className="container">
        <SectionHeader
          eyebrow="Gallery"
          title="A first look at the stay"
          copy="Calm rooms, polished service spaces, and outdoor areas that make the hotel feel private."
        />
        <div className="gallery-grid">
          {config.gallery.map((image, index) => (
            <figure className={`gallery-item gallery-item-${index + 1}`} key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <figcaption>{image.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
