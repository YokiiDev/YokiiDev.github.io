// Generated from public/assets/images/rue_du_gros_horloge_rouen.jpg (2007x3567).
const base = "/assets/images/rue_du_gros_horloge_rouen";

export const heroImage = {
  alt: "Rue du Gros-Horloge, Rouen",
  width: 2007,
  height: 3567,
  /** 20px-wide WebP, inlined so something shows before any request finishes. */
  placeholder:
    "data:image/webp;base64,UklGRkgBAABXRUJQVlA4IDwBAABwBwCdASoUACQAPtFapE0oJSMiKqoBABoJZACxH1pCwCDXuoGfdoRPWkUN7O/ilnhJ6BWBA2ZOIuHjw6XbQJYZhlRfgADN6No7fB1RVR3DhVcY3hCtUsR9z7J2TimFDOcBjHK92DsawotgBUTwsLqAiq+YoTDKvfq98sDwSnTqJ6gs5Qt+JIHIMpzT2BMNGFRqUtfo58lDzNxK+qvW5/NxDUoM+2oWjmYnxeVvSub+WPWKKapI5AarDpYQGvHexCSdCgk29p1xdLAPhjlUEy2HETEH+qwDe8h2P5HNQAUlaei7Cgp/F9gOj0YdLaQLQxLhNe2WPXys36GcHVLRP4d0ekvXxYK81LEhOifB2Jfj5hGPGOac1bJF5JRng8pxIhCE/13c2vqwKIDLCwETlAxaiw5Myjoxbb5wAAAA",
  /** Small version, shown first on slow connections. */
  preview: `${base}-480.webp`,
  srcSet: [480, 800, 1200, 1600].map((w) => `${base}-${w}.webp ${w}w`).join(", "),
  /** Keep in sync with the preload in index.html. */
  sizes: "(min-width: 801px) min(32vw, 560px), calc(100vw - 40px)",
};
