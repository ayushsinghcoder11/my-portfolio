import { useState } from 'react';
import { profile, skills } from '../data/portfolioData';
import SkillCard from '../components/SkillCard';
import Reveal from '../components/Reveal';
import usePageMeta from '../components/usePageMeta';

const groups = ['All', ...new Set(skills.map((s) => s.group))];

export default function Skills() {
  usePageMeta('Skills', 'Technical skills of Ayush Singh: Java, Spring Boot, Spring MVC, Spring Security, JDBC, MySQL, REST APIs, React.js and more.');
  const [group, setGroup] = useState('All');
  const visible = group === 'All' ? skills : skills.filter((s) => s.group === group);

  return (
    <div className="container section">
      <h1 className="page-title">Technical <span className="grad">Skills</span></h1>
      <p className="muted lead">The languages, frameworks, and tools I use to build full-stack applications.</p>

      <div className="filter-bar" role="group" aria-label="Filter skills by category">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            className={'filter-btn' + (group === g ? ' active' : '')}
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="grid g3">
        {visible.map((s) => <Reveal key={s.title}><SkillCard skill={s} /></Reveal>)}
      </div>

      <Reveal>
        <div className="card soft-card">
          <div>
            <span className="eyebrow">Collaboration &amp; Mindset</span>
            <h3>Soft Skills</h3>
          </div>
          <div className="chips big">
            {profile.softSkills.map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
