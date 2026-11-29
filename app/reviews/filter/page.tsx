import Pagination from "../../../components/Pagination";
import ReviewFilters from "../../../components/ReviewFilters";
import { ListingHeader, PostGrid } from "../../../components/PostListing";
import {
  getReviewPosts,
  filterAndSortReviews,
} from "../../../utils/reviews";
import {
  parseReviewType,
  parseReviewSort,
} from "../../../utils/reviewFilters";
import { POSTS_PER_PAGE, getTotalPages } from "../../../utils/pagination";
import { pageAlternates } from "../../../utils/seo";
import type { Metadata } from "next";

type PageProps = {
  searchParams: Promise<{
    type?: string | string[];
    sort?: string | string[];
    page?: string | string[];
  }>;
};

export const metadata: Metadata = {
  title: "Filter Reviews | The CineInks",
  alternates: pageAlternates("/reviews"),
  // Filtered views repeat the reviews page, so search engines skip them
  robots: { index: false, follow: true },
};

export default async function FilteredReviewsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const type = parseReviewType(params.type);
  const sort = parseReviewSort(params.sort);

  const results = filterAndSortReviews(getReviewPosts(), type, sort);

  // A page number that is too high falls back to the last page
  const totalPages = getTotalPages(results.length);
  const requested = Number(typeof params.page === "string" ? params.page : "1");
  const currentPage =
    Number.isInteger(requested) && requested > 0
      ? Math.min(requested, totalPages)
      : 1;
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = results.slice(start, start + POSTS_PER_PAGE);

  const queryParams: Record<string, string> = {};
  if (type !== "all") queryParams.type = type;
  if (sort !== "newest") queryParams.sort = sort;

  return (
    <main>
      <ListingHeader label="Reviews" title="Reviews & Quick Takes">
        <p className="mt-1.5 font-mono text-sm text-muted">
          {results.length} {results.length === 1 ? "post" : "posts"}
          {totalPages > 1 && ` · Page ${currentPage} of ${totalPages}`}
        </p>
        <ReviewFilters type={type} sort={sort} />
      </ListingHeader>

      <section className="bg-page pt-3 pb-6 md:py-10">
        <div className="max-w-[1600px] mx-auto px-5">
          {results.length === 0 ? (
            <p className="text-main/60">No reviews of this type yet.</p>
          ) : (
            <>
              <PostGrid posts={pagePosts} />
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  basePath="/reviews/filter"
                  queryParams={queryParams}
                />
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
