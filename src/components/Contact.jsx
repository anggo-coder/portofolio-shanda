import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { scrollToId } from '../lib/scroll';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Contact.css';

function Contact() {
  const { contact } = portfolioData;
  const [submitted, setSubmitted] = useState(false);
  const reducedMotion = useReducedMotion();

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="kontak" className="contact">
      <header className="contact-heading">
        <h2>{contact.title}</h2>
        <p>{contact.invitation}</p>
      </header>

      <div className="contact-layout">
        <div className="contact-details">
          <div className="contact-badge-wrap">
            <svg
              className="contact-lanyard"
              viewBox="0 0 240 112"
              role="presentation"
              aria-hidden="true"
            >
              <path
                d="M66 2 C67 58 86 82 120 108 C154 82 173 58 174 2"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </svg>
            <article className={reducedMotion ? 'contact-badge' : 'contact-badge contact-badge--animate'}>
              <p className="contact-badge-label">{contact.lanyard.label}</p>
              <div className="contact-badge-mark" aria-hidden="true">AS</div>
              <h3>{contact.lanyard.name}</h3>
              <p>{contact.lanyard.role}</p>
              <p className="contact-badge-note">{contact.lanyard.note}</p>
            </article>
          </div>

          <ul className="contact-channels" aria-label="Kanal kontak">
            {contact.channels.length > 0 ? contact.channels.map((channel) => (
              <li key={channel.label}>
                <span>{channel.label}</span>
                <a href={channel.href}>{channel.value}</a>
              </li>
            )) : (
              <li>{contact.channelsEmpty}</li>
            )}
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="contact-form-note">{contact.form.previewNote}</p>
          <div className="contact-field">
            <label htmlFor="contact-name">{contact.form.nameLabel}</label>
            <input
              autoComplete="name"
              id="contact-name"
              name="name"
              placeholder={contact.form.namePlaceholder}
              required
            />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">{contact.form.emailLabel}</label>
            <input
              autoComplete="email"
              id="contact-email"
              name="email"
              placeholder={contact.form.emailPlaceholder}
              required
              type="email"
            />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-message">{contact.form.messageLabel}</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder={contact.form.messagePlaceholder}
              required
              rows="5"
            />
          </div>
          <button className="contact-submit" type="submit">
            {contact.form.submitLabel}
          </button>
          <p aria-live="polite" className="contact-feedback">
            {submitted ? contact.form.successMessage : ''}
          </p>
        </form>
      </div>

      <div className="contact-arch" aria-hidden="true" />
      <footer className="contact-footer">
        <p>{contact.footer.text}</p>
        <button type="button" onClick={() => scrollToId('hero')}>
          {contact.footer.backToTop}
        </button>
      </footer>
    </section>
  );
}

export default Contact;
