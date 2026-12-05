/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RouterProvider, useRouter } from './context/RouterContext';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { ThemeProvider } from './context/ThemeContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { VideosPage } from './pages/VideosPage';

function AppShell() {
  const { currentPath, isNotFound } = useRouter();
  const { content } = useSiteData();
  const { config } = content;

  useEffect(() => {
    let title = config.seoHomeTitle;
    switch (currentPath) {
      case '/services':
        title = config.seoServicesTitle;
        break;
      case '/projects':
        title = config.seoProjectsTitle;
        break;
      case '/gallery':
        title = config.seoGalleryTitle;
        break;
      case '/videos':
        title = config.seoVideosTitle;
        break;
      case '/about':
        title = config.seoAboutTitle;
        break;
      case '/contact':
        title = config.seoContactTitle;
        break;
      case '/admin':
        title = `Admin Panel | ${config.businessName}`;
        break;
      case null:
        title = `Page Not Found | ${config.businessName}`;
        break;
      default:
        title = config.seoHomeTitle;
    }
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', config.seoHomeDescription);
    }
  }, [currentPath, config]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#141816] dark:bg-[#0C0F0E] dark:text-[#F3F4F1] transition-colors duration-150">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#1B4D3E] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {isNotFound ? (
          <NotFoundPage />
        ) : currentPath === '/' ? (
          <HomePage />
        ) : currentPath === '/about' ? (
          <AboutPage />
        ) : currentPath === '/services' ? (
          <ServicesPage />
        ) : currentPath === '/projects' ? (
          <ProjectsPage />
        ) : currentPath === '/gallery' ? (
          <GalleryPage />
        ) : currentPath === '/videos' ? (
          <VideosPage />
        ) : currentPath === '/contact' ? (
          <ContactPage />
        ) : currentPath === '/admin' ? (
          <AdminPage />
        ) : (
          <NotFoundPage />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SiteDataProvider>
        <RouterProvider>
          <AppShell />
        </RouterProvider>
      </SiteDataProvider>
    </ThemeProvider>
  );
}
