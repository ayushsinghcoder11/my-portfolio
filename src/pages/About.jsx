import { profile, experience, education } from '../data/portfolioData';
import Reveal from '../components/Reveal';
import usePageMeta from '../components/usePageMeta';

export default function About() {
  usePageMeta('About', 'About Ayush Singh - Junior Software Engineer specializing in Java Full Stack Development at Softpro India Computer Technologies.');
  const journey = [...experience].reverse();
  return (
    <div className="container section">
      <h1 className="page-title">About <span className="grad">Me</span></h1>
      <Reveal><div className="card prose">{profile.about.map((t) => <p key={t}>{t}</p>)}</div></Reveal>

      <Reveal><h2 className="sec-title">My Professional Journey</h2></Reveal>
      <p className="muted">{profile.company}, {profile.companyLocation}</p>
      <ol className="journey-list">
        {journey.map((e) => (
          <Reveal key={e.role}><li><strong>{e.role}</strong><span className="muted"> — {e.period}</span></li></Reveal>
        ))}
      </ol>

      <Reveal><h2 className="sec-title">Career Goals</h2></Reveal>
      <Reveal>
        <div className="card">
          <p className="muted">I am focused on growing as a software engineer in these areas:</p>
          <ul className="ticks cols">{profile.goals.map((g) => <li key={g}>{g}</li>)}</ul>
        </div>
      </Reveal>

      <Reveal><h2 className="sec-title">Soft Skills</h2></Reveal>
      <div className="chips big">{profile.softSkills.map((s) => <span key={s} className="chip">{s}</span>)}</div>

      <Reveal><h2 className="sec-title">Education Overview</h2></Reveal>
      <div className="grid g3">
        {education.map((e) => (
          <Reveal key={e.role}>
            <div className="card">
              <span className="period">{e.period}</span>
              <h3>{e.role}</h3>
              <p className="muted">{e.org}</p>
              <ul className="ticks">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
