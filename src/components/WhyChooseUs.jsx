import { Clock, Gem, HeartHandshake, Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import { BENEFITS } from '../data/salonData';

const ICON_MAP = {
  Leaf,
  ShieldCheck,
  Sparkles,
  Gem,
  HeartHandshake,
  Clock,
};

export default function WhyChooseUs() {
  return (
    <section className="section section--blush">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">The Gloss &amp; Glow Standard</span>
          <h2 className="section-title">
            Why Discerning Clients <em>Choose Us</em>
          </h2>
          <p className="section-subtitle">
            Every detail of our Beverly Hills studio is crafted to honor your nail health, personal
            style, and uninterrupted peace of mind.
          </p>
        </div>

        <div className="benefits-grid">
          {BENEFITS.map((benefit) => {
            const Icon = ICON_MAP[benefit.icon] || Sparkles;
            return (
              <div key={benefit.title} className="benefit-card">
                <div className="benefit-card__icon" aria-hidden="true">
                  <Icon size={23} strokeWidth={1.7} />
                </div>
                <h3 className="benefit-card__title">{benefit.title}</h3>
                <p className="benefit-card__desc">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
