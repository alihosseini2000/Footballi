'use client';

import Image from 'next/image';
import { useState } from 'react';

interface TeamLogoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

const FALLBACK = "@/public/image/logo-search-grid-2x.webp"; // یا یک لوگوی عمومی

export default function TeamLogo({
  src,
  alt,
  width = 96,
  height = 96,
  className = "",
}: TeamLogoProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc || FALLBACK}
      alt={alt}
      width={width}
      height={height}
      className={className}
      unoptimized
      onError={() => setImgSrc(FALLBACK)}
    />
  );
}