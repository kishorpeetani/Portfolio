import { motion } from "framer-motion";

export default function Timeline({ items, type = "default" }) {
  const education = type === "education";

  return (
    <ol
      className="mx-auto mt-8 max-w-[960px]
        space-y-4 lg:mt-10 lg:space-y-5"
    >
      {items.map((item, index) => (
        <li
          key={`${item.degree || item.title}-${index}`}
          className="group relative pl-6 sm:pl-9"
        >
          {/* Timeline Line */}
          <span
            aria-hidden="true"
            className="absolute -inset-y-3 left-[5px]
              w-px bg-accent/40
              group-first:top-1/2 group-last:bottom-1/2"
          />

          {/* Timeline Dot */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-1/2
              h-[11px] w-[11px] -translate-y-1/2
              rounded-full bg-accent"
          />

          {/* Education Card */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.06,
            }}
            className="panel grid items-center gap-3
              rounded-2xl border border-line p-5
              md:grid-cols-[9rem_minmax(0,1fr)_auto]
              md:gap-5 lg:p-6"
          >
            {/* Academic Year */}
            <p
              className="text-[13px] font-bold uppercase
                tracking-wider text-accent"
            >
              {education ? item.period : item.issuer}
            </p>

            {/* Qualification */}
            <div>
              <h3
                className="font-display text-lg font-bold
                  leading-snug text-white lg:text-xl"
              >
                {education ? item.degree : item.title}
              </h3>

              {education && item.school && (
                <p className="mt-1 text-sm leading-6 text-muted">
                  {item.school}
                </p>
              )}
            </div>

            {/* Academic Score */}
            {education &&
              item.score != null &&
              item.score !== "" && (
                <span
                  className="justify-self-start rounded-full
                    border border-accent/20 bg-accent/10
                    px-3 py-1 text-sm font-semibold text-accent"
                >
                  {item.score}
                </span>
              )}
          </motion.article>
        </li>
      ))}
    </ol>
  );
}