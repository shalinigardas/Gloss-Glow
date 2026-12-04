import { Award, ShieldCheck, Sparkles } from 'lucide-react';
import { ABOUT_IMAGE_ACCENT, ABOUT_IMAGE_MAIN } from '../data/salonData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-media__main">
            <img
              src={ABOUT_IMAGE_MAIN}
              alt="Nail artist performing a luxury manicure in the sunlit Gloss & Glow studio"
              loading="lazy"
            />
          </div>

          <div className="about-media__accent">
            <img
              src={ABOUT_IMAGE_ACCENT}
              alt="Curated collection of nude, blush pink, and shimmer nail lacquers"
              loading="lazy"
            />
          </div>

          <div className="about-media__badge">
            <span className="about-media__badge-num">12+</span>
            <span className="about-media__badge-text">
              Master Nail
              <br />
              Artisans
            </span>
          </div>
        </div>

        <div className="about-body">
          <div className="section-header section-header--left" style={{ marginBottom: '1.5rem' }}>
            <span className="eyebrow">Our Atelier</span>
            <h2 className="section-title">
              Where Modern <em>Self-Care</em> Meets Couture Nail Craft
            </h2>
          </div>

          <p className="section-subtitle">
            Founded with a vision to replace rushed salon appointments with mindful luxury,{' '}
            <strong>Gloss &amp; Glow</strong> blends clinical hygiene with editorial nail artistry.
            Every detail—from our warm bouclé armchairs and rose-infused botanicals to our
            fume-free ventilation—is thoughtfully composed to calm your senses.
          </p>
          <p className="section-subtitle">
            Our master technicians train in structured Russian cuticle care and Japanese soft-gel
            sculpting, ensuring your natural nails grow stronger, healthier, and radiantly glossy
            with every single visit.
          </p>

          <div className="about-pillars">
            <div className="about-pillar">
              <Sparkles size={18} className="about-pillar__icon" />
              <div>
                <strong>Bespoke Color Lab</strong>
                <span>180+ sheer nudes &amp; blush shades</span>
              </div>
            </div>
            <div className="about-pillar">
              <ShieldCheck size={18} className="about-pillar__icon" />
              <div>
                <strong>Autoclave Sterile</strong>
                <span>Sealed surgical-grade tools</span>
              </div>
            </div>
            <div className="about-pillar">
              <Award size={18} className="about-pillar__icon" />
              <div>
                <strong>Bridal &amp; Editorial</strong>
                <span>Custom sets for milestone days</span>
              </div>
            </div>
            <div className="about-pillar">
              <Sparkles size={18} className="about-pillar__icon" />
              <div>
                <strong>Unhurried Rituals</strong>
                <span>Complimentary organic rose tea</span>
              </div>
            </div>
          </div>

          <a href="#book" className="btn btn--dark">
            Reserve Your Experience
          </a>
        </div>
      </div>
    </section>
  );
}
