import {
  businessConfig,
} from '../config/business.ts';
import type {
  CatalogAvailability,
  CatalogCategory,
  CatalogData,
  CatalogItem,
} from '../data/catalog.ts';

const ALLOWED_TOP_LEVEL_KEYS = new Set(['schemaVersion', 'updatedAt', 'publishedAt', 'items']);
const ALLOWED_ITEM_KEYS = new Set([
  'publicId',
  'name',
  'category',
  'motif',
  'color',
  'material',
  'dimensions',
  'size',
  'price',
  'availability',
  'bundleEligible',
  'imagePaths',
  'published',
]);

const FORBIDDEN_PRIVATE_KEYS = new Set([
  'hpp',
  'margin',
  'supplier',
  'pelanggan',
  'customer',
  'transaksi',
  'transaction',
  'hargaminimum',
  'minprice',
  'credential',
  'credentials',
  'password',
  'token',
  'secret',
  'apikey',
  'privatekey',
  'servicekey',
  'supabase',
  'email',
  'phone',
  'telepon',
  'whatsapppelanggan',
  'nik',
  'cost',
  'modal',
  'profit',
  'laba',
]);

const CATEGORIES = new Set<CatalogCategory>(['batik', 'lurik', 'kemeja', 'baju', 'hemat']);
const AVAILABILITIES = new Set<CatalogAvailability>(['available', 'sold_out', 'ask']);
const ALLOWED_IMAGE_EXT = ['.png', '.jpg', '.jpeg', '.webp', '.avif'];
const ALLOWED_IMAGE_PREFIXES = ['/images/', '/brand/'];
const TEST_OR_DEMO_ID_PATTERN = /^(TEST|DEMO|MOCK|DUMMY|SAMPLE)[-_]/i;
const TEST_OR_DEMO_TEXT_PATTERN = /\b(dummy|sample test|data uji|placeholder)\b/i;
const UNSAFE_HTML_PATTERN = /(<[a-z!/]|javascript:|on[a-z]+\s*=)/i;

export interface ValidationOptions {
  imageExists?: (normalizedPath: string) => boolean;
  allowTestData?: boolean;
  enforceCategoryPolicy?: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  data?: CatalogData;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function findForbiddenKey(obj: unknown, prefix = ''): string | null {
  if (Array.isArray(obj)) {
    for (let i = 0; i < obj.length; i += 1) {
      const hit = findForbiddenKey(obj[i], `${prefix}[${i}]`);
      if (hit) return hit;
    }
    return null;
  }
  if (!isPlainObject(obj)) return null;

  for (const [key, val] of Object.entries(obj)) {
    const normalized = key.toLowerCase().replace(/[_-]/g, '');
    if (FORBIDDEN_PRIVATE_KEYS.has(normalized)) {
      return `${prefix ? `${prefix}.` : ''}${key}`;
    }
    const nested = findForbiddenKey(val, `${prefix ? `${prefix}.` : ''}${key}`);
    if (nested) return nested;
  }
  return null;
}

function isValidIsoTimestamp(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.test(value)) {
    return false;
  }
  return Number.isFinite(Date.parse(value));
}

function validateImagePath(
  rawPath: unknown,
  imageExists?: (normalizedPath: string) => boolean
): { ok: boolean; normalized?: string; error?: string } {
  if (typeof rawPath !== 'string' || rawPath.trim() === '') {
    return { ok: false, error: 'imagePath must be a non-empty string' };
  }
  const trimmed = rawPath.trim();
  let decoded = trimmed;
  try {
    decoded = decodeURIComponent(trimmed);
  } catch {
    return { ok: false, error: `malformed encoding in imagePath "${trimmed}"` };
  }

  if (
    /^(https?:|data:|javascript:|file:)/i.test(trimmed) ||
    trimmed.includes('\\') ||
    trimmed.includes('..') ||
    decoded.includes('..') ||
    decoded.includes('\\') ||
    trimmed.includes('?') ||
    trimmed.includes('#')
  ) {
    return { ok: false, error: `unsafe imagePath "${trimmed}"` };
  }

  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (!ALLOWED_IMAGE_PREFIXES.some((prefix) => normalized.startsWith(prefix))) {
    return { ok: false, error: `imagePath must reside under /images/ or /brand/: "${normalized}"` };
  }

  const lower = normalized.toLowerCase();
  if (!ALLOWED_IMAGE_EXT.some((ext) => lower.endsWith(ext))) {
    return { ok: false, error: `unsupported image extension in "${trimmed}"` };
  }

  if (imageExists && !imageExists(normalized)) {
    return { ok: false, error: `missing image file in public/: "${normalized}"` };
  }

  return { ok: true, normalized };
}

export function validateCatalogPayload(
  raw: unknown,
  options: ValidationOptions = {}
): ValidationResult {
  const errors: string[] = [];
  const allowTestData = options.allowTestData ?? false;
  const enforceCategoryPolicy = options.enforceCategoryPolicy ?? true;

  if (!isPlainObject(raw)) {
    return { valid: false, errors: ['Root payload must be a JSON object'] };
  }

  const forbiddenHit = findForbiddenKey(raw);
  if (forbiddenHit) {
    errors.push(`Forbidden private field "${forbiddenHit}" detected; provide a sanitized export.`);
  }

  for (const key of Object.keys(raw)) {
    if (!ALLOWED_TOP_LEVEL_KEYS.has(key)) {
      errors.push(`Unknown top-level field "${key}" is not allowed.`);
    }
  }

  if (raw.schemaVersion !== 1) {
    errors.push('schemaVersion must equal 1.');
  }

  if (raw.updatedAt === undefined && raw.publishedAt === undefined) {
    errors.push('Either updatedAt or publishedAt must be present (ISO8601 or null).');
  }

  for (const tsKey of ['updatedAt', 'publishedAt'] as const) {
    const val = raw[tsKey];
    if (val !== undefined && val !== null) {
      if (typeof val !== 'string' || !isValidIsoTimestamp(val)) {
        errors.push(`${tsKey} must be null or a valid ISO8601 timestamp with timezone.`);
      }
    }
  }

  if (!Array.isArray(raw.items)) {
    errors.push('items must be an array.');
    return { valid: false, errors };
  }

  const seenIds = new Set<string>();
  const cleanItems: CatalogItem[] = [];

  raw.items.forEach((entry, idx) => {
    const label = `items[${idx}]`;
    if (!isPlainObject(entry)) {
      errors.push(`${label} must be an object.`);
      return;
    }

    for (const key of Object.keys(entry)) {
      if (!ALLOWED_ITEM_KEYS.has(key)) {
        errors.push(`${label}: unknown field "${key}" is not allowed.`);
      }
    }

    if (typeof entry.publicId !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(entry.publicId)) {
      errors.push(`${label}.publicId must be 1–40 alphanumeric/dash/underscore characters.`);
    } else if (!allowTestData && TEST_OR_DEMO_ID_PATTERN.test(entry.publicId)) {
      errors.push(`${label}.publicId uses reserved demo/test prefix "${entry.publicId}" and cannot be imported.`);
    } else if (seenIds.has(entry.publicId)) {
      errors.push(`${label}.publicId "${entry.publicId}" is duplicated.`);
    } else {
      seenIds.add(entry.publicId);
    }

    if (typeof entry.name !== 'string' || entry.name.trim().length === 0 || entry.name.length > 120) {
      errors.push(`${label}.name must be a non-empty string (max 120 chars).`);
    } else if (UNSAFE_HTML_PATTERN.test(entry.name)) {
      errors.push(`${label}.name contains disallowed HTML/script markup.`);
    } else if (!allowTestData && TEST_OR_DEMO_TEXT_PATTERN.test(entry.name)) {
      errors.push(`${label}.name appears to contain demo/placeholder text.`);
    }

    if (typeof entry.category !== 'string' || !CATEGORIES.has(entry.category as CatalogCategory)) {
      errors.push(`${label}.category must be one of batik, lurik, kemeja, baju, hemat.`);
    }

    for (const optKey of ['motif', 'color', 'material', 'dimensions', 'size'] as const) {
      const val = entry[optKey];
      if (val !== undefined) {
        if (typeof val !== 'string' || val.trim().length === 0 || val.length > 80) {
          errors.push(`${label}.${optKey} must be a non-empty string (max 80 chars) when provided.`);
        } else if (UNSAFE_HTML_PATTERN.test(val)) {
          errors.push(`${label}.${optKey} contains disallowed HTML/script markup.`);
        }
      }
    }

    if (
      typeof entry.price !== 'number' ||
      !Number.isInteger(entry.price) ||
      entry.price <= 0 ||
      entry.price > 100_000_000
    ) {
      errors.push(`${label}.price must be a positive integer IDR.`);
    } else if (
      enforceCategoryPolicy &&
      typeof entry.category === 'string' &&
      CATEGORIES.has(entry.category as CatalogCategory)
    ) {
      const expectedPrice = businessConfig.prices[entry.category as CatalogCategory];
      if (entry.price !== expectedPrice) {
        errors.push(
          `${label}.price (${entry.price}) violates category "${entry.category}" pricing policy (${expectedPrice}).`
        );
      }
    }

    if (
      typeof entry.availability !== 'string' ||
      !AVAILABILITIES.has(entry.availability as CatalogAvailability)
    ) {
      errors.push(`${label}.availability must be available, sold_out, or ask.`);
    }

    if (typeof entry.bundleEligible !== 'boolean') {
      errors.push(`${label}.bundleEligible must be boolean.`);
    } else if (
      enforceCategoryPolicy &&
      entry.bundleEligible === true &&
      entry.category !== 'batik'
    ) {
      errors.push(`${label}.bundleEligible can only be true for category "batik".`);
    }

    if (typeof entry.published !== 'boolean') {
      errors.push(`${label}.published must be boolean.`);
    }

    const cleanPaths: string[] = [];
    if (!Array.isArray(entry.imagePaths) || entry.imagePaths.length > 6) {
      errors.push(`${label}.imagePaths must be an array of at most 6 relative paths.`);
    } else {
      for (const rawImg of entry.imagePaths) {
        const res = validateImagePath(rawImg, options.imageExists);
        if (!res.ok || !res.normalized) {
          errors.push(`${label}: ${res.error}`);
        } else {
          cleanPaths.push(res.normalized);
        }
      }
    }

    if (errors.length === 0) {
      const clean: CatalogItem = {
        publicId: entry.publicId as string,
        name: (entry.name as string).trim(),
        category: entry.category as CatalogCategory,
        price: entry.price as number,
        availability: entry.availability as CatalogAvailability,
        bundleEligible: entry.bundleEligible as boolean,
        imagePaths: cleanPaths,
        published: entry.published as boolean,
      };
      if (typeof entry.motif === 'string') clean.motif = entry.motif.trim();
      if (typeof entry.color === 'string') clean.color = entry.color.trim();
      if (typeof entry.material === 'string') clean.material = entry.material.trim();
      if (typeof entry.dimensions === 'string') clean.dimensions = entry.dimensions.trim();
      if (typeof entry.size === 'string') clean.size = entry.size.trim();
      cleanItems.push(clean);
    }
  });

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const outData: CatalogData = {
    schemaVersion: 1,
    updatedAt: (raw.updatedAt as string | null | undefined) ?? (raw.publishedAt as string | null) ?? null,
    items: cleanItems,
  };
  if (raw.publishedAt !== undefined) {
    outData.publishedAt = raw.publishedAt as string | null;
  }

  return {
    valid: true,
    errors: [],
    data: outData,
  };
}
