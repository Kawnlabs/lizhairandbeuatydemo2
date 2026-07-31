"use client";

import Image from "next/image";
import { useState } from "react";
import Art from "./Art";

type Variant = Parameters<typeof Art>[0]["variant"];

/**
 * An image frame. Shows the SVG art until a real photo exists at `src`,
 * then swaps to it. Drop files into /public/images and they take over.
 */
export default function Frame({
  src,
  alt,
  variant,
  className = "",
  sizes = "(max-width: 900px) 100vw, 50vw",
  priority = false,
}: {
  src?: string;
  alt: string;
  variant: Variant;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(src) && !failed;

  return (
    <div className={`frame ${className}`.trim()}>
      <Art variant={variant} label={alt} />
      {showPhoto && (
        <Image
          src={src!}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          style={{ objectFit: "cover" }}
        />
      )}
    </div>
  );
}
