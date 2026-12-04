import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '../data/salonData';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__media">
        <img
          src={HERO_IMAGE}
          alt="Elegant manicured hands with sheer French tips and subtle gold jewelry at Gloss & Glow"
          className="hero__img"
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="container">
        <div className="hero__content">
          <div className="hero__pill">
            <Sparkles size={14} />
            <span>Beverly Hills Nail Sanctuary · Est. 2019</span>
          </div>

          <h1 className="hero__title">
            Sculpted Beauty, <em>Luminous</em> Polish.
          </h1>

          <p className="hero__desc">
            Step into a serene blush-and-cream sanctuary dedicated to non-toxic Japanese gel
            manicures, bespoke couture nail art, and restorative rose-quartz spa pedicures.
          </p>

          <div className="hero__ctas">
            <a href="#book" className="btn btn--primary">
              <span>Book an Appointment</span>
              <ArrowRight size={17} />
            </a>
            <a href="#services" className="btn btn--outline">
              Explore Services
            </a>
          </div>

          <div className="hero__trust">
            <div className="hero__stat">
              <span className="hero__stat-value">4.9 ★</span>
              <span className="hero__stat-label">1,240+ Verified Reviews</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">10-Free</span>
              <span className="hero__stat-label">Clean Vegan Gel Formulas</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">21 Days</span>
              <span className="hero__stat-label">Mirror-Shine Wear</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
