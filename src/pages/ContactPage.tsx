import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useSiteData } from '../context/SiteDataContext';
import { LocationMapSection } from '../components/LocationMapSection';
import { QuoteForm } from '../components/QuoteForm';

export function ContactPage() {
  const { query } = useRouter();
  const { content } = useSiteData();
  const { config } = content;

  return (
    <div>
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
              Contact & Quotes
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance">
              Get in touch with {config.businessName}
            </h1>
            <p className="text-base text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              Call directly to schedule an on-site evaluation in Regina or surrounding communities, or prepare your project summary using the interactive quote form below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Verified Contact Details */}
            <div className="lg:col-span-5 rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-xl font-bold">Direct Contact Information</h2>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                  <div>
                    <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Telephone</dt>
                    <dd className="font-semibold text-base mt-0.5 tabular-nums">
                      <a
                        href={config.phoneHref}
                        className="text-[#1B4D3E] dark:text-[#34D399] hover:underline"
                      >
                        {config.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                  <div>
                    <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Location</dt>
                    <dd className="font-medium mt-0.5">
                      {config.addressLabel}, {config.cityProvince} {config.postalCode}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                  <div>
                    <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Hours</dt>
                    <dd className="font-medium mt-0.5">{config.hoursDisplay}</dd>
                  </div>
                </div>

                {config.email ? (
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                    <div>
                      <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Email</dt>
                      <dd className="font-medium mt-0.5">
                        <a
                          href={`mailto:${config.email}`}
                          className="text-[#1B4D3E] dark:text-[#34D399] hover:underline"
                        >
                          {config.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#525A55] dark:text-[#9CA6A0]" />
                    <div>
                      <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Email</dt>
                      <dd className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-0.5">
                        Pending owner confirmation (editable in Admin &gt; Site Content).
                      </dd>
                    </div>
                  </div>
                )}
              </dl>

              <div className="pt-4 border-t border-[#E2E4DD] dark:border-[#242C28] flex flex-wrap gap-3">
                <a
                  href={config.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs font-semibold hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {config.facebookUrl && (
                  <a
                    href={config.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs font-semibold hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Quote Request Form */}
            <div className="lg:col-span-7">
              <QuoteForm initialService={query.service} />
            </div>
          </div>
        </div>
      </section>

      <LocationMapSection />
    </div>
  );
}
