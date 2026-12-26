import { motion } from "framer-motion";
import SectionHeader from "../components/shared/SectionHeader";

const identity = [
  ["B.Tech CSE", "Computer Science foundation"],
  ["MERN Stack Developer", "Frontend to backend delivery"],
  ["500+ DSA Problems Solved", "Consistent algorithmic practice"],
  ["Builder Mindset", "Practical, product-focused execution"],
];

export default function About() {
  return (
    <section id="about" className="section-pad border-t border-line">
      <div className="container">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto grid max-w-3xl justify-items-center text-center"
        >
          <SectionHeader
            eyebrow="About"
            title="Building products, solving problems, and continuously learning."
          />
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-3xl text-center"
        >
          <p className="text-sm leading-6 text-muted sm:text-base sm:leading-7">
            Aspiring Full Stack Developer skilled in MERN stack and Data
            Structures & Algorithms, with strong problem-solving abilities.
            Passionate about building scalable web applications and solving
            real-world problems. Experienced in developing responsive
            applications and continuously improving algorithmic thinking through
            consistent coding practice.
          </p>
        </motion.div>

        {/* Identity Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {identity.map(([title, text], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="panel flex flex-col items-center justify-center rounded-2xl p-6 text-center"
            >
              <p className="text-md font-black uppercase tracking-[0.12em] text-accent">
                {title}
              </p>

              <p className="mt-3 text-sm leading-6 text-muted">
                {text}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}