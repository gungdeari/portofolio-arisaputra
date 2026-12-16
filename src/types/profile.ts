export interface ProfilePillar {
    icon: "layers" | "database" | "users";
    title: string;
    description: string;
}
  
export interface SkillCategory {
    label: string;
    skills: string[];
}
  
export interface PortfolioProfile {
    slug: "tech" | "business";
  
    hero: {
      location: string;
      name: string;
      role: string;
      summary: string;
      highlights: string[];
      cvPath: string;
      primaryAction: string;
    };
  
    about: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
      pillars: ProfilePillar[];
    };
  
    skills: {
      eyebrow: string;
      title: string;
      categories: SkillCategory[];
      softSkills: string[];
    };
}
  