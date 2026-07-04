import { useEffect, useMemo, useState } from "react";

const FALLBACKS = [
  "/images/01.jpeg",
  "/images/02.jpeg",
  "/images/03.jpeg",
  "/images/04.jpeg",
];

function normalizeSrc(src, index = 0) {
  if (!src || String(src).includes("via.placeholder.com")) {
    return FALLBACKS[index % FALLBACKS.length];
  }
  return src;
}

export default function SafeImage({ src, alt, index = 0, ...rest }) {
  const initial = useMemo(() => normalizeSrc(src, index), [src, index]);
  const [currentSrc, setCurrentSrc] = useState(initial);

  useEffect(() => {
    setCurrentSrc(initial);
  }, [initial]);

  return (
    <img
      {...rest}
      src={currentSrc}
      alt={alt}
      onError={() => {
        setCurrentSrc(FALLBACKS[index % FALLBACKS.length]);
      }}
    />
  );
}
