import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHeading id="about-title" index="01" title="About" />
        <div className="prose">
          <p>
            I'm a junior developer in London, focused on front-end work
            with React. Since July 2026 I have been on a fast-track coding
            bootcamp, learning HTML, CSS, JavaScript, Tailwind CSS, and React.
            The projects on this page are that work, in public repositories.
          </p>
          <p>
            I also spent one year on Civil Engineering at London South Bank
            University, from 2023 to 2024. I count that year as grounding in
            problem-solving, and in an analytical way of taking a piece of
            work apart.
          </p>
        </div>
      </div>
    </section>
  );
}
