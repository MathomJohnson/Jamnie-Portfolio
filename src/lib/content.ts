/** Every string on the main page lives here. Copy is Jamnie's; keep her wording. */

export const site = {
  name: "Jamnie Whawhen",
  masthead: "Design / Portfolio",
  description:
    "An emerging interdisciplinary designer exploring form, material, fabrication, and gesture.",
  url: "https://jamnie-portfolio.vercel.app",
  email: "jswhawhen@dons.usfca.edu",
  linkedinUrl: "https://www.linkedin.com/in/jamnie-whawhen-1563a035a/",
  resumeUrl: "/Jamnie-Whawhen-Resume.pdf",
} as const;

export const hero = {
  intro: site.description,
  portrait: {
    src: "/images/jamnie-whawhen.webp",
    alt: "Portrait of Jamnie Whawhen, smiling, in glasses and a taupe knit sweater",
    width: 1333,
    height: 2000,
  },
} as const;

export const about = {
  title: "About",
  paragraphs: [
    "I’m an architecture student at the University of San Francisco and I consider myself a designer. I’m drawn to form, fabrication, material, and the process of bringing an idea into the physical world.",
    "My work often begins with a big, expressive gesture. I’m interested in how design can carry identity, tell a story, and make someone feel something. That curiosity extends far beyond architecture.",
    "I stuck with architecture because it demanded something of me. It asks for real hours, real effort, and a willingness to sit with the things you don’t understand yet. I still consider myself a student, not simply because I’m in school, but because I’m aware of how much I have yet to learn.",
    "I don’t know exactly where design will take me, and I don’t necessarily want to know yet. I want to explore, make things, work with people who care deeply about what they do, and bring life, intention, and soul to everything I create.",
  ],
} as const;

export const work = {
  title: "Selected Works",
  disciplines: ["Architecture", "Design", "Fabrication"],
} as const;

export const contact = {
  title: "Contact",
  quote: "The age of the architects is coming.",
} as const;
