import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { buildHashHref, useRouter } from '../context/RouterContext';
import { useSiteData } from '../context/SiteDataContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function ServicesPage() {
  const { navigate } = useRouter();
  const { content } = useSiteData();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const publishedServices = useMemo(
    () =>
      content.services
        .filter((s) => s.published)
        .sort((a, b) => a.order - b.order),
    [content.services]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(publishedServices.map((s) => s.category)));
    return ['All', ...unique];
  }, [publishedServices]);

  const filtered =
    activeCategory === 'All'
      ? publishedServices
      : publishedServices.filter((s) => s.category === activeCategory);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
              Services & Capabilities
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              Outdoor construction and landscaping services
            </h1>
            <p className="text-base text-[#525A55] dark:text-[#9CA6A0]">
              Service cards below are fully editable from the Admin Panel to match the exact offerings and packages confirmed by the owner.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#EAECE6] dark:bg-[#141917] border border-[#E2E4DD] dark:border-[#242C28]"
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
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-12 text-center space-y-2">
            <p className="font-semibold">No published services in this category</p>
            <p className="text-sm text-[#525A55] dark:text-[#9CA6A0]">
              Switch filters or publish services in the Admin Panel.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((service) => (
              <article
                key={service.id}
                className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#EAECE6] dark:bg-[#1A211E]">
                  <ImageWithFallback
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    title={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                      <span>{service.category}</span>
                      {service.isSampleDemo && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Editable Demo Service</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display text-2xl font-bold tracking-tight">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                      {service.description}
                    </p>

                    {service.exampleHighlights.length > 0 && (
                      <ul className="pt-3 space-y-2 border-t border-[#E2E4DD] dark:border-[#242C28]">
                        {service.exampleHighlights.map((highlight, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-[#141816] dark:text-[#F3F4F1]"
                          >
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <a
                      href={buildHashHref(service.ctaTarget || '/contact', {
                        service: service.title,
                      })}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(service.ctaTarget || '/contact', {
                          service: service.title,
                        });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold transition-colors"
                    >
                      <span>{service.ctaLabel || 'Request a Quote'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
