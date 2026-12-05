import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { BUNDLED_DEMO_IMAGES } from '../../data/defaultContent';
import { useSiteData } from '../../context/SiteDataContext';
import type { ServiceItem } from '../../types/site';
import { ImageWithFallback } from '../ImageWithFallback';
import { ImageInputControl } from './ImageInputControl';

export function AdminServicesTab() {
  const { content, replaceServices } = useSiteData();
  const sorted = [...content.services].sort((a, b) => a.order - b.order);

  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const startNew = () => {
    setEditing({
      id: `srv_${Date.now()}`,
      title: '',
      category: 'Landscaping',
      description: '',
      imageUrl: BUNDLED_DEMO_IMAGES.serviceLawnGardenImg,
      imageAlt: 'Landscaping project photograph',
      ctaLabel: 'Request a Quote',
      ctaTarget: '/contact',
      exampleHighlights: ['On-site consultation & material spec'],
      order: sorted.length + 1,
      published: true,
      isSampleDemo: true,
    });
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const exists = content.services.some((s) => s.id === editing.id);
    const nextList = exists
      ? content.services.map((s) => (s.id === editing.id ? editing : s))
      : [...content.services, editing];
    await replaceServices(nextList);
    setEditing(null);
  };

  const togglePublish = async (id: string) => {
    await replaceServices(
      content.services.map((s) => (s.id === id ? { ...s, published: !s.published } : s))
    );
  };

  const moveItem = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;
    const copy = [...sorted];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    const reindexed = copy.map((item, idx) => ({ ...item, order: idx + 1 }));
    await replaceServices(reindexed);
  };

  const deleteItem = async (id: string) => {
    const filtered = sorted
      .filter((s) => s.id !== id)
      .map((item, idx) => ({ ...item, order: idx + 1 }));
    await replaceServices(filtered);
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold">Services Management</h2>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
            Add, edit, reorder, publish, or hide service cards shown on the public website.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-xs font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSaveItem}
          className="rounded-xl border border-[#1B4D3E] dark:border-[#34D399] bg-white dark:bg-[#141917] p-6 space-y-5"
        >
          <h3 className="font-display text-base font-bold">
            {content.services.some((s) => s.id === editing.id)
              ? 'Edit Service'
              : 'New Service'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">Service Title *</span>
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
            <label className="space-y-1.5 block md:col-span-2">
              <span className="text-xs font-semibold">Description</span>
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">CTA Button Label</span>
              <input
                type="text"
                value={editing.ctaLabel}
                onChange={(e) => setEditing({ ...editing, ctaLabel: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">Image Alt Text</span>
              <input
                type="text"
                value={editing.imageAlt}
                onChange={(e) => setEditing({ ...editing, imageAlt: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block md:col-span-2">
              <span className="text-xs font-semibold">Key Highlights (one per line)</span>
              <textarea
                rows={3}
                value={editing.exampleHighlights.join('\n')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    exampleHighlights: e.target.value
                      .split('\n')
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
          </div>

          <ImageInputControl
            label="Service Card Image"
            value={editing.imageUrl}
            onChange={(url) => setEditing({ ...editing, imageUrl: url })}
          />

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E2E4DD] dark:border-[#242C28]">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                <span>Published on website</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.isSampleDemo}
                  onChange={(e) =>
                    setEditing({ ...editing, isSampleDemo: e.target.checked })
                  }
                />
                <span>Mark as Sample Demo</span>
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
                Save Service
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Existing Services List */}
      <div className="space-y-3">
        {sorted.map((srv, idx) => (
          <div
            key={srv.id}
            className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-20 h-14 rounded-lg overflow-hidden border border-[#E2E4DD] dark:border-[#242C28] shrink-0">
                <ImageWithFallback src={srv.imageUrl} alt={srv.imageAlt} title={srv.title} />
              </div>
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  <span className="font-mono tabular-nums">#{srv.order}</span>
                  <span>·</span>
                  <span>{srv.category}</span>
                  <span>·</span>
                  <span>{srv.published ? 'Published' : 'Hidden'}</span>
                </div>
                <h3 className="font-display text-sm font-bold truncate">{srv.title}</h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveItem(idx, -1)}
                aria-label={`Move ${srv.title} up`}
                className="p-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] disabled:opacity-40"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === sorted.length - 1}
                onClick={() => moveItem(idx, 1)}
                aria-label={`Move ${srv.title} down`}
                className="p-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] disabled:opacity-40"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => togglePublish(srv.id)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
              >
                {srv.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{srv.published ? 'Published' : 'Hidden'}</span>
              </button>
              <button
                type="button"
                onClick={() => setEditing(srv)}
                className="px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold hover:bg-[#F1F2EE] dark:hover:bg-[#1D2421]"
              >
                Edit
              </button>

              {confirmDeleteId === srv.id ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => deleteItem(srv.id)}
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
                  onClick={() => setConfirmDeleteId(srv.id)}
                  aria-label={`Delete ${srv.title}`}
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
