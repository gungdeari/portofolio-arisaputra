
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Database,
  Brain,
  Atom,
  Server,
  FileCode,
  Globe,
  Paintbrush,
  Users,
  MessageSquare,
  Handshake,
  RefreshCw,
  Send,
  Search,
  FileText,
  Table,
  Briefcase,
  Lightbulb,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { PortfolioProfile } from "@/types/profile";

interface SkillsProps {
  profile: PortfolioProfile;
}

const skillIcons: Record<string, LucideIcon> = {
  Laravel: Server,
  "Express.js": Server,
  Python: Code2,
  SQL: Database,
  MySQL: Database,
  "SQL / MySQL": Database,
  "REST API Design": Globe,
  Postman: Send,
  TensorFlow: Brain,
  "scikit-learn": Brain,
  CNN: Brain,
  "CNN / Deep Learning": Brain,
  "Deep Learning": Brain,
  "Data Analysis": Database,
  React: Atom,
  JavaScript: FileCode,
  "Tailwind CSS": Paintbrush,
  Figma: Paintbrush,
  Research: Search,
  "Information Gathering": Search,
  "Microsoft Excel": Table,
  "Google Sheets": Table,
  "Data Management": Database,
  Documentation: FileText,
  "Microsoft Office": FileText,
  "Google Workspace": FileText,
  "AI-Assisted Productivity": Lightbulb,
  "Problem Solving": RefreshCw,
  Communication: MessageSquare,
  Teamwork: Users,
  Adaptability: Handshake,
  "Attention to Detail": Search,
  "Project Coordination": Briefcase,
};

const Skills = ({ profile }: SkillsProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { skills } = profile;

  return (
    <section id="skills" className="py-16 sm:py-20 bg-section-bg/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-accent text-xs font-mono tracking-widest uppercase text-center mb-2">
            {skills.eyebrow}
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold mb-10 text-center">
            {skills.title}
          </h2>

          <div className="space-y-6 mb-8">
            {skills.categories.map((category, categoryIndex) => (
              <div key={category.label} className="text-center">
                <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-3">
                  {category.label}
                </p>

                <div className="flex flex-wrap gap-2 justify-center">
                  {category.skills.map((skill, skillIndex) => {
                    const Icon = skillIcons[skill] ?? Code2;

                    return (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          delay:
                            0.15 +
                            categoryIndex * 0.1 +
                            skillIndex * 0.03,
                          duration: 0.3,
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-card border border-border/50 rounded-lg text-sm font-medium text-foreground hover:border-primary/40 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-accent" />
                        {skill}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wider mb-3">
              Soft Skills
            </p>

            <div className="flex flex-wrap gap-2 justify-center">
              {skills.softSkills.map((skill, index) => {
                const Icon = skillIcons[skill] ?? Code2;

                return (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      delay: 0.5 + index * 0.04,
                      duration: 0.3,
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-lg text-sm font-medium text-muted-foreground"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {skill}
                  </motion.span>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;