import { skills } from "../data/skills";
import ExternalLink from "./ExternalLink";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHeading id="skills-title" index="02" title="Skills" />
        <p className="section-intro">
          Only what shows up in the public repositories. Each name links to
          the work.
        </p>
        <dl className="skill-list">
          {skills.map((skill) => (
            <div className="skill" key={skill.name}>
              <dt>
                <ExternalLink href={skill.repoUrl}>{skill.name}</ExternalLink>
              </dt>
              <dd>{skill.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
