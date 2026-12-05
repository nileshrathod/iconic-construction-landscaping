import type { SiteConfig, SiteContentState } from '../types/site';

export function validateSiteContentState(
  candidate: unknown,
  fallbackConfig?: SiteConfig
): SiteContentState | null {
  if (!candidate || typeof candidate !== 'object') return null;
  const obj = candidate as Partial<SiteContentState>;

  if (
    !obj.config ||
    typeof obj.config !== 'object' ||
    typeof obj.config.businessName !== 'string' ||
    !Array.isArray(obj.services) ||
    !Array.isArray(obj.projects) ||
    !Array.isArray(obj.gallery) ||
    !Array.isArray(obj.videos) ||
    !Array.isArray(obj.reviews)
  ) {
    return null;
  }

  const mergedConfig: SiteConfig = fallbackConfig
    ? {
        ...fallbackConfig,
        ...obj.config,
        processSteps: Array.isArray(obj.config.processSteps)
          ? obj.config.processSteps
          : fallbackConfig.processSteps,
        featuredProjectIds: Array.isArray(obj.config.featuredProjectIds)
          ? obj.config.featuredProjectIds
          : fallbackConfig.featuredProjectIds,
      }
    : (obj.config as SiteConfig);

  return {
    schemaVersion: typeof obj.schemaVersion === 'number' ? obj.schemaVersion : 1,
    lastUpdatedIso:
      typeof obj.lastUpdatedIso === 'string' ? obj.lastUpdatedIso : new Date().toISOString(),
    config: mergedConfig,
    services: obj.services,
    projects: obj.projects,
    gallery: obj.gallery,
    videos: obj.videos,
    reviews: obj.reviews,
  };
}

export function exportSiteContentJson(content: SiteContentState): string {
  return JSON.stringify(content, null, 2);
}

export function parseImportedSiteContentJson(
  jsonString: string,
  fallbackConfig?: SiteConfig
): {
  ok: boolean;
  content?: SiteContentState;
  error?: string;
} {
  try {
    const parsed = JSON.parse(jsonString);
    const validated = validateSiteContentState(parsed, fallbackConfig);
    if (!validated) {
      return {
        ok: false,
        error:
          'The JSON file does not match the Iconic Construction and Landscaping content schema.',
      };
    }
    return { ok: true, content: validated };
  } catch {
    return {
      ok: false,
      error: 'Invalid JSON syntax. Please check the file and try again.',
    };
  }
}
