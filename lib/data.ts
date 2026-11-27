// Replace the clearly labeled sample content here with verified portfolio details.
export const profile = {
  name: "Piolo Lingo",
  education: "National College of Science & Technology",
  intro:
    "Software Developer, UI/UX Designer, and Graphic Designer studying at National College of Science & Technology.",
  additionalIntro:
    "I enjoy turning early ideas into useful interfaces and small digital experiences.",
  email: "lingpiolo@gmail.com",
  githubUsername: "Estaaa2",
  socials: [
    { label: "github", icon: "github", href: "https://github.com/Estaaa2" },
    { label: "linkedin", icon: "linkedin", href: "https://linkedin.com/in/your-username" },
    { label: "facebook", icon: "facebook", href: "https://www.facebook.com/pogipogi.07" },
    { label: "instagram", icon: "instagram", href: "https://www.instagram.com/estaaa.2/?hl=en" },
  ],
  stats: [
    { value: "03", label: "creative disciplines" },
    { value: "NCST", label: "currently studying" },
    { value: "06", label: "certificates" },
  ],
};

export const nav = [
  { label: "Blog", href: "#blog" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Certifications", href: "#certifications" },
  { label: "GitHub activity", href: "#github" },
  { label: "Contact", href: "#contact" },
  { label: "Achievements", href: "#achievements" },
];
export const blogPosts = [
  {
    title: "Making small projects feel complete",
    description: "A sample note on choosing a clear scope, refining the details, and shipping a useful first version.",
    date: "Sample · 2026",
  },
  {
    title: "A few lessons from learning interface design",
    description: "An illustrative post about balancing visual ideas with accessibility and everyday usability.",
    date: "Sample · 2026",
  },
  {
    title: "What I learned from building for the web",
    description: "A placeholder reflection on experimenting with front-end tools and sharing work along the way.",
    date: "Sample · 2025",
  },
];

export const graphicCollections = [
  {
    name: "MPL PH",
    description: "MPL Philippines esports graphics",
    images: ["1", "2", "3"].map((file) => `/projects/graphic/mpl-ph/${file}.webp`),
  },
  {
    name: "F1",
    description: "Formula 1 poster designs",
    images: ["20", "21", "22", "23", "24", "25"].map((file) => `/projects/graphic/f1/${file}.webp`),
  },
  {
    name: "Basketball",
    description: "Basketball player graphics",
    images: ["11", "12", "13", "14", "15", "16", "19"].map((file) => `/projects/graphic/basketball/${file}.webp`),
  },
  {
    name: "Soccer",
    description: "Soccer poster designs",
    images: ["17", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "18"].map((file) => `/projects/graphic/soccer/${file}.webp`),
  },
];

export const experience = [
  { year: "2026", role: "Student project collaborator", organization: "Sample Studio" },
  { year: "2025", role: "Design & development practice", organization: "Personal learning · sample" },
  { year: "2024", role: "Coursework and experiments", organization: "National College of Science & Technology" },
];

export const stack = [
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "Laravel", icon: "laravel" },
  { name: "PHP", icon: "php" },
  { name: "MySQL", icon: "mysql" },
  { name: "Flutter", icon: "flutter" },
  { name: "Dart", icon: "dart" },
  { name: "Figma", icon: "figma" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
];

export const certifications = [
  {
    name: "Introduction to C++",
    issuer: "SoloLearn",
    type: "Course certificate",
    action: "Verify",
    href: "https://www.sololearn.com/certificates/CC-7JMIVT1G",
    image: "https://api2.sololearn.com/v2/certificates/CC-7JMIVT1G/image/png?t=638490042103931410",
  },
  {
    name: "Introduction to HTML",
    issuer: "SoloLearn",
    type: "Course certificate",
    action: "Verify",
    href: "https://www.sololearn.com/certificates/CC-5EG0RV9Z",
    image: "https://api2.sololearn.com/v2/certificates/CC-5EG0RV9Z/image/png?t=638490041261717480",
  },
  {
    name: "Introduction to CSS",
    issuer: "SoloLearn",
    type: "Course certificate",
    action: "Verify",
    href: "https://www.sololearn.com/certificates/CC-PEMNZTWY",
    image: "https://api2.sololearn.com/v2/certificates/CC-PEMNZTWY/image/png?t=638525732629001400",
  },
  {
    name: "Introduction to JavaScript",
    issuer: "SoloLearn",
    type: "Course certificate",
    action: "Verify",
    href: "https://www.sololearn.com/certificates/CC-NBIHCRVZ",
    image: "https://api2.sololearn.com/v2/certificates/CC-NBIHCRVZ/image/png?t=639313932781856040",
  },
  {
    name: "Web Development",
    issuer: "SoloLearn",
    type: "Course certificate",
    action: "Verify",
    href: "https://www.sololearn.com/certificates/CC-DKKY6DZV",
    image: "https://api2.sololearn.com/v2/certificates/CC-DKKY6DZV/image/png?t=639313932934986520",
  },
  {
    name: "Cloud Security & Data Protection: Safeguarding Your Digital Future",
    issuer: "National College of Science and Technology",
    type: "Certificate of attendance · September 19, 2026",
    action: "View",
    href: "/certificates/ncst-cloud-security-attendance.png",
    image: "/certificates/ncst-cloud-security-attendance.png",
  },
];

export const achievements = [
  {
    year: "2026",
    title: "Best in Arduino Project",
    description: "Environment category",
  },
  {
    year: "2024",
    title: "Best in Presentation",
    description: "Web Technologies 2",
  },
  {
    year: "2023",
    title: "Best in C++ Project",
    description: "Library System Management",
  },
];

export const githubActivityMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
