import type { CatalogCategory, CatalogItem } from '../data/catalog.ts';

export interface FilterCriteria {
  category: CatalogCategory | 'all';
  query: string;
}

export function matchesCatalogSearch(
  item: Pick<CatalogItem, 'name' | 'publicId' | 'motif' | 'color' | 'material' | 'category'>,
  rawQuery: string
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const haystack = [
    item.name,
    item.publicId,
    item.motif ?? '',
    item.color ?? '',
    item.material ?? '',
    item.category,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q);
}

export function filterCatalogItems(items: CatalogItem[], criteria: FilterCriteria): CatalogItem[] {
  return items.filter((item) => {
    if (!item.published) return false;
    const catOk = criteria.category === 'all' || item.category === criteria.category;
    if (!catOk) return false;
    return matchesCatalogSearch(item, criteria.query);
  });
}
