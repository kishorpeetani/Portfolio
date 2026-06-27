import SectionHeader from "../components/shared/SectionHeader";
import Timeline from "../components/timeline/Timeline";
import certifications from "../data/certifications.json";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad border-t border-line">
      <div className="container">
        <SectionHeader eyebrow="Certifications" title="Validated Learning" align="center" />
        <Timeline items={certifications} />
      </div>
    </section>
  );
}
