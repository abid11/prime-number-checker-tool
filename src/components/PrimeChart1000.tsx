import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CHART_1_TO_1000,
  CHART_1_TO_1000_PRIME_COUNT,
  analyzeNumber,
  formatFactorizationString,
} from '../lib/primes';

type ChartFilter = 'all' | 'primes' | 'composites';

interface PrimeChart1000Props {
  onSelectNumber: (n: number) => void;
}

export function PrimeChart1000({ onSelectNumber }: PrimeChart1000Props) {
  const [filter, setFilter] = useState<ChartFilter>('all');
  const [selectedValue, setSelectedValue] = useState<number>(97);
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  const inspectedValue = hoveredValue ?? selectedValue;

  const inspectedDetails = useMemo(() => {
    const info = analyzeNumber(BigInt(inspectedValue));
    const factorStr =
      info.factorization && info.factorization.complete && info.factorization.factors.length > 0
        ? formatFactorizationString(info.factorization.factors)
        : null;
    return { info, factorStr };
  }, [inspectedValue]);

  const visibleCells = useMemo(() => {
    if (filter === 'primes') return CHART_1_TO_1000.filter((c) => c.isPrime);
    if (filter === 'composites') return CHART_1_TO_1000.filter((c) => !c.isPrime && c.value > 1);
    return CHART_1_TO_1000;
  }, [filter]);

  return (
    <section
      aria-labelledby="prime-chart-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 border-t border-slate-200"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-6">
        <div className="max-w-2xl">
          <h2
            id="prime-chart-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 text-balance"
          >
            Interactive Prime Chart (1–1,000)
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            All <strong className="font-semibold text-slate-900 tabular-nums">{CHART_1_TO_1000_PRIME_COUNT} prime numbers</strong>{' '}
            between 1 and 1,000 are highlighted in teal. Hover or tap any number to inspect its
            factors and neighbors.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter prime chart"
          className="inline-flex w-fit items-center gap-1 rounded-xl bg-slate-200/70 p-1 shrink-0"
        >
          {(
            [
              { id: 'all', label: 'All (1,000)' },
              { id: 'primes', label: `Primes (${CHART_1_TO_1000_PRIME_COUNT})` },
              { id: 'composites', label: 'Composites (831)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                filter === item.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Hover/Tap Detail Bar */}
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm">
            <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
              {inspectedValue}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span
              className={`font-semibold ${
                inspectedDetails.info.isPrime ? 'text-teal-800' : 'text-slate-600'
              }`}
            >
              {inspectedDetails.info.category === 'one'
                ? 'Neither prime nor composite'
                : inspectedDetails.info.isPrime
                ? 'Prime number'
                : 'Composite number'}
            </span>
            {inspectedDetails.factorStr && !inspectedDetails.info.isPrime && (
              <>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="font-mono text-xs text-slate-700 tabular-nums">
                  {inspectedValue} = {inspectedDetails.factorStr}
                </span>
              </>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500 tabular-nums">
            <span>
              Previous prime:{' '}
              <strong className="font-mono text-slate-700">
                {inspectedDetails.info.previousPrime?.toString() ?? 'None'}
              </strong>
            </span>
            <span>
              Next prime:{' '}
              <strong className="font-mono text-slate-700">
                {inspectedDetails.info.nextPrime.toString()}
              </strong>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectNumber(inspectedValue)}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:border-teal-600 hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Check {inspectedValue} in main tool</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Responsive Interactive Grid */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
        <div
          className="grid grid-cols-10 sm:grid-cols-[repeat(20,minmax(0,1fr))] lg:grid-cols-[repeat(25,minmax(0,1fr))] gap-1 max-h-[540px] overflow-y-auto pr-0.5"
          onMouseLeave={() => setHoveredValue(null)}
        >
          {visibleCells.map((cell) => {
            const isSelected = selectedValue === cell.value;
            return (
              <button
                key={cell.value}
                type="button"
                onMouseEnter={() => setHoveredValue(cell.value)}
                onFocus={() => setHoveredValue(cell.value)}
                onClick={() => setSelectedValue(cell.value)}
                aria-label={`${cell.value} ${
                  cell.value === 1
                    ? 'neither prime nor composite'
                    : cell.isPrime
                    ? 'prime'
                    : 'composite'
                }`}
                className={`h-8 sm:h-7 rounded font-mono text-[11px] leading-none tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                  cell.isPrime
                    ? isSelected
                      ? 'bg-teal-900 text-white font-semibold'
                      : 'bg-teal-700 text-white font-medium hover:bg-teal-800'
                    : isSelected
                    ? 'bg-slate-800 text-white font-semibold'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cell.value}
              </button>
            );
          })}
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-xs bg-teal-700 inline-block" aria-hidden="true" />
            <span>Prime ({CHART_1_TO_1000_PRIME_COUNT})</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-xs bg-slate-100 border border-slate-300 inline-block" aria-hidden="true" />
            <span>Composite / 1</span>
          </span>
          <span className="text-slate-500">Tap any square on mobile to pin its details above.</span>
        </div>
      </div>
    </section>
  );
}
