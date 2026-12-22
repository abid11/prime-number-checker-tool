interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          About Prime Number Checker
        </h1>

        <div className="space-y-4 text-[15px] leading-relaxed text-slate-700">
          <p>
            Prime Number Checker is a fast, accurate, client-side math tool built for students,
            educators, developers, and number-theory enthusiasts. Everything executes locally in
            your browser using native JavaScript BigInt arithmetic—so there are no server round
            trips, no sign-ups, and no artificial 16-digit JavaScript floating-point limits.
          </p>
          <p>
            We believe educational tools should be transparent about how they work. Whenever you
            check a number, we show the exact algorithm used, the integer square root bound or
            Miller–Rabin witness bases tested, neighboring primes, and honest factorization limits
            for very large composites.
          </p>
        </div>

        <section className="space-y-3 border-t border-slate-100 pt-6">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Algorithms included
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed text-slate-700">
            <li>Exact definition checks for negative numbers, 0, 1, and 2.</li>
            <li>Trial division across small primes up to 10,000.</li>
            <li>
              Deterministic Miller–Rabin with 12 proven bases for all integers under 3.317 × 10²⁴,
              and 25 strong bases for larger BigInts.
            </li>
            <li>Brent’s Pollard’s rho factorization with bounded runtime safety.</li>
            <li>Segmented Sieve of Eratosthenes and BigInt scanning for Primes in a Range.</li>
          </ul>
        </section>

        <section className="space-y-2 border-t border-slate-100 pt-6 text-[15px] text-slate-700">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Get in touch
          </h2>
          <p>
            Questions, feedback, or bug reports? Email{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="font-medium text-teal-800 underline underline-offset-2"
            >
              m.huzaifa1abid@gmail.com
            </a>
            .
          </p>
        </section>

        <div className="pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
          >
            Open the checker
          </a>
        </div>
      </article>
    </div>
  );
}
