import type { CollectionEntry } from 'astro:content';

export function sortByDate<T extends CollectionEntry<keyof import('astro:content')>>(
  entries: T[],
  dateField: keyof T['data'] = 'publishedAt'
): T[] {
  return [...entries].sort((a, b) => {
    const dateA = a.data[dateField];
    const dateB = b.data[dateField];

    if (!dateA || !dateB) return 0;
    const aTime = dateA instanceof Date ? dateA.getTime() : new Date(String(dateA)).getTime();
    const bTime = dateB instanceof Date ? dateB.getTime() : new Date(String(dateB)).getTime();

    return bTime - aTime;
  });
}
