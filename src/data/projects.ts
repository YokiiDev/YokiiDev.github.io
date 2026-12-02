export type Project = {
  name: string;
  description: string;
  url: string;
};

export const GITHUB_URL = "https://github.com/yokiidev";

// Template projects: adjust names, descriptions and repository URLs.
export const projects: Project[] = [
  {
    name: "CESI Schedule",
    description:
      "My school timetable as a calendar feed, with encrypted stateless tokens.",
    url: `${GITHUB_URL}/cesi-schedule`,
  },
  {
    name: "Fulgur",
    description:
      "One project for a web app and its fully typed API, without a monorepo.",
    url: `${GITHUB_URL}/fulgur`,
  },
  {
    name: "Atomic",
    description:
      "My Linux machines as signed container images, built and shipped by CI.",
    url: `${GITHUB_URL}/atomic`,
  },
];
