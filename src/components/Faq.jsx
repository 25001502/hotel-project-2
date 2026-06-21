import { SectionHeader } from "./SectionHeader.jsx";

export function Faq({ config }) {
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <SectionHeader
          eyebrow="Useful details"
          title="Before you book"
          copy="Answers to the practical questions guests ask before confirming a stay."
        />
        <div className="faq-list">
          {config.faqs.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
