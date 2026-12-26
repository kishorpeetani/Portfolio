import { motion } from "framer-motion";
import SectionHeader from "../components/shared/SectionHeader";
import { icons, skillIconColors, skillIcons } from "../constants/icons";
import skills from "../data/skills.json";

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-line">
      <div className="container">

        {/* Section Header */}
        <SectionHeader
          eyebrow="Skills"
          title="Technologies & Tools I Work With"
          align="center"
        />

        {/* Skills Grid */}
        <div
          className="mx-auto mt-10 flex max-w-[1200px]
            flex-wrap justify-center gap-4"
        >
          {skills.map((group, index) => {
            const Icon = icons[group.icon] || icons.code;

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                }}
                className="panel group w-full rounded-2xl
                  border border-line p-5
                  transition-colors duration-300
                  hover:border-accent/40
                  sm:w-[calc(50%_-_0.5rem)]
                  lg:w-[calc((100%_-_2rem)/3)]"
                whileHover={{ y: -4 }}
              >
                {/* Category Heading */}
                <div className="mb-5 flex items-center gap-3">
                  <Icon
                    className="h-[22px] w-[22px] shrink-0
                      text-accent"
                  />

                  <h3
                    className="font-display text-lg
                      font-bold leading-tight text-white"
                  >
                    {group.title}
                  </h3>
                </div>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const label =
                      typeof item === "string" ? item : item.label;

                    const iconKey =
                      typeof item === "string" ? "" : item.icon;

                    const SkillIcon =
                      skillIcons[iconKey] || icons.code;

                    return (
                      <span
                        key={label}
                        className="inline-flex max-w-full items-center
                          gap-2 rounded-full border border-line
                          bg-black/20 px-3 py-2
                          text-sm font-medium text-white
                          transition-colors duration-200
                          hover:border-white/20
                          hover:bg-white/[0.04]"
                      >
                        <SkillIcon
                          className={`h-[18px] w-[18px] shrink-0 ${
                            skillIconColors[iconKey] || "text-accent"
                          }`}
                        />

                        <span className="break-words leading-tight">
                          {label}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}