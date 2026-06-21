import { SectionHeader } from "./SectionHeader.jsx";

export function Reviews({ config }) {
  return (
    <section className="section section-soft" id="reviews">
      <div className="container">
        <SectionHeader
          eyebrow="Guest notes"
          title="The kind of stay people remember"
          copy="Guest feedback focuses on calm rooms, precise service, and the details that make travel easier."
        />
        <div className="review-grid">
          {config.reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div className="rating" aria-label="Five star rating">*****</div>
              <blockquote>{review.quote}</blockquote>
              <footer>
                <strong>{review.name}</strong>
                <span>{review.location}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
