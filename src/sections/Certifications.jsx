import { motion } from "framer-motion";
import SectionHeader from "../components/shared/SectionHeader";
import certifications from "../data/certifications.json";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-line py-12 lg:py-[72px]"
    >
      <div className="container">
        <SectionHeader
          eyebrow="Certifications"
          title="Validated Learning"
          align="center"
        />

        <div
          className="mx-auto mt-8 flex max-w-[1200px]
            flex-wrap justify-center gap-4
            lg:mt-10 lg:gap-5"
        >
          {certifications.map(
            ({ title, issuer, date, url, link }, index) => {
              const href = url || link;

              return (
                <motion.article
                  key={`${issuer}-${title}-${index}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: (index % 3) * 0.06,
                  }}
                  className="panel flex w-full flex-col
                    rounded-2xl border border-line p-5
                    sm:w-[calc(50%_-_0.5rem)]
                    lg:w-[calc((100%_-_2.5rem)/3)]
                    lg:p-6"
                >
                  {/* Issuing Organization */}
                  <div className="flex items-center gap-3 text-accent">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                      className="h-6 w-6 shrink-0"
                    >
                      <circle cx="12" cy="8" r="6" />
                      <path d="M8 12.5 6 22l6-3 6 3-2-9.5" />
                    </svg>

                    <p className="text-xs font-bold uppercase tracking-wider">
                      {issuer}
                    </p>
                  </div>

                  {/* Certificate Name */}
                  <h3
                    className="mt-3 font-display text-lg
                      font-bold leading-snug text-white"
                  >
                    {title}
                  </h3>

                  {/* Certificate Details */}
                  {(date || href) && (
                    <div
                      className="mt-auto flex flex-wrap items-center
                        justify-between gap-2 pt-4 text-sm"
                    >
                      {date && (
                        <span className="text-muted">
                          {date}
                        </span>
                      )}

                      {href && (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View certificate for ${title} from ${issuer}`}
                          className="font-semibold text-accent
                            hover:underline focus-visible:outline-accent"
                        >
                          View Certificate ↗
                        </a>
                      )}
                    </div>
                  )}
                </motion.article>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}