import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { buildHashHref, useRouter } from '../context/RouterContext';

export function NotFoundPage() {
  const { rawPath, navigate } = useRouter();

  return (
    <div className="py-20 sm:py-28">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <p className="font-mono text-sm text-[#525A55] dark:text-[#9CA6A0]">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-[#525A55] dark:text-[#9CA6A0]">
          The route <span className="font-mono">{rawPath}</span> does not match any page on this site.
        </p>
        <div className="flex items-center justify-center gap-3">
          <a
            href={buildHashHref('/')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>
        </div>
      </div>
    </div>
  );
}
