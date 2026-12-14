export default function SectionHeading({ id, index, title }) {
  return (
    <h2 id={id}>
      <span className="sec-index" aria-hidden="true">
        {index}
      </span>
      {title}
    </h2>
  );
}
