import { Award } from 'lucide-react';
import { profile, experience, education, awards } from '../data/portfolioData';
import ExperienceTimeline from '../components/ExperienceTimeline';
import Reveal from '../components/Reveal';
import usePageMeta from '../components/usePageMeta';

export default function Experience() {
  usePageMeta('Experience', 'Professional experience of Ayush Singh at Softpro India Computer Technologies, plus education, awards and recognition.');
  return (
    <div className="container section">
      <h1 className="page-title">Professional <span className="grad">Experience</span></h1>
      <p className="muted lead">{profile.company}, {profile.companyLocation}</p>
      <ExperienceTimeline items={experience} company={profile.company} />

      <Reveal><h2 className="sec-title">Education</h2></Reveal>
      <ExperienceTimeline items={education} />

      <Reveal><h2 className="sec-title">Awards &amp; Recognition</h2></Reveal>
      <div className="grid g2">
        {awards.map((a) => (
          <Reveal key={a.title}>
            <div className="card award">
              <div className="ico"><Award size={24} /></div>
              <div><h3>{a.title}</h3><p className="muted">{a.org} ({a.year})</p></div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
