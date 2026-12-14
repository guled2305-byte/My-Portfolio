import {
  cvUrl,
  displayUrl,
  email,
  githubUrl,
  isFilled,
  linkedinUrl,
  publicUrl,
} from "../data/site";
import ExternalLink from "./ExternalLink";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <SectionHeading id="contact-title" index="05" title="Contact" />
        <p className="section-intro">The links below are the ways to reach me.</p>
        <ul className="contact-list">
          <li>
            <span className="contact-kind">GitHub</span>
            <ExternalLink href={githubUrl} rel="me">
              {displayUrl(githubUrl)}
            </ExternalLink>
          </li>
          <li>
            <span className="contact-kind">LinkedIn</span>
            <ExternalLink href={linkedinUrl} rel="me">
              {displayUrl(linkedinUrl)}
            </ExternalLink>
          </li>
          {isFilled(email) ? (
            <li>
              <span className="contact-kind">Email</span>
              <a href={`mailto:${email.trim()}`}>{email.trim()}</a>
            </li>
          ) : null}
          {isFilled(cvUrl) ? (
            <li>
              <span className="contact-kind">CV</span>
              <ExternalLink href={publicUrl(cvUrl)}>Open CV</ExternalLink>
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  );
}
