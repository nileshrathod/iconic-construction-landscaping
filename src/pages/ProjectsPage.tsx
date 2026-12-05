import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, LayoutGrid, Rows3, X } from 'lucide-react';
import { buildHashHref, useRouter } from '../context/RouterContext';
import { useSiteData } from '../context/SiteDataContext';
import type { ProjectItem } from '../types/site';
import { parseVideoUrl } from '../utils/videoParser';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { VideoPlayerCard } from '../components/VideoPlayerCard';

export function ProjectsPage() {
  const { query, navigate } = useRouter();
  const { content } = useSiteData();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'masonry'>('grid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const publishedProjects = useMemo(
    () =>
      content.projects
        .filter((p) => p.published)
        .sort((a, b) => a.order - b.order),
    [content.projects]
  );

  useEffect(() => {
    if (query.project) {
      const found = publishedProjects.find((p) => p.id === query.project);
      if (found) setSelectedProject(found);
    }
  }, [query.project, publishedProjects]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [selectedProject]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(publishedProjects.map((p) => p.category)));
    return ['All', ...unique];
  }, [publishedProjects]);

  const filtered =
    activeCategory === 'All'
      ? publishedProjects
      : publishedProjects.filter((p) => p.category === activeCategory);

  const parsedProjectVideo = selectedProject?.videoUrl
    ? parseVideoUrl(selectedProject.videoUrl)
    : null;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
              Projects & Portfolio
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              Outdoor transformations & build concepts
            </h1>
            <p className="text-base text-[#525A55] dark:text-[#9CA6A0]">
              Sample projects below demonstrate layout, before-and-after comparisons, and video integration. Replace with verified local builds in the Admin Panel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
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
                    onClick={() => setActiveCategory(cat)}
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

            {/* Grid vs Masonry View Toggle */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EAECE6] dark:bg-[#141917] border border-[#E2E4DD] dark:border-[#242C28]">
              <button
                type="button"
                onClick={() => setLayoutMode('grid')}
                aria-label="Grid layout"
                aria-pressed={layoutMode === 'grid'}
                className={`p-1.5 rounded-md transition-colors ${
                  layoutMode === 'grid'
                    ? 'bg-white dark:bg-[#1F2723] text-[#141816] dark:text-[#F3F4F1] shadow-sm'
                    : 'text-[#525A55] dark:text-[#9CA6A0]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('masonry')}
                aria-label="Masonry layout"
                aria-pressed={layoutMode === 'masonry'}
                className={`p-1.5 rounded-md transition-colors ${
                  layoutMode === 'masonry'
                    ? 'bg-white dark:bg-[#1F2723] text-[#141816] dark:text-[#F3F4F1] shadow-sm'
                    : 'text-[#525A55] dark:text-[#9CA6A0]'
                }`}
              >
                <Rows3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-12 text-center space-y-2">
            <p className="font-semibold">No published projects match this filter</p>
            <p className="text-sm text-[#525A55] dark:text-[#9CA6A0]">
              Add or publish projects inside the Admin Panel.
            </p>
          </div>
        ) : (
          <div
            className={
              layoutMode === 'masonry'
                ? 'columns-1 md:columns-2 gap-6 space-y-6'
                : 'grid grid-cols-1 md:grid-cols-2 gap-8'
            }
          >
            {filtered.map((project, idx) => (
              <article
                key={project.id}
                className={`${
                  layoutMode === 'masonry' ? 'break-inside-avoid' : ''
                } group rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] overflow-hidden flex flex-col`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left block w-full overflow-hidden bg-[#EAECE6] dark:bg-[#1A211E] focus-visible:outline-none"
                >
                  <div
                    className={
                      layoutMode === 'masonry' && idx % 2 === 1
                        ? 'aspect-[3/2] overflow-hidden'
                        : 'aspect-[4/3] overflow-hidden'
                    }
                  >
                    <ImageWithFallback
                      src={project.coverImageUrl}
                      alt={project.coverImageAlt}
                      title={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.locationLabel}</span>
                    {project.isSampleDemo && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Sample Demo</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-bold tracking-tight">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] dark:text-[#34D399] hover:underline"
                    >
                      <span>
                        {project.beforeImageUrl && project.afterImageUrl
                          ? 'Open Project & Before/After'
                          : 'Open Project Details'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-4xl rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-[#F8F8F6] dark:bg-[#0C0F0E] overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#E2E4DD] dark:border-[#242C28] flex items-center justify-between gap-4 bg-white dark:bg-[#141917]">
              <div>
                <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  {selectedProject.category} · {selectedProject.locationLabel}
                  {selectedProject.isSampleDemo ? ' · Illustrative Demo Concept' : ''}
                </p>
                <h2 id="project-modal-title" className="font-display text-xl font-bold">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 rounded-lg border border-[#E2E4DD] dark:border-[#242C28] flex items-center justify-center hover:bg-[#F1F2EE] dark:hover:bg-[#1D2421]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-8 max-h-[80vh] overflow-y-auto">
              {selectedProject.beforeImageUrl && selectedProject.afterImageUrl ? (
                <BeforeAfterSlider
                  beforeUrl={selectedProject.beforeImageUrl}
                  beforeAlt={selectedProject.beforeImageAlt || 'Before project image'}
                  afterUrl={selectedProject.afterImageUrl}
                  afterAlt={selectedProject.afterImageAlt || 'After project image'}
                  title={selectedProject.title}
                />
              ) : (
                <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#E2E4DD] dark:border-[#242C28]">
                  <ImageWithFallback
                    src={selectedProject.coverImageUrl}
                    alt={selectedProject.coverImageAlt}
                    title={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-7 space-y-3">
                  <h3 className="font-display text-base font-bold">Project Overview</h3>
                  <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>
                <div className="md:col-span-5 space-y-3">
                  <h3 className="font-display text-base font-bold">Scope Elements</h3>
                  <ul className="space-y-1.5 text-sm text-[#525A55] dark:text-[#9CA6A0]">
                    {selectedProject.scopeItems.map((item, idx) => (
                      <li key={idx}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {selectedProject.galleryImageUrls.length > 1 && (
                <div className="space-y-3">
                  <h3 className="font-display text-base font-bold">Additional Views</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {selectedProject.galleryImageUrls.map((url, idx) => (
                      <div
                        key={idx}
                        className="aspect-[4/3] rounded-lg overflow-hidden border border-[#E2E4DD] dark:border-[#242C28]"
                      >
                        <ImageWithFallback
                          src={url}
                          alt={`${selectedProject.title} photo ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedProject.videoUrl && parsedProjectVideo?.valid && parsedProjectVideo.provider && (
                <div className="space-y-3">
                  <h3 className="font-display text-base font-bold">Project Video</h3>
                  <VideoPlayerCard
                    compact
                    video={{
                      id: `proj-vid-${selectedProject.id}`,
                      title: `${selectedProject.title} — Video`,
                      description: '',
                      provider: parsedProjectVideo.provider,
                      sourceUrl: parsedProjectVideo.normalizedUrl,
                      embedUrl: parsedProjectVideo.embedUrl,
                      order: 1,
                      published: true,
                      isSampleDemo: selectedProject.isSampleDemo,
                    }}
                  />
                </div>
              )}

              <div className="pt-4 border-t border-[#E2E4DD] dark:border-[#242C28] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  Interested in a similar layout for your property?
                </span>
                <a
                  href={buildHashHref('/contact', { service: selectedProject.category })}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedProject(null);
                    navigate('/contact', { service: selectedProject.category });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold"
                >
                  <span>Request Similar Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
