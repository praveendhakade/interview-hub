import Link from "next/link";
import { Container, Eyebrow } from "@/components/common/ui";
import { CategoryNavigation } from "@/components/questions/category-navigation";
import { QuestionFilters } from "@/components/questions/question-filters";
import { QuestionList } from "@/components/questions/question-list";
import { QuestionsLayout } from "@/components/questions/questions-layout";
import { getTechnologyBySlug, getQuestionsByTechnology } from "@/lib/content";
import { getFilteredQuestions } from "@/lib/question-browsing";
import type { Difficulty } from "@/types/question";
import { createBreadcrumbSchema, createPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

const technology = getTechnologyBySlug("nodejs")!;
export const metadata = createPageMetadata({
  title: "Node.js interview questions",
  description:
    "Browse 20 Node.js interview questions with concise answers covering runtime behavior, APIs, security, and scalability.",
  path: "/nodejs",
});
type SearchParams = Promise<{ q?: string; category?: string; difficulty?: string }>;
const validDifficulties: readonly Difficulty[] = ["beginner", "intermediate", "advanced"];

export default async function NodeQuestionsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const categoryId = params.category ?? "";
  const difficulty = validDifficulties.includes(params.difficulty as Difficulty)
    ? (params.difficulty as Difficulty)
    : "";
  const allQuestions = getQuestionsByTechnology(technology.id);
  const questions = getFilteredQuestions({ query, categoryId, difficulty }).filter(
    (question) => question.technologyId === technology.id,
  );
  const breadcrumb = createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Node.js questions", path: "/nodejs" },
  ]);
  return (
    <QuestionsLayout>
      {breadcrumb && <JsonLd data={breadcrumb} />}
      <section className="learning-hero">
        <Container>
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Node.js questions</span>
          </nav>
          <Eyebrow>Node.js interview preparation</Eyebrow>
          <h1 className="learning-title">Node.js interview questions</h1>
          <p className="learning-intro">
            Prepare to discuss the Node.js runtime, asynchronous programming, APIs, security, and production practices.
          </p>
          <p className="question-total">
            <strong>{allQuestions.length}</strong> questions across <strong>{technology.categories.length}</strong>{" "}
            learning categories
          </p>
        </Container>
      </section>
      <section aria-label="Browse Node.js questions" className="question-browser section">
        <Container>
          <CategoryNavigation categories={technology.categories} technologySlug="nodejs" />
          <QuestionFilters
            categories={technology.categories}
            query={query}
            categoryId={categoryId}
            difficulty={difficulty}
            technologySlug="nodejs"
          />
          <div className="results-heading">
            <h2>
              {questions.length === allQuestions.length && !query && !categoryId && !difficulty
                ? "All Node.js questions"
                : "Matching questions"}
            </h2>
            <span>
              {questions.length} {questions.length === 1 ? "result" : "results"}
            </span>
          </div>
          <QuestionList questions={questions} />
        </Container>
      </section>
    </QuestionsLayout>
  );
}
