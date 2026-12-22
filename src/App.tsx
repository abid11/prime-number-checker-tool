import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { HomePage } from './pages/HomePage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { getBlogPostBySlug } from './data/blogPosts';

const SITE_ORIGIN = 'https://prime-number-checker-tool.vercel.app';

const HOME_TITLE = 'Prime Number Checker — Is It Prime?';
const HOME_DESCRIPTION =
  'Free online Prime Number Checker with BigInt support. Instantly test huge numbers with deterministic Miller-Rabin, view prime factorization, divisors, next/previous primes, primes in a range, and an interactive 1–1000 prime chart.';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

function updateHeadMeta(title: string, description: string, canonicalPath: string) {
  document.title = title;
  const fullUrl = `${SITE_ORIGIN}${canonicalPath === '/' ? '/' : canonicalPath}`;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', fullUrl);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('link[rel="canonical"]', 'href', fullUrl);
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const toolRef = useRef<HTMLElement | null>(null);
  const pendingScrollToTool = useRef(false);

  const navigate = useCallback((to: string) => {
    const target = normalizePath(to);
    if (normalizePath(window.location.pathname) !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    if (!pendingScrollToTool.current) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleJumpToTool = useCallback(() => {
    if (currentPath === '/') {
      toolRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      pendingScrollToTool.current = true;
      navigate('/');
    }
  }, [currentPath, navigate]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/' && pendingScrollToTool.current) {
      pendingScrollToTool.current = false;
      window.requestAnimationFrame(() => {
        toolRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [currentPath]);

  useEffect(() => {
    if (currentPath === '/') {
      updateHeadMeta(HOME_TITLE, HOME_DESCRIPTION, '/');
    } else if (currentPath === '/blog') {
      updateHeadMeta(
        'Prime Number Blog — Guides, Algorithms & Theory',
        'Explore 10 in-depth guides covering prime numbers, Miller-Rabin testing, prime factorization, the Sieve of Eratosthenes, twin primes, Mersenne records, and cryptography.',
        '/blog'
      );
    } else if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length);
      const post = getBlogPostBySlug(slug);
      if (post) {
        updateHeadMeta(`${post.title} — Prime Number Checker`, post.metaDescription, `/blog/${post.slug}`);
      } else {
        updateHeadMeta(HOME_TITLE, HOME_DESCRIPTION, '/');
      }
    } else if (currentPath === '/privacy') {
      updateHeadMeta(
        'Privacy Policy — Prime Number Checker',
        'Privacy policy for Prime Number Checker explaining client-side arithmetic, localStorage cookie consent, and future Google AdSense options.',
        '/privacy'
      );
    } else if (currentPath === '/about') {
      updateHeadMeta(
        'About — Prime Number Checker',
        'Learn how Prime Number Checker runs BigInt trial division, deterministic Miller-Rabin primality testing, and Pollard-rho factorization strictly inside your browser.',
        '/about'
      );
    } else if (currentPath === '/contact') {
      updateHeadMeta(
        'Contact — Prime Number Checker',
        'Contact Prime Number Checker via email at m.huzaifa1abid@gmail.com for questions, feedback, or bug reports.',
        '/contact'
      );
    } else {
      updateHeadMeta(HOME_TITLE, HOME_DESCRIPTION, '/');
    }
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/blog') {
      return <BlogIndexPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length);
      const post = getBlogPostBySlug(slug);
      if (post) {
        return <BlogPostPage post={post} onNavigate={navigate} />;
      }
      return <BlogIndexPage onNavigate={navigate} />;
    }
    if (currentPath === '/privacy') {
      return <PrivacyPage onNavigate={navigate} />;
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    return <HomePage toolRef={toolRef} onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onJumpToTool={handleJumpToTool}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      <CookieBanner onOpenPrivacy={() => navigate('/privacy')} />
    </div>
  );
}
