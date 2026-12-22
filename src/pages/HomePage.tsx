import { useMemo, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  ChevronDown,
  AlertCircle,
  ArrowRight,
  Search,
} from 'lucide-react';
import {
  analyzeNumber,
  findPrimesInRange,
  formatBigInt,
  formatFactorizationString,
  parseBigIntInput,
  type PrimeAnalysis,
  type RangeResult,
} from '../lib/primes';
import { PrimeChart1000 } from '../components/PrimeChart1000';
import { AdPlaceholder } from '../components/AdPlaceholder';

interface HomePageProps {
  toolRef: React.RefObject<HTMLElement | null>;
  onNavigate: (path: string) => void;
}

const EXAMPLE_NUMBERS = [
  { label: '97', value: '97' },
  { label: '91', value: '91' },
  { label: '1', value: '1' },
  { label: '2', value: '2' },
  { label: '0', value: '0' },
  { label: '-7', value: '-7' },
  { label: '561', value: '561' },
  { label: '2,305,843,009,213,693,951', value: '2305843009213693951' },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Edge checks & small-prime division',
    body: 'Integers below 2 (negatives, 0, and 1) are ruled out by definition. Even values above 2 and multiples of small primes up to 10,000 are caught instantaneously with their exact divisor pair.',
  },
  {
    number: '02',
    title: 'Deterministic BigInt Miller–Rabin',
    body: 'Large odd candidates undergo modular exponentiation across the first 12 prime bases (proven 100% exact below 3.317 × 10²⁴), or 25 strong bases for even larger integers.',
  },
  {
    number: '03',
    title: 'Factorization, divisors & neighbors',
    body: 'Composites are factored with trial division and Brent’s Pollard’s rho within a safe browser budget, alongside exact previous/next primes and a full divisor list whenever feasible.',
  },
];

const HOME_FAQS = [
  {
    q: 'How does the Prime Number Checker handle very large numbers?',
    a: 'The checker uses native JavaScript BigInt arithmetic combined with small-prime trial division up to 10,000 and the Miller–Rabin primality test. It is mathematically deterministic for all integers below 3,317,044,064,679,887,385,961,981 and runs 25 strong bases for even larger integers.',
  },
  {
    q: 'Is 1 a prime number?',
    a: 'No. A prime number must have exactly two distinct positive divisors: 1 and itself. Because 1 has only a single positive divisor (itself), it is neither prime nor composite.',
  },
  {
    q: 'How many prime numbers are between 1 and 1,000?',
    a: 'There are exactly 168 prime numbers between 1 and 1,000, starting with 2 and ending with 997. You can inspect every one inside the interactive prime chart below.',
  },
  {
    q: 'Is 2 the only even prime number?',
    a: 'Yes. Every even integer larger than 2 is divisible by 2 in addition to 1 and itself, so 2 is the smallest and only even prime.',
  },
  {
    q: 'Why can’t every huge composite number be factored instantly in the browser?',
    a: 'Checking primality with Miller–Rabin is extraordinarily fast, whereas factoring a product of two huge primes is intentionally hard (that asymmetry powers RSA encryption). Our tool runs trial division and Pollard’s rho inside a bounded time limit and honestly reports when a giant composite cannot be completely factored client-side.',
  },
];

export function HomePage({ toolRef, onNavigate }: HomePageProps) {
  const [inputRaw, setInputRaw] = useState('97');
  const [inputError, setInputError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<PrimeAnalysis>(() => analyzeNumber(97n));
  const [copiedMain, setCopiedMain] = useState(false);

  const [rangeStart, setRangeStart] = useState('1');
  const [rangeEnd, setRangeEnd] = useState('100');
  const [rangeResult, setRangeResult] = useState<RangeResult>(() =>
    findPrimesInRange('1', '100')
  );
  const [copiedRange, setCopiedRange] = useState(false);

  const runCheck = (raw: string, shouldScroll = false) => {
    setInputRaw(raw);
    const parsed = parseBigIntInput(raw);
    if (parsed.error !== null) {
      setInputError(parsed.error);
      return;
    }
    setInputError(null);
    setAnalysis(analyzeNumber(parsed.value));
    setCopiedMain(false);

    if (shouldScroll) {
      toolRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMainSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCheck(inputRaw);
  };

  const handleRangeSubmit = (e: FormEvent) => {
    e.preventDefault();
    setRangeResult(findPrimesInRange(rangeStart, rangeEnd));
    setCopiedRange(false);
  };

  const applyRangePreset = (s: string, e: string) => {
    setRangeStart(s);
    setRangeEnd(e);
    setRangeResult(findPrimesInRange(s, e));
    setCopiedRange(false);
  };

  const factorizationText = useMemo(() => {
    if (!analysis.factorization || analysis.factorization.factors.length === 0) return '';
    const main = formatFactorizationString(analysis.factorization.factors);
    if (!analysis.factorization.complete && analysis.factorization.unfactoredRemainder) {
      return `${main} × [${formatBigInt(analysis.factorization.unfactoredRemainder)} — unfactored]`;
    }
    return main;
  }, [analysis]);

  const handleCopyMain = async () => {
    const lines = [
      `Number: ${analysis.formatted}`,
      `Result: ${analysis.verdictLabel}`,
      `Explanation: ${analysis.explanation}`,
      `Method: ${analysis.methodSummary}`,
      factorizationText ? `Prime Factorization: ${factorizationText}` : '',
      `Previous Prime: ${analysis.previousPrime !== null ? formatBigInt(analysis.previousPrime) : 'None'}`,
      `Next Prime: ${formatBigInt(analysis.nextPrime)}`,
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedMain(true);
      window.setTimeout(() => setCopiedMain(false), 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const handleCopyRange = async () => {
    if (rangeResult.primes.length === 0) return;
    const text = rangeResult.primes.map((p) => p.toString()).join(', ');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRange(true);
      window.setTimeout(() => setCopiedRange(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const scrollToTool = () => {
    toolRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8 text-center">
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold tracking-tight text-slate-900 leading-[1.06] text-balance mx-auto max-w-4xl">
            Prime Number Checker
          </h1>
          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-slate-600 max-w-2xl mx-auto text-balance">
            Instantly test any integer—including massive BigInt numbers—with deterministic
            Miller–Rabin checks, prime factorization, divisor lists, neighboring primes, and an
            interactive 1–1,000 chart.
          </p>
          <div className="mt-9">
            <button
              type="button"
              onClick={scrollToTool}
              className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-8 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 cursor-pointer"
            >
              Check a number now
            </button>
          </div>
        </div>
      </section>

      {/* Main Checker Tool */}
      <section
        ref={toolRef}
        aria-label="Prime number checker tool"
        className="mx-auto max-w-5xl px-4 pt-14 pb-6 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
          <form onSubmit={handleMainSubmit} noValidate>
            <label
              htmlFor="prime-number-input"
              className="block font-display text-lg font-bold text-slate-900"
            >
              Enter an integer (supports huge BigInts)
            </label>
            <p className="mt-1 text-sm text-slate-600">
              Commas, spaces, and negative signs are handled automatically. Everything calculates
              locally in your browser.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                id="prime-number-input"
                type="text"
                inputMode="numeric"
                value={inputRaw}
                onChange={(e) => setInputRaw(e.target.value)}
                placeholder="e.g. 97, 91, or 2,305,843,009,213,693,951"
                spellCheck={false}
                autoComplete="off"
                className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3.5 font-mono text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Check Prime</span>
              </button>
            </div>

            {inputError && (
              <div
                role="alert"
                className="mt-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-800"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                <span>{inputError}</span>
              </div>
            )}
          </form>

          {/* Interactive Example Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 mr-1">Try an example:</span>
            {EXAMPLE_NUMBERS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => runCheck(item.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 hover:border-teal-600 hover:bg-teal-50 hover:text-teal-900 transition-colors cursor-pointer tabular-nums"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Verdict Panel */}
          <div
            aria-live="polite"
            className={`mt-7 rounded-2xl border p-5 sm:p-6 ${
              analysis.isPrime
                ? 'border-teal-200 bg-teal-50/70'
                : 'border-slate-200 bg-slate-50'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3 min-w-0">
                {analysis.isPrime ? (
                  <CheckCircle2
                    className="h-7 w-7 text-teal-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="h-7 w-7 text-rose-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0">
                  <div
                    className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${
                      analysis.isPrime ? 'text-teal-900' : 'text-slate-900'
                    }`}
                  >
                    {analysis.verdictLabel}
                  </div>
                  <div className="mt-1 font-mono text-sm text-slate-700 break-all tabular-nums">
                    {analysis.formatted}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyMain}
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedMain ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy result</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-700">
              {analysis.explanation}
            </p>

            {/* Key Properties Strip */}
            <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              <div>
                <dt className="font-semibold text-slate-500">Algorithm used</dt>
                <dd className="mt-1 text-slate-900 font-medium">{analysis.methodSummary}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Digit count</dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {analysis.digitCount}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Previous prime</dt>
                <dd className="mt-1">
                  {analysis.previousPrime !== null ? (
                    <button
                      type="button"
                      onClick={() => runCheck(analysis.previousPrime!.toString())}
                      className="font-mono text-sm font-semibold text-teal-800 hover:underline underline-offset-2 tabular-nums break-all text-left cursor-pointer"
                    >
                      {formatBigInt(analysis.previousPrime)}
                    </button>
                  ) : (
                    <span className="text-slate-500">None (no prime below 2)</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-500">Next prime</dt>
                <dd className="mt-1">
                  <button
                    type="button"
                    onClick={() => runCheck(analysis.nextPrime.toString())}
                    className="font-mono text-sm font-semibold text-teal-800 hover:underline underline-offset-2 tabular-nums break-all text-left cursor-pointer"
                  >
                    {formatBigInt(analysis.nextPrime)}
                  </button>
                </dd>
              </div>
            </dl>
          </div>

          {/* Factors & Divisors */}
          {analysis.factorization && (
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="font-display text-sm font-bold text-slate-900">
                  Prime factorization
                </h2>
                {analysis.factorization.factors.length > 0 ? (
                  <p className="mt-2 font-mono text-sm sm:text-base font-semibold text-slate-900 break-all tabular-nums">
                    {factorizationText}
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-slate-600">
                    No prime factorization applies to {analysis.formatted}.
                  </p>
                )}
                {analysis.sqrtFloor !== null && analysis.value > 1n && (
                  <p className="mt-2 text-xs text-slate-500 tabular-nums">
                    Integer square root ⌊√n⌋:{' '}
                    <span className="font-mono text-slate-700">
                      {formatBigInt(analysis.sqrtFloor)}
                    </span>
                  </p>
                )}
                {analysis.basesTested.length > 0 && (
                  <p className="mt-2 text-xs text-slate-500">
                    Miller–Rabin bases tested:{' '}
                    <span className="font-mono text-slate-700">
                      {analysis.basesTested.map((b) => b.toString()).join(', ')}
                    </span>
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h2 className="font-display text-sm font-bold text-slate-900">
                  Positive divisors
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {analysis.factorization.divisorNote}
                </p>
                {analysis.factorization.divisors && (
                  <div className="mt-3 max-h-40 overflow-y-auto rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-800 leading-relaxed tabular-nums break-words">
                    {analysis.factorization.divisors.map((d) => formatBigInt(d)).join(', ')}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Primes in Range Tool */}
      <section
        aria-labelledby="primes-in-range-heading"
        className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="primes-in-range-heading"
                className="font-display text-2xl font-extrabold tracking-tight text-slate-900"
              >
                Primes in a Range
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                List and count every prime between two integers (sieve up to span 100,000; BigInt
                Miller–Rabin scan up to span 10,000 for numbers above 10,000,000).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {(
                [
                  ['1', '100'],
                  ['1', '1000'],
                  ['1000', '1200'],
                ] as const
              ).map(([s, e]) => (
                <button
                  key={`${s}-${e}`}
                  type="button"
                  onClick={() => applyRangePreset(s, e)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 hover:border-teal-600 hover:text-teal-900 cursor-pointer tabular-nums"
                >
                  {s}–{e}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleRangeSubmit} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="range-start" className="block text-xs font-semibold text-slate-700 mb-1">
                Start
              </label>
              <input
                id="range-start"
                type="text"
                inputMode="numeric"
                value={rangeStart}
                onChange={(e) => setRangeStart(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              />
            </div>
            <div>
              <label htmlFor="range-end" className="block text-xs font-semibold text-slate-700 mb-1">
                End
              </label>
              <input
                id="range-end"
                type="text"
                inputMode="numeric"
                value={rangeEnd}
                onChange={(e) => setRangeEnd(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-teal-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-700/20"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                Find primes
              </button>
            </div>
          </form>

          {rangeResult.error ? (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              <span>{rangeResult.error}</span>
            </div>
          ) : (
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <p className="text-sm text-slate-700 tabular-nums">
                  Found{' '}
                  <strong className="font-semibold text-slate-900">
                    {rangeResult.totalCount.toLocaleString()}
                  </strong>{' '}
                  {rangeResult.totalCount === 1 ? 'prime' : 'primes'} between{' '}
                  <span className="font-mono">{formatBigInt(rangeResult.start)}</span> and{' '}
                  <span className="font-mono">{formatBigInt(rangeResult.end)}</span>
                  <span className="text-slate-400 mx-2">·</span>
                  <span className="text-xs text-slate-500">
                    {rangeResult.method === 'sieve'
                      ? 'Sieve of Eratosthenes'
                      : 'BigInt Miller–Rabin scan'}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={handleCopyRange}
                  disabled={rangeResult.primes.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                >
                  {copiedRange ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                      <span>Copied list</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy list</span>
                    </>
                  )}
                </button>
              </div>

              {rangeResult.note && (
                <p className="mb-2 text-xs text-amber-800">{rangeResult.note}</p>
              )}

              {rangeResult.primes.length > 0 ? (
                <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 tabular-nums break-words">
                  {rangeResult.primes.map((p) => formatBigInt(p)).join(', ')}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-600">
                  No prime numbers found in this range.
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Prime Chart 1–1000 */}
      <PrimeChart1000 onSelectNumber={(n) => runCheck(String(n), true)} />

      {/* AdSense Placeholder */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AdPlaceholder />
      </div>

      {/* How It Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 border-t border-slate-200"
      >
        <div className="max-w-2xl">
          <h2
            id="how-it-works-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
          >
            How our prime number check works
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Combining classical number theory with fast modern modular arithmetic for exact,
            instant answers right in your browser.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.number} className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="font-mono text-sm font-semibold text-teal-800 tabular-nums">
                {step.number}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5">
          <p className="text-sm text-slate-700">
            Want to dive deeper into algorithms, RSA encryption, Mersenne records, and twin primes?
          </p>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-950 hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>Read our 10 prime guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:px-6 lg:px-8"
      >
        <h2
          id="faq-heading"
          className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 text-center"
        >
          Frequently asked questions
        </h2>

        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6">
          {HOME_FAQS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 hover:text-teal-800">
                <span>{item.q}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
