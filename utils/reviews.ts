import { getAllPosts } from "./posts";
import type { Post } from "./posts";

export function hasLabel(post: Post, label: string): boolean {
  return post.labels?.some((l) => l.toLowerCase() === label.toLowerCase()) ?? false;
}

export function isReview(post: Post): boolean {
  return /^(review|quick take)s?$/i.test(post.category.trim());
}

export function getReviewPosts(): Post[] {
  return getAllPosts().filter(isReview);
}

// The filter and sort choices on the reviews page
export const REVIEW_TYPES = [
  { value: "all", label: "All" },
  { value: "movies", label: "Movies" },
  { value: "series", label: "Series" },
  { value: "anime", label: "Anime" },
  { value: "kdrama", label: "KDrama" },
] as const;

export const REVIEW_SORTS = [
  { value: "newest", label: "Newest" },
  { value: "highest", label: "Highest score" },
  { value: "lowest", label: "Lowest score" },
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

// Expects posts newest first, so equal scores stay in that order.
// Posts without a score go last when sorting by score.
export function filterAndSortReviews(
  posts: Post[],
  type: ReviewType,
  sort: ReviewSort
): Post[] {
  const matching =
    type === "all" ? [...posts] : posts.filter((post) => hasLabel(post, type));
  if (sort === "newest") return matching;

  const direction = sort === "highest" ? -1 : 1;
  return matching.sort((a, b) => {
    if (a.score === null || b.score === null) {
      return Number(a.score === null) - Number(b.score === null);
    }
    return (a.score - b.score) * direction;
  });
}