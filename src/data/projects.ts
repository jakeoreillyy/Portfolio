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
      "An Android walking planner for people who find noise and crowds overwhelming, built on the idea that placed third at Workday's 2026 Hackathon. Pick a destination and it shows a quieter route beside the shortest one, scored from live Dublin data on noise, traffic, crowds and roadworks, then guides you there turn by turn. A sensory profile and a detour slider let you trade a few extra minutes for a calmer walk.",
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
      "A planning permission predictor for Irish apartment developments. Describe a scheme, pick a council and drop a pin, and it shows how similar past applications in the national planning register fared: grant rate, time to decision, and what tends to add delay, with links to the real cases. It also scans the surrounding area for places where similar schemes were decided faster.",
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
      "A forum API where users sign up, post and vote. Logins use OAuth2 with JWTs and bcrypt-hashed passwords, on a Postgres schema managed with Alembic migrations. Every push to main runs the Pytest suite against a real Postgres container in GitHub Actions, and it only deploys if the tests pass.",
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
      "A ranking engine for startup ideas. Claude scores each idea from 1 to 5 on five criteria I chose, like whether a three-person team could build it in ten weeks, and a weighted formula turns those scores into one leaderboard. Scores are cached so re-ranking never pays twice, and unparseable responses are flagged for review.",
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
      "A library reservation site in PHP and MySQL. Users register, search the catalogue by title, author or genre, and reserve up to three books at a time, with each book held by one person until it's cancelled. Passwords are hashed with bcrypt, every query uses prepared statements, and the session is regenerated on login.",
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
