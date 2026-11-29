import { useEffect, useState } from 'react';
import { X, Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';
import usePageMeta from '../components/usePageMeta';

export default function Projects() {
  usePageMeta('Projects', 'Projects by Ayush Singh: Tech Bazaar, Online Test & Free Internship Platform, and Attendance System via Face Recognition.');
  const [active, setActive] = useState(null);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <div className="container section">
      <h1 className="page-title">My <span className="grad">Projects</span></h1>
      <p className="muted lead">Applications I have built or contributed to.</p>
      <div className="grid g2">
        {projects.map((p) => <Reveal key={p.id}><ProjectCard project={p} onOpen={setActive} /></Reveal>)}
      </div>
      {active && (
        <div className="modal-bg" onClick={() => setActive(null)}>
          <div className="modal card" role="dialog" aria-modal="true" aria-label={active.title} onClick={(e) => e.stopPropagation()}>
            <button className="icon-btn close" aria-label="Close" onClick={() => setActive(null)}><X size={18} /></button>
            <span className="cat">{active.category}</span>
            <h2>{active.title}</h2>
            <p className="muted">{active.desc}</p>
            <h4>Key Contributions</h4>
            <ul className="ticks">{active.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
            <h4>Technologies</h4>
            <div className="chips">{active.tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            {(active.github || active.demo) && (
              <div className="cta">
                {active.github && <a className="btn btn-sm" href={active.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>}
                {active.demo && <a className="btn btn-sm btn-ghost" href={active.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live Demo</a>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
