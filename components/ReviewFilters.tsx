import Link from "next/link";
import {
  REVIEW_TYPES,
  REVIEW_SORTS,
  getReviewFilterHref,
} from "../utils/reviews";
import type { ReviewType, ReviewSort } from "../utils/reviews";

type ReviewFiltersProps = {
  type?: ReviewType;
  sort?: ReviewSort;
};

type FilterGroupProps = {
  label: string;
  options: { label: string; href: string; active: boolean }[];
};

function FilterGroup({ label, options }: FilterGroupProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-12 font-mono text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </span>
      {options.map((option) => (
        <Link
          key={option.label}
          href={option.href}
          aria-current={option.active ? "true" : undefined}
          className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
            option.active
              ? "border-teal bg-teal text-cream"
              : "border-main/20 text-main/80 hover:border-accent hover:text-accent"
          }`}
        >
          {option.label}
        </Link>
      ))}
    </div>
  );
}

export default function ReviewFilters({
  type = "all",
  sort = "newest",
}: ReviewFiltersProps) {
  return (
    <nav aria-label="Filter and sort reviews" className="mt-4 flex flex-col gap-3">
      <FilterGroup
        label="Type"
        options={REVIEW_TYPES.map((item) => ({
          label: item.label,
          href: getReviewFilterHref(item.value, sort),
          active: item.value === type,
        }))}
      />
      <FilterGroup
        label="Sort"
        options={REVIEW_SORTS.map((item) => ({
          label: item.label,
          href: getReviewFilterHref(type, item.value),
          active: item.value === sort,
        }))}
      />
    </nav>
  );
}
