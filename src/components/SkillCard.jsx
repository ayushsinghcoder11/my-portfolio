import { iconMap } from './icons';

/** Renders a skill category card with icon, count badge, optional summary, and skill tags. */
export default function SkillCard({ skill, compact = false }) {
  const Icon = iconMap[skill.icon];
  return (
    <div className="card skill-card">
      <div className="skill-head">
        <div className="ico"><Icon size={22} /></div>
        <span className="skill-count">{skill.items.length} skills</span>
      </div>
      <h3>{skill.title}</h3>
      {!compact && skill.summary && <p className="muted skill-desc">{skill.summary}</p>}
      <div className="chips skill-chips">
        {skill.items.map((i) => <span key={i} className="chip">{i}</span>)}
      </div>
    </div>
  );
}
