import { skills } from '../data';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="section-title">What I work with</h2>
        </Reveal>
        <div className="skills-grid">
          {skills.map((s) => (
            <Reveal className="skill-card" key={s.group}>
              <h3>{s.group}</h3>
              <ul className="tags">
                {s.items.map((item) => (
                  <li className="tag" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
