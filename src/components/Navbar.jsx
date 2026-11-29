import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
const links = [['/', 'Home'], ['/about', 'About'], ['/skills', 'Skills'], ['/projects', 'Projects'], ['/experience', 'Experience'], ['/contact', 'Contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <div className="container nav-in">
        <Link to="/" className="brand" onClick={close}>AYUSH SINGH</Link>
        <nav className={'links' + (open ? ' open' : '')} aria-label="Main">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={close}>{label}</NavLink>)}
        </nav>
        <div className="nav-actions">
          <a className="btn btn-sm" href="/resume.pdf" download="Ayush-Singh-Resume.pdf"><Download size={15} /> Resume</a>
          <ThemeToggle />
          <button className="icon-btn menu" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  );
}
