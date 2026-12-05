import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, RotateCcw } from 'lucide-react';
import { DEFAULT_SITE_CONTENT } from '../../data/defaultContent';
import { buildHashHref, useRouter } from '../../context/RouterContext';
import { useSiteData } from '../../context/SiteDataContext';
import type { SiteConfig } from '../../types/site';
import { ImageInputControl } from './ImageInputControl';

export function AdminContentTab() {
  const { navigate } = useRouter();
  const { content, updateConfig } = useSiteData();
  const [draft, setDraft] = useState<SiteConfig>(content.config);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setDraft(content.config);
  }, [content.config]);

  const updateField = <K extends keyof SiteConfig>(key: K, value: SiteConfig[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setSavedBanner(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateConfig(draft);
    if (ok) {
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 3000);
    }
  };

  const handleCancel = () => {
    setDraft(content.config);
    setSavedBanner(false);
  };

  const handleResetSection = () => {
    setDraft(DEFAULT_SITE_CONTENT.config);
    setSavedBanner(false);
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917]">
        <div className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
          {savedBanner ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B4D3E] dark:text-[#34D399]">
              <Check className="w-4 h-4" />
              Changes saved locally to browser storage.
            </span>
          ) : (
            <span>Edit website copy, images, contact details, and SEO titles below.</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetSection}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Load Defaults</span>
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]"
          >
            Cancel
          </button>
          <a
            href={buildHashHref('/')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]"
          >
            <span>Preview</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-xs font-semibold"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* 1. Branding & Logo */}
      <section className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-5">
        <h2 className="font-display text-lg font-bold">Business Branding & Logo</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Business Name</span>
            <input
              type="text"
              value={draft.businessName}
              onChange={(e) => updateField('businessName', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Hero Tagline</span>
            <input
              type="text"
              value={draft.tagline}
              onChange={(e) => updateField('tagline', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span>Header Logo Style:</span>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                checked={draft.logoMode === 'text'}
                onChange={() => updateField('logoMode', 'text')}
              />
              <span>Architectural Emblem + Text</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="radio"
                checked={draft.logoMode === 'image'}
                onChange={() => updateField('logoMode', 'image')}
              />
              <span>Uploaded Custom Logo</span>
            </label>
          </div>
          {draft.logoMode === 'image' && (
            <ImageInputControl
              label="Custom Logo Image"
              value={draft.logoImageUrl}
              onChange={(url) => updateField('logoImageUrl', url)}
              allowClear
            />
          )}
        </div>
      </section>

      {/* 2. Hero Section */}
      <section className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-5">
        <h2 className="font-display text-lg font-bold">Hero Section</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5 block md:col-span-2">
            <span className="text-xs font-semibold">Hero Headline</span>
            <input
              type="text"
              value={draft.heroTitle}
              onChange={(e) => updateField('heroTitle', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block md:col-span-2">
            <span className="text-xs font-semibold">Hero Subtitle</span>
            <textarea
              rows={2}
              value={draft.heroSubtitle}
              onChange={(e) => updateField('heroSubtitle', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Primary CTA Button</span>
            <input
              type="text"
              value={draft.heroPrimaryCta}
              onChange={(e) => updateField('heroPrimaryCta', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Secondary CTA Button</span>
            <input
              type="text"
              value={draft.heroSecondaryCta}
              onChange={(e) => updateField('heroSecondaryCta', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
        </div>
        <ImageInputControl
          label="Hero Banner Photograph"
          value={draft.heroImageUrl}
          onChange={(url) => updateField('heroImageUrl', url)}
        />
      </section>

      {/* 3. About & Process */}
      <section className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-5">
        <h2 className="font-display text-lg font-bold">About Section & Working Process</h2>
        <div className="space-y-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">About Headline</span>
            <input
              type="text"
              value={draft.aboutHeadline}
              onChange={(e) => updateField('aboutHeadline', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">About Introduction</span>
            <textarea
              rows={3}
              value={draft.aboutBody}
              onChange={(e) => updateField('aboutBody', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Extended Business Background</span>
            <textarea
              rows={3}
              value={draft.aboutExtendedBody}
              onChange={(e) => updateField('aboutExtendedBody', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <ImageInputControl
            label="About Page Photograph"
            value={draft.aboutImageUrl}
            onChange={(url) => updateField('aboutImageUrl', url)}
          />
        </div>
      </section>

      {/* 4. Contact & Footer */}
      <section className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-5">
        <h2 className="font-display text-lg font-bold">Contact, Location & Footer</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Telephone Display</span>
            <input
              type="text"
              value={draft.phoneDisplay}
              onChange={(e) => {
                const val = e.target.value;
                const digits = val.replace(/\D/g, '');
                setDraft((prev) => ({
                  ...prev,
                  phoneDisplay: val,
                  phoneHref: digits ? `tel:+1${digits.slice(-10)}` : prev.phoneHref,
                }));
              }}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Official Email (Optional)</span>
            <input
              type="email"
              value={draft.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="info@iconic-example.ca"
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Street / Area</span>
            <input
              type="text"
              value={draft.addressLabel}
              onChange={(e) => updateField('addressLabel', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Operating Hours</span>
            <input
              type="text"
              value={draft.hoursDisplay}
              onChange={(e) => updateField('hoursDisplay', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block md:col-span-2">
            <span className="text-xs font-semibold">Footer Summary</span>
            <input
              type="text"
              value={draft.footerSummary}
              onChange={(e) => updateField('footerSummary', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block md:col-span-2">
            <span className="text-xs font-semibold">Copyright Text</span>
            <input
              type="text"
              value={draft.copyrightText}
              onChange={(e) => updateField('copyrightText', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
        </div>
      </section>

      {/* 5. SEO & Demo PIN */}
      <section className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-5">
        <h2 className="font-display text-lg font-bold">SEO Page Titles & Demo PIN Gate</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Home Title</span>
            <input
              type="text"
              value={draft.seoHomeTitle}
              onChange={(e) => updateField('seoHomeTitle', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Services Title</span>
            <input
              type="text"
              value={draft.seoServicesTitle}
              onChange={(e) => updateField('seoServicesTitle', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block md:col-span-2">
            <span className="text-xs font-semibold">Home Meta Description</span>
            <textarea
              rows={2}
              value={draft.seoHomeDescription}
              onChange={(e) => updateField('seoHomeDescription', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
        </div>

        <div className="pt-4 border-t border-[#E2E4DD] dark:border-[#242C28] flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={draft.adminPinEnabled}
              onChange={(e) => updateField('adminPinEnabled', e.target.checked)}
            />
            <span>Enable Demo PIN Screen (Client-side preview only, not secure auth)</span>
          </label>
          {draft.adminPinEnabled && (
            <label className="inline-flex items-center gap-2 text-xs font-semibold">
              <span>Demo PIN:</span>
              <input
                type="text"
                maxLength={12}
                value={draft.adminPinCode}
                onChange={(e) => updateField('adminPinCode', e.target.value)}
                className="w-28 px-2.5 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] font-mono text-xs"
              />
            </label>
          )}
        </div>
      </section>
    </form>
  );
}
