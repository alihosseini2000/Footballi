'use client';

import Image from 'next/image';
import { useState } from 'react';

interface LeagueLogoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function LeagueLogo({
  src,
  alt,
  width = 48,
  height = 48,
  className = "",
}: LeagueLogoProps) {

  const fallback = "/public/images/logo-search-grid-2x.webp"; // 👈 حتماً فایل داشته باش
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = () => {
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    }
  };

  return (
    <Image
      src={imgSrc} // ✅ اصلاح شد
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={handleError}
      unoptimized
    />
  );
}