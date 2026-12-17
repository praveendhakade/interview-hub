import type { MetadataRoute } from "next";
import { getAllCategories, getAllQuestions, getTechnologyBySlug } from "@/lib/content";
import { createSiteMapEntries, getPublicSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getPublicSiteUrl();
  if (!baseUrl) return [];

  const paths = [
    "/",
    "/react",
    ...getAllCategories().map(
      (category) => `/${getTechnologyBySlug(category.technologyId)?.slug ?? "react"}/${category.slug}`,
    ),
    ...["react", "nodejs"].map((slug) => `/${slug}`),
    ...getAllQuestions().map((question) => `/questions/${question.slug}`),
  ];
  return createSiteMapEntries(baseUrl, paths);
}
