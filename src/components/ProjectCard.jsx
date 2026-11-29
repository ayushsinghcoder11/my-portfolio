import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { iconMap } from './icons';
export default function ProjectCard({ project: p, onOpen, to, brief }) {
  const Icon = iconMap[p.icon];
  return (
    <article className="card project-card">
      <div className="thumb"><Icon size={54} strokeWidth={1.4} /></div>
      <span className="cat">{p.category}</span>
      <h3>{p.title}</h3>
      <p className="muted">{p.desc}</p>
      <div className="chips">{p.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
      {!brief && <ul className="ticks">{p.contributions.slice(0, 2).map((c) => <li key={c}>{c}</li>)}</ul>}
      <div className="card-actions">
        {to
          ? <Link className="link-arrow" to={to}>View Details <ArrowRight size={16} /></Link>
          : <button className="btn btn-sm" onClick={() => onOpen(p)}>View Details <ArrowRight size={16} /></button>}
        {!to && p.demo && (
          <a className="btn btn-sm btn-ghost" href={p.demo} target="_blank" rel="noreferrer">
            <ExternalLink size={15} /> Live Demo
          </a>
        )}
      </div>
    </article>
  );
}
