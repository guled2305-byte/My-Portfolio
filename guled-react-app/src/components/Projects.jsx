import { projects } from "../data/projects";
import { isFilled, publicUrl } from "../data/site";
import ExternalLink from "./ExternalLink";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section
      className="section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <SectionHeading id="projects-title" index="03" title="Projects" />
        <p className="section-intro">
          Public bootcamp work. Each link goes to the repository or the
          folder the description is about.
        </p>
        <ol className="project-list">
          {projects.map((project, index) => {
            const showImage =
              isFilled(project.image) && isFilled(project.imageAlt);

            return (
              <li className="project" key={project.id}>
                <p className="project-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul className="tags" aria-label={`Technologies for ${project.title}`}>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <p className="project-links">
                    <ExternalLink href={project.repoUrl}>
                      View on GitHub
                    </ExternalLink>
                    {isFilled(project.demoUrl) ? (
                      <ExternalLink href={project.demoUrl}>
                        Live demo
                      </ExternalLink>
                    ) : null}
                  </p>
                  {showImage ? (
                    <img
                      className="project-shot"
                      src={publicUrl(project.image)}
                      alt={project.imageAlt.trim()}
                    />
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
