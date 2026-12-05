import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const { resolveMediaUrl } = useSiteData();
  const resolved = resolveMediaUrl(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [resolved]);

  if (!resolved || failed) {
    return (
      <div
        role="img"
        aria-label={alt || title || 'Project visual placeholder'}
        className="w-full h-full min-h-[160px] flex flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-[#EAECE6] to-[#DDE1D7] dark:from-[#161D1A] dark:to-[#101513] text-[#525A55] dark:text-[#9CA6A0]"
      >
        <ImageOff className="w-6 h-6 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide max-w-[22ch] truncate">
          {title || alt || 'Image unavailable'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
