export default function SectionHeader({ eyebrow, title, align = "left" }) {
  const centered = align === "center";

  return (
    <div
      className={`section-header ${
        centered ? "mx-auto max-w-4xl text-center" : "max-w-4xl"
      }`}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-4 text-balance">{title}</h2>
      <div className={`orange-rule mt-6 ${centered ? "mx-auto" : ""}`} />
    </div>
  );
}
