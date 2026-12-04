// Edit this file to personalise the whole site.
export interface Stat {
  value: string;
  label: string;
}
export interface Profile {
  name: string;
  role: string;
  tagline: string;
  intro: string;
  location: string;
  status: string;
  email: string;
  resume: string;
  links: { label: string; href: string }[];
  skills: string[];
  stats: Stat[];
  images: { hero: string; about: string; gallery: string[] };
}
export interface Project {
  slug: string;
  title: string;
  year: string;
  type: string;
  summary: string;
  role: string;
  highlights: string[];
  stack: string[];
  demo?: string;
  code?: string;
}
export interface Principle {
  title: string;
  text: string;
}

export const profile: Profile = {
  name: "Christian Raven Flores",
  role: "Web Developer",
  tagline: "I build fast, bold websites and web apps that people remember.",
  intro:
    "I design and build clear, fast websites and web apps. I like simple interfaces that are easy to use and easy to maintain.",
  location: "Davao City, PH",
  status: "Open for work",
  email: "rvflores45@gmail.com",
  resume: "/resume.pdf", // put your file at public/resume.pdf
  links: [
    { label: "GitHub", href: "https://github.com/its-rashi" },
    { label: "Facebook", href: "https://www.facebook.com/NotNow29" },
  ],
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "CSS",
    "Tailwind",
    "Figma",
  ],
  stats: [
    { value: "1+", label: "Year experience" },
    { value: "2", label: "Projects shipped" },
    { value: "100%", label: "Responsive builds" },
    { value: "24h", label: "Reply time" },
  ],
  // Replace these with your own photos in /public/images (jpg, png or webp all work)
  images: {
    hero: "/images/IMG_3766.jpg",
    about: "/images/IMG_0870.JPG",
    gallery: [
      "/images/IMG_0681.jpg",
      "/images/IMG_1068.jpg",
      "/images/IMG_0636.jpg",
      "/images/IMG_1038.jpg",
      "/images/IMG_0480.jpg",
      "/images/IMG_0911.jpg",
      "/images/IMG_0350.jpg",
      "/images/IMG_3768.jpg",
    ],
  },
};

export const projects: Project[] = [
  {
    slug: "awit-app",
    title: "Awit",
    year: "2026",
    type: "Web app",
    summary:
      "A music web app which is inspired by Spotify, allowing users to create and share playlists with friends.",
    role: "Design and full-stack development",
    highlights: [
      "Responsive design for mobile and desktop",
      "Playlist sharing with friends",
      "Fast search and playback",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://awit-project-website.vercel.app/",
    code: "https://github.com/its-rashi/Awit",
  },
  {
    slug: "currency-converter",
    title: "SmartFX",
    year: "2026",
    type: "Currency Converter",
    summary:
      "A simple currency converter that allows users to convert between different currencies with real-time exchange rates.",
    role: "Front-end development",
    highlights: [
      "Static currency conversion",
      "Supports multiple currencies",
      "Clean and simple UI",
    ],
    stack: ["Java"],
    demo: "",
    code: "https://github.com/its-rashi/SmartFX.git",
  },
];

export const principles: Principle[] = [
  {
    title: "Start simple",
    text: "I begin with the smallest version that works, then improve it with real feedback.",
  },
  {
    title: "Build for everyone",
    text: "Pages should load fast, work on any screen size and be usable with a keyboard.",
  },
  {
    title: "Keep it maintainable",
    text: "Clear names and small components make code easy for the next person to change.",
  },
];
