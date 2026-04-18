import Link from 'next/link';
import { articles } from '@/data/articles';
import { AdBanner } from '@/components/ads/AdBanner';

function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[month - 1]} ${day}, ${year}`;
}

const categoryColors: Record<string, string> = {
  Security:    '#06b6d4',
  Engineering: '#3b82f6',
  Cloud:       '#60a5fa',
  Architecture:'#a78bfa',
  'Real Estate':'#f0b429',
  Strategy:    '#34d399',
  Fashion:     '#f472b6',
};

export default function ArticlesPage() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--navy)' }}>
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Header */}
        <div className="mb-10">
          <p className="section-label mb-2">Writing</p>
          <h1 className="font-bold mb-2" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f0f6ff' }}>
            Insights & <span className="text-gradient-gold">Articles</span>
          </h1>
          <p style={{ color: '#8ba3c7', fontSize: '0.9rem' }}>
            Thoughts on technology, strategy, real estate, fashion, and building the future.
          </p>
        </div>

        <AdBanner slot="header" format="responsive" />

        {/* Grid */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((article) => {
            const catColor = categoryColors[article.category || ''] || '#f0b429';
            return (
              <article
                key={article.slug}
                className="project-card group flex flex-col"
                style={{ minHeight: '260px' }}
              >
                {/* Category bar */}
                <div className="h-1 w-full" style={{ background: catColor }} />

                <div className="flex flex-col flex-1 p-5 space-y-3">
                  {/* Meta */}
                  <div className="flex items-center justify-between">
                    {article.category && (
                      <span className="text-xs font-bold uppercase tracking-widest" style={{ color: catColor }}>
                        {article.category}
                      </span>
                    )}
                    <span className="text-xs" style={{ color: '#3d5a80' }}>{article.readingTime} min</span>
                  </div>

                  {/* Title */}
                  <h2
                    className="font-bold leading-snug transition-colors duration-200 group-hover:text-yellow-400"
                    style={{ color: '#f0f6ff', fontSize: '1rem' }}
                  >
                    {article.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="text-sm leading-relaxed flex-1" style={{ color: '#8ba3c7' }}>
                    {article.excerpt}
                  </p>

                  {/* Tags */}
                  {article.tags && (
                    <div className="flex flex-wrap gap-1">
                      {article.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid rgba(37,99,235,0.1)' }}>
                    <time className="text-xs" style={{ color: '#3d5a80' }} dateTime={article.publishedAt}>
                      {formatDate(article.publishedAt)}
                    </time>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="text-xs font-bold uppercase tracking-widest transition-colors duration-200 group-hover:text-yellow-400"
                      style={{ color: '#3d5a80' }}
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10">
          <AdBanner slot="footer" format="responsive" />
        </div>
      </div>
    </main>
  );
}
