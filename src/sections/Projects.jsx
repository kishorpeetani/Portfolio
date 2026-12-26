import { motion } from "framer-motion";
import Button from "../components/ui/Button";
import SectionHeader from "../components/shared/SectionHeader";
import projects from "../data/projects.json";

function ProjectVisual({ project, featured }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-line bg-black ${
        featured
          ? "aspect-video lg:aspect-auto lg:min-h-72"
          : "h-44 sm:h-48"
      }`}
    >
      {/* Image Fallback */}
      <div className="absolute inset-4 rounded-md border border-line bg-surface sm:inset-5" />

      <div className="absolute left-4 right-4 top-8 h-3 rounded-full bg-white/10 sm:left-8 sm:right-8 sm:top-10" />

      <div className="absolute left-4 top-12 h-16 w-1/2 rounded-md border border-line bg-white/[0.04] sm:left-8 sm:top-16 sm:h-20" />

      <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 sm:bottom-8 sm:left-8 sm:right-8 sm:gap-3">
        <div className="h-12 rounded-md border border-line bg-white/[0.045] sm:h-16" />
        <div className="h-12 rounded-md border border-line bg-white/[0.03] sm:h-16" />
        <div className="h-12 rounded-md border border-line bg-accent/15 sm:h-16" />
      </div>

      {/* Project Screenshot */}
      {project.image && (
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          className="absolute inset-0 h-full w-full bg-black object-contain p-2"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, featured = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className={`panel rounded-2xl border transition-colors duration-300 ${
        featured
          ? "grid gap-6 border-accent/25 p-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:p-6"
          : "grid gap-5 border-line p-5 hover:border-accent/30 lg:row-span-4 lg:grid-rows-[subgrid]"
      }`}
    >
      {/* Project Image */}
      <ProjectVisual project={project} featured={featured} />

      {/* Project Content */}
      <div
        className={
          featured
            ? "flex flex-col justify-center"
            : "contents"
        }
      >
        <div>
          {/* Category */}
          <p
            className={`font-bold uppercase tracking-[0.12em] text-accent ${
              featured ? "text-sm" : "text-xs"
            }`}
          >
            {project.subtitle}
          </p>

          {/* Project Name */}
          <h3
            className={`mt-2 font-display font-black uppercase
              leading-tight tracking-[0.02em] text-white ${
                featured
                  ? "text-2xl lg:text-[28px]"
                  : "text-xl lg:text-[22px]"
              }`}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            className={`mt-3 text-muted ${
              featured
                ? "text-sm leading-6 lg:text-base lg:leading-[26px]"
                : "text-sm leading-6"
            }`}
          >
            {project.description}
          </p>
        </div>

        {/* Technology Stack */}
        <div
          className={`flex flex-wrap items-center gap-2 ${
            featured ? "mt-4" : ""
          }`}
        >
          {project.stack.map((item) => (
            <span
              key={item}
              className={`rounded-full border border-line
                bg-black/20 px-3 py-1 font-semibold text-white
                transition-colors duration-200 hover:border-accent/40 ${
                  featured ? "text-[13px]" : "text-xs"
                }`}
            >
              {item}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div
          className={`flex flex-wrap items-center gap-3 ${
            featured ? "mt-5" : ""
          }`}
        >
          <Button
            href={project.repo}
            icon="github"
            variant="secondary"
          >
            View Repo
          </Button>

          <Button href={project.live}>
            Live Demo
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="section-pad border-t border-line">
      <div className="container">

        {/* Section Heading */}
        <SectionHeader
          eyebrow="Projects"
          title="Selected Builds"
          align="center"
        />

        <div className="mt-10 space-y-5">

          {/* Featured Project */}
          {featured && (
            <ProjectCard project={featured} featured />
          )}

          {/* Other Projects */}
          <div className="grid gap-5 lg:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}