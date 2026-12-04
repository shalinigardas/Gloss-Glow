import { useState } from 'react';
import { CalendarHeart } from 'lucide-react';
import { SERVICES } from '../data/salonData';

const CATEGORIES = ['All', 'Manicures', 'Nail Art', 'Pedicures & Spa'];

export default function Services({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  const handleBookService = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section section--alabaster">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Treatment Menu</span>
          <h2 className="section-title">
            Curated Rituals &amp; <em>Signature</em> Services
          </h2>
          <p className="section-subtitle">
            Each appointment begins with a personalized nail health consultation and finishes with
            hydrating botanical oils for lasting radiance.
          </p>
        </div>

        <div className="service-filters" role="tablist" aria-label="Service categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${
                activeCategory === category ? 'filter-pill--active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="services-grid">
          {filtered.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-card__media">
                <img src={service.image} alt={service.title} loading="lazy" />
                {service.popular && <span className="service-card__badge">Most Requested</span>}
                <span className="service-card__duration">{service.duration}</span>
              </div>

              <div className="service-card__body">
                <div className="service-card__top">
                  <h3 className="service-card__title">{service.title}</h3>
                  <span className="service-card__price">{service.price}</span>
                </div>

                <p className="service-card__desc">{service.description}</p>

                <div className="service-card__tags">
                  {service.highlights.map((tag) => (
                    <span key={tag} className="service-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn--soft service-card__btn"
                  onClick={() => handleBookService(service.title)}
                >
                  <CalendarHeart size={16} />
                  <span>Book This Ritual</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
