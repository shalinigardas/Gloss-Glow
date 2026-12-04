import { useEffect, useState } from 'react';
import { CalendarCheck2, CheckCircle2, Clock, Sparkles, Wine } from 'lucide-react';
import { SERVICES, TIME_SLOTS } from '../data/salonData';

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function BookingForm({ selectedService }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: selectedService || SERVICES[0].title,
    date: '',
    time: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setConfirmation(null);
    }
  }, [selectedService]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.service) {
      nextErrors.service = 'Please choose a treatment.';
    }
    if (!formData.date) {
      nextErrors.date = 'Please pick your preferred date.';
    }
    if (!formData.time) {
      nextErrors.time = 'Please select an appointment time.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const refCode = `GG-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      ref: refCode,
      ...formData,
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setErrors({});
    setFormData((prev) => ({
      ...prev,
      date: '',
      time: '',
      notes: '',
    }));
  };

  return (
    <section id="book" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Reservations</span>
          <h2 className="section-title">
            Book Your <em>Sanctuary</em> Visit
          </h2>
          <p className="section-subtitle">
            Select your preferred ritual and arrival window below. Our concierge team confirms every
            reservation promptly via SMS and email.
          </p>
        </div>

        <div className="booking-grid">
          <aside className="booking-aside__card">
            <span className="eyebrow" style={{ color: 'var(--accent-gold-light)' }}>
              Atelier Concierge
            </span>
            <h3
              className="section-title"
              style={{ color: '#fffdfb', fontSize: '2.15rem', marginBottom: '0.75rem' }}
            >
              A Quiet Moment, Reserved For You
            </h3>
            <p style={{ color: 'rgba(250, 244, 239, 0.78)', fontSize: '0.94rem' }}>
              Arrive five minutes prior to unwind with sparkling rose botanical water or warm
              chamomile tea before your session begins.
            </p>

            <ul className="booking-aside__list">
              <li>
                <Sparkles size={18} />
                <span>Complimentary gel removal when paired with any signature manicure.</span>
              </li>
              <li>
                <Clock size={18} />
                <span>Flexible rescheduling up to 12 hours ahead with zero fees.</span>
              </li>
              <li>
                <Wine size={18} />
                <span>Private bridal &amp; group bookings available upon request.</span>
              </li>
              <li>
                <CalendarCheck2 size={18} />
                <span>7-day complimentary chip-repair guarantee on all gel services.</span>
              </li>
            </ul>
          </aside>

          <div className="booking-form-card">
            {confirmation ? (
              <div className="confirmation-card" role="status" aria-live="polite">
                <div className="confirmation-card__icon">
                  <CheckCircle2 size={32} strokeWidth={1.7} />
                </div>
                <span className="confirmation-card__ref">Booking Ref · {confirmation.ref}</span>
                <h3 className="section-title" style={{ fontSize: '2.1rem', marginBottom: '0.5rem' }}>
                  We Can&apos;t Wait to Welcome You, {confirmation.name.split(' ')[0]}
                </h3>
                <p className="section-subtitle" style={{ fontSize: '0.95rem' }}>
                  A confirmation itinerary has been sent to <strong>{confirmation.email}</strong>.
                </p>

                <div className="confirmation-card__summary">
                  <div className="confirmation-card__row">
                    <span>Guest Name</span>
                    <strong>{confirmation.name}</strong>
                  </div>
                  <div className="confirmation-card__row">
                    <span>Selected Treatment</span>
                    <strong>{confirmation.service}</strong>
                  </div>
                  <div className="confirmation-card__row">
                    <span>Date &amp; Time</span>
                    <strong>
                      {confirmation.date} at {confirmation.time}
                    </strong>
                  </div>
                  <div className="confirmation-card__row">
                    <span>Contact Phone</span>
                    <strong>{confirmation.phone}</strong>
                  </div>
                </div>

                <button type="button" className="btn btn--dark" onClick={handleReset}>
                  Book Another Appointment
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="booking-name" className="form-label">
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                      placeholder="Clara Beaumont"
                      value={formData.name}
                      onChange={handleChange('name')}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="booking-phone" className="form-label">
                      Phone Number *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
                      placeholder="(310) 555-0148"
                      value={formData.phone}
                      onChange={handleChange('phone')}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="booking-email" className="form-label">
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                      placeholder="clara@example.com"
                      value={formData.email}
                      onChange={handleChange('email')}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="booking-service" className="form-label">
                      Select Service *
                    </label>
                    <select
                      id="booking-service"
                      className={`form-input ${errors.service ? 'form-input--error' : ''}`}
                      value={formData.service}
                      onChange={handleChange('service')}
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title} ({item.price})
                        </option>
                      ))}
                    </select>
                    {errors.service && <span className="form-error">{errors.service}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="booking-date" className="form-label">
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayISO()}
                      className={`form-input ${errors.date ? 'form-input--error' : ''}`}
                      value={formData.date}
                      onChange={handleChange('date')}
                    />
                    {errors.date && <span className="form-error">{errors.date}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="booking-time" className="form-label">
                      Preferred Time *
                    </label>
                    <select
                      id="booking-time"
                      className={`form-input ${errors.time ? 'form-input--error' : ''}`}
                      value={formData.time}
                      onChange={handleChange('time')}
                    >
                      <option value="">Choose a time slot</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && <span className="form-error">{errors.time}</span>}
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="booking-notes" className="form-label">
                      Style Inspiration or Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows="3"
                      className="form-input"
                      placeholder="E.g. almond shape, sheer ballet pink base, soaking off prior gel..."
                      value={formData.notes}
                      onChange={handleChange('notes')}
                    />
                  </div>

                  <div className="form-field form-field--full" style={{ marginTop: '0.35rem' }}>
                    <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
                      Confirm Appointment Request
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
