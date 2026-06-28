import { motion } from "framer-motion";
import SectionHeader from "../components/shared/SectionHeader";
import { icons, skillIconColors, skillIcons } from "../constants/icons";
import skills from "../data/skills.json";

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-t border-line">
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="Technical Skills"
          align="center"
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-6">
          {skills.map((group, index) => {
            const Icon = icons[group.icon] || icons.code;
            const span = group.featured
              ? "lg:col-span-3"
              : group.wide
              ? "lg:col-span-4"
              : "lg:col-span-3";

            return (
              <motion.article
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                className={`panel rounded-2xl p-6 ${span}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-black uppercase leading-tight tracking-[0.04em]">
                    {group.title}
                  </h3>
                  <Icon className="h-7 w-7 shrink-0 text-accent" />
                </div>
                <div className="my-6 h-px bg-line" />
                <div className="flex flex-wrap gap-3">
                  {group.items.map((item) => {
                    const label = typeof item === "string" ? item : item.label;
                    const iconKey = typeof item === "string" ? "" : item.icon;
                    const SkillIcon = skillIcons[iconKey] || icons.code;

                    return (
                      <span
                        key={label}
                        className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-full border border-line bg-black/20 px-4 py-2 text-sm font-semibold text-white"
                      >
                        <SkillIcon
                          className={`h-4 w-4 shrink-0 ${
                            skillIconColors[iconKey] || "text-accent"
                          }`}
                        />
                        <span className="break-words leading-tight">{label}</span>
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
