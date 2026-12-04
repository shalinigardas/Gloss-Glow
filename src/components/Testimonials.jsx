import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/salonData';

export default function Testimonials() {
  return (
    <section id="reviews" className="section section--alabaster">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Client Love</span>
          <h2 className="section-title">
            Words From Our <em>Radiant</em> Guests
          </h2>
          <p className="section-subtitle">
            Discover why brides, creatives, and regulars call Gloss &amp; Glow their favorite
            sanctuary for effortless luxury.
          </p>
          <div className="reviews-summary">
            <span className="stars" aria-label="4.9 out of 5 stars">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} size={15} fill="currentColor" strokeWidth={1.5} />
              ))}
            </span>
            <span>4.9 / 5 Average Rating across 1,240+ Appointments</span>
          </div>
        </div>

        <div className="reviews-grid">
          {TESTIMONIALS.map((review) => (
            <article key={review.id} className="review-card">
              <div>
                <div className="review-card__quote-mark" aria-hidden="true">
                  &ldquo;
                </div>
                <div
                  className="stars"
                  style={{ marginBottom: '0.85rem' }}
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} size={15} fill="currentColor" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="review-card__text">{review.quote}</p>
              </div>

              <div className="review-card__footer">
                <div>
                  <div className="review-card__name">{review.name}</div>
                  <div className="review-card__meta">{review.role}</div>
                </div>
                <span className="review-card__service">{review.service}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
