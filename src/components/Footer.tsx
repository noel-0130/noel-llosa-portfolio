import { profile } from '../data/content';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrapper contact-body">
        <div>
          <h2>Get in touch</h2>
          <p>I’m open to software developer roles.</p>
        </div>
        <div className="row">
          <a href={`mailto:${profile.email}`} className="btn blue">
            <MailIcon />
            {profile.email}
          </a>
          <a className="code" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
            GitHub
          </a>
          <a className="code" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedInIcon />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
