import type { RoutePath } from '../types/site';

export const VALID_ROUTES: readonly RoutePath[] = [
  '/',
  '/about',
  '/services',
  '/projects',
  '/gallery',
  '/videos',
  '/contact',
  '/admin',
];

export interface ParsedHashRoute {
  path: RoutePath | null;
  rawPath: string;
  query: Record<string, string>;
}

export function parseHashLocation(hashString: string): ParsedHashRoute {
  const cleaned = hashString.replace(/^#/, '');
  const [pathPartRaw, queryPart] = cleaned.split('?');
  const normalizedPath =
    !pathPartRaw || pathPartRaw === ''
      ? '/'
      : pathPartRaw.startsWith('/')
      ? pathPartRaw.replace(/\/+$/, '') || '/'
      : `/${pathPartRaw.replace(/\/+$/, '')}`;

  const query: Record<string, string> = {};
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    params.forEach((value, key) => {
      query[key] = value;
    });
  }

  const matched = VALID_ROUTES.find((r) => r === normalizedPath) ?? null;
  return {
    path: matched,
    rawPath: normalizedPath,
    query,
  };
}

export function buildHashHref(path: RoutePath, params?: Record<string, string>): string {
  if (!params || Object.keys(params).length === 0) {
    return `#${path}`;
  }
  const qs = new URLSearchParams(params).toString();
  return `#${path}?${qs}`;
}
