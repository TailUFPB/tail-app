"use client";

import Section from "@/components/comp/Section";
import StatCard from "@/components/struct/StatCard";
import STATS from "@/data/stats.json";
import { useLanguage } from "@/providers/LanguageProvider";

export default function StatsSection() {
  const { t, lang } = useLanguage();
  const updateData = (STATS as { updateData?: string }).updateData;
  const updateDate = updateData ? new Date(updateData) : null;
  const formattedUpdateData =
    updateDate && !Number.isNaN(updateDate.getTime())
      ? new Intl.DateTimeFormat(lang, { dateStyle: "long" }).format(updateDate)
      : null;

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
              title={t.stats.achievements[index] ?? achievement.title}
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
              label={t.stats.metrics[index] ?? metric.label}
              variant="metric"
            />
          ))}
        </div>
      </div>

      {formattedUpdateData && (
        <p className="text-sm text-muted-foreground">
          {t.stats.lastUpdated}: {formattedUpdateData}
        </p>
      )}
    </Section>
  );
}
