import { motion, useReducedMotion } from "framer-motion";
import Button from "../components/ui/Button";
import contact from "../data/contact.json";
import profiles from "../data/profiles.json";
import { icons } from "../constants/icons";

const profileImage = "/profile/kishor.png";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden pt-10 lg:pt-20"
    >
      <div
        className="container grid min-h-[calc(100vh-7rem)]
          items-center gap-10 py-12
          lg:min-h-[calc(100svh-5rem)]
          lg:grid-cols-[1.05fr_0.95fr]"
      >
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
          className="max-w-3xl"
        >
          {/* Greeting */}
          <p
            className="text-lg font-bold tracking-wide
              text-accent sm:text-xl md:text-2xl"
          >
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="display-title mt-5 text-balance">
            <span className="text-[0.7em]">
              PEETANI
            </span>
            <br />
            <span className="text-accent">KISHOR</span> KUMAR
          </h1>

          {/* Designation */}
          <p
            className="mt-6 max-w-2xl text-lg font-bold
              leading-7 text-white sm:text-xl lg:text-2xl"
          >
            Full Stack Developer

            <span
              className="mt-1 block text-base font-semibold
                sm:text-lg lg:text-xl"
            >
              MERN Stack | Java | DSA
            </span>
          </p>

          {/* Introduction */}
          <p
            className="mt-5 max-w-xl text-base leading-7
              text-muted sm:text-lg lg:text-xl"
          >
            Building scalable web applications and solving
            real-world problems through code.
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="#projects">
              View Projects
            </Button>

            <Button href={contact.resume} variant="secondary">
              Resume
            </Button>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-4">
            {profiles.map((profile) => {
              const Icon = icons[profile.icon];

              return (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={profile.label}
                  title={profile.label}
                  className="grid h-11 w-11 place-items-center
                    rounded-full border border-line
                    bg-white/[0.02] text-muted
                    transition-all duration-300
                    hover:border-accent hover:bg-accent/10
                    hover:text-accent
                    focus-visible:outline-accent
                    motion-safe:hover:-translate-y-1"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-[22px] w-[22px]"
                  />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT PROFILE IMAGE */}
        <motion.div
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 0.96,
          }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.75,
            delay: reduceMotion ? 0 : 0.15,
          }}
          className="relative isolate mx-auto
            w-[85%] max-w-[320px]
            lg:w-full lg:max-w-[420px]"
        >
          {/* Breathing Background Glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.75, scale: 1 }}
            animate={
              reduceMotion
                ? { opacity: 0.85, scale: 1 }
                : {
                    opacity: [0.5, 0.7, 0.5],
                    scale: [1, 1.06, 1],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="pointer-events-none absolute
              -inset-[25%] -z-10 rounded-full"
            style={{
              background: `radial-gradient(
                circle closest-side,
                rgba(255, 107, 0, 0.65) 0%,
                rgba(255, 107, 0, 0.50) 50%,
                rgba(255, 107, 0, 0.38) 65%,
                rgba(255, 107, 0, 0.18) 78%,
                rgba(255, 107, 0, 0.06) 90%,
                transparent 100%
              )`,
            }}
          />

          {/* Concentrated Inner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3
              -z-10 rounded-full"
            style={{
              boxShadow: `
                0 0 30px rgba(255, 107, 0, 0.25),
                0 0 60px rgba(255, 107, 0, 0.18),
                0 0 100px rgba(255, 107, 0, 0.10)
              `,
            }}
          />

          {/* Static Outer Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0
              rounded-full border border-accent/20"
          />

          {/* Rotating Orbital Light */}
          <motion.div
            aria-hidden="true"
            initial={{ rotate: 0 }}
            animate={{
              rotate: reduceMotion ? 0 : 360,
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 14,
                    repeat: Infinity,
                    ease: "linear",
                  }
            }
            className="pointer-events-none absolute inset-0
              z-10 rounded-full"
          >
            {/* Fading Light Trail */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(
                  from 0deg,
                  transparent 0deg,
                  transparent 270deg,
                  rgba(255, 107, 0, 0.05) 290deg,
                  rgba(255, 107, 0, 0.35) 325deg,
                  rgba(255, 135, 35, 0.85) 350deg,
                  #ffb366 360deg
                )`,
                maskImage: `radial-gradient(
                  closest-side,
                  transparent calc(100% - 2px),
                  black calc(100% - 1px)
                )`,
                WebkitMaskImage: `radial-gradient(
                  closest-side,
                  transparent calc(100% - 2px),
                  black calc(100% - 1px)
                )`,
              }}
            />

            {/* Moving Light Point */}
            <span
              className="absolute left-1/2 top-[1px]
                h-[6px] w-[6px]
                -translate-x-1/2 -translate-y-1/2
                rounded-full bg-orange-200"
              style={{
                boxShadow: `
                  0 0 6px #ff8c00,
                  0 0 12px #ff6b00,
                  0 0 24px #ff6b00,
                  0 0 40px rgba(255,107,0,0.5)
                `,
              }}
            />
          </motion.div>

          {/* Space Between Ring and Portrait */}
          <div className="relative p-2.5">

            {/* Orange Circular Background */}
            <div
              className="relative aspect-square overflow-hidden
                rounded-full bg-gradient-to-br
                from-[#ffab36] via-accent to-[#e95400]"
            >
              {/* Profile Photo */}
              <img
                src={profileImage}
                alt="Peetani Kishor Kumar"
                fetchPriority="high"
                className="absolute left-1/2 top-0
                  h-auto w-[88%] -translate-x-1/2"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}