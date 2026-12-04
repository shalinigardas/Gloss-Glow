import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Lookbook</span>
          <h2 className="section-title">
            The <em>Nail Art</em> Gallery
          </h2>
          <p className="section-subtitle">
            From sheer ballerina nudes and micro-French tips to 24K gold leaf details—explore
            recent creations from our senior artists. Click any look to view in detail.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-item ${
                item.span === 'tall'
                  ? 'gallery-item--tall'
                  : item.span === 'wide'
                    ? 'gallery-item--wide'
                    : ''
              }`}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.title} nail art`}
            >
              <img src={item.image} alt={`${item.title} — ${item.style}`} loading="lazy" />
              <div className="gallery-item__overlay">
                <span className="gallery-item__style">{item.style}</span>
                <span className="gallery-item__title">{item.title}</span>
                <span className="gallery-item__artist">Artist: {item.artist}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close lookbook preview"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={20} />
            </button>

            <div className="lightbox__img-wrap">
              <img src={activeItem.image} alt={activeItem.title} />
            </div>

            <div className="lightbox__info">
              <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                {activeItem.style}
              </span>
              <h3 className="section-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                {activeItem.title}
              </h3>
              <p className="section-subtitle" style={{ fontSize: '0.95rem', marginBottom: '1.2rem' }}>
                Hand-finished by <strong>{activeItem.artist}</strong> using our 10-free high-gloss
                Japanese gel system for luminous, long-wearing elegance.
              </p>

              <a
                href="#book"
                className="btn btn--primary"
                onClick={() => setSelectedIndex(null)}
                style={{ alignSelf: 'flex-start' }}
              >
                Request This Look
              </a>

              <div className="lightbox__nav">
                <button
                  type="button"
                  className="btn btn--soft"
                  style={{ padding: '0.55rem 0.9rem' }}
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                    )
                  }
                  aria-label="Previous look"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="btn btn--soft"
                  style={{ padding: '0.55rem 0.9rem' }}
                  onClick={() => setSelectedIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next look"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
