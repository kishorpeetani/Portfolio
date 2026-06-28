import { motion } from "framer-motion";
import Button from "../components/ui/Button";
import SectionHeader from "../components/shared/SectionHeader";
import projects from "../data/projects.json";

function ProjectVisual({ project, featured }) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-line bg-black ${
        featured ? "min-h-72" : "min-h-52"
      }`}
    >
      <div className="absolute inset-4 rounded-md border border-line bg-surface sm:inset-5" />
      <div className="absolute left-4 right-4 sm:left-8 sm:right-8 top-8 sm:top-10 h-3 rounded-full bg-white/10" />
      <div className="absolute left-4 sm:left-8 top-12 sm:top-16 h-16 sm:h-20 w-1/2 rounded-md border border-line bg-white/[0.04]" />
      <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="h-12 rounded-md border border-line bg-white/[0.045] sm:h-16" />
        <div className="h-12 rounded-md border border-line bg-white/[0.03] sm:h-16" />
        <div className="h-12 rounded-md border border-line bg-accent/15 sm:h-16" />
      </div>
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
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className={`panel rounded-lg p-4 ${
        featured ? "lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:p-6" : ""
      }`}
    >
      <ProjectVisual project={project} featured={featured} />
      <div
        className={
          featured ? "flex flex-col justify-center p-2 pt-7 lg:p-0" : "p-2 pt-6"
        }
      >
        <p className="eyebrow">{project.subtitle}</p>
        <h3 className="mt-3 font-display text-xl sm:text-2xl font-black uppercase leading-tight tracking-[0.03em] text-white">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-muted">
          {project.description}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-line px-3 py-1 text-[0.7rem] font-bold text-white"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={project.repo} icon="github" variant="secondary">
            View Repo
          </Button>
          <Button href={project.live}>Live Demo</Button>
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
        <SectionHeader eyebrow="Projects" title="Selected Builds" />
        <div className="mt-12 sm:mt-16 space-y-5">
          <ProjectCard project={featured} featured />
          <div className="grid gap-5 lg:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
