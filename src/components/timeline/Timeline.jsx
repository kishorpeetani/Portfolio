import { motion } from "framer-motion";

export default function Timeline({ items, type = "default" }) {
  return (
    <div className="relative mt-14">
      <div className="absolute bottom-0 left-4 top-0 w-px bg-accent/70 sm:left-1/2" />
      <div className="space-y-8">
        {items.map((item, index) => {
          const alternate = index % 2 === 1;

          return (
            <motion.article
              key={`${item.title || item.degree}-${index}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className={`relative pl-12 sm:grid sm:grid-cols-2 sm:gap-12 sm:pl-0 ${alternate ? "" : ""}`}
            >
              <span className="absolute left-[0.65rem] top-7 h-3 w-3 rounded-full bg-accent sm:left-1/2 sm:-translate-x-1/2" />
              <div className={alternate ? "sm:col-start-2" : "sm:col-start-1"}>
                <div className="panel rounded-2xl p-6">
                  <p className="eyebrow">{type === "education" ? item.period : item.issuer}</p>
                  <h3 className="mt-3 font-display text-2xl font-black uppercase leading-tight tracking-[0.04em]">
                    {type === "education" ? item.degree : item.title}
                  </h3>
                  <p className="mt-3 text-muted">{type === "education" ? item.school : "Certification"}</p>
                  {type === "education" ? <p className="mt-2 font-semibold text-white">{item.score}</p> : null}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
