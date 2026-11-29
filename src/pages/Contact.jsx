import { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Globe, Send } from 'lucide-react';
import { profile } from '../data/portfolioData';
import usePageMeta from '../components/usePageMeta';

const empty = { name: '', email: '', subject: '', message: '' };
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function Contact() {
  usePageMeta('Contact', 'Contact Ayush Singh, Junior Software Engineer and Java Full Stack Developer, for opportunities and projects.');
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your full name.';
    if (!form.email.trim()) e.email = 'Please enter your email address.';
    else if (!emailOk(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) e.subject = 'Please enter a subject.';
    if (!form.message.trim()) e.message = 'Please enter a message.';
    return e;
  };
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) { setStatus({ ok: false, msg: 'Please fix the highlighted fields.' }); return; }
    // No email backend is connected yet (see README: EmailJS / Spring Boot API).
    // Until then, open the visitor's email app with the message prefilled.
    const body = encodeURIComponent('Name: ' + form.name + '\nEmail: ' + form.email + '\n\n' + form.message);
    window.location.href = 'mailto:' + profile.email + '?subject=' + encodeURIComponent(form.subject) + '&body=' + body;
    setStatus({ ok: true, msg: 'Your email app should open with the message ready to send. This form is not connected to an email service yet, so nothing is sent until you press Send there.' });
  };
  const field = (name, label, type = 'text') => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {type === 'textarea'
        ? <textarea id={name} name={name} rows="5" value={form[name]} onChange={change} aria-invalid={!!errors[name]} />
        : <input id={name} name={name} type={type} value={form[name]} onChange={change} aria-invalid={!!errors[name]} />}
      {errors[name] && <span className="err" role="alert">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="container section">
      <h1 className="page-title">Get in <span className="grad">Touch</span></h1>
      <p className="muted lead">Have an opportunity, project, or idea in mind? I'd be happy to connect and discuss how we can work together.</p>
      <div className="grid g2 contact">
        <div className="card info">
          <h3>Ayush Singh</h3>
          <a href={'mailto:' + profile.email}><Mail size={18} /> {profile.email}</a>
          <a href={'tel:' + profile.phone.replace(/\s/g, '')}><Phone size={18} /> {profile.phone}</a>
          <span><MapPin size={18} /> {profile.location}</span>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
          <a href={profile.website} target="_blank" rel="noreferrer"><Globe size={18} /> Portfolio Website</a>
        </div>
        <form className="card" onSubmit={submit} noValidate>
          {field('name', 'Full Name')}
          {field('email', 'Email Address', 'email')}
          {field('subject', 'Subject')}
          {field('message', 'Message', 'textarea')}
          <button className="btn" type="submit"><Send size={16} /> Send Message</button>
          {status && <p className={'status ' + (status.ok ? 'ok' : 'bad')} role="status">{status.msg}</p>}
        </form>
      </div>
    </div>
  );
}
