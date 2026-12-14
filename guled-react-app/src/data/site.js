export const profile = {
  name: "Guled Ahmed",
  title: "Junior Developer",
  focus: "Front-end / React",
  location: "London, UK",
};

export const githubUrl = "https://github.com/guled2305-byte";
export const linkedinUrl =
  "https://www.linkedin.com/in/guled-ahmed-b4265b307/";

// Leave this empty to hide the email link. Set it when you want an address public.
export const email = "guleda055@gmail.com";

// Leave this empty to hide the CV link.
// Use a full https URL, or a file placed in public/ (for example "cv.pdf").
export const cvUrl = "";

// Leave this empty to show the initials mark.
// Use a full https URL, or a file placed in public/ (for example "portrait.jpg").
export const portraitSrc = "";

export const portraitAlt = "Portrait of Guled Ahmed";

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function isFilled(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function publicUrl(src) {
  if (!isFilled(src)) return "";
  const value = src.trim();
  if (
    /^(https?:)?\/\//i.test(value) ||
    value.startsWith("data:") ||
    value.startsWith("mailto:")
  ) {
    return value;
  }
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${value.replace(/^\//, "")}`;
}

export function displayUrl(url) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}
