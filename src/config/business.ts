export type LinkStatus = 'verified' | 'pending_verification' | 'pending';

export type ChannelIcon = 'whatsapp' | 'instagram' | 'facebook' | 'tiktok' | 'googleMaps';

export interface ManagedLink {
  value: string | null;
  status: LinkStatus;
  label?: string;
  account?: string | null;
  icon?: ChannelIcon;
}

export interface BusinessConfig {
  brand: {
    name: string;
    descriptor: string;
    tagline: string;
    salesTagline: string;
    address: string;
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
    address: 'Wukirsari, Baleharjo, Wonosari, Gunungkidul, DI Yogyakarta',
    timezone: 'Asia/Jakarta',
    logoMaster: 'brand-assets/logo utama.png',
    logoPublic: '/brand/temu-kain-logo.png',
  },
  links: {
    whatsapp: {
      value: 'https://wa.me/628813858262',
      status: 'pending_verification',
      label: 'WhatsApp',
      account: '08813858262',
      icon: 'whatsapp',
    },
    instagram: {
      value: 'https://www.instagram.com/temukain_/',
      status: 'pending_verification',
      label: 'Instagram',
      account: '@temukain_',
      icon: 'instagram',
    },
    facebook: {
      value: null,
      status: 'pending',
      label: 'Facebook',
      account: null,
      icon: 'facebook',
    },
    tiktok: {
      value: null,
      status: 'pending',
      label: 'TikTok',
      account: null,
      icon: 'tiktok',
    },
    googleMaps: {
      value: null,
      status: 'pending',
      label: 'Google Maps',
      account: null,
      icon: 'googleMaps',
    },
    productionUrl: {
      value: null,
      status: 'pending',
    },
    catalogExternal: {
      value: null,
      status: 'pending',
    },
    tailoringCatalogExternal: {
      value: null,
      status: 'pending',
    },
  },
  event: {
    title: 'Halo, Wonosari!',
    location: 'CFD Alun-Alun Wonosari',
    start: '2026-12-13T06:00:00+07:00',
    end: '2026-12-13T10:00:00+07:00',
    status: 'planned',
    mapsUrl: null,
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

export function isPublicLinkReady(link: ManagedLink): link is ManagedLink & { value: string; status: 'verified' } {
  return link.status === 'verified' && typeof link.value === 'string' && link.value.startsWith('https://');
}
