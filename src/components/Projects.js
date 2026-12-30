import { projects } from '../data';
import Reveal from './Reveal';

export default function Projects() {
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="section-title">Things I've built</h2>
          <p className="section-lead">A selection of web, mobile and AI projects, from team builds to solo work.</p>
        </Reveal>
        <div className="projects-grid">
          {projects.map((p) => {
            const href = p.website || p.repo;
            return (
              <Reveal as="article" className="project-card" key={p.title}>
                <div className="project-media">
                  {p.image ? (
                    <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className={p.fit === 'contain' ? 'contain' : undefined} />
                  ) : (
                    <div className="project-placeholder" aria-hidden="true">
                      {p.title}
                    </div>
                  )}
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="tags">
                    {p.tags.map((t) => (
                      <li className="tag" key={t}>
                        {t}
                      </li>
                    ))}
                  </ul>
                  {href && (
                    <div className="project-actions">
                      <a href={href} className="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">
                        {p.website ? (
                          <>
                            {p.label || 'View website'} <i className="uil uil-external-link-alt" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            <i className="uil uil-github" aria-hidden="true" /> GitHub
                          </>
                        )}
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
