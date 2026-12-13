"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type AvatarImageProps = {
  src: string;
  alt: string;
  className?: string;
} & ({ fill?: false; width: number; height: number } | { fill: true });

function AvatarPlaceholder({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center bg-muted text-muted-foreground type-label",
        className,
      )}
      aria-hidden
    >
      {initial}
    </div>
  );
}

export default function AvatarImage({
  src,
  alt,
  className,
  ...props
}: AvatarImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src?.trim() || failed) {
    return <AvatarPlaceholder name={alt} className={className} />;
  }

  const sharedProps = {
    src,
    className: cn(props.fill && "absolute inset-0 h-full w-full", className),
    loading: "lazy" as const,
    decoding: "async" as const,
    onError: () => setFailed(true),
  };

  if (props.fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img {...sharedProps} alt={alt} />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...sharedProps} alt={alt} width={props.width} height={props.height} />
  );
}
