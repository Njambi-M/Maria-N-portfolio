import { about, highlights } from '../data';
import Reveal from './Reveal';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal>
          <p className="eyebrow">About me</p>
          <h2 className="section-title">AI, software and people</h2>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-text">
            {about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="stats">
            {highlights.map((h) => (
              <div className="stat" key={h.label}>
                <div className="stat-value">{h.value}</div>
                <div className="stat-label">{h.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
