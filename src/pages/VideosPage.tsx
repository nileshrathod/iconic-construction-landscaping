import React, { useMemo, useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import type { VideoProvider } from '../types/site';
import { VideoPlayerCard } from '../components/VideoPlayerCard';

export function VideosPage() {
  const { content } = useSiteData();
  const [providerFilter, setProviderFilter] = useState<'all' | VideoProvider>('all');

  const publishedVideos = useMemo(
    () =>
      content.videos
        .filter((v) => v.published)
        .sort((a, b) => a.order - b.order),
    [content.videos]
  );

  const filtered =
    providerFilter === 'all'
      ? publishedVideos
      : publishedVideos.filter((v) => v.provider === providerFilter);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
              Project Videos
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              Walkthroughs & social video clips
            </h1>
            <p className="text-base text-[#525A55] dark:text-[#9CA6A0]">
              Supports YouTube, Facebook, Instagram URLs, and locally uploaded demonstration clips added through the Admin Panel. Direct platform links are always available if a social network restricts inline embedding.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter videos by platform"
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAECE6] dark:bg-[#141917] border border-[#E2E4DD] dark:border-[#242C28]"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'youtube', label: 'YouTube' },
                { id: 'facebook', label: 'Facebook' },
                { id: 'instagram', label: 'Instagram' },
                { id: 'uploaded', label: 'Uploaded' },
              ] as const
            ).map((tab) => {
              const selected = providerFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setProviderFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-white dark:bg-[#1F2723] text-[#141816] dark:text-[#F3F4F1] shadow-sm'
                      : 'text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F3F4F1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-12 text-center space-y-2">
            <p className="font-semibold">No published videos for this filter</p>
            <p className="text-sm text-[#525A55] dark:text-[#9CA6A0]">
              Paste a YouTube, Facebook, or Instagram URL (or upload an MP4/WebM) in Admin &gt; Videos.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((video) => (
              <VideoPlayerCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
