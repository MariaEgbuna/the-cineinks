import { getAllPosts } from "./posts";
import type { Post } from "./posts";
import type { ReviewType, ReviewSort } from "./reviewFilters";

export function hasLabel(post: Post, label: string): boolean {
  return post.labels?.some((l) => l.toLowerCase() === label.toLowerCase()) ?? false;
}

export function isReview(post: Post): boolean {
  return /^(review|quick take)s?$/i.test(post.category.trim());
}

export function getReviewPosts(): Post[] {
  return getAllPosts().filter(isReview);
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