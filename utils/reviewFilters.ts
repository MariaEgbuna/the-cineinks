// Filter choices for the reviews page. No file reading here, so the
// dropdowns can safely use this in the browser.

export const REVIEW_TYPES = [
  { value: "all", label: "All posts" },
  { value: "movies", label: "Movies" },
  { value: "series", label: "Series" },
  { value: "anime", label: "Anime" },
  { value: "kdrama", label: "KDrama" },
] as const;

export const REVIEW_SORTS = [
  { value: "newest", label: "Recent first" },
  { value: "highest", label: "Rating: High–Low" },
  { value: "lowest", label: "Rating: Low–High" },
] as const;

export type ReviewType = (typeof REVIEW_TYPES)[number]["value"];
export type ReviewSort = (typeof REVIEW_SORTS)[number]["value"];

// Anything unexpected in the address falls back to the default
export function parseReviewType(value: unknown): ReviewType {
  return REVIEW_TYPES.find((item) => item.value === value)?.value ?? "all";
}

export function parseReviewSort(value: unknown): ReviewSort {
  return REVIEW_SORTS.find((item) => item.value === value)?.value ?? "newest";
}

// The default view is the normal reviews page
export function getReviewFilterHref(type: ReviewType, sort: ReviewSort): string {
  const params = new URLSearchParams();
  if (type !== "all") params.set("type", type);
  if (sort !== "newest") params.set("sort", sort);
  const query = params.toString();
  return query ? `/reviews/filter?${query}` : "/reviews";
}