
import type { PortfolioProfile } from "@/types/profile";

export const businessProfile: PortfolioProfile = {
  slug: "business",

  hero: {
    location: "Ubud, Bali",
    name: "Anak Agung Gede Ari Saputra",
    role: "Information Systems Graduate",
    summary:
      "An adaptable and detail-oriented Information Systems graduate with experience in research, data management, and project coordination. Skilled in collecting and organizing information, analyzing data, preparing documentation, and communicating with clients and stakeholders. Proficient in Microsoft Excel and Google Sheets for basic data management and analysis. Quick to learn, with strong analytical skills and an interest in research, business operations, and administrative support.",
    highlights: [
      "Research & Analysis",
      "Data Management",
      "Microsoft Excel",
      "Google Sheets",
      "Documentation",
      "Project Coordination",
    ],
    cvPath: "/files/CV-Business-AriSaputra.pdf",
    primaryAction: "Download CV",
  },

  about: {
    eyebrow: "About",
    title: "Who I Am",
    paragraphs: [
      "I am an Information Systems graduate with an interest in research, data management, and business operations. Through academic projects, research activities, and collaborative work, I have developed experience in gathering and organizing information, analyzing data, preparing documentation, and coordinating with different stakeholders.",

      "I enjoy working with information, understanding problems, and finding practical ways to organize tasks and improve workflows. I am familiar with Microsoft Excel, Google Sheets, and various digital tools to support data processing and productivity.",

      "My technical background in information systems and machine learning has also strengthened my analytical thinking and ability to learn new tools. I am always open to new challenges and opportunities to contribute, collaborate, and develop professionally.",
    ],
    pillars: [
      {
        icon: "layers",
        title: "Research & Information Analysis",
        description:
          "Gathering information, conducting research, interpreting findings, and identifying relevant insights to support informed decisions.",
      },
      {
        icon: "database",
        title: "Data Management & Documentation",
        description:
          "Organizing information, maintaining structured records, preparing documentation, and using digital tools for efficient data management.",
      },
      {
        icon: "users",
        title: "Communication & Coordination",
        description:
          "Communicating with clients and stakeholders, understanding project requirements, and coordinating tasks to support collaborative work.",
      },
    ],
  },

  skills: {
    eyebrow: "Capabilities",
    title: "Skills & Expertise",
    categories: [
      {
        label: "Research & Analysis",
        skills: [
          "Research",
          "Information Gathering",
          "Data Analysis",
          "Problem Solving",
        ],
      },
      {
        label: "Data & Administration",
        skills: [
          "Microsoft Excel",
          "Google Sheets",
          "Data Management",
          "Documentation",
        ],
      },
      {
        label: "Digital Tools",
        skills: [
          "Microsoft Office",
          "Google Workspace",
          "Figma",
          "AI-Assisted Productivity",
        ],
      },
    ],
    softSkills: [
      "Communication",
      "Teamwork",
      "Adaptability",
      "Attention to Detail",
      "Project Coordination",
    ],
  },
};
