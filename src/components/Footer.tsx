import React from 'react';
import { ArrowUp, ExternalLink, MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import { buildHashHref, useRouter } from '../context/RouterContext';
import { useSiteData } from '../context/SiteDataContext';
import type { RoutePath } from '../types/site';

export function Footer() {
  const { navigate } = useRouter();
  const { content } = useSiteData();
  const { config } = content;

  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    navigate(path);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E2E4DD] dark:border-[#242C28] bg-[#F1F2EE] dark:bg-[#111614] text-[#141816] dark:text-[#F3F4F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Business identity */}
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold tracking-tight">
              {config.businessName}
            </h2>
            <p className="text-sm text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              {config.footerSummary}
            </p>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
              {config.cityProvince} · {config.postalCode}
            </p>
          </div>

          {/* Column 2: Site Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-tight">Navigation</h3>
            <ul className="space-y-2 text-sm text-[#525A55] dark:text-[#9CA6A0]">
              {(
                [
                  { label: 'Home', path: '/' },
                  { label: 'About Us', path: '/about' },
                  { label: 'Services', path: '/services' },
                  { label: 'Projects', path: '/projects' },
                  { label: 'Photo Gallery', path: '/gallery' },
                  { label: 'Videos', path: '/videos' },
                  { label: 'Request a Quote', path: '/contact' },
                ] as const
              ).map((item) => (
                <li key={item.path}>
                  <a
                    href={buildHashHref(item.path)}
                    onClick={(e) => handleNav(e, item.path)}
                    className="hover:text-[#1B4D3E] dark:hover:text-[#34D399] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-tight">Regina Office</h3>
            <ul className="space-y-2.5 text-sm text-[#525A55] dark:text-[#9CA6A0]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                <span>
                  {config.addressLabel}, {config.cityProvince} {config.postalCode}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                <a
                  href={config.phoneHref}
                  className="hover:text-[#141816] dark:hover:text-[#F3F4F1] transition-colors tabular-nums"
                >
                  {config.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#1B4D3E] dark:text-[#34D399]" />
                <span>{config.hoursDisplay}</span>
              </li>
              {config.email && (
                <li>
                  <a
                    href={`mailto:${config.email}`}
                    className="hover:text-[#141816] dark:hover:text-[#F3F4F1] underline"
                  >
                    {config.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Social & Controls */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold tracking-tight">Official Links</h3>
            <div className="flex flex-col gap-2 text-sm">
              {config.googleMapsUrl && (
                <a
                  href={config.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#525A55] dark:text-[#9CA6A0] hover:text-[#1B4D3E] dark:hover:text-[#34D399] transition-colors"
                >
                  <span>Google Maps Listing</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {config.facebookUrl && (
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#525A55] dark:text-[#9CA6A0] hover:text-[#1B4D3E] dark:hover:text-[#34D399] transition-colors"
                >
                  <span>Facebook Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {config.instagramUrl && (
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#525A55] dark:text-[#9CA6A0] hover:text-[#1B4D3E] dark:hover:text-[#34D399] transition-colors"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {config.youtubeUrl && (
                <a
                  href={config.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#525A55] dark:text-[#9CA6A0] hover:text-[#1B4D3E] dark:hover:text-[#34D399] transition-colors"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-white dark:bg-[#141917] hover:bg-[#EAECE6] dark:hover:bg-[#1D2421] transition-colors whitespace-nowrap"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>

              <a
                href={buildHashHref('/admin')}
                onClick={(e) => handleNav(e, '/admin')}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-white dark:bg-[#141917] hover:border-[#1B4D3E] dark:hover:border-[#34D399] transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#1B4D3E] dark:text-[#34D399]" />
                <span>Admin Panel</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E2E4DD] dark:border-[#242C28] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#525A55] dark:text-[#9CA6A0]">
          <p>
            © {new Date().getFullYear()} {config.copyrightText}
          </p>
          <p>Demonstration preview prepared by KRUSONE · Browser-local editable content</p>
        </div>
      </div>
    </footer>
  );
}
