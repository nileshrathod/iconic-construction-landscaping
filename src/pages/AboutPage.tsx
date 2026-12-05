import React from 'react';
import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { buildHashHref, useRouter } from '../context/RouterContext';
import { useSiteData } from '../context/SiteDataContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function AboutPage() {
  const { navigate } = useRouter();
  const { content } = useSiteData();
  const { config } = content;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
              About {config.businessName}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              {config.aboutHeadline}
            </h1>
            <p className="text-base text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              {config.aboutBody}
            </p>
            <p className="text-base text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              {config.aboutExtendedBody}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={buildHashHref('/contact')}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold transition-colors"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={config.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-white dark:bg-[#141917] text-sm font-medium hover:bg-[#F1F2EE] dark:hover:bg-[#1D2421] transition-colors"
              >
                <span>Official Facebook Page</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E2E4DD] dark:border-[#242C28]">
              <ImageWithFallback
                src={config.aboutImageUrl}
                alt={config.aboutImageAlt}
                title={config.businessName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Process & Standards */}
        <section className="pt-12 border-t border-[#E2E4DD] dark:border-[#242C28] space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
              Working Process
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {config.whyChooseUsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {config.processSteps.map((step) => (
              <div
                key={step.id}
                className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-3"
              >
                <h3 className="font-display text-base font-bold">{step.title}</h3>
                <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Regina Base Info */}
        <section className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-[#F1F2EE] dark:bg-[#141917] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-bold">{config.serviceAreaTitle}</h2>
            <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] max-w-2xl">
              {config.serviceAreaDescription}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm">
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1B4D3E] dark:text-[#34D399]" />
                <span>
                  {config.addressLabel}, {config.cityProvince} {config.postalCode}
                </span>
              </span>
              <a
                href={config.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-[#1B4D3E] dark:text-[#34D399] tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{config.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <a
            href={buildHashHref('/projects')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/projects');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>View Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </section>
      </div>
    </div>
  );
}
