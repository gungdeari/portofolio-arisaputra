
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Layers, Database, Brain, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { PortfolioProfile } from "@/types/profile";

interface AboutProps {
  profile: PortfolioProfile;
}

const pillarIcons: Record<string, LucideIcon> = {
  layers: Layers,
  database: Database,
  brain: Brain,
  users: Users,
};

const About = ({ profile }: AboutProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { about } = profile;

  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-accent text-xs font-mono tracking-widest uppercase text-center mb-2">
            {about.eyebrow}
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold mb-10 text-center">
            {about.title}
          </h2>

          <div className="space-y-4 text-sm sm:text-base text-foreground/80 leading-relaxed text-center mb-10">
            {about.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + index * 0.1, duration: 0.5 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {about.pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.icon];

              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.25 + index * 0.08,
                    duration: 0.4,
                  }}
                  className="bg-card rounded-xl p-5 border border-border/50 text-center hover:border-primary/40 transition-colors"
                >
                  <Icon className="w-7 h-7 text-accent mx-auto mb-3" />

                  <h3 className="font-semibold text-sm mb-1">
                    {pillar.title}
                  </h3>

                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;