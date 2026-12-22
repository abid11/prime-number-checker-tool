interface FooterProps {
  onNavigate: (path: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Contact', path: '/contact' },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="font-display text-base font-extrabold tracking-tight text-slate-900"
          >
            Prime Number Checker
          </a>
          <p className="mt-1 text-xs text-slate-500">
            Free client-side BigInt primality testing, factorization, and range analysis.
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Contact:{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="font-medium text-teal-800 hover:underline underline-offset-2"
            >
              m.huzaifa1abid@gmail.com
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.path}
              href={link.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.path);
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-slate-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-6 lg:px-8 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Prime Number Checker</span>
          <span>100% browser-based arithmetic · No login required</span>
        </div>
      </div>
    </footer>
  );
}
