import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsNamedSearchUrl,
  buildGoogleMapsSearchUrl,
  businessConfig,
  isPublicLinkReady,
  type BusinessConfig,
  type ChannelIcon,
  type LinkStatus,
  type ManagedLink,
} from '../config/business.ts';

export type SocialPlatform = 'whatsapp' | 'instagram' | 'facebook' | 'tiktok' | 'googleMaps';
export type WhatsappContextKey =
  | 'umum'
  | 'batik'
  | 'lurik'
  | 'pakaian'
  | 'kemeja'
  | 'jahit'
  | 'bundle'
  | 'seragam';

export interface ContactChannel {
  key: SocialPlatform;
  label: string;
  account: string;
  icon: ChannelIcon;
  url: string | null;
  rawValue: string | null;
  status: LinkStatus;
  verified: boolean;
}

export interface PrimaryContactCta {
  label: string;
  href: string;
  external: boolean;
  kind: 'whatsapp' | 'instagram' | 'googleMaps' | 'fallback';
}

export const WHATSAPP_CONTEXT_MESSAGES: Record<WhatsappContextKey, string> = {
  umum: 'Halo Temu Kain! Saya ingin mengetahui informasi koleksi kain dan layanan jahit.',
  batik: 'Halo Temu Kain! Saya tertarik dengan koleksi kain batik Rp120.000. Boleh lihat pilihan motif yang tersedia?',
  lurik: 'Halo Temu Kain! Saya ingin melihat pilihan motif kain lurik yang tersedia.',
  pakaian: 'Halo Temu Kain! Saya ingin melihat koleksi pakaian siap pakai dan pilihan ukurannya.',
  kemeja: 'Halo Temu Kain! Saya ingin melihat koleksi pakaian siap pakai dan pilihan ukurannya.',
  jahit: 'Halo Temu Kain! Saya ingin berkonsultasi mengenai model pakaian dan biaya jahit.',
  bundle: 'Halo Temu Kain! Apakah paket dua kain batik Rp230.000 tersedia? Boleh lihat pilihan motifnya?',
  seragam: 'Halo Temu Kain! Saya ingin berkonsultasi mengenai pemesanan seragam atau busana keluarga.',
};

const PLATFORM_RULES: Record<SocialPlatform, { hosts: string[]; pathPattern: RegExp }> = {
  whatsapp: {
    hosts: ['wa.me'],
    pathPattern: /^\/62\d{8,13}$/,
  },
  instagram: {
    hosts: ['www.instagram.com', 'instagram.com'],
    pathPattern: /^\/[A-Za-z0-9._]{1,30}\/?$/,
  },
  facebook: {
    hosts: ['www.facebook.com', 'facebook.com', 'fb.com'],
    pathPattern: /^\/[A-Za-z0-9.\-_/?=&%]{1,120}$/,
  },
  tiktok: {
    hosts: ['www.tiktok.com', 'tiktok.com'],
    pathPattern: /^\/@[A-Za-z0-9._]{1,30}\/?$/,
  },
  googleMaps: {
    hosts: ['maps.app.goo.gl', 'goo.gl', 'www.google.com', 'google.com'],
    pathPattern: /^\/.+/,
  },
};

const DEFAULT_LABELS: Record<SocialPlatform, string> = {
  whatsapp: 'WhatsApp',
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  googleMaps: 'Google Maps',
};

export function validatePlatformUrl(platform: SocialPlatform, rawUrl: string | null | undefined): boolean {
  if (typeof rawUrl !== 'string' || rawUrl.trim() === '') {
    return false;
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:') {
    return false;
  }

  const rule = PLATFORM_RULES[platform];
  const host = parsed.hostname.toLowerCase();
  if (!rule.hosts.includes(host)) {
    return false;
  }

  if (platform === 'googleMaps' && (host === 'www.google.com' || host === 'google.com')) {
    if (!parsed.pathname.startsWith('/maps')) {
      return false;
    }
  }

  return rule.pathPattern.test(parsed.pathname);
}

export function getVerifiedPlatformUrl(platform: SocialPlatform, link: ManagedLink): string | null {
  if (!isPublicLinkReady(link)) {
    return null;
  }
  return validatePlatformUrl(platform, link.value) ? link.value : null;
}

function inferAccountName(platform: SocialPlatform, link: ManagedLink): string {
  if (link.account && link.account.trim().length > 0) {
    return link.account.trim();
  }
  if (!link.value) {
    return DEFAULT_LABELS[platform];
  }
  try {
    const parsed = new URL(link.value);
    const segment = parsed.pathname.replace(/^\/+|\/+$/g, '');
    if (platform === 'whatsapp' && segment) return `+${segment}`;
    if (platform === 'instagram' && segment) return `@${segment}`;
    return segment || DEFAULT_LABELS[platform];
  } catch {
    return DEFAULT_LABELS[platform];
  }
}

export function getChannelRegistry(links: BusinessConfig['links'] = businessConfig.links): ContactChannel[] {
  const keys: SocialPlatform[] = ['whatsapp', 'instagram', 'facebook', 'tiktok', 'googleMaps'];

  return keys.map((key) => {
    const link = links[key];
    const activeUrl = getVerifiedPlatformUrl(key, link);
    return {
      key,
      label: link.label ?? DEFAULT_LABELS[key],
      account: inferAccountName(key, link),
      icon: link.icon ?? key,
      url: activeUrl,
      rawValue: link.value,
      status: link.status,
      verified: activeUrl !== null,
    };
  });
}

export function getActiveSocialChannels(
  links: BusinessConfig['links'] = businessConfig.links,
  options: { includeWhatsapp?: boolean; includeMaps?: boolean } = {}
): ContactChannel[] {
  const includeWhatsapp = options.includeWhatsapp ?? true;
  const includeMaps = options.includeMaps ?? false;
  const socialKeys = new Set<SocialPlatform>(['instagram', 'facebook', 'tiktok']);
  if (includeWhatsapp) socialKeys.add('whatsapp');
  if (includeMaps) socialKeys.add('googleMaps');

  return getChannelRegistry(links).filter((channel) => socialKeys.has(channel.key) && channel.verified);
}

export function buildWhatsappMessageUrl(waBaseUrl: string | null, message: string): string | null {
  if (!validatePlatformUrl('whatsapp', waBaseUrl) || !waBaseUrl) {
    return null;
  }
  const cleanBase = waBaseUrl.split('?')[0];
  return `${cleanBase}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsappContextUrl(
  waBaseUrl: string | null,
  context: WhatsappContextKey = 'umum'
): string | null {
  return buildWhatsappMessageUrl(waBaseUrl, WHATSAPP_CONTEXT_MESSAGES[context]);
}

export function getPrimaryContactCta(
  links: BusinessConfig['links'] = businessConfig.links,
  context: WhatsappContextKey = 'umum'
): PrimaryContactCta {
  const waUrl = getVerifiedPlatformUrl('whatsapp', links.whatsapp);
  if (waUrl) {
    const contextualUrl = buildWhatsappContextUrl(waUrl, context) ?? waUrl;
    return {
      label: 'Chat Temu Kain',
      href: contextualUrl,
      external: true,
      kind: 'whatsapp',
    };
  }

  const igUrl = getVerifiedPlatformUrl('instagram', links.instagram);
  if (igUrl) {
    const igAccount = inferAccountName('instagram', links.instagram);
    return {
      label: `Instagram ${igAccount}`,
      href: igUrl,
      external: true,
      kind: 'instagram',
    };
  }

  const mapsUrl = getVerifiedPlatformUrl('googleMaps', links.googleMaps);
  if (mapsUrl) {
    return {
      label: 'Cari Lokasi di Google Maps',
      href: mapsUrl,
      external: true,
      kind: 'googleMaps',
    };
  }

  return {
    label: 'Lihat lokasi workshop',
    href: '/kontak#lokasi',
    external: false,
    kind: 'fallback',
  };
}

export function getWorkshopMapsLinks(brand = businessConfig.brand, links = businessConfig.links) {
  const listingQuery = `${brand.mapsListingName}, Wonosari, Gunungkidul`;
  const active = getVerifiedPlatformUrl('googleMaps', links.googleMaps);
  const searchUrl = active ?? buildGoogleMapsSearchUrl(listingQuery);
  const namedSearchUrl = buildGoogleMapsNamedSearchUrl(listingQuery);
  const directionsUrl = buildGoogleMapsDirectionsUrl(listingQuery);
  return {
    searchUrl,
    namedSearchUrl,
    directionsUrl,
    isActive: active !== null,
  };
}
