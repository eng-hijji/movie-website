

export type PaginationItem = number | "...";

export function getPagination(
  totalPages: number,
  currentPage: number,
  boundary = 1,
  sibling = 1,
): PaginationItem[] {
  if (totalPages <= 0) return [];

  const firstPages = Array.from(
    { length: Math.min(boundary, totalPages) },
    (_, index) => index + 1,
  );
  const lastStart = Math.max(boundary + 1, totalPages - boundary + 1);
  const lastPages = Array.from(
    { length: Math.max(0, totalPages - lastStart + 1) },
    (_, index) => lastStart + index,
  );
  const siblings = Array.from(
    { length: sibling * 2 + 1 },
    (_, index) => currentPage - sibling + index,
  ).filter((page) => page > boundary && page <= totalPages - boundary);
  const pages = [...new Set([...firstPages, ...siblings, ...lastPages])].sort(
    (a, b) => a - b,
  );
  const result: PaginationItem[] = [];

  for (let index = 0; index < pages.length; index++) {
    result.push(pages[index]);
    if (index === pages.length - 1) continue;

    const gap = pages[index + 1] - pages[index];
    if (gap === 2) result.push(pages[index] + 1);
    else if (gap > 2) result.push("...");
  }

  return result;
}
