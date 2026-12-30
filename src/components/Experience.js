import { education, experience } from '../data';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">Where I've worked</h2>
          <p className="section-lead">
            From AI internships in Nairobi and Tallinn to consulting on large digital transformation programmes.
          </p>
        </Reveal>
        <ol className="timeline">
          {experience.map((job) => (
            <Reveal as="li" className="timeline-item" key={`${job.company}-${job.role}`}>
              <article className="timeline-card">
                <div className="timeline-head">
                  <h3>{job.role}</h3>
                  <span className="timeline-period">{job.period}</span>
                </div>
                <p className="timeline-company">
                  {job.company} · {job.place}
                </p>
                <ul>
                  {job.points.map((p) => (
                    <li key={p.slice(0, 24)}>{p}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
        <Reveal className="education-card">
          <div>
            <p className="eyebrow">Education</p>
            <h3>{education.degree}</h3>
            <p>
              {education.school} · {education.notes}
            </p>
          </div>
          <span className="timeline-period">{education.period}</span>
        </Reveal>
      </div>
    </section>
  );
}
