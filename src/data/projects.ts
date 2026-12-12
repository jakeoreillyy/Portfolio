type ProjectImage = { src: string; alt: string; width: number; height: number };

type Project = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  href?: string;
  link?: { label: string; kind: "repo" | "external" };
  images: ProjectImage[];
};

export const projects: Project[] = [
  {
    id: "hushpath",
    title: "HushPath",
    eyebrow: "3rd place · Workday · Android app",
    description:
      "An Android walking planner for people with sensory processing disorder, built on the idea that placed third at Workday. It shows a quiet route beside the shortest one, scored from live Dublin data on noise, traffic, crowds and roadworks, with a sensory profile and a detour slider to tune it. Built in Kotlin and Jetpack Compose with a Ktor and Postgres backend, and 350+ unit tests.",
    href: "https://github.com/jakeoreillyy/HushPath",
    link: { label: "View repo", kind: "repo" },
    images: [
      {
        src: "/hushpath-plan.webp",
        alt: "HushPath planner screen: a destination field, a detour slider and four sensory options over a map of Dublin",
        width: 564,
        height: 1159,
      },
      {
        src: "/hushpath-compare.webp",
        alt: "HushPath route comparison: the quiet route scored beside the shortest route, with the extra time it costs",
        width: 564,
        height: 1159,
      },
      {
        src: "/hushpath-walk.webp",
        alt: "HushPath live walk: a turn-by-turn instruction over the route on a map, with steps taken and time left",
        width: 564,
        height: 1159,
      },
    ],
  },
  {
    id: "precedent",
    title: "Precedent",
    eyebrow: "Build for Ireland",
    description:
      "A planning permission predictor for Irish apartment developments. Describe a site and a council, and it shows how similar past applications in the national planning register fared: grant rate, time to decision, and what tends to add delay, with links to the real cases. A FastAPI backend and pandas pipeline feed a Nuxt and MapLibre frontend, with optional Claude parsing of the description.",
    href: "https://github.com/jakeoreillyy/Precedent",
    link: { label: "View repo", kind: "repo" },
    images: [
      {
        src: "/precedent.webp",
        alt: "Precedent, a 3D map of Dublin with a past apartment application selected and its decision details",
        width: 1280,
        height: 663,
      },
    ],
  },
  {
    id: "threadbase",
    title: "ThreadBase",
    eyebrow: "REST API",
    description:
      "A RESTful forum API with OAuth2 password-flow, JWT auth, and bcrypt-hashed credentials over a normalised 3-table Postgres schema. A GitHub Actions pipeline runs a 20+ case Pytest suite against a Dockerised Postgres container and only deploys once it passes.",
    href: "https://github.com/jakeoreillyy/threadbase",
    link: { label: "View repo", kind: "repo" },
    images: [
      {
        src: "/threadbase.webp",
        alt: "ThreadBase, forum threads flowing into a Postgres database",
        width: 1535,
        height: 1024,
      },
    ],
  },
  {
    id: "innorank",
    title: "InnoRank",
    eyebrow: "Web app",
    description:
      "A leaderboard that ranks startup ideas with an LLM as the judge rather than a fixed scoring formula, calling the Claude API through a FastAPI backend. New submissions are scored and folded into a single live ranking.",
    href: "https://github.com/jakeoreillyy/Startup-Idea-Ranker",
    link: { label: "View repo", kind: "repo" },
    images: [
      {
        src: "/ranker.webp",
        alt: "InnoRank, a scored startup leaderboard judged by an LLM",
        width: 1534,
        height: 1150,
      },
    ],
  },
  {
    id: "reservr",
    title: "Reservr",
    eyebrow: "Web app",
    description:
      "A multi-user library reservation system in PHP and MySQL, built on a normalised 4-table schema with strict server-side validation that blocks duplicate or conflicting bookings. Role-scoped access control and session auth keep concurrent reservations consistent.",
    href: "https://github.com/jakeoreillyy/reservr",
    link: { label: "View repo", kind: "repo" },
    images: [
      {
        src: "/reservr.webp",
        alt: "Reservr, a library booking system for reserving books",
        width: 1260,
        height: 610,
      },
    ],
  },
];
