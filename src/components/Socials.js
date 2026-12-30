import { profile } from '../data';

export default function Socials() {
  return (
    <div className="socials">
      <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
        <i className="uil uil-linkedin" aria-hidden="true" />
      </a>
      <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
        <i className="uil uil-github" aria-hidden="true" />
      </a>
      <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
        <i className="uil uil-envelope" aria-hidden="true" />
      </a>
    </div>
  );
}
