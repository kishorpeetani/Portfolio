import { motion } from "framer-motion";

const identity = [
  ["B.Tech CSE", "Computer Science foundation"],
  ["MERN Stack Developer", "Frontend to backend delivery"],
  ["150+ DSA Problems Solved", "Consistent algorithmic practice"],
  ["Builder Mindset", "Practical, product-focused execution"]
];

export default function About() {
  return (
    <section id="about" className="section-pad border-t border-line">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">About</p>
          <h2 className="section-title mt-4 ">
            Building products, solving problems, and continuously learning.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <p className="max-w-2xl text-xs leading-5 text-muted sm:text-sm sm:leading-6">
            Aspiring Full Stack Developer skilled in MERN stack and Data Structures & Algorithms,
            with strong problem-solving abilities. Passionate about building scalable web
            applications and solving real-world problems. Experienced in developing responsive
            applications and continuously improving algorithmic thinking through consistent coding
            practice.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {identity.map(([title, text], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="panel rounded-2xl p-6"
              >
                <p className="text-sm font-black uppercase tracking-[0.14em] text-accent">{title}</p>
                <p className="mt-4 leading-7 text-muted">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
