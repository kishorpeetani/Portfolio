import { icons } from "../../constants/icons";

export default function Button({
  children,
  href,
  icon = "external",
  variant = "primary",
  className = "",
}) {
  const classes =
    variant === "primary"
      ? "bg-accent text-black hover:bg-white"
      : "border border-line bg-white/[0.03] text-white hover:border-accent hover:text-accent";

  const isExternal =
    href &&
    !href.startsWith("#") &&
    !href.startsWith("/") &&
    !href.startsWith("mailto:") &&
    !href.startsWith("tel:");
  const normalizedHref =
    isExternal && !href.startsWith("http") ? `https://${href}` : href;
  const target = isExternal ? "_blank" : undefined;
  const rel = isExternal ? "noreferrer noopener" : undefined;
  const Icon = icons[icon] || icons.external;

  const content = (
    <>
      <span>{children}</span>
      <Icon className="h-4 w-4" aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <a
        href={normalizedHref}
        target={target}
        rel={rel}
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
