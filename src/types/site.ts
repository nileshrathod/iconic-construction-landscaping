export type ThemeMode = 'light' | 'dark';

export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/projects'
  | '/gallery'
  | '/videos'
  | '/contact'
  | '/admin';

export type VideoProvider = 'youtube' | 'facebook' | 'instagram' | 'uploaded';

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export interface UnverifiedFieldNote {
  field: string;
  status: 'verified' | 'unverified' | 'sample';
  note: string;
}

export interface SiteConfig {
  businessName: string;
  tagline: string;
  logoMode: 'text' | 'image';
  logoImageUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImageUrl: string;
  heroImageAlt: string;
  aboutHeadline: string;
  aboutBody: string;
  aboutExtendedBody: string;
  aboutImageUrl: string;
  aboutImageAlt: string;
  whyChooseUsTitle: string;
  processSteps: ProcessStep[];
  serviceAreaTitle: string;
  serviceAreaDescription: string;
  addressLabel: string;
  cityProvince: string;
  postalCode: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  hoursDisplay: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  googleReviewsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  footerSummary: string;
  copyrightText: string;
  seoHomeTitle: string;
  seoHomeDescription: string;
  seoServicesTitle: string;
  seoProjectsTitle: string;
  seoGalleryTitle: string;
  seoVideosTitle: string;
  seoAboutTitle: string;
  seoContactTitle: string;
  featuredProjectIds: string[];
  adminPinEnabled: boolean;
  adminPinCode: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  ctaTarget: RoutePath;
  exampleHighlights: string[];
  order: number;
  published: boolean;
  isSampleDemo: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  locationLabel: string;
  summary: string;
  description: string;
  coverImageUrl: string;
  coverImageAlt: string;
  galleryImageUrls: string[];
  beforeImageUrl?: string;
  beforeImageAlt?: string;
  afterImageUrl?: string;
  afterImageAlt?: string;
  videoUrl?: string;
  scopeItems: string[];
  order: number;
  published: boolean;
  featured: boolean;
  isSampleDemo: boolean;
}

export interface GalleryImage {
  id: string;
  title: string;
  caption: string;
  altText: string;
  category: string;
  imageUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  isSampleDemo: boolean;
}

export interface VideoEntry {
  id: string;
  title: string;
  description: string;
  provider: VideoProvider;
  sourceUrl: string;
  embedUrl?: string;
  mediaBlobId?: string;
  order: number;
  published: boolean;
  isSampleDemo: boolean;
}

export interface ReviewEntry {
  id: string;
  authorName: string;
  rating: number;
  quote: string;
  sourceLabel: string;
  sourceUrl: string;
  dateLabel: string;
  published: boolean;
  isVerified: boolean;
}

export interface SiteContentState {
  schemaVersion: number;
  lastUpdatedIso: string;
  config: SiteConfig;
  services: ServiceItem[];
  projects: ProjectItem[];
  gallery: GalleryImage[];
  videos: VideoEntry[];
  reviews: ReviewEntry[];
}

export interface StorageStatus {
  indexedDbAvailable: boolean;
  localStorageAvailable: boolean;
  warningMessage: string | null;
}

export interface MediaUploadResult {
  mediaUrl: string;
  blobId: string;
  byteSize: number;
  mimeType: string;
}
