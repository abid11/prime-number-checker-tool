import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { AdPlaceholder } from '../components/AdPlaceholder';

interface BlogIndexPageProps {
  onNavigate: (path: string) => void;
}

export function BlogIndexPage({ onNavigate }: BlogIndexPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
          Prime number guides
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          In-depth explanations covering primality testing, prime factorization, the Sieve of
          Eratosthenes, twin primes, Mersenne records, and RSA cryptography.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-teal-400"
          >
            <div>
              <div className="text-xs font-medium text-slate-500">
                <span>{post.category}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span>{post.readTime}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span>{post.publishedDate}</span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-slate-900 leading-snug">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="hover:text-teal-800 transition-colors"
                >
                  {post.title}
                </a>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100">
              <a
                href={`/blog/${post.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${post.slug}`);
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950"
              >
                <span>Read article</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <AdPlaceholder />
    </div>
  );
}
