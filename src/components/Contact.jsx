import { Github, Linkedin } from './BrandIcons';
import { useState } from 'react';
import { Mail, Check, Copy, Send, LoaderCircle } from 'lucide-react';
import { profile } from '../data';
import { emailDraft, validateContact } from '../utils';
import { Reveal } from './UI';

const configuredEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT ?? 'https://formspree.io/f/xjyrykzb';
const endpoint = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(configuredEndpoint) ? configuredEndpoint : '';

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState('');

  async function submit(event) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setStatus({ type: '', text: '' });
    if (Object.keys(nextErrors).length) {
      document.getElementById(`contact-${Object.keys(nextErrors)[0]}`)?.focus();
      return;
    }
    if (!endpoint) {
      const href = emailDraft(values, profile.email);
      setDraft(href);
      setStatus({ type: 'draft', text: 'Your draft is ready. Open it in your email app, then send it from there.' });
      return;
    }
    setStatus({ type: 'sending', text: 'Sending your message…' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, _subject: `Portfolio enquiry from ${values.name}` }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Submission failed');
      setStatus({ type: 'success', text: 'Your message was sent successfully. Thank you for getting in touch.' });
      setValues({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', text: 'Your message could not be sent. Please try again or email me directly.' });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setCopied(false);
      setStatus({ type: 'error', text: `You can email me at ${profile.email}.` });
    }
  }

  return <section className="section contact-section" id="contact" aria-labelledby="contact-title">
    <div className="container contact-grid">
      <Reveal>
        <p className="eyebrow">LET’S CONNECT</p>
        <h2 id="contact-title">Good things start<br />with a conversation<span className="accent">.</span></h2>
        <p className="section-description">Have an opportunity, an interesting problem, or an idea to explore? I’d love to hear about it.</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <button className="text-button copy-email" onClick={copyEmail}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Email copied' : 'Copy email address'}</button>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Gautham on GitHub"><Github size={20} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Gautham on LinkedIn"><Linkedin size={20} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email Gautham"><Mail size={20} /></a>
        </div>
        <p className="location-note">Based in {profile.location}</p>
      </Reveal>
      <Reveal as="form" className="contact-form" variant="feature" delay={0.12} onSubmit={submit} noValidate>
        <h3>Tell me what you have in mind.</h3>
        <p className="form-intro">{endpoint ? 'Send a message directly using this form.' : 'Write a message and prepare an email draft.'}</p>
        <div className="form-row">
          {[['name', 'Your name', 'text', 'name'], ['email', 'Email address', 'email', 'email']].map(([key, label, type, autoComplete]) => <div className="field" key={key}>
            <label htmlFor={`contact-${key}`}>{label}</label>
            <input id={`contact-${key}`} name={key} type={type} autoComplete={autoComplete} maxLength={key === 'name' ? 100 : 254} required value={values[key]} onChange={event => { setValues({ ...values, [key]: event.target.value }); setDraft(''); }} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} />
            {errors[key] && <p className="field-error" id={`${key}-error`}>{errors[key]}</p>}
          </div>)}
        </div>
        <div className="field">
          <label htmlFor="contact-message">Your message</label>
          <textarea id="contact-message" name="message" rows={5} maxLength={5000} required value={values.message} onChange={event => { setValues({ ...values, message: event.target.value }); setDraft(''); }} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
          {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
        </div>
        <button className="button primary" disabled={status.type === 'sending'} type="submit">{status.type === 'sending' ? <LoaderCircle size={17} className="spin" /> : <Send size={17} />}{endpoint ? (status.type === 'sending' ? 'Sending…' : 'Send message') : 'Prepare email draft'}</button>
        <div className={`form-status ${status.type}`} role="status" aria-live="polite">{status.text}</div>
        {draft && <a className="button secondary" href={draft}><Mail size={17} />Open email app</a>}
      </Reveal>
    </div>
  </section>;
}
