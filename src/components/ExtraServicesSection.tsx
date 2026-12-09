import React from 'react';
import { Check, Phone, Sparkles } from 'lucide-react';
import { EXTRA_SERVICES_DATA } from '../data/cafeData';

export const ExtraServicesSection: React.FC = () => {
  return (
    <section id="catering" className="extra-services-section" aria-labelledby="catering-heading">
      <div className="container">
        <div className="extra-services-header">
          <div className="badge-pill">
            <Sparkles size={13} className="text-gold" />
            <span>Mehr vom Café Praha</span>
          </div>
          <h2 id="catering-heading" className="section-title-large">
            Catering &amp; <span className="gold-gradient-text">Nachhaltiger Genuss</span>
          </h2>
          <p className="section-subtitle-text">
            Ob festliches Catering mit frischen Chlebíčky für Ihr Event oder unsere nachhaltige Überraschungstüte über Too Good To Go.
          </p>
        </div>

        <div className="extra-services-grid">
          {EXTRA_SERVICES_DATA.map((item) => (
            <article key={item.id} id={item.id === 'too-good-to-go' ? 'ueberraschungstuete' : undefined} className="extra-service-card">
              <div className={`extra-service-media${item.id === 'too-good-to-go' ? ' extra-service-media--logo' : ''}`}>
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className={`extra-service-img${item.id === 'too-good-to-go' ? ' extra-service-img--logo' : ''}`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="extra-service-badge">{item.badge}</span>
              </div>

              <div className="extra-service-body">
                <h3 className="extra-service-title">{item.title}</h3>
                <p className="extra-service-desc">{item.description}</p>

                <ul className="extra-service-list">
                  {item.highlights.map((hl, idx) => (
                    <li key={idx} className="extra-service-list-item">
                      <span className="feature-check-icon" aria-hidden="true">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="extra-service-actions">
                  <a href={item.ctaHref} className="btn-secondary extra-service-cta">
                    {item.id === 'catering' && <Phone size={15} className="text-gold" />}
                    <span>{item.ctaLabel}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
