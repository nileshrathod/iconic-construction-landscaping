import React, { useEffect, useState } from 'react';
import { Check, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import type { ReviewEntry } from '../../types/site';

export function AdminReviewsSocialTab() {
  const { content, updateConfig, replaceReviews } = useSiteData();

  const [googleReviewsUrl, setGoogleReviewsUrl] = useState(content.config.googleReviewsUrl);
  const [googleMapsUrl, setGoogleMapsUrl] = useState(content.config.googleMapsUrl);
  const [facebookUrl, setFacebookUrl] = useState(content.config.facebookUrl);
  const [instagramUrl, setInstagramUrl] = useState(content.config.instagramUrl);
  const [youtubeUrl, setYoutubeUrl] = useState(content.config.youtubeUrl);
  const [linksSaved, setLinksSaved] = useState(false);

  const [editingReview, setEditingReview] = useState<ReviewEntry | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setGoogleReviewsUrl(content.config.googleReviewsUrl);
    setGoogleMapsUrl(content.config.googleMapsUrl);
    setFacebookUrl(content.config.facebookUrl);
    setInstagramUrl(content.config.instagramUrl);
    setYoutubeUrl(content.config.youtubeUrl);
  }, [content.config]);

  const handleSaveLinks = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateConfig({
      googleReviewsUrl: googleReviewsUrl.trim(),
      googleMapsUrl: googleMapsUrl.trim(),
      facebookUrl: facebookUrl.trim(),
      instagramUrl: instagramUrl.trim(),
      youtubeUrl: youtubeUrl.trim(),
    });
    if (ok) {
      setLinksSaved(true);
      setTimeout(() => setLinksSaved(false), 2500);
    }
  };

  const startNewReview = () => {
    setEditingReview({
      id: `rev_${Date.now()}`,
      authorName: '',
      rating: 5,
      quote: '',
      sourceLabel: 'Google Review',
      sourceUrl: content.config.googleReviewsUrl,
      dateLabel: '',
      published: true,
      isVerified: true,
    });
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReview || !editingReview.authorName.trim() || !editingReview.quote.trim()) return;
    const exists = content.reviews.some((r) => r.id === editingReview.id);
    const nextList = exists
      ? content.reviews.map((r) => (r.id === editingReview.id ? editingReview : r))
      : [...content.reviews, editingReview];
    await replaceReviews(nextList);
    setEditingReview(null);
  };

  const togglePublishReview = async (id: string) => {
    await replaceReviews(
      content.reviews.map((r) => (r.id === id ? { ...r, published: !r.published } : r))
    );
  };

  const deleteReview = async (id: string) => {
    await replaceReviews(content.reviews.filter((r) => r.id !== id));
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-8">
      {/* Social & Google Review Links */}
      <form
        onSubmit={handleSaveLinks}
        className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold">Official Social & Google Links</h2>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
              Update official business profile URLs displayed in the header, footer, and reviews section.
            </p>
          </div>
          {linksSaved && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] dark:text-[#34D399]">
              <Check className="w-4 h-4" />
              Links Saved
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Google Reviews URL</span>
            <input
              type="url"
              value={googleReviewsUrl}
              onChange={(e) => setGoogleReviewsUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Google Maps Listing URL</span>
            <input
              type="url"
              value={googleMapsUrl}
              onChange={(e) => setGoogleMapsUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Facebook Page URL</span>
            <input
              type="url"
              value={facebookUrl}
              onChange={(e) => setFacebookUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold">Instagram URL (Optional)</span>
            <input
              type="url"
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              placeholder="https://www.instagram.com/..."
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
          <label className="space-y-1.5 block md:col-span-2">
            <span className="text-xs font-semibold">YouTube Channel URL (Optional)</span>
            <input
              type="url"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://www.youtube.com/@..."
              className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
            />
          </label>
        </div>

        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-xs font-semibold"
        >
          Save Social & Review Links
        </button>
      </form>

      {/* Manually Entered Verified Reviews */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold">Verified Review Excerpts</h2>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
              Only add genuine customer reviews copied verbatim with proper attribution and source link.
            </p>
          </div>
          <button
            type="button"
            onClick={startNewReview}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-xs font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add Verified Review</span>
          </button>
        </div>

        {editingReview && (
          <form
            onSubmit={handleSaveReview}
            className="rounded-xl border border-[#1B4D3E] dark:border-[#34D399] bg-white dark:bg-[#141917] p-6 space-y-4"
          >
            <h3 className="font-display text-base font-bold">
              {content.reviews.some((r) => r.id === editingReview.id)
                ? 'Edit Verified Review'
                : 'Add Verified Review Excerpt'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <label className="space-y-1.5 block">
                <span className="text-xs font-semibold">Reviewer Name *</span>
                <input
                  required
                  type="text"
                  value={editingReview.authorName}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, authorName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-semibold">Rating (1–5)</span>
                <select
                  value={editingReview.rating}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, rating: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-semibold">Source Label</span>
                <input
                  type="text"
                  value={editingReview.sourceLabel}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, sourceLabel: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
                />
              </label>
              <label className="space-y-1.5 block md:col-span-3">
                <span className="text-xs font-semibold">Source URL</span>
                <input
                  type="url"
                  value={editingReview.sourceUrl}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, sourceUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
                />
              </label>
              <label className="space-y-1.5 block md:col-span-3">
                <span className="text-xs font-semibold">Verbatim Review Quote *</span>
                <textarea
                  required
                  rows={3}
                  value={editingReview.quote}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, quote: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E2E4DD] dark:border-[#242C28]">
              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingReview.published}
                  onChange={(e) =>
                    setEditingReview({ ...editingReview, published: e.target.checked })
                  }
                />
                <span>Published on homepage</span>
              </label>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingReview(null)}
                  className="px-4 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:text-[#07140F] text-white text-xs font-semibold"
                >
                  Save Review
                </button>
              </div>
            </div>
          </form>
        )}

        {content.reviews.length === 0 ? (
          <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 text-xs text-[#525A55] dark:text-[#9CA6A0]">
            No manual review excerpts added yet. The homepage currently shows your verified Google listing link without fabricated quotes.
          </div>
        ) : (
          <div className="space-y-3">
            {content.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                    <span className="font-semibold text-[#141816] dark:text-[#F3F4F1]">
                      {rev.authorName}
                    </span>
                    <span>·</span>
                    <span>{rev.rating}/5</span>
                    <span>·</span>
                    <span>{rev.sourceLabel}</span>
                    <span>·</span>
                    <span>{rev.published ? 'Published' : 'Hidden'}</span>
                  </div>
                  <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] truncate max-w-2xl">
                    “{rev.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => togglePublishReview(rev.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
                  >
                    {rev.published ? (
                      <Eye className="w-3.5 h-3.5" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5" />
                    )}
                    <span>{rev.published ? 'Published' : 'Hidden'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingReview(rev)}
                    className="px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
                  >
                    Edit
                  </button>

                  {confirmDeleteId === rev.id ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => deleteReview(rev.id)}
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
                      onClick={() => setConfirmDeleteId(rev.id)}
                      aria-label={`Delete review by ${rev.authorName}`}
                      className="p-2 rounded-lg border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
