import { articles } from '@/data/articles';
import { AdBanner } from '@/components/ads/AdBanner';
import { notFound } from 'next/navigation';
import Link from 'next/link';

function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${months[month - 1]} ${day}, ${year}`;
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const SITE = 'https://kiyke.click';

  return (
    <main className="min-h-screen" style={{ background: 'var(--navy)' }}>
      <AdBanner slot="header" format="responsive" />

      <div className="max-w-3xl mx-auto px-6 py-16">

        {/* Back */}
        <Link href="/articles" className="article-back-link">
          ← Back to Articles
        </Link>

        {/* Header */}
        <header className="mb-10 mt-8">
          {article.category && (
            <p className="section-label mb-3">{article.category}</p>
          )}
          <h1 className="font-bold leading-tight mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f0f6ff' }}>
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: '#3d5a80' }}>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            <span>·</span>
            <span>{article.readingTime} min read</span>
          </div>
          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {article.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          )}
        </header>

        {/* Content */}
        <div className="prose-article" dangerouslySetInnerHTML={{ __html: article.content }} />

        {/* Mid-article ad */}
        <div className="my-10">
          <AdBanner slot="in-article" format="responsive" />
        </div>

        {/* Share */}
        <div className="pt-8 mt-8" style={{ borderTop: '1px solid rgba(37,99,235,0.1)' }}>
          <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#3d5a80' }}>Share</p>
          <div className="flex gap-4">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(`${SITE}/articles/${article.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="article-share-link"
            >
              Twitter / X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${SITE}/articles/${article.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="article-share-link"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Related */}
        {article.relatedArticles && article.relatedArticles.length > 0 && (
          <div className="mt-14">
            <p className="section-label mb-6">Related</p>
            <div className="space-y-3">
              {article.relatedArticles.map((relSlug) => {
                const related = articles.find((a) => a.slug === relSlug);
                if (!related) return null;
                return (
                  <Link key={relSlug} href={`/articles/${relSlug}`} className="project-card block p-5 group">
                    <h3 className="font-bold text-base mb-1 group-hover:text-yellow-400 transition-colors" style={{ color: '#f0f6ff' }}>
                      {related.title}
                    </h3>
                    <p className="text-sm line-clamp-2" style={{ color: '#8ba3c7' }}>{related.excerpt}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <AdBanner slot="footer" format="responsive" />
    </main>
  );
}
