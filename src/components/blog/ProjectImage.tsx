"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  getProjectImageCandidates,
  OPAQUE_BG,
  type ProjectImageVariant,
} from "@/common/lib/project-image";

type ProjectImageProps = {
  url: string;
  alt: string;
  variant?: ProjectImageVariant;
  className?: string;
};

const opaqueStyle = { backgroundColor: OPAQUE_BG };

function ProjectImagePlaceholder() {
  return (
    <div className="text-6xl opacity-20" aria-hidden>
      🚀
    </div>
  );
}

export default function ProjectImage({
  url,
  alt,
  variant = "card",
  className,
}: ProjectImageProps) {
  const candidates = getProjectImageCandidates(url, variant);
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCandidateIndex(0);
    setFailed(false);
  }, [url, variant]);

  const currentSrc = candidates[candidateIndex];

  const handleError = () => {
    if (candidateIndex < candidates.length - 1) {
      setCandidateIndex((i) => i + 1);
      return;
    }
    setFailed(true);
  };

  return (
    <div
      className={cn(
        "relative w-full aspect-video overflow-hidden isolate opacity-100",
        className,
      )}
      style={opaqueStyle}
    >
      <div className="absolute inset-0 z-0" style={opaqueStyle} aria-hidden />
      {!failed && currentSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={currentSrc}
          src={currentSrc}
          alt={alt}
          className="absolute inset-0 z-10 h-full w-full object-cover opacity-100"
          style={opaqueStyle}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={handleError}
        />
      ) : (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center text-muted-foreground"
          style={opaqueStyle}
        >
          <ProjectImagePlaceholder />
        </div>
      )}
    </div>
  );
}
