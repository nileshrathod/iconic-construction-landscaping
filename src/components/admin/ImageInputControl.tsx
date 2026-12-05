import React, { useState } from 'react';
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { BUNDLED_DEMO_IMAGES } from '../../data/defaultContent';
import { useSiteData } from '../../context/SiteDataContext';
import { ImageWithFallback } from '../ImageWithFallback';

interface ImageInputControlProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  allowClear?: boolean;
}

const BUNDLED_OPTIONS = [
  { label: 'Hero Backyard Oasis', url: BUNDLED_DEMO_IMAGES.heroBackyardImg },
  { label: 'Hardscaping & Stone Patio', url: BUNDLED_DEMO_IMAGES.serviceHardscapingImg },
  { label: 'Tiered Retaining Wall & Pergola', url: BUNDLED_DEMO_IMAGES.serviceRetainingWallImg },
  { label: 'Lawn & Sculpted Garden Beds', url: BUNDLED_DEMO_IMAGES.serviceLawnGardenImg },
  { label: 'Site Grading (Before)', url: BUNDLED_DEMO_IMAGES.projectBeforeImg },
  { label: 'Cedar Fence & Patio (After)', url: BUNDLED_DEMO_IMAGES.projectAfterImg },
];

export function ImageInputControl({
  label,
  value,
  onChange,
  allowClear = false,
}: ImageInputControlProps) {
  const { uploadMediaFile } = useSiteData();
  const [uploadState, setUploadState] = useState<'idle' | 'uploading' | 'done' | 'error'>('idle');
  const [uploadMessage, setUploadMessage] = useState<string>('');

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadState('uploading');
    setUploadMessage('Saving image to browser IndexedDB...');
    const res = await uploadMediaFile(file, 'image');
    if (!res.ok || !res.mediaUrl) {
      setUploadState('error');
      setUploadMessage(res.errorMessage || 'Upload failed.');
      return;
    }

    onChange(res.mediaUrl);
    setUploadState('done');
    setUploadMessage(`Uploaded "${file.name}" (${Math.round(file.size / 1024)} KB)`);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#141816] dark:text-[#F3F4F1]">{label}</span>
        {allowClear && value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-xs text-[#525A55] dark:text-[#9CA6A0] hover:underline"
          >
            Clear image
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
        <div className="sm:col-span-4 aspect-[4/3] rounded-lg overflow-hidden border border-[#E2E4DD] dark:border-[#242C28] bg-[#EAECE6] dark:bg-[#1A211E]">
          <ImageWithFallback src={value} alt={label} title={label} />
        </div>

        <div className="sm:col-span-8 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs font-semibold cursor-pointer hover:bg-[#EAECE6] dark:hover:bg-[#1D2421]">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload from Device</span>
              <input type="file" accept="image/*" onChange={handleFile} className="sr-only" />
            </label>

            <select
              aria-label={`Choose sample photo for ${label}`}
              value={BUNDLED_OPTIONS.some((o) => o.url === value) ? value : ''}
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs"
            >
              <option value="">Choose bundled sample photo...</option>
              {BUNDLED_OPTIONS.map((opt) => (
                <option key={opt.url} value={opt.url}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <input
            type="url"
            value={value.startsWith('idb://') ? '' : value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              value.startsWith('idb://')
                ? 'Stored locally in browser IndexedDB (paste URL to replace)'
                : 'Or paste direct image URL (https://...)'
            }
            className="w-full px-3 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs"
          />

          {uploadState !== 'idle' && (
            <p
              className={`flex items-center gap-1.5 text-xs ${
                uploadState === 'error'
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-[#1B4D3E] dark:text-[#34D399]'
              }`}
            >
              {uploadState === 'error' ? (
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>{uploadMessage}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
