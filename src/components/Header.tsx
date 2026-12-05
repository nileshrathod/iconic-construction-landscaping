import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useSiteData } from '../context/SiteDataContext';
import { useTheme } from '../context/ThemeContext';
import { buildHashHref } from '../context/RouterContext';
import type { RoutePath } from '../types/site';

const PRIMARY_NAV_ITEMS: Array<{ label: string; path: RoutePath }> = [
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Videos', path: '/videos' },
  { label: 'About', path: '/about' },
];

export function Header() {
  const { currentPath, navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { content, resolveMediaUrl } = useSiteData();
  const [mobileOpen, setMobileOpen] = useState(false);

  const logoSrc =
    content.config.logoMode === 'image' && content.config.logoImageUrl
      ? resolveMediaUrl(content.config.logoImageUrl)
      : '';

  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E4DD] dark:border-[#242C28] bg-[#F8F8F6]/95 dark:bg-[#0C0F0E]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href={buildHashHref('/')}
          onClick={(e) => handleNav(e, '/')}
          className="flex items-center gap-2.5 text-[#141816] dark:text-[#F3F4F1] whitespace-nowrap shrink-0 min-w-0"
        >
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={content.config.businessName}
              className="h-8 w-auto object-contain rounded"
            />
          ) : (
            <svg
              viewBox="0 0 32 32"
              className="w-7 h-7 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <rect width="32" height="32" rx="6" className="fill-[#1B4D3E] dark:fill-[#10B981]" />
              <path
                d="M8 23V13L16 7L24 13V23H19V16.5H13V23H8Z"
                className="fill-[#F8F8F6] dark:fill-[#0C0F0E]"
              />
              <rect x="7" y="24" width="18" height="2" rx="0.5" fill="#D97706" />
            </svg>
          )}
          <span className="font-display text-base sm:text-lg font-bold tracking-tight truncate max-w-[210px] sm:max-w-[280px]">
            {content.config.businessName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={buildHashHref(item.path)}
                onClick={(e) => handleNav(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  active
                    ? 'border-[#1B4D3E] dark:border-[#34D399] text-[#141816] dark:text-[#F3F4F1]'
                    : 'border-transparent text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F3F4F1] hover:border-[#C8CCC2] dark:hover:border-[#3A453F]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Single Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-10 h-10 rounded-lg border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] text-[#141816] dark:text-[#F3F4F1] flex items-center justify-center hover:bg-[#F1F2EE] dark:hover:bg-[#1D2421] transition-colors shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={buildHashHref('/contact')}
            onClick={(e) => handleNav(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] transition-colors whitespace-nowrap shrink-0"
          >
            Request Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-11 h-11 rounded-lg border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] text-[#141816] dark:text-[#F3F4F1] flex items-center justify-center shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2E4DD] dark:border-[#242C28] bg-[#F8F8F6] dark:bg-[#0C0F0E] px-4 py-4 space-y-1"
        >
          {[
            { label: 'Home', path: '/' as RoutePath },
            ...PRIMARY_NAV_ITEMS,
            { label: 'Contact & Quote', path: '/contact' as RoutePath },
          ].map((item) => {
            const active = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={buildHashHref(item.path)}
                onClick={(e) => handleNav(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#1B4D3E] text-white dark:bg-[#10B981] dark:text-[#07140F]'
                    : 'text-[#141816] dark:text-[#F3F4F1] hover:bg-[#EAECE6] dark:hover:bg-[#141917]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
