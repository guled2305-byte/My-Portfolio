import { isFilled, portraitAlt, portraitSrc, publicUrl } from "../data/site";

export default function Portrait() {
  if (!isFilled(portraitSrc)) {
    return (
      <div className="monogram" aria-hidden="true">
        <span>GA</span>
      </div>
    );
  }

  return (
    <img
      className="portrait"
      src={publicUrl(portraitSrc)}
      alt={portraitAlt}
      width="320"
      height="320"
    />
  );
}
