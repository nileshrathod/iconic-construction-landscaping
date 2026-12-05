import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHashHref, parseHashLocation, VALID_ROUTES } from '../src/utils/routing.ts';
import { parseVideoUrl } from '../src/utils/videoParser.ts';
import {
  exportSiteContentJson,
  parseImportedSiteContentJson,
  validateSiteContentState,
} from '../src/utils/contentSchema.ts';
import type { SiteContentState } from '../src/types/site.ts';

test('hash routing resolves all valid pages and query parameters', () => {
  assert.equal(parseHashLocation('').path, '/');
  assert.equal(parseHashLocation('#/').path, '/');
  assert.equal(parseHashLocation('#/admin').path, '/admin');
  assert.equal(parseHashLocation('#/projects/').path, '/projects');

  const withQuery = parseHashLocation('#/contact?service=Hardscaping%20%26%20Stone%20Patios');
  assert.equal(withQuery.path, '/contact');
  assert.equal(withQuery.query.service, 'Hardscaping & Stone Patios');

  const notFound = parseHashLocation('#/non-existent-route');
  assert.equal(notFound.path, null);
  assert.equal(notFound.rawPath, '/non-existent-route');

  for (const route of VALID_ROUTES) {
    assert.equal(parseHashLocation(buildHashHref(route)).path, route);
  }
});

test('video URL parser supports YouTube, Facebook, Instagram and rejects unsupported hosts', () => {
  const ytWatch = parseVideoUrl('https://www.youtube.com/watch?v=M7lc1UVf-VE');
  assert.equal(ytWatch.valid, true);
  assert.equal(ytWatch.provider, 'youtube');
  assert.equal(ytWatch.embedUrl, 'https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?rel=0');

  const ytShort = parseVideoUrl('https://youtu.be/M7lc1UVf-VE');
  assert.equal(ytShort.valid, true);
  assert.equal(ytShort.provider, 'youtube');

  const ytShorts = parseVideoUrl('https://www.youtube.com/shorts/dQw4w9WgXcQ');
  assert.equal(ytShorts.valid, true);
  assert.equal(ytShorts.provider, 'youtube');

  const fbVideo = parseVideoUrl('https://www.facebook.com/example/videos/123456789012345/');
  assert.equal(fbVideo.valid, true);
  assert.equal(fbVideo.provider, 'facebook');
  assert.ok(fbVideo.embedUrl?.includes('plugins/video.php'));

  const fbWatch = parseVideoUrl('https://fb.watch/abc123XYZ/');
  assert.equal(fbWatch.valid, true);
  assert.equal(fbWatch.provider, 'facebook');
  assert.equal(fbWatch.embedUrl, undefined);

  const igReel = parseVideoUrl('https://www.instagram.com/reel/CxampleCode1/');
  assert.equal(igReel.valid, true);
  assert.equal(igReel.provider, 'instagram');
  assert.equal(igReel.embedUrl, 'https://www.instagram.com/reel/CxampleCode1/embed');

  const badUrl = parseVideoUrl('https://vimeo.com/123456');
  assert.equal(badUrl.valid, false);
  assert.ok(badUrl.error?.includes('Unsupported video provider'));
});

test('content schema validation and JSON export/import safely handle valid and corrupted data', () => {
  const sampleState: SiteContentState = {
    schemaVersion: 1,
    lastUpdatedIso: '2026-12-05T15:00:00.000Z',
    config: {
      businessName: 'Iconic Construction and Landscaping',
      tagline: 'Regina, SK',
      logoMode: 'text',
      logoImageUrl: '',
      heroTitle: 'Hero',
      heroSubtitle: 'Sub',
      heroPrimaryCta: 'Quote',
      heroSecondaryCta: 'Work',
      heroImageUrl: '',
      heroImageAlt: 'Hero alt',
      aboutHeadline: 'About',
      aboutBody: 'Body',
      aboutExtendedBody: 'Extended',
      aboutImageUrl: '',
      aboutImageAlt: 'About alt',
      whyChooseUsTitle: 'Why',
      processSteps: [],
      serviceAreaTitle: 'Regina',
      serviceAreaDescription: 'Desc',
      addressLabel: 'Trombley Street',
      cityProvince: 'Regina, SK',
      postalCode: 'S4V 3Y5',
      phoneDisplay: '(306) 699-3111',
      phoneHref: 'tel:+13066993111',
      email: '',
      hoursDisplay: '8am-9:30pm',
      googleMapsUrl: 'https://maps.google.com',
      googleMapsEmbedUrl: 'https://maps.google.com',
      googleReviewsUrl: 'https://maps.google.com',
      facebookUrl: 'https://facebook.com',
      instagramUrl: '',
      youtubeUrl: '',
      footerSummary: 'Footer',
      copyrightText: 'Copy',
      seoHomeTitle: 'Home',
      seoHomeDescription: 'Desc',
      seoServicesTitle: 'Services',
      seoProjectsTitle: 'Projects',
      seoGalleryTitle: 'Gallery',
      seoVideosTitle: 'Videos',
      seoAboutTitle: 'About',
      seoContactTitle: 'Contact',
      featuredProjectIds: [],
      adminPinEnabled: false,
      adminPinCode: '1234',
    },
    services: [],
    projects: [],
    gallery: [],
    videos: [],
    reviews: [],
  };

  const exported = exportSiteContentJson(sampleState);
  const imported = parseImportedSiteContentJson(exported);
  assert.equal(imported.ok, true);
  assert.equal(imported.content?.config.businessName, 'Iconic Construction and Landscaping');

  assert.equal(validateSiteContentState(null), null);
  assert.equal(validateSiteContentState({ foo: 'bar' }), null);
  assert.equal(parseImportedSiteContentJson('{bad-json').ok, false);
});
