import React, { useState } from 'react';
import { 
  Coffee, 
  UtensilsCrossed, 
  Cake, 
  Sun, 
  IceCream, 
  Soup, 
  Check, 
  Phone, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  Clock,
  Calendar
} from 'lucide-react';
import { GENUSS_CATEGORIES, CAFE_INFO } from '../data/cafeData';


export const GenussLounge: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [activeGallerySrc, setActiveGallerySrc] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);



  const handleSelectCategory = (index: number) => {
    if (index === activeIndex) return;
    setIsAnimating(true);
    setActiveGallerySrc(null); // Reset custom gallery image
    setTimeout(() => {
      setActiveIndex(index);
      setIsAnimating(false);
    }, 180);
  };

  const handleStep = (direction: number) => {
    let next = activeIndex + direction;
    if (next < 0) next = GENUSS_CATEGORIES.length - 1;
    if (next >= GENUSS_CATEGORIES.length) next = 0;
    handleSelectCategory(next);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || touchStartY === null) return;
    const deltaX = touchStartX - e.changedTouches[0].clientX;
    const deltaY = touchStartY - e.changedTouches[0].clientY;
    
    // Only trigger if horizontal swipe is dominant (not vertical scrolling)
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      if (deltaX > 0) {
        handleStep(1); // Swipe left -> Nächste Spezialität
      } else {
        handleStep(-1); // Swipe right -> Vorherige Spezialität
      }
    }
    setTouchStartX(null);
    setTouchStartY(null);
  };

  // Helper to render dynamic Lucide icon
  const renderCategoryIcon = (iconName: string, size = 18) => {
    switch (iconName) {
      case 'coffee':
        return <Coffee size={size} />;
      case 'sandwich':
        return <UtensilsCrossed size={size} />;
      case 'cake':
        return <Cake size={size} />;
      case 'sun':
        return <Sun size={size} />;
      case 'iceCream':
        return <IceCream size={size} />;
      case 'soup':
        return <Soup size={size} />;
      default:
        return <Sparkles size={size} />;
    }
  };



  return (
    <section id="genuss" className="genuss-section">
      <div className="container">
        
        {/* Section Intro Header */}
        <div className="section-header-center">
          <h2 className="section-title-large">
            Unser <span className="gold-gradient-text">Genussangebot</span> für Sie
          </h2>

          <p className="section-subtitle-text">
            Von handgerösteten Kaffeespezialitäten und traditionellen Chlebíčky bis hin zu meisterhafter böhmischer Backkunst, unwiderstehlichem Eis und herzhaftem Mittagstisch.
          </p>
        </div>

        {/* 1. Floating Category Dock */}
        <div className="genuss-dock-nav" role="tablist" aria-label="Genussspezialitäten Kategorien">
          {GENUSS_CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`genuss-tab-${cat.id}`}
                onClick={() => handleSelectCategory(idx)}
                className={`genuss-dock-btn ${isActive ? 'active' : ''}`}
                aria-selected={isActive}
                aria-controls={`genuss-panel-${cat.id}`}
              >
                <span className="dock-btn-icon" aria-hidden="true">{renderCategoryIcon(cat.iconName, 16)}</span>
                <span className="dock-btn-label">{cat.label}</span>
                {isActive && <span className="dock-btn-dot" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {/* 2. Central Cinematic Stage — alle 6 Kategorien semantisch im DOM für SEO, GEO & Barrierefreiheit */}
        <div className="genuss-stage-collection">
          {GENUSS_CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeIndex;
            const catDisplayImageSrc = isActive ? (activeGallerySrc || cat.image) : cat.image;
            const catActiveGalleryLabel =
              cat.galleryImages?.find((g) => g.src === catDisplayImageSrc)?.label || '';

            return (
              <article
                key={cat.id}
                role="tabpanel"
                id={`genuss-panel-${cat.id}`}
                aria-labelledby={`genuss-tab-${cat.id}`}
                aria-hidden={!isActive}
                className={`genuss-cinematic-stage genuss-tabpanel ${isActive ? 'is-active' : 'is-inactive'}`}
              >
                {/* Media Column (Left) */}
                <div className="stage-media-col">
                  <div
                    className="stage-photo-frame"
                    onTouchStart={isActive ? handleTouchStart : undefined}
                    onTouchEnd={isActive ? handleTouchEnd : undefined}
                  >
                    <div className={`stage-img-wrapper ${isActive && isAnimating ? 'fade-out' : 'fade-in'}`}>
                      <img
                        src={catDisplayImageSrc}
                        alt={catActiveGalleryLabel || cat.title}
                        className="stage-main-img"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src.includes('/images/index/')) {
                            target.src = target.src.replace('/images/index/', '/index/');
                          }
                        }}
                      />
                    </div>
                  </div>

                  {cat.galleryImages && cat.galleryImages.length > 0 && (
                    <div className="stage-gallery-bar">
                      <div className="gallery-bar-header">
                        <span className="gallery-bar-label">
                          {cat.galleryLabel || 'Spezialitäten entdecken:'}
                        </span>
                        {catDisplayImageSrc && (
                          <span className="gallery-active-caption">{catActiveGalleryLabel}</span>
                        )}
                      </div>
                      <div className="gallery-thumb-row">
                        {cat.galleryImages.map((gItem, gIdx) => {
                          const isSelected = catDisplayImageSrc === gItem.src;
                          return (
                            <button
                              key={gIdx}
                              type="button"
                              tabIndex={isActive ? 0 : -1}
                              onClick={() => isActive && setActiveGallerySrc(gItem.src)}
                              className={`gallery-thumb-btn ${isSelected ? 'active' : ''}`}
                              title={gItem.label}
                              aria-label={gItem.label}
                            >
                              <img
                                src={gItem.src}
                                alt={gItem.label}
                                loading="lazy"
                                decoding="async"
                                onError={(e) => {
                                  const target = e.currentTarget;
                                  if (target.src.includes('/images/index/')) {
                                    target.src = target.src.replace('/images/index/', '/index/');
                                  }
                                }}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="stage-tags-bottom">
                    {cat.tags.slice(0, 4).map((tag, tIdx) => (
                      <span key={tIdx} className="stage-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content Column (Right) */}
                <div className="stage-content-col">
                  <div className={`stage-copy-wrapper ${isActive && isAnimating ? 'fade-out' : 'fade-in'}`}>
                    <div className="stage-eyebrow-row">
                      <span className="stage-eyebrow-text">{cat.eyebrow}</span>
                      <div className="stage-dots-stepper">
                        {GENUSS_CATEGORIES.map((_, dotIdx) => (
                          <span
                            key={dotIdx}
                            className={`step-dot ${dotIdx === activeIndex ? 'active' : ''}`}
                            onClick={() => isActive && handleSelectCategory(dotIdx)}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="stage-heading">{cat.title}</h3>

                    <p className="stage-description">{cat.desc}</p>

                    {cat.quote && (
                      <div className="stage-quote-callout">
                        <div className="quote-callout-text">{cat.quote}</div>
                      </div>
                    )}

                    <ul className="stage-features-list">
                      {cat.features.map((feat, fIdx) => (
                        <li key={fIdx} className="stage-feature-item">
                          <div className="feature-check-icon" aria-hidden="true">
                            <Check size={13} strokeWidth={3} />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {cat.specialNotice && (
                      <div
                        className={`stage-notice-box ${
                          cat.specialNotice.type === 'alert' ? 'notice-alert' : 'notice-gold'
                        }`}
                      >
                        {cat.specialNotice.type === 'alert' ? (
                          <Calendar size={16} className="notice-icon" />
                        ) : (
                          <Clock size={16} className="notice-icon" />
                        )}
                        <span>{cat.specialNotice.text}</span>
                      </div>
                    )}
                  </div>

                  <div className="stage-actions-row">
                    <div className="stage-actions-left">
                      <a
                        href={`tel:${CAFE_INFO.contact.phone}`}
                        tabIndex={isActive ? 0 : -1}
                        className="btn-primary stage-cta-btn"
                        title="Tisch telefonisch anfragen"
                      >
                        <Phone size={15} />
                        <span>Tisch anfragen: {CAFE_INFO.contact.phoneDisplay}</span>
                      </a>
                    </div>

                    <div className="stage-nav-arrows">
                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => handleStep(-1)}
                        className="stage-arrow-btn"
                        aria-label="Vorherige Genusskategorie"
                        title="Vorherige Spezialität"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <span className="stage-counter">
                        {activeIndex + 1} / {GENUSS_CATEGORIES.length}
                      </span>
                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => handleStep(1)}
                        className="stage-arrow-btn"
                        aria-label="Nächste Genusskategorie"
                        title="Nächste Spezialität"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
