import { education, experience } from "../data/experience";
import { isFilled } from "../data/site";
import SectionHeading from "./SectionHeading";

function placeLine(parts) {
  return parts.filter((part) => isFilled(part)).join(", ");
}

export default function Experience() {
  return (
    <section
      className="section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="wrap">
        <SectionHeading
          id="experience-title"
          index="04"
          title="Experience & education"
        />

        <h3 className="group-title">Experience</h3>
        <div className="entry-list">
          {experience.map((item) => {
            const hasRole = isFilled(item.role);
            const heading = hasRole ? item.role.trim() : item.organisation;
            const meta = hasRole
              ? placeLine([item.organisation, item.location])
              : "";

            return (
              <article className="entry" key={item.id}>
                <p className="when">{item.when}</p>
                <div>
                  <h4>{heading}</h4>
                  {meta ? <p className="entry-meta">{meta}</p> : null}
                </div>
              </article>
            );
          })}
        </div>

        <h3 className="group-title">Education</h3>
        <div className="entry-list">
          {education.map((item) => (
            <article className="entry" key={item.id}>
              <p className="when">{item.when}</p>
              <div>
                <h4>{item.title}</h4>
                {isFilled(item.place) ? (
                  <p className="entry-meta">{item.place}</p>
                ) : null}
                {isFilled(item.detail) ? (
                  <p className="entry-detail">{item.detail}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
