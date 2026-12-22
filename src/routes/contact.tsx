/// <reference types="vite/client" />
import { motion } from 'motion/react';
import { Send, CheckCircle2, Mail, Phone, MapPin, Check, MessageCircle, CalendarDays, Plus, Minus } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useState } from 'react';
import { CALENDLY_DEMO_URL, SALES_EMAIL, SALES_WHATSAPP_URL } from '../lib/links';

export default function Contact() {
  const [locations, setLocations] = useState('');
  const [employees, setEmployees] = useState('');
  const [interest, setInterest] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mailFallback, setMailFallback] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const form = e.currentTarget;

    if (!locations || !employees || !interest) {
      setErrorMessage('Please fill in all required fields (Number of Locations, Employees, and Interest).');
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData(form);
    if (formData.get('bot-field')) {
      setIsSubmitting(false);
      return;
    }

    const formspreeId = import.meta.env.VITE_FORMSPREE_ID;

    // Without a form service configured, hand the enquiry to the visitor's email app,
    // already addressed to sales and filled in, so no lead is ever lost to a failed POST.
    if (!formspreeId) {
      const field = (key: string) => String(formData.get(key) ?? '').trim();
      const body = [
        `Name: ${field('firstName')} ${field('lastName')}`.trim(),
        `Email: ${field('email')}`,
        `Phone / WhatsApp: ${field('phone')}`,
        `Business: ${field('businessName')}`,
        `Locations: ${locations}`,
        `Employees: ${employees}`,
        `Interested in: ${interest}`,
        '',
        field('message'),
      ].join('\n');
      const subject = `Mizan AI enquiry: ${field('businessName') || field('firstName')}`;
      window.location.href = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setMailFallback(true);
      setShowSuccess(true);
      setIsSubmitting(false);
      return;
    }

    const params = new URLSearchParams();
    formData.forEach((value, key) => {
      params.append(key, typeof value === 'string' ? value : (value as File).name);
    });

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        body: params.toString(),
      });

      if (response.ok) {
        setMailFallback(false);
        setShowSuccess(true);
        form.reset();
        setLocations('');
        setEmployees('');
        setInterest('');
      } else {
        setErrorMessage(
          `Something went wrong. Please email us at ${SALES_EMAIL} or message us on WhatsApp.`
        );
      }
    } catch {
      setErrorMessage('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mz-home">
      <Navigation />

      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's talk about <span className="hx-accent">your business.</span>
          </>
        }
        lede="A demo, a rollout across your locations, or a question about Miya. We reply within one business day, usually much sooner."
      >
        <div className="ct-quick">
          <a href={SALES_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--primary mz-btn--lg">
            <MessageCircle size={18} aria-hidden /> Chat on WhatsApp
          </a>
          <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--ghost mz-btn--lg">
            <CalendarDays size={18} aria-hidden /> Book a 30-min demo
          </a>
        </div>
      </PageHero>

      <section className="contact-page ct">
        <div className="container-custom">

          <div className="contact-page__layout">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="contact-form-panel"
            >
              <h2>Send us a message</h2>
              <p className="ct-sub">Tell us a little about your business and we will tailor the demo.</p>

              {showSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="contact-success"
                  aria-live="polite"
                  role="status"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    className="contact-success__icon"
                  >
                    <CheckCircle2 size={36} />
                  </motion.div>
                  <h3>{mailFallback ? 'Your email is ready to send' : 'Message sent'}</h3>
                  <p>
                    {mailFallback ? (
                      <>
                        We opened your email app with your details filled in. Press send and we'll
                        reply within one business day. Prefer chat?{' '}
                        <a href={SALES_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                          Message us on WhatsApp
                        </a>
                        .
                      </>
                    ) : (
                      "Thanks for reaching out. We'll get back to you within one business day."
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSuccess(false);
                      setErrorMessage(null);
                    }}
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  className="contact-form"
                  name="contact"
                  method="POST"
                  onSubmit={handleSubmit}
                >
                  {errorMessage && (
                    <div className="contact-form__error" role="alert" aria-live="assertive">
                      {errorMessage}
                    </div>
                  )}
                  <input type="hidden" name="form-name" value="contact" />
                  <input type="hidden" name="locations" value={locations} required />
                  <input type="hidden" name="employees" value={employees} required />
                  <input type="hidden" name="interest" value={interest} required />
                  <p hidden>
                    <label>
                      Don't fill this out: <input name="bot-field" />
                    </label>
                  </p>

                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" name="firstName" placeholder="John" required />
                    </div>
                    <div className="contact-form__field">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" name="lastName" placeholder="Doe" required />
                    </div>
                  </div>

                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                    <div className="contact-form__field">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+212 6 00 00 00 00"
                        pattern="^[+()\-\s\d]{7,}$"
                      />
                    </div>
                  </div>

                  <div className="contact-form__field">
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input id="businessName" name="businessName" placeholder="Your Business" />
                  </div>

                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <Label htmlFor="locations">Number of Locations</Label>
                      <Select value={locations} onValueChange={setLocations}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 location</SelectItem>
                          <SelectItem value="2-3">2-3 locations</SelectItem>
                          <SelectItem value="4-10">4-10 locations</SelectItem>
                          <SelectItem value="11+">11+ locations</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="contact-form__field">
                      <Label htmlFor="employees">Number of Employees</Label>
                      <Select value={employees} onValueChange={setEmployees}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-20">1-20 employees</SelectItem>
                          <SelectItem value="21-50">21-50 employees</SelectItem>
                          <SelectItem value="51-100">51-100 employees</SelectItem>
                          <SelectItem value="101+">101+ employees</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="contact-form__field">
                    <Label htmlFor="interest">What are you interested in?</Label>
                    <Select value={interest} onValueChange={setInterest}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="trial">Start a free trial</SelectItem>
                        <SelectItem value="demo">Schedule a demo</SelectItem>
                        <SelectItem value="pricing">Discuss pricing</SelectItem>
                        <SelectItem value="integration">Integration questions</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="contact-form__field">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your business and what you're looking for..."
                      className="contact-form__message"
                    />
                  </div>

                  <button type="submit" disabled={isSubmitting} className="contact-form__submit">
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    {!isSubmitting && <Send size={18} />}
                  </button>

                  <p className="contact-form__legal">
                    By submitting this form, you agree to our{' '}
                    <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms of Service</a>.
                  </p>
                </form>
              )}
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="contact-aside"
            >
              <div className="contact-aside__card">
                <h3>Contact information</h3>
                <ul className="contact-aside__list">
                  <li>
                    <span className="contact-aside__icon">
                      <Mail size={18} />
                    </span>
                    <div>
                      <strong>Email</strong>
                      <a href="mailto:sales@heymizan.ai">sales@heymizan.ai</a>
                    </div>
                  </li>
                  <li>
                    <span className="contact-aside__icon">
                      <Phone size={18} />
                    </span>
                    <div>
                      <strong>Phone</strong>
                      <a href="tel:+212784476751">+212 784476751</a>
                      <span>Mon–Fri, 9:00–18:00 Morocco time</span>
                    </div>
                  </li>
                  <li>
                    <span className="contact-aside__icon">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <strong>Office</strong>
                      <p>Marrakech, Morocco</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="contact-aside__card contact-aside__card--muted">
                <h3>Why choose Mizan?</h3>
                <ul className="contact-aside__benefits">
                  {[
                    '14-day free trial, no card required',
                    'Set up in under 3 minutes',
                    'Unlimited staff on every plan',
                    'Monthly billing, cancel any time',
                  ].map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="contact-aside__card contact-aside__card--accent">
                <h3>Response time</h3>
                <p>
                  We reply to every enquiry within one business day, usually much sooner.
                </p>
                <p>
                  Existing customers can reach us 24/7 on{' '}
                  <a href="tel:+212784476751">+212 784476751</a> for urgent support.
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className="mz-section mz-section--sand">
        <div className="container-custom mz-faq-wrap">
          <div className="mz-section__head mz-section__head--left">
            <p className="mz-eyebrow">Quick answers</p>
            <h2>Before you write</h2>
            <p>The questions we hear most from new teams.</p>
          </div>
          <ContactFaq />
        </div>
      </section>

      <Footer />
    </div>
  );
}

const CONTACT_FAQS = [
  {
    q: 'How long does setup take?',
    a: 'Under 3 minutes to create your account, pick your modules and invite your team on WhatsApp. For groups, we plan the rollout with you.',
  },
  {
    q: 'Do you integrate with my POS?',
    a: "Mizan has connectors for Square, Clover, Lightspeed and Toast, and other systems can push sales through our API. Tell us what you use and we'll confirm it for your setup.",
  },
  {
    q: 'What if I need help after setup?',
    a: 'Ask Miya first: she knows the product. Our team is on WhatsApp and email for anything else.',
  },
  {
    q: 'Can I try before committing?',
    a: 'Yes. Every account starts with 14 days free with the modules you choose. No credit card required.',
  },
];

function ContactFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mz-faq">
      {CONTACT_FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={`mz-faq__item ${isOpen ? 'is-open' : ''}`}>
            <button type="button" className="mz-faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
              <span>{item.q}</span>
              {isOpen ? <Minus size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
            </button>
            <div className="mz-faq__a" hidden={!isOpen}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
