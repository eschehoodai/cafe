import React from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../seo/faqData';

export const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="faq-header">
          <div className="badge-pill">
            <HelpCircle size={13} className="text-gold" />
            <span>Wissenswertes &amp; Antworten</span>
          </div>
          <h2 id="faq-heading" className="section-title-large">
            Häufige Fragen zum <span className="gold-gradient-text">Café Praha</span>
          </h2>
          <p className="section-subtitle-text">
            Alle wichtigen Informationen zu Öffnungszeiten, Reservierungen, Chlebíčky, Catering, Anfahrt und Karriere in Zittau auf einen Blick.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.id}
              id={`faq-${item.id}`}
              className="faq-item"
              open={idx === 0}
            >
              <summary className="faq-question">
                <span>{item.question}</span>
                <ChevronDown size={18} className="faq-chevron" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
