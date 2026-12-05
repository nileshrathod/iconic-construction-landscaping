import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import type { VideoEntry } from '../../types/site';
import { MAX_VIDEO_UPLOAD_BYTES } from '../../utils/storage';
import { getProviderLabel, parseVideoUrl } from '../../utils/videoParser';
import { VideoPlayerCard } from '../VideoPlayerCard';

export function AdminVideosTab() {
  const { content, replaceVideos, uploadMediaFile, removeMediaBlob } = useSiteData();
  const sorted = [...content.videos].sort((a, b) => a.order - b.order);

  const [mode, setMode] = useState<'url' | 'upload'>('url');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [rawUrl, setRawUrl] = useState('');
  const [uploadedBlobId, setUploadedBlobId] = useState<string>('');
  const [published, setPublished] = useState(true);
  const [isSampleDemo, setIsSampleDemo] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    type: 'idle' | 'uploading' | 'ok' | 'err';
    message: string;
  }>({ type: 'idle', message: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const parsedPreview = useMemo(() => {
    if (mode !== 'url' || !rawUrl.trim()) return null;
    return parseVideoUrl(rawUrl);
  }, [mode, rawUrl]);

  const openNew = () => {
    setEditingId(null);
    setMode('url');
    setTitle('');
    setDescription('');
    setRawUrl('');
    setUploadedBlobId('');
    setPublished(true);
    setIsSampleDemo(false);
    setFormError(null);
    setUploadStatus({ type: 'idle', message: '' });
    setFormOpen(true);
  };

  const openEdit = (video: VideoEntry) => {
    setEditingId(video.id);
    setMode(video.provider === 'uploaded' ? 'upload' : 'url');
    setTitle(video.title);
    setDescription(video.description);
    setRawUrl(video.sourceUrl);
    setUploadedBlobId(video.mediaBlobId || '');
    setPublished(video.published);
    setIsSampleDemo(video.isSampleDemo);
    setFormError(null);
    setUploadStatus({ type: 'idle', message: '' });
    setFormOpen(true);
  };

  const handleVideoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadStatus({ type: 'uploading', message: 'Storing video file in browser IndexedDB...' });
    const res = await uploadMediaFile(file, 'video');
    if (!res.ok || !res.blobId) {
      setUploadStatus({ type: 'err', message: res.errorMessage || 'Video upload failed.' });
      return;
    }

    setUploadedBlobId(res.blobId);
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^.]+$/, ''));
    }
    setUploadStatus({
      type: 'ok',
      message: `Saved "${file.name}" (${(file.size / (1024 * 1024)).toFixed(1)} MB) locally in IndexedDB.`,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (mode === 'url') {
      const parsed = parseVideoUrl(rawUrl);
      if (!parsed.valid || !parsed.provider) {
        setFormError(parsed.error || 'Please enter a valid YouTube, Facebook, or Instagram URL.');
        return;
      }

      const entry: VideoEntry = {
        id: editingId || `vid_${Date.now()}`,
        title: title.trim() || `${getProviderLabel(parsed.provider)} Video`,
        description: description.trim(),
        provider: parsed.provider,
        sourceUrl: parsed.normalizedUrl,
        embedUrl: parsed.embedUrl,
        order: editingId
          ? content.videos.find((v) => v.id === editingId)?.order ?? sorted.length + 1
          : sorted.length + 1,
        published,
        isSampleDemo,
      };

      const nextList = editingId
        ? content.videos.map((v) => (v.id === editingId ? entry : v))
        : [...content.videos, entry];
      await replaceVideos(nextList);
      setFormOpen(false);
    } else {
      if (!uploadedBlobId) {
        setFormError('Please upload an MP4 or WebM video file first.');
        return;
      }

      const entry: VideoEntry = {
        id: editingId || `vid_${Date.now()}`,
        title: title.trim() || 'Uploaded Demonstration Video',
        description: description.trim(),
        provider: 'uploaded',
        sourceUrl: '',
        mediaBlobId: uploadedBlobId,
        order: editingId
          ? content.videos.find((v) => v.id === editingId)?.order ?? sorted.length + 1
          : sorted.length + 1,
        published,
        isSampleDemo,
      };

      const nextList = editingId
        ? content.videos.map((v) => (v.id === editingId ? entry : v))
        : [...content.videos, entry];
      await replaceVideos(nextList);
      setFormOpen(false);
    }
  };

  const togglePublish = async (id: string) => {
    await replaceVideos(
      content.videos.map((v) => (v.id === id ? { ...v, published: !v.published } : v))
    );
  };

  const moveItem = async (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= sorted.length) return;
    const copy = [...sorted];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    await replaceVideos(copy.map((item, idx) => ({ ...item, order: idx + 1 })));
  };

  const deleteItem = async (video: VideoEntry) => {
    if (video.mediaBlobId) {
      await removeMediaBlob(video.mediaBlobId);
    }
    const filtered = sorted
      .filter((v) => v.id !== video.id)
      .map((item, idx) => ({ ...item, order: idx + 1 }));
    await replaceVideos(filtered);
    setConfirmDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold">Video Management</h2>
          <p className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
            Add videos from YouTube, Facebook, or Instagram URLs with automatic provider detection and live preview, or upload local MP4/WebM clips (max {(MAX_VIDEO_UPLOAD_BYTES / (1024 * 1024)).toFixed(0)} MB) into browser IndexedDB.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-xs font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Video</span>
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSave}
          className="rounded-xl border border-[#1B4D3E] dark:border-[#34D399] bg-white dark:bg-[#141917] p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-base font-bold">
              {editingId ? 'Edit Video Entry' : 'Add Video Entry'}
            </h3>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EAECE6] dark:bg-[#0C0F0E] border border-[#E2E4DD] dark:border-[#242C28]">
              <button
                type="button"
                onClick={() => setMode('url')}
                className={`px-3 py-1 rounded-md text-xs font-semibold ${
                  mode === 'url'
                    ? 'bg-white dark:bg-[#1F2723] text-[#141816] dark:text-[#F3F4F1] shadow-sm'
                    : 'text-[#525A55] dark:text-[#9CA6A0]'
                }`}
              >
                YouTube / Facebook / Instagram URL
              </button>
              <button
                type="button"
                onClick={() => setMode('upload')}
                className={`px-3 py-1 rounded-md text-xs font-semibold ${
                  mode === 'upload'
                    ? 'bg-white dark:bg-[#1F2723] text-[#141816] dark:text-[#F3F4F1] shadow-sm'
                    : 'text-[#525A55] dark:text-[#9CA6A0]'
                }`}
              >
                Upload Local Video File
              </button>
            </div>
          </div>

          {mode === 'url' ? (
            <div className="space-y-4">
              <label className="space-y-1.5 block">
                <span className="text-xs font-semibold">
                  Video URL (YouTube, Facebook, or Instagram) *
                </span>
                <input
                  type="url"
                  value={rawUrl}
                  onChange={(e) => setRawUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or facebook.com/.../videos/... or instagram.com/reel/..."
                  className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
                />
              </label>

              {parsedPreview && (
                <div className="space-y-3">
                  {!parsedPreview.valid ? (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 text-xs text-red-700 dark:text-red-300">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{parsedPreview.error}</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start gap-2 p-3 rounded-lg bg-[#F1F2EE] dark:bg-[#1B221F] border border-[#D4D8CE] dark:border-[#2B3631] text-xs">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#1B4D3E] dark:text-[#34D399]" />
                        <div className="space-y-1">
                          <p className="font-semibold">
                            Detected provider: {parsedPreview.provider && getProviderLabel(parsedPreview.provider)}
                          </p>
                          {parsedPreview.warning && (
                            <p className="text-[#525A55] dark:text-[#9CA6A0]">
                              {parsedPreview.warning}
                            </p>
                          )}
                        </div>
                      </div>

                      {parsedPreview.provider && (
                        <div className="max-w-lg">
                          <VideoPlayerCard
                            compact
                            video={{
                              id: 'admin-preview',
                              title: title.trim() || 'Live Video Preview',
                              description: '',
                              provider: parsedPreview.provider,
                              sourceUrl: parsedPreview.normalizedUrl,
                              embedUrl: parsedPreview.embedUrl,
                              order: 1,
                              published: true,
                              isSampleDemo: false,
                            }}
                          />
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs font-semibold cursor-pointer hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]">
                  <Upload className="w-4 h-4" />
                  <span>Select Video File (MP4 / WebM / MOV, max 25 MB)</span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime,video/ogg"
                    onChange={handleVideoFile}
                    className="sr-only"
                  />
                </label>
              </div>
              {uploadStatus.type !== 'idle' && (
                <p
                  className={`text-xs ${
                    uploadStatus.type === 'err'
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-[#1B4D3E] dark:text-[#34D399]'
                  }`}
                >
                  {uploadStatus.message}
                </p>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">Video Title</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Interlocking Patio Build Walkthrough"
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-semibold">Description (Optional)</span>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
              />
            </label>
          </div>

          {formError && (
            <p className="text-xs text-red-600 dark:text-red-400 font-medium">{formError}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#E2E4DD] dark:border-[#242C28]">
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                />
                <span>Published</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isSampleDemo}
                  onChange={(e) => setIsSampleDemo(e.target.checked)}
                />
                <span>Mark as Sample Demo</span>
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="px-4 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:text-[#07140F] text-white text-xs font-semibold"
              >
                Save Video
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Video List */}
      <div className="space-y-3">
        {sorted.map((vid, idx) => (
          <div
            key={vid.id}
            className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525A55] dark:text-[#9CA6A0]">
                <span className="font-mono tabular-nums">#{vid.order}</span>
                <span>·</span>
                <span>{getProviderLabel(vid.provider)}</span>
                <span>·</span>
                <span>{vid.published ? 'Published' : 'Hidden'}</span>
              </div>
              <h3 className="font-display text-sm font-bold truncate">{vid.title}</h3>
              {vid.sourceUrl && (
                <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] truncate max-w-xl">
                  {vid.sourceUrl}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveItem(idx, -1)}
                aria-label={`Move ${vid.title} up`}
                className="p-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] disabled:opacity-40"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === sorted.length - 1}
                onClick={() => moveItem(idx, 1)}
                aria-label={`Move ${vid.title} down`}
                className="p-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] disabled:opacity-40"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => togglePublish(vid.id)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
              >
                {vid.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{vid.published ? 'Published' : 'Hidden'}</span>
              </button>
              <button
                type="button"
                onClick={() => openEdit(vid)}
                className="px-3 py-1.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] text-xs font-semibold"
              >
                Edit
              </button>

              {confirmDeleteId === vid.id ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => deleteItem(vid)}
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
                  onClick={() => setConfirmDeleteId(vid.id)}
                  aria-label={`Delete ${vid.title}`}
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
