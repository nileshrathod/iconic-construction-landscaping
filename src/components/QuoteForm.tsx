import React, { useEffect, useState } from 'react';
import { Check, Copy, Info, Phone, Upload, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface QuoteFormProps {
  initialService?: string;
}

interface QuotePreviewRecord {
  customerName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
  photoNames: string[];
  createdAt: string;
}

export function QuoteForm({ initialService }: QuoteFormProps) {
  const { content } = useSiteData();
  const publishedServices = content.services
    .filter((s) => s.published)
    .sort((a, b) => a.order - b.order);

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    initialService || publishedServices[0]?.title || 'General Landscaping / Construction'
  );
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<Array<{ name: string; previewUrl: string }>>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewSubmission, setPreviewSubmission] = useState<QuotePreviewRecord | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const validFiles = files.filter((f) => f.type.startsWith('image/') && f.size <= 8 * 1024 * 1024);
    if (validFiles.length !== files.length) {
      setErrors((prev) => ({
        ...prev,
        photos: 'Only image files up to 8 MB each can be attached.',
      }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.photos;
        return next;
      });
    }

    const mapped = validFiles.slice(0, 4 - photos.length).map((file) => ({
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...mapped]);
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      const removed = prev[index];
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim()) {
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        nextErrors.phone = 'Enter a valid telephone number or leave blank.';
      }
    }
    if (!description.trim() || description.trim().length < 15) {
      nextErrors.description = 'Please describe your yard or project goals (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setPreviewSubmission({
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service,
      description: description.trim(),
      photoNames: photos.map((p) => p.name),
      createdAt: new Date().toLocaleString(),
    });
  };

  const copySummary = async () => {
    if (!previewSubmission) return;
    const summaryText = [
      `Quote Request — ${content.config.businessName}`,
      `Name: ${previewSubmission.customerName}`,
      `Email: ${previewSubmission.email}`,
      `Phone: ${previewSubmission.phone || 'Not provided'}`,
      `Service: ${previewSubmission.service}`,
      `Description: ${previewSubmission.description}`,
      `Reference Photos: ${
        previewSubmission.photoNames.length > 0
          ? previewSubmission.photoNames.join(', ')
          : 'None'
      }`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  if (previewSubmission) {
    return (
      <div className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F1F2EE] dark:bg-[#1B221F] border border-[#D4D8CE] dark:border-[#2B3631]">
          <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#D97706]" />
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-[#141816] dark:text-[#F3F4F1]">
              Demonstration Preview — Enquiry Not Transmitted
            </p>
            <p className="text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
              This static demonstration website does not include an email backend, so your
              enquiry has not been sent to {content.config.businessName}. To reach the business
              directly today, please call{' '}
              <a
                href={content.config.phoneHref}
                className="font-semibold underline text-[#1B4D3E] dark:text-[#34D399]"
              >
                {content.config.phoneDisplay}
              </a>
              {content.config.email ? (
                <>
                  {' '}
                  or email{' '}
                  <a
                    href={`mailto:${content.config.email}`}
                    className="font-semibold underline text-[#1B4D3E] dark:text-[#34D399]"
                  >
                    {content.config.email}
                  </a>
                </>
              ) : null}
              .
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-lg font-semibold text-[#141816] dark:text-[#F3F4F1]">
            Formatted Quote Request Summary
          </h3>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm border-t border-[#E2E4DD] dark:border-[#242C28] pt-4">
            <div>
              <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Customer Name</dt>
              <dd className="font-medium mt-0.5">{previewSubmission.customerName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Email</dt>
              <dd className="font-medium mt-0.5">{previewSubmission.email}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Telephone</dt>
              <dd className="font-medium mt-0.5 tabular-nums">
                {previewSubmission.phone || 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Service of Interest</dt>
              <dd className="font-medium mt-0.5">{previewSubmission.service}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">Project Description</dt>
              <dd className="mt-1 whitespace-pre-wrap leading-relaxed">
                {previewSubmission.description}
              </dd>
            </div>
            {previewSubmission.photoNames.length > 0 && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#525A55] dark:text-[#9CA6A0]">
                  Attached Reference Photos ({previewSubmission.photoNames.length})
                </dt>
                <dd className="mt-1 text-xs font-mono">
                  {previewSubmission.photoNames.join(', ')}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={content.config.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {content.config.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={copySummary}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#1A211E] text-sm font-medium hover:bg-[#EAECE6] dark:hover:bg-[#232C28] transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-[#10B981]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Summary' : 'Copy Enquiry Summary'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPreviewSubmission(null)}
            className="px-4 py-2.5 rounded-lg text-sm font-medium text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F3F4F1]"
          >
            Edit Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E2E4DD] dark:border-[#242C28] bg-white dark:bg-[#141917] p-6 sm:p-8 space-y-5"
    >
      <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#F1F2EE] dark:bg-[#1A211E] text-xs text-[#525A55] dark:text-[#9CA6A0] leading-relaxed">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#1B4D3E] dark:text-[#34D399]" />
        <span>
          Demo mode notice: Submitting this form validates your request and generates a formatted
          enquiry preview. Direct live inquiries can be placed by calling{' '}
          <strong className="text-[#141816] dark:text-[#F3F4F1]">
            {content.config.phoneDisplay}
          </strong>
          .
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="quote-name" className="block text-sm font-medium">
            Your Name <span className="text-[#B45309] dark:text-[#F59E0B]">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Alex Thompson"
            aria-invalid={Boolean(errors.customerName)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
          />
          {errors.customerName && (
            <p className="text-xs text-red-600 dark:text-red-400">{errors.customerName}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quote-email" className="block text-sm font-medium">
            Email Address <span className="text-[#B45309] dark:text-[#F59E0B]">*</span>
          </label>
          <input
            id="quote-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
          />
          {errors.email && (
            <p className="text-xs text-red-600 dark:text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="quote-phone" className="block text-sm font-medium">
            Telephone <span className="text-xs text-[#525A55] dark:text-[#9CA6A0]">(Optional)</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(306) 555-0199"
            aria-invalid={Boolean(errors.phone)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
          />
          {errors.phone && (
            <p className="text-xs text-red-600 dark:text-red-400">{errors.phone}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quote-service" className="block text-sm font-medium">
            Service of Interest
          </label>
          <select
            id="quote-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
          >
            {publishedServices.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Full Yard Renovation / Multiple Services">
              Full Yard Renovation / Multiple Services
            </option>
            <option value="Other Outdoor Project">Other Outdoor Project</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="quote-description" className="block text-sm font-medium">
          Project Description <span className="text-[#B45309] dark:text-[#F59E0B]">*</span>
        </label>
        <textarea
          id="quote-description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your property in Regina, approximate dimensions, and what you would like built or landscaped."
          aria-invalid={Boolean(errors.description)}
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-sm"
        />
        {errors.description && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.description}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium">
          Project Site Photos{' '}
          <span className="text-xs text-[#525A55] dark:text-[#9CA6A0]">(Optional, up to 4)</span>
        </label>
        <div className="flex flex-wrap items-center gap-3">
          {photos.length < 4 && (
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#D4D8CE] dark:border-[#2A342F] bg-[#F8F8F6] dark:bg-[#0C0F0E] text-xs font-medium cursor-pointer hover:bg-[#EAECE6] dark:hover:bg-[#1A211E] transition-colors">
              <Upload className="w-4 h-4" />
              <span>Attach Yard Photos</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoSelect}
                className="sr-only"
              />
            </label>
          )}

          {photos.map((photo, index) => (
            <div
              key={`${photo.name}-${index}`}
              className="relative w-16 h-16 rounded-lg overflow-hidden border border-[#D4D8CE] dark:border-[#2A342F]"
            >
              <img src={photo.previewUrl} alt={photo.name} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => removePhoto(index)}
                aria-label={`Remove ${photo.name}`}
                className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/75 text-white flex items-center justify-center"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
        {errors.photos && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.photos}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#10B981] dark:hover:bg-[#059669] text-white dark:text-[#07140F] text-sm font-semibold transition-colors"
      >
        Preview Quote Enquiry
      </button>
    </form>
  );
}
