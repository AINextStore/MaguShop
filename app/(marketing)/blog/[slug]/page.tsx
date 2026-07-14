import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/config/articles";
import { Container } from "@/components/ui/container";
import { buildPageMetadata } from "@/lib/seo/metadata";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: `${article.title} | Magu Shop`,
    description: article.excerpt,
    path: `/blog/${article.slug}/`,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <div className="premium-page min-h-screen">
      <Container className="py-12 md:py-20">
        <nav className="mb-8 text-sm text-brand-400">
          <Link href="/" className="transition-colors hover:text-brand-700">
            Domov
          </Link>
          <span className="mx-2">/</span>
          <span className="text-brand-700">{article.title}</span>
        </nav>

        <header className="page-header max-w-3xl">
          <p className="section-label">{article.category}</p>
          <h1 className="section-title text-brand-900">{article.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {article.excerpt}
          </p>
          <p className="mt-3 text-sm text-brand-400">{article.readTime}</p>
        </header>

        <article
          className="prose-legal mt-10 max-w-3xl space-y-4 text-brand-600 leading-relaxed [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-brand-900 [&_li]:ml-4 [&_ul]:list-disc [&_ul]:space-y-2"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <footer className="mt-12 border-t border-brand-100 pt-8">
          <Link
            href="/trgovina/"
            className="text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900"
          >
            Poglej naše rešitve →
          </Link>
        </footer>
      </Container>
    </div>
  );
}
