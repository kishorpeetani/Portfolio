export default function SectionHeader({
  eyebrow,
  title,
  align = "left",
}) {
  return (
    <div
      className={`section-header max-w-4xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      <p className="eyebrow">{eyebrow}</p>

      <h2
        className="mt-2 text-balance font-display
          text-lg font-bold uppercase leading-snug
          tracking-[0.02em] text-white
          sm:text-xl lg:text-[22px]"
      >
        {title}
      </h2>
    </div>
  );
}