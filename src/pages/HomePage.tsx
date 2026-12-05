import React from 'react';
import { ArrowRight, ExternalLink, MapPin, Phone, Star } from 'lucide-react';
import { buildHashHref, useRouter } from '../context/RouterContext';
import { useSiteData } from '../context/SiteDataContext';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LocationMapSection } from '../components/LocationMapSection';
import { QuoteForm } from '../components/QuoteForm';

export function HomePage() {
  const { navigate } = useRouter();
  const { content } = useSiteData();
  const { config } = content;

  const publishedServices = content.services
    .filter((s) => s.published)
    .sort((a, b) => a.order - b.order);

  const publishedProjects = content.projects
    .filter((p) => p.published)
    .sort((a, b) => a.order - b.order);

  const featuredProjects = publishedProjects.filter(
    (p) => p.featured || config.featuredProjectIds.includes(p.id)
  );
  const displayProjects = (featuredProjects.length > 0 ? featuredProjects : publishedProjects).slice(
    0,
    3
  );

  const beforeAfterProject = publishedProjects.find(
    (p) => p.beforeImageUrl && p.afterImageUrl
  );

  const publishedReviews = content.reviews.filter((r) => r.published);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative border-b border-[#E2E4DD] dark:border-[#242C28] bg-[#F8F8F6] dark:bg-[#0C0F0E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-medium text-[#1B4D3E] dark:text-[#34D399]">
                  {config.tagline}
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141816] dark:text-[#F3F4F1] leading-[1.08] text-balance">
                  {config.heroTitle}
                </h1>
                <p className="text-base sm:text-lg text-[#525A55] dark:text-[#9CA6A0] leading-relaxed max-w-xl">
                  {config.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildHashHref('/contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold transition-colors"
                >
                  <span>{config.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={buildHashHref('/projects')}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/projects');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-white dark:bg-[#141917] text-sm font-semibold hover:bg-[#F1F2EE] dark:hover:bg-[#1D2421] transition-colors"
                >
                  <span>{config.heroSecondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Hero Focal Photograph */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] rounded-xl overflow-hidden border border-[#E2E4DD] dark:border-[#242C28]">
                <ImageWithFallback
                  src={config.heroImageUrl}
                  alt={config.heroImageAlt}
                  title={config.businessName}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none"
                />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                  <span className="font-medium">Regina, Saskatchewan</span>
                  <span className="text-white/85">Hardscaping · Patios · Outdoor Builds</span>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Business Info Strip below Hero */}
          <div className="mt-10 pt-8 border-t border-[#E2E4DD] dark:border-[#242C28] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Location</p>
              <p className="font-semibold mt-1">
                {config.addressLabel}, {config.cityProvince} {config.postalCode}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Direct Telephone</p>
              <p className="font-semibold mt-1 tabular-nums">
                <a
                  href={config.phoneHref}
                  className="hover:underline text-[#1B4D3E] dark:text-[#34D399]"
                >
                  {config.phoneDisplay}
                </a>
              </p>
            </div>
            <div>
              <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Operating Hours</p>
              <p className="font-semibold mt-1">{config.hoursDisplay}</p>
            </div>
            <div>
              <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Google Listing</p>
              <p className="font-semibold mt-1">
                <a
                  href={config.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:underline text-[#1B4D3E] dark:text-[#34D399]"
                >
                  <span>View Map & Reviews</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Services (Asymmetric Bento Grid) */}
      <section className="py-16 sm:py-20 bg-[#F1F2EE] dark:bg-[#111614]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
                Core Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance">
                Landscaping, hardscaping, and outdoor construction
              </h2>
            </div>
            <a
              href={buildHashHref('/services')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/services');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0"
            >
              <span>All Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {publishedServices.slice(0, 4).map((service, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <article
                  key={service.id}
                  className={`${spanClass} group rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] overflow-hidden flex flex-col sm:flex-row lg:flex-col`}
                >
                  <div className="sm:w-2/5 lg:w-full aspect-[16/10] overflow-hidden bg-[#EAECE6] dark:bg-[#1A211E]">
                    <ImageWithFallback
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      title={service.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                        <span>{service.category}</span>
                        {service.isSampleDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Editable Demo Service</span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-xl font-bold tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div>
                      <a
                        href={buildHashHref('/contact', { service: service.title })}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/contact', { service: service.title });
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] dark:text-[#34D399] hover:underline"
                      >
                        <span>{service.ctaLabel || 'Request a Quote'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Selected Projects & Interactive Before/After */}
      <section className="py-16 sm:py-20 bg-[#F8F8F6] dark:bg-[#0C0F0E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
                Project Showcase
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance">
                Outdoor transformations built to last
              </h2>
              <p className="text-sm text-[#525A55] dark:text-[#9CA6A0]">
                Illustrative demonstration projects shown below can be replaced with your completed Regina builds in the Admin Panel.
              </p>
            </div>
            <a
              href={buildHashHref('/projects')}
              onClick={(e) => {
                e.preventDefault();
                navigate('/projects');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] dark:text-[#34D399] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {beforeAfterProject && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 sm:p-8">
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeUrl={beforeAfterProject.beforeImageUrl!}
                  beforeAlt={
                    beforeAfterProject.beforeImageAlt || 'Yard before landscaping construction'
                  }
                  afterUrl={beforeAfterProject.afterImageUrl!}
                  afterAlt={
                    beforeAfterProject.afterImageAlt || 'Yard after landscaping construction'
                  }
                  title={beforeAfterProject.title}
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  <span>Before & After Showcase</span>
                  <span aria-hidden="true">·</span>
                  <span>{beforeAfterProject.locationLabel}</span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-balance">
                  {beforeAfterProject.title}
                </h3>
                <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                  {beforeAfterProject.description}
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-[#E2E4DD] dark:border-[#242C28] text-sm">
                  {beforeAfterProject.scopeItems.map((scope, idx) => (
                    <li key={idx} className="text-[#141816] dark:text-[#F3F4F1]">
                      • {scope}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Selected Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayProjects.map((project) => (
              <article
                key={project.id}
                className="group rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EAECE6] dark:bg-[#1A211E]">
                  <ImageWithFallback
                    src={project.coverImageUrl}
                    alt={project.coverImageAlt}
                    title={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                      <span>{project.category}</span>
                      {project.isSampleDemo && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Sample Concept</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <a
                    href={buildHashHref('/projects', { project: project.id })}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/projects', { project: project.id });
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] dark:text-[#34D399] hover:underline"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us / Working Process */}
      <section className="py-16 sm:py-20 border-t border-[#E2E4DD] dark:border-[#242C28] bg-[#F1F2EE] dark:bg-[#111614]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
              Our Build Process
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance">
              {config.whyChooseUsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.processSteps.map((step) => (
              <div
                key={step.id}
                className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-3"
              >
                <h3 className="font-display text-base font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews / Verified Google Listing */}
      <section className="py-16 sm:py-20 border-t border-[#E2E4DD] dark:border-[#242C28] bg-[#F8F8F6] dark:bg-[#0C0F0E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
                Client Feedback
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Verified Google Reviews & Reputation
              </h2>
            </div>

            {config.googleReviewsUrl && (
              <a
                href={config.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-white dark:bg-[#141917] text-sm font-semibold hover:bg-[#F1F2EE] dark:hover:bg-[#1D2421] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Google Reviews</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>

          {publishedReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {publishedReviews.map((review) => (
                <blockquote
                  key={review.id}
                  className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-[#D97706]" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: Math.max(1, Math.min(5, review.rating)) }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm text-[#141816] dark:text-[#F3F4F1] leading-relaxed">
                      “{review.quote}”
                    </p>
                  </div>
                  <footer className="text-xs text-[#525A55] dark:text-[#9CA6A0] flex items-center justify-between gap-2 pt-3 border-t border-[#E2E4DD] dark:border-[#242C28]">
                    <span>
                      {review.authorName} · {review.sourceLabel}
                    </span>
                    {review.sourceUrl && (
                      <a
                        href={review.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#1B4D3E] dark:hover:text-[#34D399]"
                      >
                        Source
                      </a>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-[#D97706]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold">
                    Rated 5.0 / 5.0 on local business directories
                  </span>
                </div>
                <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                  We do not display fabricated testimonials. Read real client reviews directly on
                  Google Maps, or add verified customer quotes inside the Admin Panel under Reviews
                  & Social.
                </p>
              </div>
              <a
                href={config.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read Reviews on Google</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* 6. Location & Service Area Map */}
      <LocationMapSection />

      {/* 7. Quote & Contact Section */}
      <section className="py-16 sm:py-20 border-t border-[#E2E4DD] dark:border-[#242C28] bg-[#F1F2EE] dark:bg-[#111614]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
                Start Your Project
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance">
                Request a quote for your Regina property
              </h2>
              <p className="text-sm sm:text-base text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                Share your yard goals, patio dimensions, or retaining wall requirements. Call us
                directly for immediate scheduling or preview your quote request below.
              </p>
              <div className="space-y-3 pt-2 text-sm">
                <a
                  href={config.phoneHref}
                  className="flex items-center gap-3 font-semibold text-[#1B4D3E] dark:text-[#34D399] hover:underline tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{config.phoneDisplay}</span>
                </a>
                <div className="flex items-center gap-3 text-[#525A55] dark:text-[#9CA6A0]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>
                    {config.addressLabel}, {config.cityProvince} {config.postalCode}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
