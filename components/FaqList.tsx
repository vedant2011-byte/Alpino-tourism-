import { faqs } from "@/lib/faqs";

export default function FaqList({ items = faqs }: { items?: typeof faqs }) {
  return (
    <div className="faq">
      {items.map((faq, index) => (
        <details className="faq__item" key={faq.question} open={index === 0}>
          <summary>
            <span>{faq.question}</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <div className="faq__answer">
            {faq.answer.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
