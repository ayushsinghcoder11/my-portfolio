import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Globe } from 'lucide-react';
import { profile } from '../data/portfolioData';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-in">
        <div>
          <strong className="brand">AYUSH SINGH</strong>
          <p className="muted">{profile.title}</p>
        </div>
        <nav className="foot-links" aria-label="Footer">
          {[['/', 'Home'], ['/about', 'About'], ['/skills', 'Skills'], ['/projects', 'Projects'], ['/experience', 'Experience'], ['/contact', 'Contact']].map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}
        </nav>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={profile.website} target="_blank" rel="noreferrer" aria-label="Portfolio Website"><Globe size={18} /></a>
          <a href={'mailto:' + profile.email} aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
      <p className="container copy muted">© {new Date().getFullYear()} Ayush Singh. All rights reserved.</p>
    </footer>
  );
}
