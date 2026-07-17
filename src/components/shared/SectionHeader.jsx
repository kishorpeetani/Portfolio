export default function SectionHeader({ eyebrow, title, align = "left" }) {
  const centered = align === "center";

  return (
    <div
      className={`section-header ${
        centered ? "mx-auto max-w-4xl text-center" : "max-w-4xl"
      }`}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h5 className="section-title text-balance">{title}</h5>
      {/* <div className={`orange-rule mt-2 ${centered ? "mx-auto" : ""}`} /> */}
    </div>
  );
}
