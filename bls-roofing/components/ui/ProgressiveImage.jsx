
"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProgressiveImage({
  src,
  alt,
  className = "",
  priority = false,
  
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="relative inline-block h-full w-full overflow-hidden bg-gray-200">
      {!loaded && !error && (
        <div className="absolute inset-0 animate-image-shimmer" />
      )}

      {!error && (
        <Image
          src={src}
          alt={alt}
          fill
          
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`${className} transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {error && (
        <div className="flex h-full w-full items-center justify-center text-sm text-gray-500">
          Image unavailable
        </div>
      )}
    </div>
  );
}
