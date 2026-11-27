// Edit this file to change the content of the whole site.

export const profile = {
  name: "Piolo Lingo",
  initials: "PL",
  tagline: "Software developer, UI/UX designer & graphic designer",
  intro:
    "I design and build web apps, from the interface to the database. I'm a student at National College of Science & Technology, and I like turning rough ideas into things people actually use.",
  email: "you@example.com", // TODO: your real email
  socials: [
    { label: "github", href: "https://github.com/your-username" },
    { label: "linkedin", href: "https://linkedin.com/in/your-username" },
    { label: "behance", href: "https://behance.net/your-username" },
    { label: "instagram", href: "https://instagram.com/your-username" },
  ],
  stats: [
    { value: "3", label: "disciplines" },
    { value: "10+", label: "projects shipped" },
    { value: "NCST", label: "currently studying" },
  ],
};

export const nav = [
  { label: "Projects", href: "#projects" },
  { label: "Design", href: "#design" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    title: "Levictas",
    badge: "SaaS",
    description: "A spa management platform built with Laravel 12.",
    href: "#",
  },
  {
    title: "NCST Landing Page",
    badge: "Web",
    description: "A landing page for the college, built with WordPress and Elementor.",
    href: "#",
  },
  {
    title: "LYDO Dashboard",
    badge: "UI/UX",
    description: "A youth development office dashboard, designed and prototyped.",
    href: "#",
  },
];

export const design = [
  { title: "Brand identity", description: "Logos, color systems and brand guides." },
  { title: "UI/UX case studies", description: "Research, wireframes and Figma prototypes." },
  { title: "Posters & social", description: "Print and social graphics for events and orgs." },
];

export const experience = [
  { year: "2026", role: "Freelance Developer & Designer", org: "Self-employed" },
  { year: "2025", role: "Student Developer", org: "National College of Science & Technology" },
];

export const stack = [
  "TypeScript", "React", "Next.js", "Node.js", "Laravel", "PHP",
  "MySQL", "Tailwind", "Figma", "Photoshop", "Illustrator",
];
