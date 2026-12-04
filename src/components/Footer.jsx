import { Facebook, Instagram, Mail, Sparkles } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../data/salonData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <a href="#home" className="brand-logo" aria-label="Gloss and Glow Back to Top">
              <span
                className="brand-logo__mark"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--accent-gold-light)' }}
                aria-hidden="true"
              >
                G&amp;G
              </span>
              <span className="brand-logo__text">
                <span className="brand-logo__name" style={{ color: '#fffdfb' }}>
                  Gloss &amp; Glow
                </span>
                <span className="brand-logo__sub" style={{ color: 'var(--accent-gold-light)' }}>
                  Nail Atelier &amp; Spa
                </span>
              </span>
            </a>

            <p
              style={{
                marginTop: '1rem',
                fontSize: '0.9rem',
                lineHeight: 1.7,
                maxWidth: '320px',
                color: 'rgba(250, 244, 239, 0.74)',
              }}
            >
              A tranquil luxury nail sanctuary dedicated to 10-free botanical nail care, bespoke
              French artistry, and luminous self-care rituals.
            </p>

            <div className="footer__socials">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer__social-btn"
                aria-label="Gloss & Glow Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="footer__social-btn"
                aria-label="Gloss & Glow Facebook"
              >
                <Facebook size={17} />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="footer__social-btn"
                aria-label="Email Gloss & Glow"
              >
                <Mail size={17} />
              </a>
              <a href="#book" className="footer__social-btn" aria-label="Book Now">
                <Sparkles size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__heading">Navigation</h4>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#book">Book Appointment</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Signature Services</h4>
            <ul className="footer__links">
              <li>
                <a href="#services">Signature Blush Gel</a>
              </li>
              <li>
                <a href="#services">Builder Gel (BIAB)</a>
              </li>
              <li>
                <a href="#services">Bespoke Nail Art</a>
              </li>
              <li>
                <a href="#services">Couture French Gel-X</a>
              </li>
              <li>
                <a href="#services">Rose Quartz Pedicure</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__heading">Atelier Concierge</h4>
            <ul className="footer__links" style={{ color: 'rgba(250, 244, 239, 0.76)' }}>
              <li>{CONTACT_INFO.addressLine1}</li>
              <li>{CONTACT_INFO.addressLine2}</li>
              <li>
                <a href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}>{CONTACT_INFO.phone}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {year} Gloss &amp; Glow Nail Atelier. All rights reserved.</span>
          <span>Crafted with calm luxury · 10-Free Clean Nail Care</span>
        </div>
      </div>
    </footer>
  );
}
