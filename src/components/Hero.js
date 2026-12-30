import myImage from '../assets/profile-photo.jpg';
import resume from '../assets/Resume.pdf';
import { profile } from '../data';
import Socials from './Socials';

export default function Hero() {
  const [first, ...rest] = profile.name.split(' ');
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div>
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            Open to new opportunities · {profile.location}
          </p>
          <h1>
            Hi, I'm {first} <span className="accent">{rest.join(' ')}</span>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View my work <i className="uil uil-arrow-right" aria-hidden="true" />
            </a>
            <a href={resume} download="Maria-Muthiore-CV.pdf" className="btn btn-ghost">
              <i className="uil uil-file-download" aria-hidden="true" /> Download CV
            </a>
          </div>
          <Socials />
        </div>
        <div className="hero-photo">
          <img src={myImage} alt={`Portrait of ${profile.name}`} width="340" height="340" />
        </div>
      </div>
    </section>
  );
}
