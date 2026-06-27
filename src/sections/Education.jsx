import SectionHeader from "../components/shared/SectionHeader";
import Timeline from "../components/timeline/Timeline";
import education from "../data/education.json";

export default function Education() {
  return (
    <section id="education" className="section-pad border-t border-line">
      <div className="container">
        <SectionHeader eyebrow="Education" title="Academic Path" />
        <Timeline items={education} type="education" />
      </div>
    </section>
  );
}
