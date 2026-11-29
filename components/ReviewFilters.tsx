"use client";

import { useRouter } from "next/navigation";
import {
  REVIEW_TYPES,
  REVIEW_SORTS,
  parseReviewType,
  parseReviewSort,
  getReviewFilterHref,
} from "../utils/reviewFilters";
import type { ReviewType, ReviewSort } from "../utils/reviewFilters";

type ReviewFiltersProps = {
  type?: ReviewType;
  sort?: ReviewSort;
};

type FilterSelectProps = {
  name: string;
  label: string;
  value: string;
  // True when something other than the default is picked
  changed: boolean;
  options: readonly { value: string; label: string }[];
  onChange: (form: HTMLFormElement) => void;
};

function FilterSelect({
  name,
  label,
  value,
  changed,
  options,
  onChange,
}: FilterSelectProps) {
  return (
    <div className="relative">
      {/* Smaller text, except on iPhone and iPad, where text under 16px can
          make the page zoom in when the dropdown is tapped.
          The key resets the choice when the page's filters change. */}
      <select
        key={value}
        name={name}
        aria-label={label}
        defaultValue={value}
        onChange={(event) => {
          if (event.currentTarget.form) onChange(event.currentTarget.form);
        }}
        className={`w-full appearance-none truncate rounded border bg-card py-2 pl-3 pr-8 text-sm text-main supports-[-webkit-touch-callout:none]:text-base ${
          changed ? "border-teal ring-1 ring-teal" : "border-main/20"
        }`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {/* Our own arrow, since appearance-none removes the built-in one */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-accent"
      >
        ▼
      </span>
    </div>
  );
}

export default function ReviewFilters({
  type = "all",
  sort = "newest",
}: ReviewFiltersProps) {
  const router = useRouter();

  // Reads both dropdowns, so neither choice gets lost
  function applyFilters(form: HTMLFormElement) {
    const data = new FormData(form);
    router.push(
      getReviewFilterHref(
        parseReviewType(data.get("type")),
        parseReviewSort(data.get("sort"))
      ),
      // Keeps the reader's place instead of jumping to the top
      { scroll: false }
    );
  }

  return (
    <form
      aria-label="Filter and sort reviews"
      onSubmit={(event) => event.preventDefault()}
      className="mt-3 grid max-w-md grid-cols-[5fr_6fr] gap-2"
    >
      <FilterSelect
        name="type"
        label="Type"
        value={type}
        changed={type !== "all"}
        options={REVIEW_TYPES}
        onChange={applyFilters}
      />
      <FilterSelect
        name="sort"
        label="Sort reviews"
        value={sort}
        changed={sort !== "newest"}
        options={REVIEW_SORTS}
        onChange={applyFilters}
      />
    </form>
  );
}
