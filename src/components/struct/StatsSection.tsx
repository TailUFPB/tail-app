import Section from "@/components/comp/Section";
import StatCard from "@/components/struct/StatCard";
import STATS from "@/data/stats.json";

export default function StatsSection() {
  return (
    <Section
      secStyle="bg-bg"
      contStyle="flex flex-col p-8 pt-12 pb-12 w-full justify-center items-center gap-8"
    >
      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.achievements.map((achievement, index) => (
            <StatCard
              key={index}
              title={achievement.title}
              variant="achievement"
            />
          ))}
        </div>
      </div>

      <div className="w-full max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.metrics.map((metric, index) => (
            <StatCard
              key={index}
              value={metric.value}
              label={metric.label}
              variant="metric"
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
