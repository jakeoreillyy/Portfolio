export const SITE = "https://www.jakeoreilly.dev";

// Per-route metadata: the <title> and description search engines index, plus
// the Open Graph title and description shown on shared link previews. Keeping
// them distinct stops crawlers from seeing duplicate metadata across the
// indexed URLs. The client updates these on navigation; the prerender step
// bakes the right set into each route's static HTML.
export type RouteMeta = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
};

export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: "Jake O'Reilly | Software Engineer in Dublin, Ireland",
    description:
      "Jake O'Reilly, software engineer based in Dublin, Ireland. Explore projects, work experience, and education, or get in touch directly.",
    ogTitle: "Jake O'Reilly, Software Engineer",
    ogDescription:
      "Computer science student and software engineer in Dublin. Projects, experience, and how to get in touch.",
  },
  "/resume": {
    title: "Resume | Jake O'Reilly, Software Engineer in Dublin",
    description:
      "Resume of Jake O'Reilly, a software engineer based in Dublin, Ireland: education, experience, projects, and technical skills. View it here or download the PDF.",
    ogTitle: "Resume | Jake O'Reilly",
    ogDescription:
      "Education, experience, projects, and technical skills of Jake O'Reilly, software engineer in Dublin.",
  },
  "/contact": {
    title: "Contact | Jake O'Reilly, Software Engineer in Dublin",
    description:
      "Get in touch with Jake O'Reilly, a software engineer based in Dublin, Ireland, by message, email, LinkedIn, GitHub, or X.",
    ogTitle: "Contact Jake O'Reilly",
    ogDescription:
      "Get in touch with Jake O'Reilly, a software engineer based in Dublin, Ireland, by message, email, LinkedIn, GitHub, or X.",
  },
};

// The routes the build prerenders, so that list stays tied to the metadata
// rather than being repeated in scripts/prerender.mjs. A route added to App
// still needs an entry above, but it then gets prerendered for free.
export const ROUTES = Object.keys(ROUTE_META);

// React Router matches "/contact/" as "/contact", so metadata and canonical
// URLs are keyed on the path without trailing slashes.
export function normalizePath(pathname: string) {
  return pathname.replace(/(.)\/+$/, "$1");
}

// Unknown paths show the not-found page. Vercel serves it from dist/404.html.
const NOT_FOUND_META: RouteMeta = {
  title: "Page not found | Jake O'Reilly",
  description: "There is nothing at this address on jakeoreilly.dev.",
  ogTitle: "Page not found | Jake O'Reilly",
  ogDescription: "There is nothing at this address on jakeoreilly.dev.",
};

export function metaForPath(pathname: string): RouteMeta {
  return ROUTE_META[normalizePath(pathname)] ?? NOT_FOUND_META;
}
