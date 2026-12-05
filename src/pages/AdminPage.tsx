import React, { useState } from 'react';
import { AlertTriangle, Info, Lock, ShieldAlert, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { AdminContentTab } from '../components/admin/AdminContentTab';
import { AdminDashboardTab, type AdminTabId } from '../components/admin/AdminDashboardTab';
import { AdminGalleryTab } from '../components/admin/AdminGalleryTab';
import { AdminProjectsTab } from '../components/admin/AdminProjectsTab';
import { AdminReviewsSocialTab } from '../components/admin/AdminReviewsSocialTab';
import { AdminServicesTab } from '../components/admin/AdminServicesTab';
import { AdminVideosTab } from '../components/admin/AdminVideosTab';

const ADMIN_TABS: Array<{ id: AdminTabId; label: string }> = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'content', label: 'Site Content & SEO' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Photo Gallery' },
  { id: 'videos', label: 'Videos' },
  { id: 'reviews', label: 'Reviews & Social' },
];

export function AdminPage() {
  const { content, storageStatus, saveError, clearSaveError } = useSiteData();
  const [activeTab, setActiveTab] = useState<AdminTabId>('dashboard');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  const isLocked = content.config.adminPinEnabled && !unlocked;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === content.config.adminPinCode) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect demonstration PIN.');
    }
  };

  return (
    <div className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header & Demo Disclosure */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#34D399]">
                Demonstration Content Manager
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
                {content.config.businessName} — Admin Panel
              </h1>
            </div>
          </div>

          {/* Mandatory Static Browser-Only Limitations Notice */}
          <div className="rounded-xl border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F1F2EE] dark:bg-[#141917] p-4 sm:p-5 flex items-start gap-3">
            <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#1B4D3E] dark:text-[#34D399]" />
            <div className="space-y-1 text-xs text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              <p className="font-semibold text-[#141816] dark:text-[#F3F4F1]">
                Browser-Local Demonstration Mode (No Backend Database)
              </p>
              <p>
                Edits made here are saved locally in your browser (IndexedDB for images, videos,
                and content; LocalStorage for theme preferences). Changes appear immediately on
                this device across refreshes, but are <strong>not</strong> shared across other
                browsers or devices, and clearing browser data removes local edits. Uploaded local
                files do not become public website assets until a backend/CMS workflow is added.
              </p>
            </div>
          </div>

          {storageStatus.warningMessage && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-4 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{storageStatus.warningMessage}</span>
            </div>
          )}

          {saveError && (
            <div className="rounded-xl border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-4 flex items-center justify-between gap-3 text-xs text-red-800 dark:text-red-200">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{saveError}</span>
              </div>
              <button
                type="button"
                onClick={clearSaveError}
                aria-label="Dismiss storage error"
                className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/40"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {isLocked ? (
          <div className="max-w-md mx-auto rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-[#1B4D3E] dark:text-[#34D399]" />
              <h2 className="font-display text-lg font-bold">Demonstration PIN Gate</h2>
            </div>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              This optional client-side PIN screen prevents casual edits during live demos. Because
              this static site has no authentication server, client-side PIN checks do not
              cryptographically protect browser-local data.
            </p>
            <form onSubmit={handlePinSubmit} className="space-y-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold">Enter Demo PIN</span>
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] font-mono text-sm"
                />
              </label>
              {pinError && (
                <p className="text-xs text-red-600 dark:text-red-400">{pinError}</p>
              )}
              <button
                type="submit"
                className="w-full px-4 py-2.5 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:text-[#07140F] text-white text-sm font-semibold"
              >
                Unlock Demo Admin
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Admin sections"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#EAECE6] dark:bg-[#141917] border border-[#E2E4DD] dark:border-[#242C28]"
            >
              {ADMIN_TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-white dark:bg-[#1F2723] text-[#141816] dark:text-[#F3F4F1] shadow-sm'
                        : 'text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F3F4F1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Admin Tab Panel */}
            <div>
              {activeTab === 'dashboard' && (
                <AdminDashboardTab onSelectTab={(tab) => setActiveTab(tab)} />
              )}
              {activeTab === 'content' && <AdminContentTab />}
              {activeTab === 'services' && <AdminServicesTab />}
              {activeTab === 'projects' && <AdminProjectsTab />}
              {activeTab === 'gallery' && <AdminGalleryTab />}
              {activeTab === 'videos' && <AdminVideosTab />}
              {activeTab === 'reviews' && <AdminReviewsSocialTab />}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
