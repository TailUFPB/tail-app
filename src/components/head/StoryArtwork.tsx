"use client";
import { useT } from "@/providers/LanguageProvider";
import { categoryLabel } from "@/common/i18n/labels";

export function StoryArtwork({
  category,
  large = false,
}: {
  category: string;
  large?: boolean;
}) {
  const t = useT();
  return (
    <div
      className={`head-art head-art-${category.toLowerCase()} ${large ? "head-art-large" : ""}`}
      aria-hidden="true"
    >
      <span className="head-art-label">
        TAIL / {categoryLabel(t, category).toUpperCase()}
      </span>
      {category === "Research" ? (
        <svg viewBox="0 0 600 340" fill="none">
          <path className="head-art-axis" d="M40 170H560M300 35V305" />
          {[0, 1, 2, 3].map((n) => (
            <path
              key={n}
              className="head-wave"
              opacity={1 - n * 0.2}
              d={Array.from({ length: 240 }, (_, i) => {
                const x = (i / 239) * 520 + 40;
                const envelope = Math.sin((i / 239) * Math.PI) ** 2;
                return `${i ? "L" : "M"}${x.toFixed(1)},${(170 + Math.sin(i * 0.19 + n * 0.6) * envelope * (100 - n * 13)).toFixed(1)}`;
              }).join(" ")}
            />
          ))}
        </svg>
      ) : category === "Projects" ? (
        <div className="head-art-orbits">
          <i />
          <i />
          <i />
          <b>t.</b>
        </div>
      ) : category === "Classes" ? (
        <div className="head-art-equation">
          {t.blog.artwork.learn}
          <span>{t.blog.artwork.byDoing}</span>
        </div>
      ) : (
        <div className="head-art-equation">
          {t.blog.artwork.better}
          <span>{t.blog.artwork.together}</span>
        </div>
      )}
      <span className="head-art-foot">
        {t.blog.artwork.foot} <span>↗</span>
      </span>
    </div>
  );
}
