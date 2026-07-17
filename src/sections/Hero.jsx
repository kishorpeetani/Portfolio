import { motion } from "framer-motion";
import Button from "../components/ui/Button";
import contact from "../data/contact.json";
import profiles from "../data/profiles.json";
import { icons } from "../constants/icons";

const profileImage = "/profile/kishor.png";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-10">
      <div className="absolute inset-x-0 top-20 h-px bg-line" />
      <div className="container grid min-h-[calc(100vh-7rem)] items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide text-accent">
            Hello, I'm
          </p>
          <h1 className="display-title mt-5 text-balance">
            PEETANI
            <br />
            <span className="text-accent">KISHOR</span> KUMAR
          </h1>
          {/* <div className="orange-rule mt-5" /> */}
          <p className="mt-6 max-w-2xl text-lg font-bold leading-7 text-white sm:text-xl lg:text-2xl">
            Full Stack Developer
            <span className="mt-1 block text-base font-semibold sm:text-lg lg:text-xl">
              MERN Stack | Java | DSA
            </span>
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg lg:text-xl">
            Building scalable web applications and solving real-world problems
            through code.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="#projects">View Projects</Button>
            <Button href={contact.resume} variant="secondary">
              Resume
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            {profiles.map((profile) => {
              const Icon = icons[profile.icon];

              return (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm font-medium text-muted transition-all duration-300 hover:text-accent"
                >
                  <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  <span>{profile.label}</span>
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="mx-auto w-full max-w-[460px]"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface shadow-orange">
            <div className="absolute inset-5 rounded-lg border border-line bg-gradient-to-b from-white/[0.06] to-transparent" />
            <div className="absolute inset-x-10 bottom-0 h-[78%] rounded-t-[9rem] border border-line bg-[#111]" />
            <div className="absolute left-1/2 top-[22%] h-28 w-28 -translate-x-1/2 rounded-full border border-line bg-[#171717]" />
            <img
              src={profileImage}
              alt="Kishor Kumar"
              className="absolute inset-0 h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
