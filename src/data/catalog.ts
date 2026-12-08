import { businessConfig } from '../config/business.ts';
import { buildWhatsappMessageUrl } from '../utils/links.ts';
import { formatRupiah } from '../utils/format.ts';
import rawCatalog from './catalog.json' with { type: 'json' };

export type CatalogCategory = 'batik' | 'lurik' | 'kemeja' | 'baju' | 'hemat';
export type CatalogAvailability = 'available' | 'sold_out' | 'ask';

export interface CatalogItem {
  publicId: string;
  name: string;
  category: CatalogCategory;
  motif?: string;
  color?: string;
  material?: string;
  dimensions?: string;
  size?: string;
  price: number;
  availability: CatalogAvailability;
  bundleEligible: boolean;
  imagePaths: string[];
  published: boolean;
}

export interface CatalogData {
  schemaVersion: 1;
  updatedAt?: string | null;
  publishedAt?: string | null;
  items: CatalogItem[];
}

export interface CategoryGuide {
  id: CatalogCategory;
  label: string;
  unit: string;
  price: number;
  description: string;
}

export const categoryGuides: CategoryGuide[] = [
  {
    id: 'batik',
    label: 'Batik',
    unit: 'potong',
    price: businessConfig.prices.batik,
    description: 'Satu harga untuk seluruh kain batik katun pilihan — cocok untuk busana harian maupun jahit custom.',
  },
  {
    id: 'lurik',
    label: 'Lurik',
    unit: 'potong',
    price: businessConfig.prices.lurik,
    description: 'Kain lurik tenun bernuansa hangat yang nyaman untuk atasan, outer, atau seragam.',
  },
  {
    id: 'kemeja',
    label: 'Kemeja',
    unit: 'pcs',
    price: businessConfig.prices.kemeja,
    description: 'Kemeja batik siap pakai dengan potongan rapi.',
  },
  {
    id: 'baju',
    label: 'Baju',
    unit: 'pcs',
    price: businessConfig.prices.baju,
    description: 'Pilihan baju batik siap pakai untuk aktivitas sehari-hari.',
  },
  {
    id: 'hemat',
    label: 'Koleksi Hemat',
    unit: 'pcs',
    price: businessConfig.prices.hemat,
    description: 'Khusus barang bertanda bila sedang tersedia di workshop.',
  },
];

export const publicCatalog: CatalogData = rawCatalog as CatalogData;

export function getCatalogTimestamp(data: CatalogData = publicCatalog): string | null {
  return data.publishedAt ?? data.updatedAt ?? null;
}

export function getPublishedCatalogItems(data: CatalogData = publicCatalog): CatalogItem[] {
  return data.items.filter((item) => item.published === true);
}

export function buildWhatsappProductUrl(
  waBaseUrl: string,
  item: Pick<CatalogItem, 'publicId' | 'name'> & { price?: number }
): string {
  const priceText = typeof item.price === 'number' ? ` harga ${formatRupiah(item.price)}` : '';
  const message = `Halo Temu Kain, apakah ${item.name} (${item.publicId})${priceText} tersedia?`;
  return buildWhatsappMessageUrl(waBaseUrl, message) ?? waBaseUrl;
}
