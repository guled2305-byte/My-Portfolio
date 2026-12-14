import { useEffect, useRef, useState } from "react";
import { githubUrl, navItems, profile } from "../data/site";
import ExternalLink from "./ExternalLink";

// Keep this in step with the max-width query in index.css.
const DESKTOP_NAV = "(min-width: 56.01rem)";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_NAV);

    function onChange(event) {
      if (event.matches) setOpen(false);
    }

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    function onKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    menuRef.current?.querySelector("a")?.focus();

    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={open ? "site-header is-open" : "site-header"}>
      <div className="wrap header-inner">
        <a className="brand" href="#top">
          {profile.name}
        </a>
        <button
          ref={buttonRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="nav-toggle-bars" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
        <nav className="primary-nav" aria-label="Primary">
          <ul id="site-nav-menu" ref={menuRef}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <ExternalLink href={githubUrl} rel="me">
                GitHub
              </ExternalLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
