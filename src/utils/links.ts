import {
  businessConfig,
  type BusinessConfig,
  type ChannelIcon,
  type LinkStatus,
  type ManagedLink,
} from '../config/business.ts';

export type SocialPlatform = 'whatsapp' | 'instagram' | 'facebook' | 'tiktok' | 'googleMaps';
export type WhatsappContextKey = 'umum' | 'batik' | 'lurik' | 'jahit' | 'seragam' | 'bundle';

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
  umum: 'Halo Temu Kain, saya ingin bertanya tentang koleksi kain dan layanan jahit.',
  batik: 'Halo Temu Kain, boleh lihat pilihan motif batik Rp120.000 yang tersedia?',
  lurik: 'Halo Temu Kain, boleh lihat pilihan kain lurik yang tersedia?',
  jahit: 'Halo Temu Kain, saya ingin konsultasi model dan biaya jahit.',
  seragam: 'Halo Temu Kain, saya ingin bertanya tentang pesanan seragam atau busana keluarga.',
  bundle: 'Halo Temu Kain, apakah paket dua kain batik bertanda Rp230.000 tersedia?',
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
  if (link.status !== 'verified') {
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
    const verifiedUrl = getVerifiedPlatformUrl(key, link);
    return {
      key,
      label: link.label ?? DEFAULT_LABELS[key],
      account: inferAccountName(key, link),
      icon: link.icon ?? key,
      url: verifiedUrl,
      rawValue: link.value,
      status: link.status,
      verified: verifiedUrl !== null,
    };
  });
}

export function getActiveSocialChannels(
  links: BusinessConfig['links'] = businessConfig.links,
  options: { includeWhatsapp?: boolean } = {}
): ContactChannel[] {
  const includeWhatsapp = options.includeWhatsapp ?? true;
  const socialKeys = new Set<SocialPlatform>(
    includeWhatsapp ? ['whatsapp', 'instagram', 'facebook', 'tiktok'] : ['instagram', 'facebook', 'tiktok']
  );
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
      label: 'Lihat Lokasi di Maps',
      href: mapsUrl,
      external: true,
      kind: 'googleMaps',
    };
  }

  return {
    label: 'Lihat lokasi workshop',
    href: '/kontak',
    external: false,
    kind: 'fallback',
  };
}
