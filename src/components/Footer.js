import { profile } from '../data';
import Socials from './Socials';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <Socials />
      </div>
    </footer>
  );
}
