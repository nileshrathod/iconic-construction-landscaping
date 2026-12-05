import React, { createContext, useContext, useEffect, useState } from 'react';
import type { RoutePath } from '../types/site';
import {
  buildHashHref,
  parseHashLocation,
  VALID_ROUTES,
  type ParsedHashRoute,
} from '../utils/routing';

export { buildHashHref, parseHashLocation, VALID_ROUTES, type ParsedHashRoute };

interface RouterContextValue {
  currentPath: RoutePath | null;
  rawPath: string;
  query: Record<string, string>;
  isNotFound: boolean;
  navigate: (path: RoutePath, params?: Record<string, string>) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [routeState, setRouteState] = useState<ParsedHashRoute>(() =>
    typeof window !== 'undefined'
      ? parseHashLocation(window.location.hash)
      : { path: '/', rawPath: '/', query: {} }
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRouteState(parseHashLocation(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (path: RoutePath, params?: Record<string, string>) => {
    const target = buildHashHref(path, params);
    if (window.location.hash === target) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setRouteState(parseHashLocation(target));
      return;
    }
    window.location.hash = target;
  };

  return (
    <RouterContext.Provider
      value={{
        currentPath: routeState.path,
        rawPath: routeState.rawPath,
        query: routeState.query,
        isNotFound: routeState.path === null,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}
