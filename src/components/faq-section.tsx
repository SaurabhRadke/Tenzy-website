import type { FaqItem } from "@/lib/faq-data";

import { JsonLd } from "./json-ld";

// Questions as real headings with the answer right under each one, visible without a click.
// Answer engines lift a heading plus the paragraph below it; text hidden inside a closed accordion is easier to miss.
// The FAQPage data repeats exactly what is on the page, which is what Bing, ChatGPT search and Perplexity expect.
export function FaqSection({ faqs, id = "faq", title = "Common questions" }: { faqs: FaqItem[]; id?: string; title?: string }) {
  return (
    <section className="faq-list" aria-labelledby={`${id}-title`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <h2 id={id}>
        <span id={`${id}-title`}>{title}</span>
      </h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </section>
  );
}
