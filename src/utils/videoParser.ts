import type { VideoProvider } from '../types/site';

export interface ParsedVideoResult {
  valid: boolean;
  provider: VideoProvider | null;
  normalizedUrl: string;
  embedUrl?: string;
  warning?: string;
  error?: string;
}

function ensureHttpsUrl(rawUrl: string): URL | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function parseVideoUrl(rawUrl: string): ParsedVideoResult {
  const parsed = ensureHttpsUrl(rawUrl);
  if (!parsed) {
    return {
      valid: false,
      provider: null,
      normalizedUrl: rawUrl.trim(),
      error: 'Please enter a valid http(s) URL from YouTube, Facebook, or Instagram.',
    };
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
  const path = parsed.pathname;

  // 1. YouTube
  if (host === 'youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com') {
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = path.replace(/^\/+/, '').split('/')[0] ?? '';
    } else if (path === '/watch') {
      videoId = parsed.searchParams.get('v') ?? '';
    } else if (path.startsWith('/shorts/')) {
      videoId = path.replace('/shorts/', '').split('/')[0] ?? '';
    } else if (path.startsWith('/embed/')) {
      videoId = path.replace('/embed/', '').split('/')[0] ?? '';
    } else if (path.startsWith('/live/')) {
      videoId = path.replace('/live/', '').split('/')[0] ?? '';
    }

    const cleanId = videoId.replace(/[^a-zA-Z0-9_-]/g, '');
    if (!cleanId || cleanId.length < 6) {
      return {
        valid: false,
        provider: 'youtube',
        normalizedUrl: parsed.toString(),
        error:
          'Could not extract a YouTube video ID. Use a watch, youtu.be, Shorts, or embed URL.',
      };
    }

    return {
      valid: true,
      provider: 'youtube',
      normalizedUrl: `https://www.youtube.com/watch?v=${cleanId}`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${cleanId}?rel=0`,
    };
  }

  // 2. Facebook
  if (host === 'facebook.com' || host === 'fb.watch' || host === 'web.facebook.com') {
    if (host === 'fb.watch') {
      return {
        valid: true,
        provider: 'facebook',
        normalizedUrl: parsed.toString(),
        embedUrl: undefined,
        warning:
          'Short fb.watch links cannot be embedded directly in an iframe. Visitors will see a direct button to open the video on Facebook. Paste a full facebook.com/.../videos/... or /reel/... URL for inline playback.',
      };
    }

    const isVideoPath =
      path.includes('/videos/') ||
      path.includes('/reel/') ||
      path === '/watch' ||
      path === '/watch/' ||
      parsed.searchParams.has('v');

    if (!isVideoPath) {
      return {
        valid: true,
        provider: 'facebook',
        normalizedUrl: parsed.toString(),
        embedUrl: undefined,
        warning:
          'This looks like a Facebook page or post URL rather than a direct video/reel URL. A direct platform link card will be shown instead of an inline player.',
      };
    }

    const canonicalFb = parsed.toString();
    return {
      valid: true,
      provider: 'facebook',
      normalizedUrl: canonicalFb,
      embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        canonicalFb
      )}&show_text=false`,
      warning:
        'Facebook videos require public privacy and embedding enabled by the uploader. A fallback link is shown alongside the player.',
    };
  }

  // 3. Instagram
  if (host === 'instagram.com' || host === 'instagr.am') {
    const match = path.match(/^\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
    if (!match) {
      return {
        valid: false,
        provider: 'instagram',
        normalizedUrl: parsed.toString(),
        error:
          'Unsupported Instagram URL. Paste a direct post, reel, or IGTV link (e.g., instagram.com/reel/... or instagram.com/p/...).',
      };
    }

    const [, kind, shortcode] = match;
    const canonicalIg = `https://www.instagram.com/${kind}/${shortcode}/`;
    return {
      valid: true,
      provider: 'instagram',
      normalizedUrl: canonicalIg,
      embedUrl: `https://www.instagram.com/${kind}/${shortcode}/embed`,
      warning:
        'Instagram may restrict inline embeds depending on browser privacy shields or account visibility. A direct fallback link is provided.',
    };
  }

  return {
    valid: false,
    provider: null,
    normalizedUrl: parsed.toString(),
    error:
      'Unsupported video provider. Supported links: YouTube, Facebook, or Instagram (or upload an MP4/WebM file locally).',
  };
}

export function getProviderLabel(provider: VideoProvider): string {
  switch (provider) {
    case 'youtube':
      return 'YouTube';
    case 'facebook':
      return 'Facebook';
    case 'instagram':
      return 'Instagram';
    case 'uploaded':
      return 'Uploaded Video';
  }
}
