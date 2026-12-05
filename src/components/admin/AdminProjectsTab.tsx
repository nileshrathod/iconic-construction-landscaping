import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { BUNDLED_DEMO_IMAGES } from '../../data/defaultContent';
import { useSiteData } from '../../context/SiteDataContext';
import type { ProjectItem } from '../../types/site';
import { parseVideoUrl } from '../../utils/videoParser';
import { ImageWithFallback } from '../ImageWithFallback';
import { ImageInputControl } from './ImageInputControl';

export function AdminProjectsTab() {
  const { content, replaceProjects } = useSiteData();
  const sorted = [...content.projects].sort((a, b) => a.order - b.order);

  const [editing, setEditing] = useState<ProjectItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [videoError, setVideoError] = useState<string | null>(null);

  const startNew = () => {
    setVideoError(null);
    setEditing({
      id: `proj_${Date.now()}`,
      title: '',
      category: 'Hardscaping',
      locationLabel: 'Regina, SK',
      summary: '',
      description: '',
      coverImageUrl: BUNDLED_DEMO_IMAGES.serviceHardscapingImg,
      coverImageAlt: 'Completed outdoor project cover photo',
      galleryImageUrls: [BUNDLED_DEMO_IMAGES.serviceHardscapingImg],
      beforeImageUrl: '',
      beforeImageAlt: '',
      afterImageUrl: '',
      afterImageAlt: '',
      videoUrl: '',
      scopeItems: ['Site preparation & grading'],
      order: sorted.length + 1,
      published: true,
      featured: false,
      isSampleDemo: true,
    });
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;

    if (editing.videoUrl && editing.videoUrl.trim()) {
      const parsed = parseVideoUrl(editing.videoUrl);
      if (!parsed.valid) {
        setVideoError(parsed.error || 'Unsupported video URL.');
        return;
      }
    }
    setVideoError(null);

    const exists = content.projects.some((p) => p.id === editing.id);
    const nextList = exists
      ? content.projects.map((p) => (p.id === editing.id ? editing : p))
      : [...content.projects, editing];
    await replaceProjects(nextList);
    setEditing(null);
  };

  const togglePublish = async (id: string) => {
    await replaceProjects(
      content.projects.map((p) => (p.id === id ? { ...p, published: !p.published } : p))
    );
  };

  const moveItem = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;
    const copy = [...sorted];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    const reindexed = copy.map((item, idx) => ({ ...item, order: idx + 1 }));
    await replaceProjects(reindexed);
  };

  const deleteItem = async (id: string) => {
    const filtered = sorted
      .filter((p) => p.id !== id)
      .map((item, idx) => ({ ...item, order: idx + 1 }));
    await replaceProjects(filtered);
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold">Projects & Portfolio Management</h2>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
            Manage project cards, before-and-after comparison pairs, optional videos, and publication status.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-xs font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSaveItem}
          className="rounded-xl border border-[#1B4D3E] dark:border-[#34D399] bg-white dark:bg-[#141917] p-6 space-y-6"
        >
          <h3 className="font-display text-base font-bold">
            {content.projects.some((p) => p.id === editing.id)
              ? 'Edit Project'
              : 'New Project'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="space-y-1.5 block md:col-span-2">
              <span className="text-xs font-semibold">Project Title *</span>
              <input
                required
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">Category</span>
              <input
                type="text"
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">Location Label</span>
              <input
                type="text"
                value={editing.locationLabel}
                onChange={(e) => setEditing({ ...editing, locationLabel: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block md:col-span-2">
              <span className="text-xs font-semibold">Short Summary</span>
              <input
                type="text"
                value={editing.summary}
                onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block md:col-span-3">
              <span className="text-xs font-semibold">Full Description</span>
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block md:col-span-2">
              <span className="text-xs font-semibold">
                Scope Items (one per line)
              </span>
              <textarea
                rows={3}
                value={editing.scopeItems.join('\n')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    scopeItems: e.target.value
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">Optional Video URL</span>
              <input
                type="url"
                value={editing.videoUrl || ''}
                onChange={(e) => setEditing({ ...editing, videoUrl: e.target.value })}
                placeholder="YouTube, Facebook, or Instagram URL"
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
              {videoError && (
                <span className="text-xs text-red-600 dark:text-red-400 block">
                  {videoError}
                </span>
              )}
            </label>
          </div>

          <ImageInputControl
            label="Cover Image"
            value={editing.coverImageUrl}
            onChange={(url) =>
              setEditing({
                ...editing,
                coverImageUrl: url,
                galleryImageUrls: editing.galleryImageUrls.length
                  ? [url, ...editing.galleryImageUrls.slice(1)]
                  : [url],
              })
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-[#E2E4DD] dark:border-[#242C28]">
            <ImageInputControl
              label="Optional Before Image"
              value={editing.beforeImageUrl || ''}
              onChange={(url) =>
                setEditing({
                  ...editing,
                  beforeImageUrl: url,
                  beforeImageAlt: url ? `${editing.title || 'Project'} before photo` : '',
                })
              }
              allowClear
            />
            <ImageInputControl
              label="Optional After Image"
              value={editing.afterImageUrl || ''}
              onChange={(url) =>
                setEditing({
                  ...editing,
                  afterImageUrl: url,
                  afterImageAlt: url ? `${editing.title || 'Project'} after photo` : '',
                })
              }
              allowClear
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#E2E4DD] dark:border-[#242C28]">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                <span>Published</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.featured}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                />
                <span>Featured on Home</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.isSampleDemo}
                  onChange={(e) =>
                    setEditing({ ...editing, isSampleDemo: e.target.checked })
                  }
                />
                <span>Sample Demo Disclosure</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:text-[#07140F] text-white text-xs font-semibold"
              >
                Save Project
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Existing Projects */}
      <div className="space-y-3">
        {sorted.map((proj, idx) => (
          <div
            key={proj.id}
            className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-20 h-14 rounded-lg overflow-hidden border border-[#E2E4DD] dark:border-[#242C28] shrink-0">
                <ImageWithFallback
                  src={proj.coverImageUrl}
                  alt={proj.coverImageAlt}
                  title={proj.title}
                />
              </div>
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  <span className="font-mono tabular-nums">#{proj.order}</span>
                  <span>·</span>
                  <span>{proj.category}</span>
                  {proj.featured && (
                    <>
                      <span>·</span>
                      <span>Featured</span>
                    </>
                  )}
                  <span>·</span>
                  <span>{proj.published ? 'Published' : 'Hidden'}</span>
                </div>
                <h3 className="font-display text-sm font-bold truncate">{proj.title}</h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveItem(idx, -1)}
                aria-label={`Move ${proj.title} up`}
                className="p-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] disabled:opacity-40"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === sorted.length - 1}
                onClick={() => moveItem(idx, 1)}
                aria-label={`Move ${proj.title} down`}
                className="p-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] disabled:opacity-40"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => togglePublish(proj.id)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
              >
                {proj.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{proj.published ? 'Published' : 'Hidden'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setVideoError(null);
                  setEditing(proj);
                }}
                className="px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold hover:bg-[#F1F2EE] dark:hover:bg-[#1D2421]"
              >
                Edit
              </button>

              {confirmDeleteId === proj.id ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => deleteItem(proj.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-2.5 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(proj.id)}
                  aria-label={`Delete ${proj.title}`}
                  className="p-2 rounded-lg border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
