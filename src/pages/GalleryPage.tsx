import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function GalleryPage() {
  const { content } = useSiteData();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const publishedImages = useMemo(
    () =>
      content.gallery
        .filter((img) => img.published)
        .sort((a, b) => a.order - b.order),
    [content.gallery]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(publishedImages.map((g) => g.category)));
    return ['All', ...unique];
  }, [publishedImages]);

  const filtered = useMemo(() => {
    return publishedImages.filter((item) => {
      if (featuredOnly && !item.featured) return false;
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      return true;
    });
  }, [publishedImages, activeCategory, featuredOnly]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filtered.length]);

  const activeLightboxItem =
    lightboxIndex !== null && filtered[lightboxIndex] ? filtered[lightboxIndex] : null;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
              Photographic Gallery
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              Craftsmanship & outdoor details
            </h1>
            <p className="text-base text-[#525A55] dark:text-[#9CA6A0]">
              Browse sample project photography by category. Click any photograph for full-screen view and keyboard navigation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EAECE6] dark:bg-[#141917] border border-[#E2E4DD] dark:border-[#242C28]"
            >
              {categories.map((cat) => {
                const selected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-white dark:bg-[#1F2723] text-[#141816] dark:text-[#F3F4F1] shadow-sm'
                        : 'text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F3F4F1]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={featuredOnly}
              onClick={() => {
                setFeaturedOnly((prev) => !prev);
                setLightboxIndex(null);
              }}
              className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap ${
                featuredOnly
                  ? 'bg-[#1B4D3E] border-[#1B4D3E] text-white dark:bg-[#10B981] dark:border-[#10B981] dark:text-[#07140F]'
                  : 'border-[#D4D8CE] dark:border-[#2A342F] bg-white dark:bg-[#141917] text-[#141816] dark:text-[#F3F4F1]'
              }`}
            >
              Featured Only
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-12 text-center space-y-2">
            <p className="font-semibold">No gallery images match this selection</p>
            <p className="text-sm text-[#525A55] dark:text-[#9CA6A0]">
              Upload photos or adjust visibility inside Admin &gt; Photo Gallery.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => (
              <figure
                key={item.id}
                className="group rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full view of ${item.title}`}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#EAECE6] dark:bg-[#1A211E] block focus-visible:outline-none"
                >
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.altText}
                    title={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                    <span>{item.category}</span>
                    {item.featured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Featured</span>
                      </>
                    )}
                    {item.isSampleDemo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Sample Photo</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-base font-bold">{item.title}</h2>
                  {item.caption && (
                    <p className="text-xs sm:text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                      {item.caption}
                    </p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${activeLightboxItem.title}`}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm">
              <span className="font-semibold">{activeLightboxItem.title}</span>
              <span className="mx-2 text-white/50">·</span>
              <span className="text-white/75 font-mono tabular-nums">
                {lightboxIndex + 1} / {filtered.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo lightbox"
              className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {filtered.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                }
                aria-label="Previous image"
                className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div className="max-w-5xl max-h-full w-full h-full flex items-center justify-center">
              <ImageWithFallback
                src={activeLightboxItem.imageUrl}
                alt={activeLightboxItem.altText}
                title={activeLightboxItem.title}
                className="max-h-[75vh] max-w-full object-contain rounded-lg"
              />
            </div>

            {filtered.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                aria-label="Next image"
                className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            className="text-center text-white/85 text-sm max-w-2xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {activeLightboxItem.caption || activeLightboxItem.altText}
          </div>
        </div>
      )}
    </div>
  );
}
