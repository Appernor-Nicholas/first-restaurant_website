import React, { useEffect, useMemo, useState } from 'react';
import { BRAND } from '../appContent';

type FormState = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  message: string;
  terms: boolean;
};

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: '',
  occasion: '',
  message: '',
  terms: false,
};

const validationRules = {
  name: {
    validate: (value: string) => value.trim().length >= 2,
    error: 'Please enter a valid name (minimum 2 characters)',
  },
  email: {
    validate: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    error: 'Please enter a valid email address',
  },
  phone: {
    validate: (value: string) => /^[\d\s\-+()]{10,}$/.test(value.replace(/\s/g, '')),
    error: 'Please enter a valid phone number',
  },

  date: {
    validate: (value: string) => {
      const selectedDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    },
    error: 'Please select a future date',
  },
  time: {
    validate: (value: string) => /^([0-1]\d|2[0-3]):[0-5]\d$/.test(value),
    error: 'Please select a valid time',
  },
  guests: {
    validate: (value: string) => value !== '',
    error: 'Please select number of guests',
  },
  terms: {
    validate: (value: boolean) => value,
    error: 'Please accept the terms and conditions',
  },
} as const;

type FieldName = keyof typeof validationRules;

type Errors = Partial<Record<FieldName, string>>;

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const minDate = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return today;
  }, []);

  useEffect(() => {
    // Set min on mount
    const dateInput = document.getElementById('date') as HTMLInputElement | null;
    if (dateInput) dateInput.min = minDate;
  }, [minDate]);

  function validateField<K extends FieldName>(fieldName: K, value?: unknown) {
    const rule = validationRules[fieldName];
    let v: any = value;

    if (v === undefined) {
      // infer from form
      if (fieldName === 'terms') v = form.terms;
      else v = (form as any)[fieldName];
    }

    const isValid = (rule as any).validate(v);
    if (!isValid) {
      setErrors((prev) => ({ ...prev, [fieldName]: rule.error }));
      return false;
    }
    setErrors((prev) => ({ ...prev, [fieldName]: undefined }));
    return true;
  }

  function validateForm() {
    const checks: FieldName[] = ['name', 'email', 'phone', 'date', 'time', 'guests', 'terms'];
    return checks.every((f) => validateField(f));
  }

  function onChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    // real-time clear
    const fieldName = key as any;
    if (fieldName in validationRules) {
      setErrors((prev) => ({ ...prev, [fieldName]: undefined }));
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    const ok = validateForm();
    if (!ok) return;

    setSubmitting(true);
    setSuccess(true);

    // hide form temporarily like original script
    setTimeout(() => {
      setForm(initialState);
      setSuccess(false);
      setSubmitting(false);
    }, 3000);
  }

  return (
    <main>
      <section className="py-24 text-center bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border-b border-[#3a3a3a]">
        <h1 className="text-[#d4af37] font-serif text-5xl mb-4">Contact & Reservations</h1>
        <p className="text-[#b0b0b0] text-[1.2rem]">Get in touch or reserve your table</p>
      </section>

      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16">
            <div className="contact-info">
              <h2 className="text-[#d4af37] font-serif text-3xl mb-12">Visit Us</h2>

              <div className="mb-12">
                <h3 className="text-white text-xl mb-3">📍 Location</h3>
                <p className="text-[#b0b0b0] leading-[1.8]">{BRAND.location}</p>
              </div>

              <div className="mb-12">
                <h3 className="text-white text-xl mb-3">📞 Phone</h3>
                <p className="text-[#b0b0b0] leading-[1.8]">
                  <a className="text-[#d4af37] hover:text-[#e5c158]" href={`tel:${BRAND.phone}`}>{BRAND.phone}</a>
                </p>
              </div>

              <div className="mb-12">
                <h3 className="text-white text-xl mb-3">📧 Email</h3>
                <p className="text-[#b0b0b0] leading-[1.8]">
                  <a className="text-[#d4af37] hover:text-[#e5c158]" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </p>
              </div>

              <div>
                <h3 className="text-white text-xl mb-3">🕐 Hours</h3>
                <p className="text-[#b0b0b0] leading-[1.8]">Tuesday - Thursday: 6:00 PM - 11:00 PM<br />Friday - Saturday: 5:30 PM - 12:00 AM<br />Sunday: 5:30 PM - 10:00 PM<br />Monday: Closed</p>
              </div>
            </div>

            <div className="reservation-form">
              <h2 className="text-[#d4af37] font-serif text-3xl mb-12">Make a Reservation</h2>

              <form id="reservationForm" onSubmit={onSubmit} className={submitting ? 'opacity-60 pointer-events-none' : ''}>
                <div className="mb-10">
                  <label htmlFor="name" className="block mb-3 font-medium">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={(e) => onChange('name', e.target.value)}
                    onBlur={() => validateField('name')}
                    className="w-full p-4 bg-[#2a2a2a]/80 border border-[#3a3a3a] rounded-md text-white focus:outline-none focus:border-[#d4af37]"
                  />
                  <span className="block text-[#ff6b6b] text-sm mt-2 min-h-[16px]">{errors.name}</span>
                </div>

                <div className="mb-10">
                  <label htmlFor="email" className="block mb-3 font-medium">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={(e) => onChange('email', e.target.value)}
                    onBlur={() => validateField('email')}
                    className="w-full p-4 bg-[#2a2a2a]/80 border border-[#3a3a3a] rounded-md text-white focus:outline-none focus:border-[#d4af37]"
                  />
                  <span className="block text-[#ff6b6b] text-sm mt-2 min-h-[16px]">{errors.email}</span>
                </div>

                <div className="mb-10">
                  <label htmlFor="phone" className="block mb-3 font-medium">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={(e) => onChange('phone', e.target.value)}
                    onBlur={() => validateField('phone')}
                    className="w-full p-4 bg-[#2a2a2a]/80 border border-[#3a3a3a] rounded-md text-white focus:outline-none focus:border-[#d4af37]"
                  />
                  <span className="block text-[#ff6b6b] text-sm mt-2 min-h-[16px]">{errors.phone}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-10">
                  <div>
                    <label htmlFor="date" className="block mb-3 font-medium">Date *</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      min={minDate}
                      value={form.date}
                      onChange={(e) => onChange('date', e.target.value)}
                      onBlur={() => validateField('date')}
                      className="w-full p-4 bg-[#2a2a2a]/80 border border-[#3a3a3a] rounded-md text-white focus:outline-none focus:border-[#d4af37]"
                    />
                    <span className="block text-[#ff6b6b] text-sm mt-2 min-h-[16px]">{errors.date}</span>
                  </div>
                  <div>
                    <label htmlFor="time" className="block mb-3 font-medium">Time *</label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      required
                      value={form.time}
                      onChange={(e) => onChange('time', e.target.value)}
                      onBlur={() => validateField('time')}
                      className="w-full p-4 bg-[#2a2a2a]/80 border border-[#3a3a3a] rounded-md text-white focus:outline-none focus:border-[#d4af37]"
                    />
                    <span className="block text-[#ff6b6b] text-sm mt-2 min-h-[16px]">{errors.time}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-10">
                  <div>
                    <label htmlFor="guests" className="block mb-3 font-medium">Number of Guests *</label>
                    <select
                      id="guests"
                      name="guests"
                      required
                      value={form.guests}
                      onChange={(e) => onChange('guests', e.target.value)}
                      onBlur={() => validateField('guests')}
                      className="w-full p-4 bg-[#2a2a2a]/80 border border-[#3a3a3a] rounded-md text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="">Select number of guests</option>
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="7">7 Guests</option>
                      <option value="8">8+ Guests</option>
                    </select>
                    <span className="block text-[#ff6b6b] text-sm mt-2 min-h-[16px]">{errors.guests}</span>
                  </div>
                  <div>
                    <label htmlFor="occasion" className="block mb-3 font-medium">Occasion</label>
                    <select
                      id="occasion"
                      name="occasion"
                      value={form.occasion}
                      onChange={(e) => onChange('occasion', e.target.value)}
                      className="w-full p-4 bg-[#2a2a2a]/80 border border-[#3a3a3a] rounded-md text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="">Select occasion</option>
                      <option value="celebration">Celebration</option>
                      <option value="anniversary">Anniversary</option>
                      <option value="business">Business Dinner</option>
                      <option value="dating">Date Night</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mb-10">
                  <label htmlFor="message" className="block mb-3 font-medium">Special Requests</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Any dietary restrictions, preferences, or special occasions?"
                    value={form.message}
                    onChange={(e) => onChange('message', e.target.value)}
                    className="w-full p-4 bg-[#2a2a2a]/80 border border-[#3a3a3a] rounded-md text-white focus:outline-none focus:border-[#d4af37] min-h-[120px] resize-y"
                  />
                </div>

                <div className="flex items-center gap-4 mb-10">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    required
                    checked={form.terms}
                    onChange={(e) => onChange('terms', e.target.checked)}
                    onBlur={() => validateField('terms')}
                  />
                  <label htmlFor="terms" className="font-medium">I agree to the terms and conditions *</label>
                </div>
                <span className="block text-[#ff6b6b] text-sm mt-[-14px] mb-8 min-h-[16px]">{errors.terms}</span>

                <button type="submit" className="w-full py-5 bg-gradient-to-r from-[#d4af37] to-[#e5c158] text-[#1a1a1a] font-bold rounded-md uppercase tracking-[1.5px] hover:-translate-y-1 transition shadow-none">
                  Request Reservation
                </button>

                <p className="text-center text-[#b0b0b0] text-sm mt-6">We will contact you shortly to confirm your reservation.</p>

                {success && (
                  <div className="p-5 bg-[rgba(76,175,80,0.1)] border border-[rgba(76,175,80,0.3)] rounded-md text-center text-[#4caf50] font-medium mt-10">
                    ✓ Thank you! Your reservation request has been received. We'll contact you shortly to confirm.
                  </div>
                )}
              </form>
            </div>
          </div>

          <section className="mt-24">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { title: 'Dress Code', text: 'Business casual to formal attire recommended for an elegant dining experience.' },
                { title: 'Parking', text: 'Complimentary valet parking available for all our guests. Underground garage also available.' },
                { title: 'Group Dining', text: 'For parties of 8 or more, please contact us directly for customized private dining options.' },
                { title: 'Cancellation Policy', text: 'Reservations can be modified or cancelled up to 24 hours in advance without charge.' },
              ].map((b) => (
                <div key={b.title} className="p-8 rounded-xl border border-[rgba(212,175,55,0.1)] bg-gradient-to-br from-[rgba(212,175,55,0.05)] to-[rgba(212,175,55,0.02)] text-center transition hover:border-[#d4af37] hover:-translate-y-1">
                  <h3 className="text-[#d4af37] text-xl mb-4">{b.title}</h3>
                  <p className="text-[#b0b0b0] text-sm">{b.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      <footer className="bg-black/50 border-t border-[#3a3a3a] py-24 mt-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div>
              <h4 className="text-[#d4af37] text-[1.1rem] mb-2 font-semibold">{BRAND.name}</h4>
              <p className="text-[#b0b0b0] text-[0.9rem]">Experience luxury dining at its finest</p>
            </div>
            <div>
              <h4 className="text-[#d4af37] text-[1.1rem] mb-2 font-semibold">Hours</h4>
              <p className="text-[#b0b0b0] text-[0.9rem]">Lunch: 12:00 PM - 2:30 PM</p>
              <p className="text-[#b0b0b0] text-[0.9rem]">Dinner: 6:00 PM - 11:00 PM</p>
            </div>
            <div>
              <h4 className="text-[#d4af37] text-[1.1rem] mb-2 font-semibold">Contact</h4>
              <p className="text-[#b0b0b0] text-[0.9rem]">📞 {BRAND.phone}</p>
              <p className="text-[#b0b0b0] text-[0.9rem]">📧 {BRAND.email}</p>
            </div>
            <div>
              <h4 className="text-[#d4af37] text-[1.1rem] mb-2 font-semibold">Follow Us</h4>
              <div className="flex gap-4 flex-wrap">
                <a className="text-[#d4af37] hover:underline" href="/">Instagram</a>
                <a className="text-[#d4af37] hover:underline" href="/">Facebook</a>
                <a className="text-[#d4af37] hover:underline" href="/">Twitter</a>
              </div>
            </div>
          </div>
          <div className="text-center text-[#b0b0b0] text-[0.85rem] border-t border-[#3a3a3a] pt-8">
            <p>&copy; 2026 {BRAND.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

