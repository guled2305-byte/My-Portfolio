export default function ExternalLink({ href, children, className, rel = "" }) {
  const relation = ["noopener", "noreferrer", rel].filter(Boolean).join(" ");

  return (
    <a className={className} href={href} target="_blank" rel={relation}>
      {children}
      <span aria-hidden="true">{"\u00A0↗"}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
