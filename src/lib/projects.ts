export type ProjectPalette = {
  /** Page background. */
  paper: string;
  /** Primary text on that background. */
  ink: string;
  /** Rules, labels, hover states. */
  muted: string;
  /** The project's signature colour. */
  accent: string;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  discipline: string;
  thumbnail: string;
  thumbnailAlt: string;
  palette: ProjectPalette;
};

/** Order is fixed by Jamnie's brief: Irene, Feeding San Francisco. */
export const projects: Project[] = [
  {
    slug: "irene",
    title: "Irene",
    year: "2026",
    discipline: "Mixed-use tower",
    thumbnail: "/images/irene-thumb.webp",
    thumbnailAlt:
      "Front view of Irene, a six-storey red steel and glass building with curved recessed balconies",
    // Specified in Jamnie's brief.
    palette: {
      paper: "#100E0E",
      ink: "#F5F5F5",
      muted: "#B4B7BD",
      accent: "#6E1220",
    },
  },
  {
    slug: "feeding-san-francisco",
    title: "Feeding San Francisco",
    year: "2025",
    discipline: "Community design",
    thumbnail: "/images/projects/feeding-san-francisco/logo.svg",
    thumbnailAlt:
      "Feeding San Francisco logo: a red Golden Gate Bridge line drawing ending in an arrow",
    // The home page's white sheet, with the red from the project's logo.
    palette: {
      paper: "#FFFFFF",
      ink: "#111111",
      muted: "#595959",
      accent: "#C22B26",
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
