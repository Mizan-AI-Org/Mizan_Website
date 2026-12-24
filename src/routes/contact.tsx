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
import { dir, locale, lp, useT } from '../i18n';
import { CALENDLY_DEMO_URL, SALES_EMAIL, SALES_WHATSAPP_URL } from '../lib/links';

/** Browser validation messages, in the page's language instead of the browser's. */
function useFieldMessages() {
  const t = useT().contact.errors;
  return {
    onInvalid: (e: React.FormEvent<HTMLInputElement>) => {
      const el = e.currentTarget;
      el.setCustomValidity('');
      if (el.validity.valueMissing) el.setCustomValidity(t.required);
      else if (el.validity.typeMismatch) el.setCustomValidity(t.email);
      else if (el.validity.patternMismatch) el.setCustomValidity(t.phone);
    },
    onInput: (e: React.FormEvent<HTMLInputElement>) => e.currentTarget.setCustomValidity(''),
  };
}

export default function Contact() {
  const t = useT().contact;
  const checked = useFieldMessages();
  const [locations, setLocations] = useState('');
  const [employees, setEmployees] = useState('');
  const [interest, setInterest] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mailFallback, setMailFallback] = useState(false);

  // Arabic writes "and" joined to the next word.
  const joined = locale === 'ar' ? '' : ' ';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const form = e.currentTarget;

    if (!locations || !employees || !interest) {
      setErrorMessage(t.errors.missing);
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
        `${t.mail.name}: ${field('firstName')} ${field('lastName')}`.trim(),
        `${t.email}: ${field('email')}`,
        `${t.mail.phone}: ${field('phone')}`,
        `${t.mail.business}: ${field('businessName')}`,
        `${t.mail.locations}: ${locations}`,
        `${t.mail.employees}: ${employees}`,
        `${t.mail.interest}: ${interest}`,
        '',
        field('message'),
      ].join('\n');
      const subject = `${t.mail.subject}: ${field('businessName') || field('firstName')}`;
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
        setErrorMessage(t.errors.server(SALES_EMAIL));
      }
    } catch {
      setErrorMessage(t.errors.network);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mz-home">
      <Navigation />

      <PageHero
        eyebrow={t.eyebrow}
        title={
          <>
            {t.title} <span className="hx-accent">{t.titleAccent}</span>
          </>
        }
        lede={t.lede}
      >
        <div className="ct-quick">
          <a href={SALES_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--primary mz-btn--lg">
            <MessageCircle size={18} aria-hidden /> {t.chat}
          </a>
          <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--ghost mz-btn--lg">
            <CalendarDays size={18} aria-hidden /> {t.demo}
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
              <h2>{t.formTitle}</h2>
              <p className="ct-sub">{t.formText}</p>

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
                  <h3>{mailFallback ? t.ok.mailTitle : t.ok.sentTitle}</h3>
                  <p>
                    {mailFallback ? (
                      <>
                        {t.ok.mailText}{' '}
                        <a href={SALES_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                          {t.ok.mailLink}
                        </a>
                        .
                      </>
                    ) : (
                      t.ok.sentText
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSuccess(false);
                      setErrorMessage(null);
                    }}
                  >
                    {t.ok.again}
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
                  <input type="hidden" name="language" value={locale} />
                  <input type="hidden" name="locations" value={locations} required />
                  <input type="hidden" name="employees" value={employees} required />
                  <input type="hidden" name="interest" value={interest} required />
                  <p hidden>
                    <label>
                      {t.trap} <input name="bot-field" />
                    </label>
                  </p>

                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <Label htmlFor="firstName">{t.firstName}</Label>
                      <Input id="firstName" name="firstName" placeholder={t.firstNamePh} required {...checked} />
                    </div>
                    <div className="contact-form__field">
                      <Label htmlFor="lastName">{t.lastName}</Label>
                      <Input id="lastName" name="lastName" placeholder={t.lastNamePh} required {...checked} />
                    </div>
                  </div>

                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <Label htmlFor="email">{t.email}</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder={t.emailPh}
                        dir="ltr"
                        {...checked}
                        required
                      />
                    </div>
                    <div className="contact-form__field">
                      <Label htmlFor="phone">{t.phone}</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+212 6 00 00 00 00"
                        dir="ltr"
                        {...checked}
                        pattern="^[+()\-\s\d]{7,}$"
                      />
                    </div>
                  </div>

                  <div className="contact-form__field">
                    <Label htmlFor="businessName">{t.business}</Label>
                    <Input id="businessName" name="businessName" placeholder={t.businessPh} />
                  </div>

                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <Label htmlFor="locations">{t.locations}</Label>
                      <Select dir={dir} value={locations} onValueChange={setLocations}>
                        <SelectTrigger>
                          <SelectValue placeholder={t.select} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">{t.locationsOpt[0]}</SelectItem>
                          <SelectItem value="2-3">{t.locationsOpt[1]}</SelectItem>
                          <SelectItem value="4-10">{t.locationsOpt[2]}</SelectItem>
                          <SelectItem value="11+">{t.locationsOpt[3]}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="contact-form__field">
                      <Label htmlFor="employees">{t.employees}</Label>
                      <Select dir={dir} value={employees} onValueChange={setEmployees}>
                        <SelectTrigger>
                          <SelectValue placeholder={t.select} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-20">{t.employeesOpt[0]}</SelectItem>
                          <SelectItem value="21-50">{t.employeesOpt[1]}</SelectItem>
                          <SelectItem value="51-100">{t.employeesOpt[2]}</SelectItem>
                          <SelectItem value="101+">{t.employeesOpt[3]}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="contact-form__field">
                    <Label htmlFor="interest">{t.interest}</Label>
                    <Select dir={dir} value={interest} onValueChange={setInterest}>
                      <SelectTrigger>
                        <SelectValue placeholder={t.select} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="trial">{t.interestOpt.trial}</SelectItem>
                        <SelectItem value="demo">{t.interestOpt.demo}</SelectItem>
                        <SelectItem value="pricing">{t.interestOpt.pricing}</SelectItem>
                        <SelectItem value="integration">{t.interestOpt.integration}</SelectItem>
                        <SelectItem value="other">{t.interestOpt.other}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="contact-form__field">
                    <Label htmlFor="message">{t.message}</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder={t.messagePh}
                      className="contact-form__message"
                    />
                  </div>

                  <button type="submit" disabled={isSubmitting} className="contact-form__submit">
                    <span>{isSubmitting ? t.sending : t.submit}</span>
                    {!isSubmitting && <Send size={18} />}
                  </button>

                  <p className="contact-form__legal">
                    {t.legal.before}{' '}
                    <a href={lp('/privacy')}>{t.legal.privacy}</a> {t.legal.and}{joined}
                    <a href={lp('/terms')}>{t.legal.terms}</a>.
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
                <h3>{t.info.title}</h3>
                <ul className="contact-aside__list">
                  <li>
                    <span className="contact-aside__icon">
                      <Mail size={18} />
                    </span>
                    <div>
                      <strong>{t.email}</strong>
                      <a href="mailto:sales@heymizan.ai">sales@heymizan.ai</a>
                    </div>
                  </li>
                  <li>
                    <span className="contact-aside__icon">
                      <Phone size={18} />
                    </span>
                    <div>
                      <strong>{t.info.phone}</strong>
                      <a href="tel:+212784476751" dir="ltr">+212 784476751</a>
                      <span>{t.info.hours}</span>
                    </div>
                  </li>
                  <li>
                    <span className="contact-aside__icon">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <strong>{t.info.office}</strong>
                      <p>{t.info.address}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="contact-aside__card contact-aside__card--muted">
                <h3>{t.why.title}</h3>
                <ul className="contact-aside__benefits">
                  {t.why.list.map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="contact-aside__card contact-aside__card--accent">
                <h3>{t.response.title}</h3>
                <p>{t.response.text}</p>
                <p>
                  {t.response.before}{' '}
                  <a href="tel:+212784476751" dir="ltr">+212 784476751</a> {t.response.after}
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className="mz-section mz-section--sand">
        <div className="container-custom mz-faq-wrap">
          <div className="mz-section__head mz-section__head--left">
            <p className="mz-eyebrow">{t.faq.eyebrow}</p>
            <h2>{t.faq.title}</h2>
            <p>{t.faq.text}</p>
          </div>
          <ContactFaq />
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ContactFaq() {
  const { list } = useT().contact.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mz-faq">
      {list.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className={`mz-faq__item ${isOpen ? 'is-open' : ''}`}>
            <button type="button" className="mz-faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
              <span>{item.question}</span>
              {isOpen ? <Minus size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
            </button>
            <div className="mz-faq__a" hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
