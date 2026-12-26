import SectionHeader from "../components/shared/SectionHeader";
import Timeline from "../components/timeline/Timeline";
import education from "../data/education.json";

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-line py-12 lg:py-[72px]"
    >
      <div className="container">
        <SectionHeader
          eyebrow="Education"
          title="Academic Journey"
          align="center"
        />

        <Timeline items={education} type="education" />
      </div>
    </section>
  );
}