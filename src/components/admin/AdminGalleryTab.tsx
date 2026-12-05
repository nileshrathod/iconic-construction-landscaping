import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Star, Trash2 } from 'lucide-react';
import { BUNDLED_DEMO_IMAGES } from '../../data/defaultContent';
import { useSiteData } from '../../context/SiteDataContext';
import type { GalleryImage } from '../../types/site';
import { isIdbMediaUrl } from '../../utils/storage';
import { ImageWithFallback } from '../ImageWithFallback';
import { ImageInputControl } from './ImageInputControl';

export function AdminGalleryTab() {
  const { content, replaceGallery, removeMediaBlob } = useSiteData();
  const sorted = [...content.gallery].sort((a, b) => a.order - b.order);

  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const startNew = () => {
    setEditing({
      id: `gal_${Date.now()}`,
      title: '',
      caption: '',
      altText: '',
      category: 'Hardscaping',
      imageUrl: BUNDLED_DEMO_IMAGES.serviceHardscapingImg,
      featured: false,
      published: true,
      order: sorted.length + 1,
      isSampleDemo: false,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const sanitized: GalleryImage = {
      ...editing,
      altText: editing.altText.trim() || editing.title.trim(),
    };
    const exists = content.gallery.some((g) => g.id === sanitized.id);
    const nextList = exists
      ? content.gallery.map((g) => (g.id === sanitized.id ? sanitized : g))
      : [...content.gallery, sanitized];
    await replaceGallery(nextList);
    setEditing(null);
  };

  const togglePublish = async (id: string) => {
    await replaceGallery(
      content.gallery.map((g) => (g.id === id ? { ...g, published: !g.published } : g))
    );
  };

  const toggleFeatured = async (id: string) => {
    await replaceGallery(
      content.gallery.map((g) => (g.id === id ? { ...g, featured: !g.featured } : g))
    );
  };

  const moveItem = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;
    const copy = [...sorted];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    await replaceGallery(copy.map((item, idx) => ({ ...item, order: idx + 1 })));
  };

  const deleteItem = async (item: GalleryImage) => {
    if (isIdbMediaUrl(item.imageUrl)) {
      await removeMediaBlob(item.imageUrl);
    }
    const filtered = sorted
      .filter((g) => g.id !== item.id)
      .map((g, idx) => ({ ...g, order: idx + 1 }));
    await replaceGallery(filtered);
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold">Photo Gallery Management</h2>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
            Upload images from your device (stored in browser IndexedDB) or add direct image URLs with captions, alt text, and ordering.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-xs font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Photo</span>
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-[#1B4D3E] dark:border-[#34D399] bg-white dark:bg-[#141917] p-6 space-y-5"
        >
          <h3 className="font-display text-base font-bold">
            {content.gallery.some((g) => g.id === editing.id)
              ? 'Edit Gallery Photo'
              : 'New Gallery Photo'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">Title *</span>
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
              <span className="text-xs font-semibold">Caption</span>
              <input
                type="text"
                value={editing.caption}
                onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block md:col-span-2">
              <span className="text-xs font-semibold">Accessible Alt Text</span>
              <input
                type="text"
                value={editing.altText}
                onChange={(e) => setEditing({ ...editing, altText: e.target.value })}
                placeholder="Describe what is visible in the photograph"
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
          </div>

          <ImageInputControl
            label="Gallery Image File or URL"
            value={editing.imageUrl}
            onChange={(url) => setEditing({ ...editing, imageUrl: url })}
          />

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
                <span>Featured Image</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.isSampleDemo}
                  onChange={(e) =>
                    setEditing({ ...editing, isSampleDemo: e.target.checked })
                  }
                />
                <span>Mark as Sample Photo</span>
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
                Save Photo
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Gallery Grid List */}
      <div className="space-y-3">
        {sorted.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-20 h-14 rounded-lg overflow-hidden border border-[#E2E4DD] dark:border-[#242C28] shrink-0">
                <ImageWithFallback
                  src={item.imageUrl}
                  alt={item.altText}
                  title={item.title}
                />
              </div>
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  <span className="font-mono tabular-nums">#{item.order}</span>
                  <span>·</span>
                  <span>{item.category}</span>
                  {item.featured && (
                    <>
                      <span>·</span>
                      <span>Featured</span>
                    </>
                  )}
                  <span>·</span>
                  <span>{item.published ? 'Published' : 'Hidden'}</span>
                </div>
                <h3 className="font-display text-sm font-bold truncate">{item.title}</h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveItem(idx, -1)}
                aria-label={`Move ${item.title} up`}
                className="p-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] disabled:opacity-40"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === sorted.length - 1}
                onClick={() => moveItem(idx, 1)}
                aria-label={`Move ${item.title} down`}
                className="p-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] disabled:opacity-40"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => toggleFeatured(item.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${
                  item.featured
                    ? 'border-[#D97706] text-[#B45309] dark:text-[#F59E0B]'
                    : 'border-[#D4D8CE] dark:border-[#2A342F]'
                }`}
              >
                <Star className={`w-3.5 h-3.5 ${item.featured ? 'fill-current' : ''}`} />
                <span>Featured</span>
              </button>
              <button
                type="button"
                onClick={() => togglePublish(item.id)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
              >
                {item.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{item.published ? 'Published' : 'Hidden'}</span>
              </button>
              <button
                type="button"
                onClick={() => setEditing(item)}
                className="px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
              >
                Edit
              </button>

              {confirmDeleteId === item.id ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => deleteItem(item)}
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
                  onClick={() => setConfirmDeleteId(item.id)}
                  aria-label={`Delete ${item.title}`}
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
