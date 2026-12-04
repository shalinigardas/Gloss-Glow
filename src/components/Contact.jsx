import { Clock, Instagram, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { BUSINESS_HOURS, CONTACT_INFO } from '../data/salonData';

export default function Contact() {
  return (
    <section id="contact" className="section section--blush">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Visit The Salon</span>
          <h2 className="section-title">
            Find Your Glow in <em>Beverly Hills</em>
          </h2>
          <p className="section-subtitle">
            Complimentary valet parking is available directly behind our Rosewater Boulevard
            entrance. Walk-ins are warmly welcomed when suite availability permits.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-card__icon" aria-hidden="true">
              <MapPin size={22} />
            </div>
            <h3 className="contact-card__title">Salon Address</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.7 }}>
              {CONTACT_INFO.addressLine1}
              <br />
              {CONTACT_INFO.addressLine2}
            </p>
            <div style={{ marginTop: '1.25rem', display: 'grid', gap: '0.55rem' }}>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                }}
              >
                <Phone size={15} style={{ color: 'var(--accent-gold-dark)' }} />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                }}
              >
                <Mail size={15} style={{ color: 'var(--accent-gold-dark)' }} />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card__icon" aria-hidden="true">
              <Clock size={22} />
            </div>
            <h3 className="contact-card__title">Business Hours</h3>
            <ul className="hours-list">
              {BUSINESS_HOURS.map((item) => (
                <li key={item.days}>
                  <span>{item.days}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-card">
            <div className="contact-card__icon" aria-hidden="true">
              <Share2 size={22} />
            </div>
            <h3 className="contact-card__title">Connect &amp; Follow</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', lineHeight: 1.7 }}>
              Follow our daily nail lookbook, seasonal shade drops, and behind-the-scenes studio
              rituals on social media.
            </p>
            <div className="social-pills">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <Instagram size={15} />
                <span>Instagram</span>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <span>Pinterest</span>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <span>TikTok</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
