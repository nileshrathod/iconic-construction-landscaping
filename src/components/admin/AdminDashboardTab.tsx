import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  Download,
  ExternalLink,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { VERIFICATION_HANDOVER_NOTES } from '../../data/defaultContent';
import { buildHashHref, useRouter } from '../../context/RouterContext';
import { useSiteData } from '../../context/SiteDataContext';

export type AdminTabId =
  | 'dashboard'
  | 'content'
  | 'services'
  | 'projects'
  | 'gallery'
  | 'videos'
  | 'reviews';

interface AdminDashboardTabProps {
  onSelectTab: (tab: AdminTabId) => void;
}

export function AdminDashboardTab({ onSelectTab }: AdminDashboardTabProps) {
  const { navigate } = useRouter();
  const {
    content,
    storageStatus,
    lastSavedAt,
    resetDemoContent,
    exportJson,
    importJson,
  } = useSiteData();

  const [confirmReset, setConfirmReset] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const draftServices = content.services.filter((s) => !s.published).length;
  const draftProjects = content.projects.filter((p) => !p.published).length;
  const draftGallery = content.gallery.filter((g) => !g.published).length;
  const draftVideos = content.videos.filter((v) => !v.published).length;
  const draftReviews = content.reviews.filter((r) => !r.published).length;
  const totalHidden =
    draftServices + draftProjects + draftGallery + draftVideos + draftReviews;

  const handleExport = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `iconic-construction-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: 'Exported editable website content JSON.' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const result = await importJson(text);
      if (!result.ok) {
        setFeedback({ type: 'err', text: result.error || 'Import failed.' });
      } else {
        setFeedback({
          type: 'ok',
          text: 'Imported JSON configuration and updated website content.',
        });
      }
    } catch {
      setFeedback({ type: 'err', text: 'Unable to read selected JSON file.' });
    }
  };

  const handleReset = async () => {
    const ok = await resetDemoContent();
    setConfirmReset(false);
    setFeedback(
      ok
        ? { type: 'ok', text: 'Demo content and uploaded browser media have been reset.' }
        : { type: 'err', text: 'Reset completed in memory, but browser storage write failed.' }
    );
  };

  return (
    <div className="space-y-8">
      {/* Metrics Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: 'Total Services', value: content.services.length, tab: 'services' as AdminTabId },
          { label: 'Total Projects', value: content.projects.length, tab: 'projects' as AdminTabId },
          { label: 'Gallery Images', value: content.gallery.length, tab: 'gallery' as AdminTabId },
          { label: 'Video Entries', value: content.videos.length, tab: 'videos' as AdminTabId },
          { label: 'Draft / Hidden', value: totalHidden, tab: 'dashboard' as AdminTabId },
        ].map((metric) => (
          <button
            key={metric.label}
            type="button"
            onClick={() => onSelectTab(metric.tab)}
            className="text-left rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-5 hover:border-[#1B4D3E] dark:hover:border-[#34D399] transition-colors"
          >
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">{metric.label}</p>
            <p className="font-display text-3xl font-bold mt-2 tabular-nums">
              {metric.value}
            </p>
          </button>
        ))}
      </div>

      {/* Quick Actions & Data Backup */}
      <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold">Demo Controls & Data Backup</h2>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
              Last saved: {lastSavedAt ? new Date(lastSavedAt).toLocaleString() : 'Default demo state'} ·
              IndexedDB: {storageStatus.indexedDbAvailable ? 'Active' : 'Unavailable'} ·
              LocalStorage: {storageStatus.localStorageAvailable ? 'Active' : 'Unavailable'}
            </p>
          </div>

          <a
            href={buildHashHref('/')}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-xs font-semibold whitespace-nowrap shrink-0"
          >
            <span>Preview Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs font-semibold hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON Backup</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs font-semibold hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON Backup</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="sr-only"
          />

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-300 dark:border-red-900/60 text-red-700 dark:text-red-400 bg-red-50/50 dark:bg-red-950/20 text-xs font-semibold hover:bg-red-100/70 dark:hover:bg-red-950/40"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Content</span>
          </button>
        </div>

        {feedback && (
          <p
            className={`text-xs font-medium ${
              feedback.type === 'err'
                ? 'text-red-600 dark:text-red-400'
                : 'text-[#1B4D3E] dark:text-[#34D399]'
            }`}
          >
            {feedback.text}
          </p>
        )}

        {confirmReset && (
          <div className="p-4 rounded-lg border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5 text-xs">
              <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <p>
                Confirm reset: This will restore all sample content and remove locally uploaded
                images and videos from this browser.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-md border border-[#D4D8CE] dark:border-[#2A342F] bg-white dark:bg-[#141917] text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
              >
                Yes, Reset Demo
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Section Jumps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            tab: 'content' as AdminTabId,
            title: 'Site Content & SEO',
            desc: 'Edit business name, logo, hero copy, about story, contact info, and SEO metadata.',
          },
          {
            tab: 'services' as AdminTabId,
            title: 'Services Manager',
            desc: 'Create, edit, reorder, publish, or hide landscaping and construction services.',
          },
          {
            tab: 'projects' as AdminTabId,
            title: 'Projects & Before/After',
            desc: 'Manage portfolio entries, before-and-after pairs, gallery shots, and video links.',
          },
          {
            tab: 'gallery' as AdminTabId,
            title: 'Photo Gallery Manager',
            desc: 'Upload local images to IndexedDB or link URLs with captions, alt text, and ordering.',
          },
          {
            tab: 'videos' as AdminTabId,
            title: 'Video Manager',
            desc: 'Paste YouTube, Facebook, or Instagram URLs or upload local demonstration MP4/WebM clips.',
          },
          {
            tab: 'reviews' as AdminTabId,
            title: 'Reviews & Social Links',
            desc: 'Configure Google review URL, social profiles, and verified customer review quotes.',
          },
        ].map((card) => (
          <button
            key={card.tab}
            type="button"
            onClick={() => onSelectTab(card.tab)}
            className="text-left rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-5 hover:border-[#1B4D3E] dark:hover:border-[#34D399] transition-colors space-y-1.5"
          >
            <h3 className="font-display text-base font-bold">{card.title}</h3>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              {card.desc}
            </p>
          </button>
        ))}
      </div>

      {/* Handover & Verification Checklist */}
      <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold">
            Owner Handover & Business Verification Checklist
          </h2>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
            Summary of verified public business details versus sample or unverified fields awaiting owner confirmation.
          </p>
        </div>

        <div className="divide-y divide-[#E2E4DD] dark:divide-[#242C28]">
          {VERIFICATION_HANDOVER_NOTES.map((item) => (
            <div
              key={item.field}
              className="py-3 flex flex-col sm:flex-row sm:items-start justify-between gap-2 text-xs"
            >
              <div className="space-y-0.5">
                <p className="font-semibold text-[#141816] dark:text-[#F3F4F1]">{item.field}</p>
                <p className="text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">{item.note}</p>
              </div>
              <span className="font-mono text-[11px] shrink-0 text-[#525A55] dark:text-[#9CA6A0]">
                {item.status === 'verified'
                  ? 'Verified'
                  : item.status === 'unverified'
                  ? 'Needs Confirmation'
                  : 'Sample Demo'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
