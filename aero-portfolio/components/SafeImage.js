"use client";

import { useEffect, useRef, useState } from "react";

// Shows your image. If the file isn't in the "public" folder yet,
// it shows a placeholder instead of a broken image.
// Props: src, fallback, alt, className
export default function SafeImage({ src, fallback, alt, className }) {
  const [current, setCurrent] = useState(src);
  const ref = useRef(null);

  // The image may fail before React is ready, so check once after the first render
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setCurrent(fallback);
    }
  }, [fallback]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={current}
      alt={alt}
      className={className}
      onError={() => setCurrent(fallback)}
    />
  );
}
