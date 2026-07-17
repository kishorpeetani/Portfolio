import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import contact from "../data/contact.json";
import SectionHeader from "../components/shared/SectionHeader";

const contactLinks = [
  ["Email", contact.email, `mailto:${contact.email}`],
  ["Phone", contact.phone],
  ["LinkedIn", contact.linkedin],
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(false);

  const validateField = (name, value) => {
    value = value.trim();

    switch (name) {
      case "name":
        if (!value) return "Please enter your name.";
        if (value.length < 3) return "Name must be at least 3 characters.";
        return "";

      case "email":
        if (!value) return "Please enter your email.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Please enter a valid email address.";
        return "";

      case "subject":
        if (!value) return "Please enter a subject.";
        return "";

      case "message":
        if (!value) return "Please enter your message.";
        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) {
      return;
    }

    if (formData.website.trim()) {
      toast.error("Something went wrong.",{
        id:"some-error",
      });
      return;
    }

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters.";
    } else if (formData.name.trim().length > 50) {
      newErrors.name = "Name cannot exceed 50 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    } else if (formData.subject.trim().length > 100) {
      newErrors.subject = "Subject cannot exceed 100 characters.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length > 1000) {
      newErrors.message = "Message cannot exceed 1000 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    

    const lastSent = Number(localStorage.getItem("lastContactTime")) || 0;

    if (Date.now() - lastSent < 60000) {
      const remaining = Math.ceil((60000 - (Date.now() - lastSent)) / 1000);

      toast.error(
        `Please wait ${remaining} seconds before sending another message.`,{
          id:"wait-error",
        }
      );

      return;
    }

    setLoading(true);
    
    try {
      const receivedAt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          received_at: receivedAt,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      localStorage.setItem("lastContactTime", Date.now());

      toast.success(
        "Thanks! Your message has been sent successfully. I'll get back to you soon."
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });

      setErrors({});
    } catch (err) {
      console.error(err);
      toast.error("Failed to send message.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="contact" className="section-pad border-t border-line">
      <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <SectionHeader
            eyebrow="Contact"
            title="Let's Build Something Meaningful Together"
          />
          {/* <p className="eyebrow">Contact</p>
          <h2 className="section-title mt-4 text-balance">
            Let's Build Something Meaningful Together
          </h2> */}
          {/* <div className="orange-rule mt-4" /> */}
          <p className="mt-6 max-w-xl text-xs leading-5 text-muted sm:text-sm sm:leading-6">
            I'm always interested in discussing technology, projects,
            collaborations, and opportunities.
          </p>

          <div className="mt-6 grid gap-4">
            {contactLinks.map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                className="panel group rounded-lg p-5 transition hover:border-accent"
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
          className="panel rounded-lg p-5 sm:p-8"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              autoComplete="off"
              tabIndex={-1}
              className="hidden"
            />
            <Field
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              error={errors.name}
              maxLength={50}
            />
            <Field
              label="Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              error={errors.email}
            />{" "}
          </div>
          <Field
            label="Subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="How can I help you?"
            className="mt-4"
            error={errors.subject}
            maxLength={100}
          />
          <Field
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Share your message details..."
            textarea
            className="mt-4"
            error={errors.message}
            maxLength={1000}
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-extrabold uppercase tracking-[0.08em] text-black transition duration-300 hover:-translate-y-0.5 hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  textarea = false,
  className = "",
  error,
  maxLength,
}) {
  const base = `mt-3 w-full rounded-lg border ${
    error ? "border-red-500" : "border-line"
  } bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-accent`;

  return (
    <label className={`block ${className}`}>
      <span className="text-xs font-black uppercase tracking-[0.16em] text-muted">
        {label}
      </span>

      {textarea ? (
        <textarea
          className={`${base} min-h-28 resize-none`}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
        />
      ) : (
        <input
          className={base}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
        />
      )}

      <div className="mt-2 flex items-center justify-between min-h-5">
        <p className="text-xs text-red-400">{error}</p>

        {maxLength && (
          <span
            className={`text-xs ${
              value.length > maxLength * 0.9 ? "text-yellow-400" : "text-muted"
            }`}
          >
            {value.length}/{maxLength}
          </span>
        )}
      </div>
    </label>
  );
}
