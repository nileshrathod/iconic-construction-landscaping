import React, { useState } from 'react';
import { AlertCircle, ExternalLink, Film } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import type { VideoEntry } from '../types/site';
import { getProviderLabel } from '../utils/videoParser';

interface VideoPlayerCardProps {
  video: VideoEntry;
  compact?: boolean;
}

export function VideoPlayerCard({ video, compact = false }: VideoPlayerCardProps) {
  const { resolveMediaUrl } = useSiteData();
  const [embedStatus, setEmbedStatus] = useState<'loading' | 'loaded' | 'error'>(
    video.embedUrl ? 'loading' : 'error'
  );

  const uploadedVideoSrc =
    video.provider === 'uploaded' && video.mediaBlobId
      ? resolveMediaUrl(`idb://${video.mediaBlobId}`)
      : '';

  const providerLabel = getProviderLabel(video.provider);

  return (
    <article className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] overflow-hidden flex flex-col">
      {/* Media Viewport */}
      <div className="relative aspect-video w-full bg-[#101412] overflow-hidden">
        {video.provider === 'uploaded' ? (
          uploadedVideoSrc ? (
            <video
              controls
              preload="metadata"
              src={uploadedVideoSrc}
              className="w-full h-full object-contain bg-black"
            >
              Your browser does not support HTML5 video playback.
            </video>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#9CA6A0] gap-2">
              <Film className="w-7 h-7 opacity-70" />
              <p className="text-xs max-w-xs">
                Local video file unavailable in this browser session. Upload again in Admin.
              </p>
            </div>
          )
        ) : video.embedUrl && embedStatus !== 'error' ? (
          <>
            {embedStatus === 'loading' && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#141917] text-[#9CA6A0] text-xs z-10 pointer-events-none">
                Loading {providerLabel} embed preview...
              </div>
            )}
            <iframe
              title={video.title}
              src={video.embedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setEmbedStatus('loaded')}
              onError={() => setEmbedStatus('error')}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#D4D8CE] gap-3 bg-gradient-to-br from-[#161D1A] to-[#0C0F0E]">
            <AlertCircle className="w-6 h-6 text-[#F59E0B]" />
            <div className="space-y-1 max-w-sm">
              <p className="text-sm font-medium text-white">
                Direct {providerLabel} embed unavailable
              </p>
              <p className="text-xs text-[#9CA6A0]">
                {video.provider === 'facebook' || video.provider === 'instagram'
                  ? 'Platform privacy or login restrictions prevent direct inline playback for this URL.'
                  : 'This video URL could not be embedded inline.'}
              </p>
            </div>
            {video.sourceUrl && (
              <a
                href={video.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:text-[#07140F] text-white text-xs font-semibold transition-colors"
              >
                <span>Watch on {providerLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Metadata & Description */}
      <div className={`${compact ? 'p-4' : 'p-5'} flex-1 flex flex-col justify-between gap-4`}>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
            <span>{providerLabel}</span>
            {video.isSampleDemo && (
              <>
                <span aria-hidden="true">·</span>
                <span>Sample Demo Entry</span>
              </>
            )}
            {video.embedUrl && embedStatus === 'loaded' && (
              <>
                <span aria-hidden="true">·</span>
                <span>Embed frame loaded</span>
              </>
            )}
          </div>
          <h3 className="font-display text-base font-semibold text-[#141816] dark:text-[#F3F4F1]">
            {video.title}
          </h3>
          {video.description && (
            <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              {video.description}
            </p>
          )}
        </div>

        {video.sourceUrl && video.provider !== 'uploaded' && (
          <div className="pt-2 border-t border-[#E2E4DD] dark:border-[#242C28] flex items-center justify-between gap-2">
            <span className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
              {video.provider === 'youtube'
                ? 'Source link'
                : 'External platform fallback'}
            </span>
            <a
              href={video.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] dark:text-[#34D399] hover:underline whitespace-nowrap"
            >
              <span>Open on {providerLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
