import Reveal from './Reveal';
export default function ExperienceTimeline({ items, company }) {
  return (
    <div className="timeline">
      {items.map((e) => (
        <Reveal key={e.role + e.period} className="t-item">
          <span className={'dot' + (e.current ? ' live' : '')} />
          <div className="card">
            <span className="period">{e.period}{e.current && company ? ' · Current' : ''}</span>
            <h3>{e.role}</h3>
            <p className="muted">{e.org || company}</p>
            <ul className="ticks">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
