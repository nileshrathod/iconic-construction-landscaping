import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { DEFAULT_SITE_CONTENT } from '../data/defaultContent';
import type {
  GalleryImage,
  ProjectItem,
  ReviewEntry,
  ServiceItem,
  SiteConfig,
  SiteContentState,
  StorageStatus,
  VideoEntry,
} from '../types/site';
import {
  clearStoredSiteContent,
  deleteMediaBlob,
  exportSiteContentJson,
  extractIdbMediaId,
  isIdbMediaUrl,
  loadAllMediaBlobs,
  loadSiteContentFromStorage,
  MAX_IMAGE_UPLOAD_BYTES,
  MAX_VIDEO_UPLOAD_BYTES,
  parseImportedSiteContentJson,
  saveMediaBlob,
  saveSiteContentToStorage,
} from '../utils/storage';

interface SiteDataContextValue {
  content: SiteContentState;
  isLoaded: boolean;
  storageStatus: StorageStatus;
  saveError: string | null;
  lastSavedAt: string | null;
  resolveMediaUrl: (url: string | undefined) => string;
  updateConfig: (partial: Partial<SiteConfig>) => Promise<boolean>;
  replaceServices: (services: ServiceItem[]) => Promise<boolean>;
  replaceProjects: (projects: ProjectItem[]) => Promise<boolean>;
  replaceGallery: (gallery: GalleryImage[]) => Promise<boolean>;
  replaceVideos: (videos: VideoEntry[]) => Promise<boolean>;
  replaceReviews: (reviews: ReviewEntry[]) => Promise<boolean>;
  uploadMediaFile: (
    file: File,
    kind: 'image' | 'video'
  ) => Promise<{ ok: boolean; mediaUrl?: string; blobId?: string; errorMessage?: string }>;
  removeMediaBlob: (mediaUrlOrId: string) => Promise<void>;
  resetDemoContent: () => Promise<boolean>;
  exportJson: () => string;
  importJson: (rawJson: string) => Promise<{ ok: boolean; error?: string }>;
  clearSaveError: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContentState>(DEFAULT_SITE_CONTENT);
  const [isLoaded, setIsLoaded] = useState(false);
  const [storageStatus, setStorageStatus] = useState<StorageStatus>({
    indexedDbAvailable: true,
    localStorageAvailable: true,
    warningMessage: null,
  });
  const [saveError, setSaveError] = useState<string | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [objectUrls, setObjectUrls] = useState<Record<string, string>>({});
  const objectUrlsRef = useRef<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    async function hydrate() {
      const [{ content: loadedContent, status }, blobs] = await Promise.all([
        loadSiteContentFromStorage(),
        loadAllMediaBlobs(),
      ]);
      if (cancelled) return;

      const createdUrls: Record<string, string> = {};
      Object.entries(blobs).forEach(([id, blob]) => {
        createdUrls[id] = URL.createObjectURL(blob);
      });

      objectUrlsRef.current = createdUrls;
      setObjectUrls(createdUrls);
      setContent(loadedContent);
      setStorageStatus(status);
      setIsLoaded(true);
    }
    hydrate();

    return () => {
      cancelled = true;
      Object.values(objectUrlsRef.current).forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const persistState = useCallback(async (nextState: SiteContentState): Promise<boolean> => {
    const stamped: SiteContentState = {
      ...nextState,
      lastUpdatedIso: new Date().toISOString(),
    };
    setContent(stamped);
    const result = await saveSiteContentToStorage(stamped);
    if (!result.ok) {
      setSaveError(result.errorMessage ?? 'Unable to persist edits to browser storage.');
      return false;
    }
    setSaveError(null);
    setLastSavedAt(stamped.lastUpdatedIso);
    return true;
  }, []);

  const resolveMediaUrl = useCallback(
    (url: string | undefined): string => {
      if (!url) return '';
      if (isIdbMediaUrl(url)) {
        const id = extractIdbMediaId(url);
        return objectUrls[id] ?? '';
      }
      return url;
    },
    [objectUrls]
  );

  const updateConfig = useCallback(
    async (partial: Partial<SiteConfig>) => {
      return persistState({
        ...content,
        config: {
          ...content.config,
          ...partial,
        },
      });
    },
    [content, persistState]
  );

  const replaceServices = useCallback(
    async (services: ServiceItem[]) => persistState({ ...content, services }),
    [content, persistState]
  );

  const replaceProjects = useCallback(
    async (projects: ProjectItem[]) => persistState({ ...content, projects }),
    [content, persistState]
  );

  const replaceGallery = useCallback(
    async (gallery: GalleryImage[]) => persistState({ ...content, gallery }),
    [content, persistState]
  );

  const replaceVideos = useCallback(
    async (videos: VideoEntry[]) => persistState({ ...content, videos }),
    [content, persistState]
  );

  const replaceReviews = useCallback(
    async (reviews: ReviewEntry[]) => persistState({ ...content, reviews }),
    [content, persistState]
  );

  const uploadMediaFile = useCallback(
    async (file: File, kind: 'image' | 'video') => {
      if (kind === 'image') {
        if (!file.type.startsWith('image/')) {
          return {
            ok: false,
            errorMessage: 'Please select a valid image file (JPG, PNG, WebP, or SVG).',
          };
        }
        if (file.size > MAX_IMAGE_UPLOAD_BYTES) {
          return {
            ok: false,
            errorMessage: `Image exceeds the ${(MAX_IMAGE_UPLOAD_BYTES / (1024 * 1024)).toFixed(
              0
            )} MB browser storage limit.`,
          };
        }
      } else {
        const validVideoTypes = ['video/mp4', 'video/webm', 'video/quicktime', 'video/ogg'];
        if (!file.type.startsWith('video/') && !validVideoTypes.includes(file.type)) {
          return {
            ok: false,
            errorMessage: 'Please select a valid video file (MP4, WebM, MOV, or OGG).',
          };
        }
        if (file.size > MAX_VIDEO_UPLOAD_BYTES) {
          return {
            ok: false,
            errorMessage: `Video exceeds the ${(MAX_VIDEO_UPLOAD_BYTES / (1024 * 1024)).toFixed(
              0
            )} MB browser demonstration storage limit. Consider linking via YouTube, Facebook, or Instagram instead.`,
          };
        }
      }

      const saved = await saveMediaBlob(file);
      if (!saved.ok || !saved.entry) {
        return {
          ok: false,
          errorMessage: saved.errorMessage ?? 'Unable to store media file in browser.',
        };
      }

      const objUrl = URL.createObjectURL(saved.entry.blob);
      objectUrlsRef.current = {
        ...objectUrlsRef.current,
        [saved.entry.id]: objUrl,
      };
      setObjectUrls((prev) => ({
        ...prev,
        [saved.entry!.id]: objUrl,
      }));

      return {
        ok: true,
        mediaUrl: `idb://${saved.entry.id}`,
        blobId: saved.entry.id,
      };
    },
    []
  );

  const removeMediaBlob = useCallback(async (mediaUrlOrId: string) => {
    const id = isIdbMediaUrl(mediaUrlOrId)
      ? extractIdbMediaId(mediaUrlOrId)
      : mediaUrlOrId;
    if (!id) return;
    await deleteMediaBlob(id);
    if (objectUrlsRef.current[id]) {
      URL.revokeObjectURL(objectUrlsRef.current[id]);
      const next = { ...objectUrlsRef.current };
      delete next[id];
      objectUrlsRef.current = next;
      setObjectUrls(next);
    }
  }, []);

  const resetDemoContent = useCallback(async () => {
    await clearStoredSiteContent();
    Object.values(objectUrlsRef.current).forEach((u) => URL.revokeObjectURL(u));
    objectUrlsRef.current = {};
    setObjectUrls({});
    const fresh: SiteContentState = {
      ...DEFAULT_SITE_CONTENT,
      lastUpdatedIso: new Date().toISOString(),
    };
    setContent(fresh);
    const saved = await saveSiteContentToStorage(fresh);
    setSaveError(saved.ok ? null : saved.errorMessage ?? null);
    setLastSavedAt(fresh.lastUpdatedIso);
    return saved.ok;
  }, []);

  const exportJson = useCallback(() => exportSiteContentJson(content), [content]);

  const importJson = useCallback(
    async (rawJson: string) => {
      const parsed = parseImportedSiteContentJson(rawJson);
      if (!parsed.ok || !parsed.content) {
        return { ok: false, error: parsed.error };
      }
      const savedOk = await persistState(parsed.content);
      if (!savedOk) {
        return { ok: false, error: 'Imported data could not be saved to browser storage.' };
      }
      return { ok: true };
    },
    [persistState]
  );

  const clearSaveError = useCallback(() => setSaveError(null), []);

  return (
    <SiteDataContext.Provider
      value={{
        content,
        isLoaded,
        storageStatus,
        saveError,
        lastSavedAt,
        resolveMediaUrl,
        updateConfig,
        replaceServices,
        replaceProjects,
        replaceGallery,
        replaceVideos,
        replaceReviews,
        uploadMediaFile,
        removeMediaBlob,
        resetDemoContent,
        exportJson,
        importJson,
        clearSaveError,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within a SiteDataProvider');
  }
  return ctx;
}
