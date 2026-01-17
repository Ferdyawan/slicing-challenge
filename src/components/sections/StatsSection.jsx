import StatItem from "../ui/StatItem";

function StatsSection() {
  return (
    <section className="stats">
      <div className="container stats__grid">
        <StatItem number="3" label="Page sections" />
        <StatItem number="12" label="Reusable components" />
        <StatItem number="1" label="CSS file" />
        <StatItem number="0" label="Dependencies" />
      </div>
    </section>
  );
}

export default StatsSection;
