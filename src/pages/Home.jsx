import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Globe, ArrowRight, Download } from 'lucide-react';
import { profile, projects, skills, experience } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import SkillCard from '../components/SkillCard';
import Reveal from '../components/Reveal';
import usePageMeta from '../components/usePageMeta';

export default function Home() {
  usePageMeta('Home', 'Ayush Singh - Junior Software Engineer and Java Full Stack Developer building applications with Java, Spring Boot, REST APIs, MySQL and React.');
  const current = experience[0];
  const preview = [skills[1], skills[2], skills[3], skills[0]];
  return (
    <>
      <section className="container hero">
        <div>
          <p className="eyebrow">Hello, world</p>
          <h1>Hi, I'm <span className="grad">Ayush Singh.</span></h1>
          <h2 className="role">{profile.heroRole}</h2>
          <p className="lead">{profile.intro}</p>
          <div className="chips big">{profile.highlights.map((h) => <span key={h} className="chip">{h}</span>)}</div>
          <div className="cta">
            <Link className="btn" to="/projects">Explore My Projects <ArrowRight size={16} /></Link>
            <a className="btn btn-ghost" href="/resume.pdf" download="Ayush-Singh-Resume.pdf"><Download size={16} /> Download Resume</a>
            <Link className="btn btn-ghost" to="/contact">Contact Me</Link>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href={profile.website} target="_blank" rel="noreferrer" aria-label="Portfolio Website"><Globe size={18} /></a>
            <a href={'mailto:' + profile.email} aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        <div className="photo-wrap">
          <div className="photo-ring" aria-hidden="true" />
          <div className="photo"><img src="/profile.jpg" alt="Portrait of Ayush Singh" width="420" height="420" fetchpriority="high" /></div>
        </div>
      </section>

      <section className="container section">
        <Reveal><h2 className="sec-title">Featured Projects</h2></Reveal>
        <div className="grid g2">
          {projects.map((p) => <Reveal key={p.id}><ProjectCard project={p} brief to="/projects" /></Reveal>)}
        </div>
      </section>

      <section className="container section">
        <Reveal><h2 className="sec-title">Technical Expertise</h2></Reveal>
        <div className="grid g4">
          {preview.map((s) => (
            <Reveal key={s.title}><SkillCard skill={s} compact /></Reveal>
          ))}
        </div>
        <p className="center"><Link className="link-arrow" to="/skills">All skills <ArrowRight size={16} /></Link></p>
      </section>

      <section className="container section">
        <Reveal><h2 className="sec-title">Professional Journey</h2></Reveal>
        <Reveal>
          <div className="card journey">
            <div>
              <span className="period">{current.period}</span>
              <h3>Junior Software Engineer – {profile.company}</h3>
              <p className="muted">{profile.companyLocation}</p>
            </div>
            <Link className="btn" to="/experience">View Experience <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>

      <section className="container section">
        <Reveal>
          <div className="card final">
            <h2>Let's Build Something Meaningful Together.</h2>
            <Link className="btn" to="/contact">Contact Me <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
