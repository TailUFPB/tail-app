"use client";

import { ImageOff } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  getProjectImageCandidates,
  type ProjectImageVariant,
} from "@/common/lib/project-image";

type ProjectImageProps = {
  url: string;
  alt: string;
  variant?: ProjectImageVariant;
  className?: string;
};

function ProjectImagePlaceholder() {
  return (
    <div className="text-muted-foreground" aria-hidden>
      <ImageOff size={36} />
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
        "relative w-full aspect-video overflow-hidden isolate bg-background",
        className,
      )}
    >
      {!failed && currentSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={currentSrc}
          src={currentSrc}
          alt={alt}
          className="absolute inset-0 z-10 h-full w-full object-cover bg-background"

          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={handleError}
        />
      ) : (
        <div className="absolute inset-0 z-10 flex items-center justify-center text-muted-foreground">
          <ProjectImagePlaceholder />
        </div>
      )}
    </div>
  );
}
