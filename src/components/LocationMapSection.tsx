import React from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export function LocationMapSection() {
  const { content } = useSiteData();
  const { config } = content;

  return (
    <section
      aria-labelledby="location-heading"
      className="py-16 sm:py-20 border-t border-[#E2E4DD] dark:border-[#242C28]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Location & Service Area Details */}
          <div className="lg:col-span-5 rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#525A55] dark:text-[#9CA6A0]">
                Service Area & Location
              </p>
              <h2
                id="location-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance"
              >
                {config.serviceAreaTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
                {config.serviceAreaDescription}
              </p>

              <dl className="pt-4 border-t border-[#E2E4DD] dark:border-[#242C28] space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                  <div>
                    <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Address</dt>
                    <dd className="font-medium">
                      {config.addressLabel}, {config.cityProvince} {config.postalCode}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                  <div>
                    <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Telephone</dt>
                    <dd className="font-medium tabular-nums">
                      <a
                        href={config.phoneHref}
                        className="hover:underline text-[#1B4D3E] dark:text-[#34D399]"
                      >
                        {config.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                  <div>
                    <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Hours</dt>
                    <dd className="font-medium">{config.hoursDisplay}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={config.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              {config.facebookUrl && (
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#1A211E] text-sm font-medium hover:bg-[#EAECE6] dark:hover:bg-[#232C28] transition-colors"
                >
                  <span>Facebook Page</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-[#EAECE6] dark:bg-[#141917] overflow-hidden min-h-[340px] lg:min-h-[420px] flex flex-col">
            <iframe
              title="Iconic Construction and Landscaping on Google Maps — Regina, SK"
              src={config.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full flex-1 border-0 min-h-[340px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
