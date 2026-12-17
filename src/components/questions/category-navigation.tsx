import Link from "next/link";
import type { Category } from "@/types/technology";

export function CategoryNavigation({
  categories,
  activeCategoryId,
  technologySlug = "react",
}: {
  categories: readonly Category[];
  activeCategoryId?: string;
  technologySlug?: string;
}) {
  return (
    <nav aria-label="React question categories" className="category-navigation">
      <Link aria-current={!activeCategoryId ? "page" : undefined} href={`/${technologySlug}`}>
        All questions
      </Link>
      {categories.map((category) => (
        <Link
          aria-current={activeCategoryId === category.id ? "page" : undefined}
          href={`/${technologySlug}/${category.slug}`}
          key={category.id}
        >
          {category.title}
        </Link>
      ))}
    </nav>
  );
}
