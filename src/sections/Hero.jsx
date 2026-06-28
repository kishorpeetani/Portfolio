import { motion } from "framer-motion";
import Button from "../components/ui/Button";
import contact from "../data/contact.json";
import profiles from "../data/profiles.json";

const profileImage = "/profile/kishor.png";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20">
      <div className="absolute inset-x-0 top-20 h-px bg-line" />
      <div className="container grid min-h-[calc(100vh-7rem)] items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-sm sm:text-base md:text-lg font-black uppercase tracking-[0.12em] text-accent">
            Hi, I'm
          </p>
          <h1 className="display-title mt-5 text-balance">
            Kishor
            <br />
            Kumar
          </h1>
          <div className="orange-rule mt-5" />
          <p className="mt-6 max-w-2xl text-xs font-semibold leading-5 text-white sm:text-sm sm:leading-6">
            Full Stack Developer
            <span className="block text-muted">MERN Stack | Java | DSA</span>
          </p>
          <p className="mt-4 max-w-xl text-xs leading-5 text-muted sm:text-sm sm:leading-6">
            Building scalable web applications and solving real-world problems
            through code.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="#projects">View Projects</Button>
            <Button href={contact.resume} variant="secondary">
              Download Resume
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {profiles.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-sm font-bold uppercase tracking-[0.12em] text-muted transition hover:text-accent"
              >
                {profile.label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="mx-auto w-full max-w-[460px]"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface shadow-orange">
            <div className="absolute inset-5 rounded-[1.5rem] border border-line bg-gradient-to-b from-white/[0.06] to-transparent" />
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
            {/* <div className="absolute inset-x-8 bottom-8 rounded-2xl border border-line bg-black/40 p-5 backdrop-blur">
              <p className="eyebrow">Portfolio</p>
              <p className="mt-2 text-lg font-black uppercase tracking-[0.08em]">
                Software Engineer
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Drop a profile image here later without changing the layout.
              </p>
            </div> */}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
