import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
import contact from "../data/contact.json";

const contactLinks = [
  ["Email", contact.email, `mailto:${contact.email}`],
  ["Phone", contact.phone, `tel:${contact.phone}`],
  ["LinkedIn", contact.linkedin, contact.linkedin],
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

  // Field Validation
  const validateField = (name, value) => {
    value = value.trim();

    switch (name) {
      case "name":
        if (!value) return "Please enter your name.";
        if (value.length < 3)
          return "Name must be at least 3 characters.";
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

  // Handle Input Changes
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

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    // Honeypot Protection
    if (formData.website.trim()) {
      toast.error("Something went wrong.", {
        id: "some-error",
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

    // Submission Cooldown
    const lastSent =
      Number(localStorage.getItem("lastContactTime")) || 0;

    if (Date.now() - lastSent < 60000) {
      const remaining = Math.ceil(
        (60000 - (Date.now() - lastSent)) / 1000
      );

      toast.error(
        `Please wait ${remaining} seconds before sending another message.`,
        {
          id: "wait-error",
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
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-line py-12 lg:py-[72px]"
    >
      <div
        className="container grid gap-x-10 gap-y-8
          lg:grid-cols-[0.85fr_1.15fr]
          lg:items-start lg:gap-y-10"
      >
        {/* Centered Section Heading */}
        <div className="section-header mx-auto w-full text-center lg:col-span-2">
          <h2 id="contact-heading" className="eyebrow">
            Contact
          </h2>
        </div>

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="min-w-0"
        >
          {/* Title */}
          <h3
            className="max-w-xl text-balance font-display
              text-2xl font-black uppercase leading-snug
              text-white lg:text-[26px]"
          >
            Let's Build Something Meaningful Together
          </h3>

          {/* Description */}
          <p
            className="mt-4 max-w-xl text-[15px]
              leading-6 text-muted sm:text-base sm:leading-7"
          >
            I'm always interested in discussing technology, projects,
            collaborations, and opportunities.
          </p>

          {/* Contact Cards */}
          <div className="mt-6 grid gap-3">
            {contactLinks.map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                className="panel group min-w-0 rounded-lg p-4
                  transition hover:border-accent
                  focus-visible:outline-accent sm:px-5"
              >
                <p
                  className="text-xs font-black uppercase
                    tracking-[0.16em] text-accent"
                >
                  {label}
                </p>

                <p
                  className="mt-1.5 text-[15px] font-semibold
                    leading-6 text-white [overflow-wrap:anywhere]
                    transition group-hover:text-accent"
                >
                  {value}
                </p>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="panel min-w-0 rounded-lg p-5 sm:p-6"
          noValidate
          onSubmit={handleSubmit}
        >
          {/* Name and Email */}
          <div className="grid gap-4 sm:grid-cols-2">

            {/* Hidden Honeypot */}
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
            />
          </div>

          {/* Subject */}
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

          {/* Message */}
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

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 inline-flex min-h-12 w-full
              items-center justify-center rounded-full
              bg-accent px-6 py-3 text-sm font-extrabold
              uppercase tracking-[0.08em] text-black
              transition duration-300
              hover:-translate-y-0.5 hover:bg-white
              disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

// Reusable Input Field Component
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
  const inputId = `contact-${name}`;
  const Control = textarea ? "textarea" : "input";

  return (
    <div className={`min-w-0 ${className}`}>

      {/* Field Label */}
      <label
        htmlFor={inputId}
        className="block text-xs font-bold uppercase
          tracking-[0.12em] text-muted"
      >
        {label}
      </label>

      {/* Input or Textarea */}
      <Control
        id={inputId}
        type={textarea ? undefined : type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`mt-2 block w-full rounded-lg border
          bg-black/30 px-4 text-base text-white
          outline-none transition placeholder:text-white/50
          focus:border-accent ${
            error ? "border-red-500" : "border-line"
          } ${
            textarea
              ? "min-h-[120px] resize-none py-3"
              : "h-[46px]"
          }`}
        rows={textarea ? 3 : undefined}
      />

      {/* Validation Errors and Character Counter */}
      {(error || maxLength) && (
        <div className="mt-1.5 flex items-start gap-2 text-xs">

          {error && (
            <p
              id={`${inputId}-error`}
              role="alert"
              className="text-red-400"
            >
              {error}
            </p>
          )}

          {maxLength && (
            <span
              className={`ml-auto shrink-0 ${
                value.length > maxLength * 0.9
                  ? "text-yellow-400"
                  : "text-muted"
              }`}
            >
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  );
}