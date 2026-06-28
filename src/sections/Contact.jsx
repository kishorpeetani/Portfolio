import { motion } from "framer-motion";
import Button from "../components/ui/Button";
import contact from "../data/contact.json";

const contactLinks = [
  ["Email", contact.email, `mailto:${contact.email}`],
  ["Phone",  contact.phone],
  ["LinkedIn", contact.linkedin],
];

export default function Contact() {
  return (
    <section id="contact" className="section-pad border-t border-line">
      <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="eyebrow">Contact</p>
          <h2 className="section-title mt-4 text-balance">
            Let's Build Something Meaningful Together
          </h2>
          <div className="orange-rule mt-4" />
          <p className="mt-6 max-w-xl text-xs leading-5 text-muted sm:text-sm sm:leading-6">
            I'm always interested in discussing technology, projects,
            collaborations, and opportunities.
          </p>

          <div className="mt-6 grid gap-4">
            {contactLinks.map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                className="panel group rounded-2xl p-5 transition hover:border-accent"
              >
                <p className="text-xs font-black uppercase tracking-[0.16em] text-accent">
                  {label}
                </p>
                <p className="mt-2 break-words font-semibold text-white transition group-hover:text-accent">
                  {value}
                </p>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="panel rounded-[1.75rem] p-5 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" placeholder="Your name" />
            <Field label="Email" type="email" placeholder="you@example.com" />
          </div>
          <Field
            label="Subject"
            placeholder="How can I help you?"
            className="mt-4"
          />
          <Field
            label="Message"
            placeholder="Share your message details..."
            textarea
            className="mt-4"
          />
          <Button className="mt-5 w-full" href="#">
            Send Message
          </Button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  textarea = false,
  className = "",
}) {
  const base =
    "mt-3 w-full rounded-2xl border border-line bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-accent";

  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-black uppercase tracking-[0.16em] text-muted">
        {label}
      </span>
      {textarea ? (
        <textarea
          className={`${base} min-h-28 resize-none`}
          placeholder={placeholder}
        />
      ) : (
        <input className={base} type={type} placeholder={placeholder} />
      )}
    </label>
  );
}
