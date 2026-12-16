
import type { PortfolioProfile } from "@/types/profile";

export const techProfile: PortfolioProfile = {
  slug: "tech",

  hero: {
    location: "Ubud, Bali",
    name: "Anak Agung Gede Ari Saputra",
    role: "Backend-Focused Fullstack Developer",
    summary:
        "I build reliable backend systems with Laravel, MySQL, and REST APIs while leveraging machine learning knowledge to create intelligent, data-driven applications. Passionate about writing clean, maintainable code and continuously learning modern technologies.",
    highlights: [
      "Laravel",
      "React",
      "REST API",
      "MySQL",
      "Git",
      "Postman",
    ],
    cvPath: "/files/CV-FullStack-AriSaputra.pdf",
    primaryAction: "Download CV",
  },

  about: {
    eyebrow: "About",
    title: "Who I Am",
    paragraphs: [
        "I enjoy building backend systems that are reliable, easy to maintain, and solve real-world problems. Most of my projects are built with Laravel and MySQL, where I focus on designing clean database structures, implementing business logic, and developing REST APIs that connect seamlessly with frontend applications.",
        "Beyond backend development, I have experience working with React for frontend integration and a strong academic background in Machine Learning. Rather than treating AI as the main solution, I see it as a practical tool that can enhance web applications when it provides real value.",
        "I also embrace modern AI-assisted development workflows to improve productivity, while ensuring that system architecture, code quality, and technical decisions remain fully under my control.",
    ],
    pillars: [
      {
        icon: "layers",
        title: "Backend Development",
        description:
          "Building scalable backend applications with Laravel, REST APIs, authentication, and clean business logic.",
      },
      {
        icon: "database",
        title: "Database & Data Modeling",
        description:
          "Designing normalized MySQL databases, defining relationships, and optimizing data structures for maintainability.",
      },
      {
        icon: "users",
        title: "Machine Learning",
        description:
          "Applying machine learning knowledge to integrate intelligent features into web applications when needed.",
      },
    ],
  },

  skills: {
    eyebrow: "Stack",
    title: "Skills & Expertise",
    categories: [
      {
        label: "Backend & Systems",
        skills: [
          "Laravel",
          "Express.js",
          "Python",
          "SQL / MySQL",
          "REST API Design",
          "Postman",
        ],
      },
      {
        label: "Machine Learning",
        skills: [
          "TensorFlow",
          "scikit-learn",
          "CNN / Deep Learning",
          "Data Analysis",
        ],
      },
      {
        label: "Frontend & Tools",
        skills: [
          "React",
          "JavaScript",
          "Tailwind CSS",
          "Figma",
        ],
      },
    ],
    softSkills: [
      "Problem Solving",
      "Communication",
      "Teamwork",
      "Adaptability",
    ],
  },
};