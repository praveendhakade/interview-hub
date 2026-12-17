import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPage } from "@/components/questions/category-page";
import { getTechnologyBySlug, getCategoryBySlug } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getTechnologyBySlug("nodejs")!.categories.map((category) => ({ category: category.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category || category.technologyId !== "nodejs") return { title: "Category not found" };
  return createPageMetadata({
    title: category.title,
    description: `${category.description} Explore ${category.questionIds.length} Node.js interview questions with clear answers and practical examples.`,
    path: `/nodejs/${category.slug}`,
  });
}
export default async function NodeCategoryRoute({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category || category.technologyId !== "nodejs") notFound();
  return <CategoryPage category={category} />;
}
