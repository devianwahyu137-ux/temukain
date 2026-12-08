import { buildWhatsappContextUrl, buildWhatsappMessageUrl } from '../utils/links.ts';

export type TailoringTopic = 'custom' | 'seragam' | 'keluarga';
export type TailoringCategoryCode = 'KP' | 'BL' | 'TN' | 'GM' | 'BK' | 'SR';
export type TailoringModelSourceType = 'owner_photo' | 'ai_reference' | 'editorial_illustration';

export interface TailoringStep {
  number: string;
  title: string;
  detail: string;
}

export interface TailoringCategory {
  id: string;
  code: TailoringCategoryCode;
  name: string;
  summary: string;
}

export interface TailoringModel {
  code: string;
  name: string;
  categoryId: string;
  categoryCode: TailoringCategoryCode;
  image: string;
  alt: string;
  sourceType: TailoringModelSourceType;
  isPublished: boolean;
}

export const tailoringPaths = [
  {
    id: 'kain-plus-jahit',
    title: 'Pilih Kain + Jahit',
    detail:
      'Pilih langsung kain batik katun atau lurik dari koleksi Temu Kain, lalu sesuaikan model jahitan sesuai kebutuhan Anda.',
    linkHref: '/koleksi',
    linkLabel: 'Lihat Koleksi Kain',
  },
  {
    id: 'bawa-kain',
    title: 'Bawa Kain Sendiri',
    detail:
      'Sudah memiliki kain batik, lurik, atau bahan keluarga? Bawa ke workshop untuk konsultasi potongan dan penjahitan.',
    linkHref: '/kontak',
    linkLabel: 'Lihat Lokasi Workshop',
  },
];

export const tailoringSteps: TailoringStep[] = [
  {
    number: '01',
    title: 'Pilih Kain',
    detail: 'Pilih kain dari koleksi Temu Kain atau bawa bahan Anda sendiri.',
  },
  {
    number: '02',
    title: 'Konsultasi Model & Ukuran',
    detail: 'Konsultasi model gratis, lalu sepakati ukuran, biaya jahit, dan waktu pengerjaan.',
  },
  {
    number: '03',
    title: 'Pengerjaan',
    detail: 'Busana dikerjakan sesuai kesepakatan model dan ukuran.',
  },
  {
    number: '04',
    title: 'Pengambilan',
    detail: 'Busana siap diambil setelah selesai dan dikonfirmasi kepada Anda.',
  },
];

export const tailoringCategories: TailoringCategory[] = [
  {
    id: 'kemeja-pria',
    code: 'KP',
    name: 'Kemeja Pria',
    summary: 'Potongan lengan pendek atau panjang untuk acara kasual maupun formal.',
  },
  {
    id: 'blus',
    code: 'BL',
    name: 'Blus',
    summary: 'Atasan wanita yang rapi untuk aktivitas harian maupun kerja.',
  },
  {
    id: 'tunik',
    code: 'TN',
    name: 'Tunik',
    summary: 'Potongan panjang yang nyaman dipadukan dengan batik atau lurik.',
  },
  {
    id: 'gamis',
    code: 'GM',
    name: 'Gamis',
    summary: 'Busana terusan dengan pemilihan pola kain yang selaras.',
  },
  {
    id: 'busana-keluarga',
    code: 'BK',
    name: 'Busana Keluarga',
    summary: 'Padu padan busana couple atau keluarga untuk acara bersama.',
  },
  {
    id: 'seragam',
    code: 'SR',
    name: 'Seragam',
    summary: 'Pesanan seragam kelompok atau instansi dengan kain pilihan.',
  },
];

// Structure ready for 3-4 models per category once approved assets are provided (empty by default, no fabricated portfolio).
export const tailoringModels: TailoringModel[] = [];

export function getPublishedTailoringModels(
  models: TailoringModel[] = tailoringModels
): TailoringModel[] {
  return models.filter(
    (model) =>
      model.isPublished === true &&
      /^(KP|BL|TN|GM|BK|SR)-[A-Za-z0-9_-]+$/.test(model.code) &&
      model.image.startsWith('/')
  );
}

export function getModelReferenceLabel(model: Pick<TailoringModel, 'sourceType'>): string | null {
  if (model.sourceType === 'ai_reference' || model.sourceType === 'editorial_illustration') {
    return 'Inspirasi model, bukan hasil jahitan Temu Kain';
  }
  return null;
}

export function buildWhatsappModelUrl(
  waBaseUrl: string,
  model: Pick<TailoringModel, 'code' | 'name'>
): string {
  const message = `Halo Temu Kain, saya ingin konsultasi jahit dengan referensi model ${model.name} (Kode: ${model.code}).`;
  return buildWhatsappMessageUrl(waBaseUrl, message) ?? waBaseUrl;
}

export function buildWhatsappTailoringUrl(waBaseUrl: string, topic: TailoringTopic): string {
  if (topic === 'custom') {
    return buildWhatsappContextUrl(waBaseUrl, 'jahit') ?? waBaseUrl;
  }
  if (topic === 'seragam') {
    return buildWhatsappContextUrl(waBaseUrl, 'seragam') ?? waBaseUrl;
  }
  return (
    buildWhatsappMessageUrl(
      waBaseUrl,
      'Halo Temu Kain, saya ingin bertanya tentang pesanan seragam atau busana keluarga.'
    ) ?? waBaseUrl
  );
}
