import { useState } from 'react';
import { profile } from '../data';
import Reveal from './Reveal';

// The form has no backend: it opens the visitor's email app with the message filled in.
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = `Portfolio enquiry from ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Let's work together</h2>
          <p className="section-lead">
            I'm open to roles in AI, software development and technology consulting. Reach out and I'll get back to you.
          </p>
        </Reveal>
        <div className="contact-grid">
          <Reveal>
            <ul className="contact-list">
              <li>
                <a className="contact-item" href={`mailto:${profile.email}`}>
                  <span className="contact-icon"><i className="uil uil-envelope" aria-hidden="true" /></span>
                  <span><small>Email</small>{profile.email}</span>
                </a>
              </li>
              <li>
                <a className="contact-item" href={`tel:${profile.phone}`}>
                  <span className="contact-icon"><i className="uil uil-phone" aria-hidden="true" /></span>
                  <span><small>Phone</small>{profile.phone}</span>
                </a>
              </li>
              <li>
                <a className="contact-item" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <span className="contact-icon"><i className="uil uil-linkedin" aria-hidden="true" /></span>
                  <span><small>LinkedIn</small>maria-muthiore</span>
                </a>
              </li>
              <li>
                <div className="contact-item">
                  <span className="contact-icon"><i className="uil uil-map-marker" aria-hidden="true" /></span>
                  <span><small>Location</small>{profile.location}</span>
                </div>
              </li>
            </ul>
          </Reveal>
          <Reveal as="form" className="contact-form" onSubmit={submit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" autoComplete="name" required value={form.name} onChange={update} />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={update} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" required value={form.message} onChange={update} />
            </div>
            <button type="submit" className="btn btn-primary">
              Send message <i className="uil uil-message" aria-hidden="true" />
            </button>
            <p className="form-note">This opens your email app with your message ready to send.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
