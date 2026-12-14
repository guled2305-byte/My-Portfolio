import { githubUrl, linkedinUrl, navItems, profile } from "../data/site";
import ExternalLink from "./ExternalLink";

const year = new Date().getFullYear();

export default function SiteFooter() {

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p className="footer-name">{profile.name}</p>
        <p className="footer-role">
          {profile.title} · {profile.location}
        </p>
        <nav aria-label="Footer">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
            <li>
              <ExternalLink href={githubUrl} rel="me">
                GitHub
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={linkedinUrl} rel="me">
                LinkedIn
              </ExternalLink>
            </li>
          </ul>
        </nav>
        <p className="footer-note">
          © {year} {profile.name}. Built with React and Vite.
        </p>
      </div>
    </footer>
  );
}
