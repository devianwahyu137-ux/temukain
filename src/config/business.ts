export type LinkStatus = 'verified' | 'owner_provided' | 'pending_verification' | 'pending';

export type ChannelIcon = 'whatsapp' | 'instagram' | 'facebook' | 'tiktok' | 'googleMaps';

export interface ManagedLink {
  value: string | null;
  enabled?: boolean;
  status: LinkStatus;
  label?: string;
  account?: string | null;
  icon?: ChannelIcon;
  lastTested?: string | null;
  verificationNote?: string;
}

export const GOOGLE_MAPS_PLUS_CODE = '2J97+469';
export const GOOGLE_MAPS_LISTING_NAME = 'Surya Tailor (Temu Kain)';
export const WORKSHOP_ADDRESS_SHORT = 'Wukirsari, Baleharjo, Wonosari, Gunungkidul, DI Yogyakarta';
export const WORKSHOP_ADDRESS_FULL =
  '2J97+469, Wukirsari, Baleharjo, Kecamatan Wonosari, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta, Indonesia';
export const WORKSHOP_MAPS_QUERY = `${GOOGLE_MAPS_LISTING_NAME}, Wonosari, Gunungkidul`;

export function buildGoogleMapsSearchUrl(query: string = WORKSHOP_MAPS_QUERY): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsNamedSearchUrl(
  query: string = WORKSHOP_MAPS_QUERY
): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsDirectionsUrl(destination: string = WORKSHOP_MAPS_QUERY): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export interface BusinessConfig {
  brand: {
    name: string;
    descriptor: string;
    tagline: string;
    salesTagline: string;
    address: string;
    addressFull: string;
    plusCode: string;
    mapsListingName: string;
    timezone: 'Asia/Jakarta';
    logoMaster: string;
    logoPublic: string;
  };
  links: {
    whatsapp: ManagedLink;
    instagram: ManagedLink;
    facebook: ManagedLink;
    tiktok: ManagedLink;
    googleMaps: ManagedLink;
    productionUrl: ManagedLink;
    catalogExternal: ManagedLink;
    tailoringCatalogExternal: ManagedLink;
  };
  event: {
    title: string;
    location: string;
    start: string;
    end: string;
    status: 'planned' | 'cancelled' | 'completed';
    mapsUrl: string | null;
  };
  prices: {
    batik: number;
    lurik: number;
    kemeja: number;
    baju: number;
    hemat: number;
  };
  bundle: {
    quantity: number;
    price: number;
    saving: number;
    markedOnly: boolean;
    stackable: boolean;
    status: 'active' | 'pending_availability' | 'inactive';
  };
}

export const businessConfig: BusinessConfig = {
  brand: {
    name: 'Temu Kain',
    descriptor: 'Batik · Lurik · Jahit',
    tagline: 'Dari kain menjadi cerita.',
    salesTagline: 'Pilih kainnya, kami jahitkan.',
    address: WORKSHOP_ADDRESS_SHORT,
    addressFull: WORKSHOP_ADDRESS_FULL,
    plusCode: GOOGLE_MAPS_PLUS_CODE,
    mapsListingName: GOOGLE_MAPS_LISTING_NAME,
    timezone: 'Asia/Jakarta',
    logoMaster: 'brand-assets/logo utama.png',
    logoPublic: '/brand/temu-kain-logo.png',
  },
  links: {
    whatsapp: {
      value: 'https://wa.me/628813858262',
      enabled: true,
      status: 'owner_provided',
      label: 'WhatsApp',
      account: '08813858262',
      icon: 'whatsapp',
      lastTested: null,
      verificationNote: 'Nomor resmi owner (08813858262); uji penerimaan pesan langsung di perangkat tetap diperlukan owner.',
    },
    instagram: {
      value: 'https://www.instagram.com/temukain_/',
      enabled: true,
      status: 'owner_provided',
      label: 'Instagram',
      account: '@temukain_',
      icon: 'instagram',
      lastTested: null,
      verificationNote: 'URL profil kanonik dari akun Instagram resmi yang dibagikan owner.',
    },
    facebook: {
      value: 'https://www.facebook.com/share/1EQMEVCksc/?mibextid=wwXIfr',
      enabled: true,
      status: 'owner_provided',
      label: 'Facebook',
      account: 'Temu Kain',
      icon: 'facebook',
      lastTested: null,
      verificationNote: 'Tautan share resmi yang dibagikan owner; dipertahankan hingga URL halaman kanonik tersedia.',
    },
    tiktok: {
      value: 'https://www.tiktok.com/@temu.kain',
      enabled: true,
      status: 'owner_provided',
      label: 'TikTok',
      account: '@temu.kain',
      icon: 'tiktok',
      lastTested: null,
      verificationNote: 'Akun TikTok resmi yang dibagikan owner.',
    },
    googleMaps: {
      value: buildGoogleMapsSearchUrl(WORKSHOP_MAPS_QUERY),
      enabled: true,
      status: 'owner_provided',
      label: 'Google Maps',
      account: `${GOOGLE_MAPS_LISTING_NAME} · ${GOOGLE_MAPS_PLUS_CODE}`,
      icon: 'googleMaps',
      lastTested: null,
      verificationNote: 'Query nama listing "Surya Tailor (Temu Kain), Wonosari, Gunungkidul" teruji membuka pin langsung tanpa nyasar ke POI tetangga.',
    },
    productionUrl: {
      value: 'https://temukain.vercel.app/',
      enabled: true,
      status: 'owner_provided',
      lastTested: null,
      verificationNote: 'Origin produksi Vercel resmi milik owner.',
    },
    catalogExternal: {
      value: null,
      enabled: false,
      status: 'pending',
    },
    tailoringCatalogExternal: {
      value: null,
      enabled: false,
      status: 'pending',
    },
  },
  event: {
    title: 'Halo, Wonosari!',
    location: 'CFD Alun-Alun Wonosari',
    start: '2026-12-13T06:00:00+07:00',
    end: '2026-12-13T10:00:00+07:00',
    status: 'planned',
    mapsUrl: buildGoogleMapsSearchUrl('Alun-Alun Wonosari, Gunungkidul'),
  },
  prices: {
    batik: 120000,
    lurik: 110000,
    kemeja: 80000,
    baju: 70000,
    hemat: 60000,
  },
  bundle: {
    quantity: 2,
    price: 230000,
    saving: 10000,
    markedOnly: true,
    stackable: false,
    status: 'pending_availability',
  },
};

export function isPublicLinkReady(
  link: ManagedLink
): link is ManagedLink & { value: string; status: 'verified' | 'owner_provided' } {
  const isEnabled = link.enabled !== false;
  const activeStatus = link.status === 'verified' || link.status === 'owner_provided';
  return isEnabled && activeStatus && typeof link.value === 'string' && link.value.startsWith('https://');
}
