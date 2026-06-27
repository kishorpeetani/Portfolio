import { icons } from "../../constants/icons";

export default function Button({ children, href, variant = "primary", className = "" }) {
  const classes =
    variant === "primary"
      ? "bg-accent text-black hover:bg-white"
      : "border border-line bg-white/[0.03] text-white hover:border-accent hover:text-accent";

  const content = (
    <>
      <span>{children}</span>
      <icons.external className="h-4 w-4" aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold uppercase tracking-[0.08em] transition duration-300 hover:-translate-y-0.5 ${classes} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold uppercase tracking-[0.08em] transition duration-300 hover:-translate-y-0.5 ${classes} ${className}`}
    >
      {content}
    </button>
  );
}
