export interface FactorEntry {
  prime: bigint;
  exponent: number;
}

export interface FactorizationResult {
  factors: FactorEntry[];
  complete: boolean;
  unfactoredRemainder?: bigint;
  totalDivisorCount: bigint | null;
  divisors: bigint[] | null;
  divisorNote: string;
}

export interface PrimeAnalysis {
  value: bigint;
  formatted: string;
  isPrime: boolean;
  certainty: 'deterministic' | 'probabilistic';
  verdictLabel: string;
  category:
    | 'negative'
    | 'zero'
    | 'one'
    | 'two'
    | 'even'
    | 'small-divisor'
    | 'miller-rabin-composite'
    | 'prime';
  smallDivisor: bigint | null;
  witnessBase: bigint | null;
  basesTested: bigint[];
  sqrtFloor: bigint | null;
  explanation: string;
  methodSummary: string;
  factorization: FactorizationResult | null;
  nextPrime: bigint;
  previousPrime: bigint | null;
  digitCount: number;
}

export interface RangeResult {
  start: bigint;
  end: bigint;
  primes: bigint[];
  totalCount: number;
  truncatedList: boolean;
  method: 'sieve' | 'miller-rabin';
  note: string | null;
  error: string | null;
}

// Deterministic threshold proven by Sorenson & Webster (2015) for first 12 primes [2..37]
const DETERMINISTIC_BOUND = 3317044064679887385961981n;

const MR_BASES_12: readonly bigint[] = [
  2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n,
];

const MR_BASES_25: readonly bigint[] = [
  2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n,
  41n, 43n, 47n, 53n, 59n, 61n, 67n, 71n, 73n, 79n, 83n, 89n, 97n,
];

export const MAX_RANGE_SPAN_SIEVE = 100000n;
export const MAX_RANGE_SPAN_BIGINT = 10000n;
export const MAX_DISPLAYED_RANGE_PRIMES = 5000;
const MAX_ENUMERATED_DIVISORS = 512n;

// Generate small primes once up to 10,000 via Sieve of Eratosthenes
function buildSmallPrimes(limit: number): { primes: number[]; isPrimeMap: Uint8Array } {
  const isPrimeMap = new Uint8Array(limit + 1);
  isPrimeMap.fill(1);
  isPrimeMap[0] = 0;
  isPrimeMap[1] = 0;
  for (let p = 2; p * p <= limit; p++) {
    if (isPrimeMap[p] === 1) {
      for (let mult = p * p; mult <= limit; mult += p) {
        isPrimeMap[mult] = 0;
      }
    }
  }
  const primes: number[] = [];
  for (let i = 2; i <= limit; i++) {
    if (isPrimeMap[i] === 1) primes.push(i);
  }
  return { primes, isPrimeMap };
}

const SMALL_PRIME_DATA = buildSmallPrimes(10000);
export const SMALL_PRIMES: readonly number[] = SMALL_PRIME_DATA.primes;

// Precomputed 1–1000 chart lookup (exact count: 168 primes)
export const CHART_1_TO_1000: readonly { value: number; isPrime: boolean }[] = Array.from(
  { length: 1000 },
  (_, idx) => {
    const value = idx + 1;
    return { value, isPrime: SMALL_PRIME_DATA.isPrimeMap[value] === 1 };
  }
);
export const CHART_1_TO_1000_PRIME_COUNT = CHART_1_TO_1000.filter((c) => c.isPrime).length;

export function parseBigIntInput(
  raw: string
): { value: bigint; error: null } | { value: null; error: string } {
  const cleaned = raw.replace(/[,\s_]+/g, '');
  if (!cleaned) {
    return { value: null, error: 'Please enter an integer to check.' };
  }
  if (/^[+-]?\d*\.\d+$/.test(cleaned) || /^[+-]?\d+\.$/.test(cleaned)) {
    return {
      value: null,
      error: 'Prime numbers are whole integers. Please remove the decimal point.',
    };
  }
  if (!/^[+-]?\d+$/.test(cleaned)) {
    return {
      value: null,
      error: 'Please enter digits only (commas, spaces, and a leading minus sign are allowed).',
    };
  }
  if (cleaned.replace(/^[+-]/, '').length > 500) {
    return {
      value: null,
      error: 'Please enter an integer with 500 digits or fewer for responsive browser testing.',
    };
  }
  try {
    return { value: BigInt(cleaned), error: null };
  } catch {
    return { value: null, error: 'Could not parse that integer. Please check your input.' };
  }
}

export function formatBigInt(value: bigint): string {
  const str = value.toString();
  const isNeg = str.startsWith('-');
  const digits = isNeg ? str.slice(1) : str;
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return isNeg ? `-${grouped}` : grouped;
}

export function bigIntSqrt(n: bigint): bigint {
  if (n < 0n) throw new Error('Square root of negative integer.');
  if (n < 2n) return n;
  // Bit-length initial guess strictly >= sqrt(n)
  const bitLen = n.toString(2).length;
  let x = 1n << BigInt((bitLen + 1) >> 1);
  while (true) {
    const y = (x + n / x) >> 1n;
    if (y >= x) return x;
    x = y;
  }
}

function gcd(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

export function modPow(base: bigint, exponent: bigint, modulus: bigint): bigint {
  if (modulus === 1n) return 0n;
  let result = 1n;
  let b = ((base % modulus) + modulus) % modulus;
  let e = exponent;
  while (e > 0n) {
    if ((e & 1n) === 1n) {
      result = (result * b) % modulus;
    }
    e >>= 1n;
    b = (b * b) % modulus;
  }
  return result;
}

interface MillerRabinResult {
  isProbablyPrime: boolean;
  certainty: 'deterministic' | 'probabilistic';
  witnessBase: bigint | null;
  basesTested: bigint[];
}

function runMillerRabin(n: bigint): MillerRabinResult {
  // Assumes n >= 5 and odd
  let d = n - 1n;
  let s = 0;
  while ((d & 1n) === 0n) {
    d >>= 1n;
    s++;
  }

  const baseSet = n < DETERMINISTIC_BOUND ? MR_BASES_12 : MR_BASES_25;
  const certainty: 'deterministic' | 'probabilistic' =
    n < DETERMINISTIC_BOUND ? 'deterministic' : 'probabilistic';
  const basesTested: bigint[] = [];

  for (const a of baseSet) {
    if (a >= n) break;
    basesTested.push(a);

    let x = modPow(a, d, n);
    if (x === 1n || x === n - 1n) continue;

    let passedRound = false;
    for (let r = 1; r < s; r++) {
      x = (x * x) % n;
      if (x === n - 1n) {
        passedRound = true;
        break;
      }
    }

    if (!passedRound) {
      return {
        isProbablyPrime: false,
        certainty: 'deterministic', // A composite witness is ALWAYS 100% deterministic!
        witnessBase: a,
        basesTested,
      };
    }
  }

  return {
    isProbablyPrime: true,
    certainty,
    witnessBase: null,
    basesTested,
  };
}

/**
 * Fast primality check returning boolean.
 * Exact/deterministic for all n < 3.317×10^24 and all composites caught by witnesses.
 */
export function isPrimeBigInt(n: bigint): boolean {
  if (n < 2n) return false;
  if (n === 2n || n === 3n) return true;
  if ((n & 1n) === 0n) return false;

  for (let i = 1; i < SMALL_PRIMES.length; i++) {
    const p = BigInt(SMALL_PRIMES[i]);
    if (n === p) return true;
    if (n % p === 0n) return false;
    if (p * p > n) return true;
  }

  return runMillerRabin(n).isProbablyPrime;
}

function pollardRhoBrent(n: bigint, maxIterations = 80000): bigint | null {
  if ((n & 1n) === 0n) return 2n;
  const cSeeds = [1n, 3n, 5n, 7n, 11n, 13n];
  let totalIters = 0;

  for (const c of cSeeds) {
    let y = 2n;
    const m = 64n;
    let r = 1n;
    let q = 1n;
    let g = 1n;
    let x = 2n;
    let ys = 2n;

    while (g === 1n && totalIters < maxIterations) {
      x = y;
      for (let i = 0n; i < r; i++) {
        y = (y * y + c) % n;
      }
      let k = 0n;
      while (k < r && g === 1n && totalIters < maxIterations) {
        ys = y;
        const limit = m < r - k ? m : r - k;
        for (let i = 0n; i < limit; i++) {
          y = (y * y + c) % n;
          const diff = x > y ? x - y : y - x;
          q = (q * diff) % n;
        }
        g = gcd(q, n);
        k += m;
        totalIters += Number(limit);
      }
      r <<= 1n;
    }

    if (g === n) {
      do {
        ys = (ys * ys + c) % n;
        const diff = x > ys ? x - ys : ys - x;
        g = gcd(diff, n);
        totalIters++;
      } while (g === 1n && totalIters < maxIterations);
    }

    if (g > 1n && g < n) return g;
    if (totalIters >= maxIterations) break;
  }

  return null;
}

function enumerateDivisors(factors: FactorEntry[]): bigint[] {
  let divisors: bigint[] = [1n];
  for (const { prime, exponent } of factors) {
    const next: bigint[] = [];
    let power = 1n;
    for (let e = 0; e <= exponent; e++) {
      for (const d of divisors) {
        next.push(d * power);
      }
      power *= prime;
    }
    divisors = next;
  }
  divisors.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return divisors;
}

export function factorizeBigInt(n: bigint): FactorizationResult {
  if (n < 2n) {
    return {
      factors: [],
      complete: true,
      totalDivisorCount: n === 1n ? 1n : null,
      divisors: n === 1n ? [1n] : null,
      divisorNote:
        n === 0n
          ? '0 is divisible by every non-zero integer, so it has no prime factorization.'
          : n === 1n
          ? '1 has only a single positive divisor (1) and no prime factors.'
          : 'Prime factorization is defined for positive integers greater than 1.',
    };
  }

  const counts = new Map<string, bigint>();
  const addFactor = (p: bigint, times = 1n) => {
    const key = p.toString();
    counts.set(key, (counts.get(key) ?? 0n) + times);
  };

  let remaining = n;

  // Step 1: Trial division over small primes up to 10,000
  for (const pNum of SMALL_PRIMES) {
    const p = BigInt(pNum);
    if (p * p > remaining) break;
    while (remaining % p === 0n) {
      addFactor(p);
      remaining /= p;
    }
  }

  // Step 2: Factor remaining composite chunks with Pollard's Rho (Brent variant)
  const queue: bigint[] = remaining > 1n ? [remaining] : [];
  let unfactoredProduct = 1n;
  let rhoBudget = 120000;
  let complete = true;
  const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();

  while (queue.length > 0) {
    const current = queue.pop()!;
    if (current === 1n) continue;

    if (isPrimeBigInt(current)) {
      addFactor(current);
      continue;
    }

    const elapsed =
      (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startTime;
    if (elapsed > 350 || rhoBudget <= 0 || current.toString().length > 42) {
      complete = false;
      unfactoredProduct *= current;
      continue;
    }

    const iterSlice = Math.min(45000, rhoBudget);
    const divisor = pollardRhoBrent(current, iterSlice);
    rhoBudget -= iterSlice;

    if (divisor === null) {
      complete = false;
      unfactoredProduct *= current;
    } else {
      queue.push(divisor);
      queue.push(current / divisor);
    }
  }

  const factors: FactorEntry[] = Array.from(counts.entries())
    .map(([k, exp]) => ({ prime: BigInt(k), exponent: Number(exp) }))
    .sort((a, b) => (a.prime < b.prime ? -1 : a.prime > b.prime ? 1 : 0));

  if (!complete) {
    return {
      factors,
      complete: false,
      unfactoredRemainder: unfactoredProduct,
      totalDivisorCount: null,
      divisors: null,
      divisorNote:
        'This composite number is too large to finish factoring instantly inside the browser. Any small prime factors discovered are shown above.',
    };
  }

  let totalDivisorCount = 1n;
  for (const f of factors) {
    totalDivisorCount *= BigInt(f.exponent + 1);
  }

  if (totalDivisorCount <= MAX_ENUMERATED_DIVISORS) {
    return {
      factors,
      complete: true,
      totalDivisorCount,
      divisors: enumerateDivisors(factors),
      divisorNote: `Showing all ${totalDivisorCount.toString()} positive divisors.`,
    };
  }

  return {
    factors,
    complete: true,
    totalDivisorCount,
    divisors: null,
    divisorNote: `This number has ${formatBigInt(totalDivisorCount)} positive divisors—too many to list individually (display limit is 512).`,
  };
}

export function findNextPrime(n: bigint): bigint {
  if (n < 2n) return 2n;
  let candidate = n + 1n;
  if (candidate === 2n) return 2n;
  if ((candidate & 1n) === 0n) candidate += 1n;
  while (!isPrimeBigInt(candidate)) {
    candidate += 2n;
  }
  return candidate;
}

export function findPreviousPrime(n: bigint): bigint | null {
  if (n <= 2n) return null;
  if (n === 3n) return 2n;
  let candidate = n - 1n;
  if ((candidate & 1n) === 0n) candidate -= 1n;
  while (candidate >= 3n) {
    if (isPrimeBigInt(candidate)) return candidate;
    candidate -= 2n;
  }
  return 2n;
}

export function formatFactorizationString(factors: FactorEntry[]): string {
  if (factors.length === 0) return '';
  return factors
    .map((f) => (f.exponent === 1 ? formatBigInt(f.prime) : `${formatBigInt(f.prime)}^${f.exponent}`))
    .join(' × ');
}

export function analyzeNumber(value: bigint): PrimeAnalysis {
  const formatted = formatBigInt(value);
  const absStr = (value < 0n ? -value : value).toString();
  const digitCount = absStr.length;
  const nextPrime = findNextPrime(value);
  const previousPrime = findPreviousPrime(value);

  // Special case: negative integers
  if (value < 0n) {
    return {
      value,
      formatted,
      isPrime: false,
      certainty: 'deterministic',
      verdictLabel: 'NO — Not prime',
      category: 'negative',
      smallDivisor: null,
      witnessBase: null,
      basesTested: [],
      sqrtFloor: null,
      explanation: `${formatted} is negative. By mathematical definition, prime numbers are strictly positive integers greater than 1 (starting at 2).`,
      methodSummary: 'Definition check (negative integer)',
      factorization: factorizeBigInt(value),
      nextPrime,
      previousPrime,
      digitCount,
    };
  }

  // Special case: 0
  if (value === 0n) {
    return {
      value,
      formatted,
      isPrime: false,
      certainty: 'deterministic',
      verdictLabel: 'NO — Not prime',
      category: 'zero',
      smallDivisor: null,
      witnessBase: null,
      basesTested: [],
      sqrtFloor: 0n,
      explanation: `0 is neither prime nor composite. Every non-zero integer divides 0 evenly, so it does not have exactly two distinct positive divisors.`,
      methodSummary: 'Definition check (zero)',
      factorization: factorizeBigInt(value),
      nextPrime,
      previousPrime,
      digitCount,
    };
  }

  // Special case: 1
  if (value === 1n) {
    return {
      value,
      formatted,
      isPrime: false,
      certainty: 'deterministic',
      verdictLabel: 'NO — Not prime',
      category: 'one',
      smallDivisor: null,
      witnessBase: null,
      basesTested: [],
      sqrtFloor: 1n,
      explanation: `1 is neither prime nor composite. A prime number must have exactly two distinct positive divisors (1 and itself), whereas 1 has only one positive divisor: itself.`,
      methodSummary: 'Definition check (unit 1)',
      factorization: factorizeBigInt(value),
      nextPrime,
      previousPrime,
      digitCount,
    };
  }

  // Special case: 2
  if (value === 2n) {
    return {
      value,
      formatted,
      isPrime: true,
      certainty: 'deterministic',
      verdictLabel: 'YES — Prime',
      category: 'two',
      smallDivisor: null,
      witnessBase: null,
      basesTested: [],
      sqrtFloor: 1n,
      explanation: `2 is the smallest prime number and the only even prime. Its only positive divisors are 1 and 2.`,
      methodSummary: 'Direct check (smallest prime)',
      factorization: {
        factors: [{ prime: 2n, exponent: 1 }],
        complete: true,
        totalDivisorCount: 2n,
        divisors: [1n, 2n],
        divisorNote: 'Showing all 2 positive divisors.',
      },
      nextPrime,
      previousPrime,
      digitCount,
    };
  }

  const sqrtFloor = digitCount <= 120 ? bigIntSqrt(value) : null;

  // Even numbers > 2
  if ((value & 1n) === 0n) {
    const pair = value / 2n;
    return {
      value,
      formatted,
      isPrime: false,
      certainty: 'deterministic',
      verdictLabel: 'NO — Not prime',
      category: 'even',
      smallDivisor: 2n,
      witnessBase: null,
      basesTested: [],
      sqrtFloor,
      explanation: `${formatted} is an even integer greater than 2, so it is divisible by 2 (${formatted} = 2 × ${formatBigInt(pair)}).`,
      methodSummary: 'Trial division (divisible by 2)',
      factorization: factorizeBigInt(value),
      nextPrime,
      previousPrime,
      digitCount,
    };
  }

  // Small prime trial division up to 10,000
  for (let i = 1; i < SMALL_PRIMES.length; i++) {
    const p = BigInt(SMALL_PRIMES[i]);
    if (value === p) {
      return {
        value,
        formatted,
        isPrime: true,
        certainty: 'deterministic',
        verdictLabel: 'YES — Prime',
        category: 'prime',
        smallDivisor: null,
        witnessBase: null,
        basesTested: [],
        sqrtFloor,
        explanation: `${formatted} is prime. No integer from 2 up to ⌊√${formatted}⌋ = ${formatBigInt(sqrtFloor ?? 0n)} divides it evenly, so its only positive divisors are 1 and ${formatted}.`,
        methodSummary: `Trial division up to ⌊√n⌋ = ${formatBigInt(sqrtFloor ?? 0n)}`,
        factorization: {
          factors: [{ prime: value, exponent: 1 }],
          complete: true,
          totalDivisorCount: 2n,
          divisors: [1n, value],
          divisorNote: 'Showing all 2 positive divisors.',
        },
        nextPrime,
        previousPrime,
        digitCount,
      };
    }
    if (value % p === 0n) {
      const quotient = value / p;
      return {
        value,
        formatted,
        isPrime: false,
        certainty: 'deterministic',
        verdictLabel: 'NO — Not prime',
        category: 'small-divisor',
        smallDivisor: p,
        witnessBase: null,
        basesTested: [],
        sqrtFloor,
        explanation: `${formatted} is composite because ${p.toString()} divides it evenly (${formatted} = ${p.toString()} × ${formatBigInt(quotient)}).`,
        methodSummary: `Small-prime trial division (hit divisor ${p.toString()})`,
        factorization: factorizeBigInt(value),
        nextPrime,
        previousPrime,
        digitCount,
      };
    }
    if (p * p > value) {
      return {
        value,
        formatted,
        isPrime: true,
        certainty: 'deterministic',
        verdictLabel: 'YES — Prime',
        category: 'prime',
        smallDivisor: null,
        witnessBase: null,
        basesTested: [],
        sqrtFloor,
        explanation: `${formatted} is prime. After testing every prime divisor up to ⌊√${formatted}⌋ = ${formatBigInt(sqrtFloor ?? 0n)}, none divide it evenly.`,
        methodSummary: `Complete trial division up to ⌊√n⌋ = ${formatBigInt(sqrtFloor ?? 0n)}`,
        factorization: {
          factors: [{ prime: value, exponent: 1 }],
          complete: true,
          totalDivisorCount: 2n,
          divisors: [1n, value],
          divisorNote: 'Showing all 2 positive divisors.',
        },
        nextPrime,
        previousPrime,
        digitCount,
      };
    }
  }

  // Miller–Rabin test for larger odd numbers not divisible by primes <= 10,000
  const mr = runMillerRabin(value);

  if (!mr.isProbablyPrime) {
    return {
      value,
      formatted,
      isPrime: false,
      certainty: 'deterministic',
      verdictLabel: 'NO — Not prime',
      category: 'miller-rabin-composite',
      smallDivisor: null,
      witnessBase: mr.witnessBase,
      basesTested: mr.basesTested,
      sqrtFloor,
      explanation: `${formatted} is proven composite by the Miller–Rabin primality test. Witness base a = ${mr.witnessBase?.toString()} proved it violates Fermat/strong-pseudoprime conditions.`,
      methodSummary: `Miller–Rabin (composite witness base ${mr.witnessBase?.toString()})`,
      factorization: factorizeBigInt(value),
      nextPrime,
      previousPrime,
      digitCount,
    };
  }

  const baseList = mr.basesTested.map((b) => b.toString()).join(', ');
  const explanation =
    mr.certainty === 'deterministic'
      ? `${formatted} is prime (100% deterministic). No prime up to 10,000 divides it, and it passed all ${mr.basesTested.length} Miller–Rabin bases [${baseList}], which are mathematically proven exact for every integer below 3.317 × 10²⁴.`
      : `${formatted} is very likely prime (passed all ${mr.basesTested.length} strong Miller–Rabin bases [${baseList}] after small-prime trial division up to 10,000). The chance of a false positive is less than 4⁻²⁵.`;

  return {
    value,
    formatted,
    isPrime: true,
    certainty: mr.certainty,
    verdictLabel: mr.certainty === 'deterministic' ? 'YES — Prime' : 'YES — Probably prime',
    category: 'prime',
    smallDivisor: null,
    witnessBase: null,
    basesTested: mr.basesTested,
    sqrtFloor,
    explanation,
    methodSummary:
      mr.certainty === 'deterministic'
        ? `Deterministic Miller–Rabin (${mr.basesTested.length} bases)`
        : `Probabilistic Miller–Rabin (${mr.basesTested.length} strong bases)`,
    factorization: {
      factors: [{ prime: value, exponent: 1 }],
      complete: true,
      totalDivisorCount: 2n,
      divisors: [1n, value],
      divisorNote:
        digitCount <= 30
          ? `Showing all 2 positive divisors.`
          : 'A prime number has exactly 2 positive divisors: 1 and itself.',
    },
    nextPrime,
    previousPrime,
    digitCount,
  };
}

export function findPrimesInRange(startRaw: string, endRaw: string): RangeResult {
  const sParsed = parseBigIntInput(startRaw);
  if (sParsed.error !== null) {
    return {
      start: 0n,
      end: 0n,
      primes: [],
      totalCount: 0,
      truncatedList: false,
      method: 'sieve',
      note: null,
      error: `Start value: ${sParsed.error}`,
    };
  }
  const eParsed = parseBigIntInput(endRaw);
  if (eParsed.error !== null) {
    return {
      start: 0n,
      end: 0n,
      primes: [],
      totalCount: 0,
      truncatedList: false,
      method: 'sieve',
      note: null,
      error: `End value: ${eParsed.error}`,
    };
  }

  const start = sParsed.value;
  const end = eParsed.value;

  if (start > end) {
    return {
      start,
      end,
      primes: [],
      totalCount: 0,
      truncatedList: false,
      method: 'sieve',
      note: null,
      error: 'Start must be less than or equal to End.',
    };
  }

  if (end < 2n) {
    return {
      start,
      end,
      primes: [],
      totalCount: 0,
      truncatedList: false,
      method: 'sieve',
      note: 'There are no prime numbers below 2.',
      error: null,
    };
  }

  const effectiveStart = start < 2n ? 2n : start;
  const span = end - effectiveStart + 1n;

  // Use segmented sieve for standard ranges <= 10,000,000 and span <= 100,000
  if (end <= 10000000n) {
    if (span > MAX_RANGE_SPAN_SIEVE) {
      return {
        start,
        end,
        primes: [],
        totalCount: 0,
        truncatedList: false,
        method: 'sieve',
        note: null,
        error: `Please keep the range span to ${formatBigInt(MAX_RANGE_SPAN_SIEVE)} numbers or fewer (requested ${formatBigInt(span)}) so results stay instant in your browser.`,
      };
    }

    const low = Number(effectiveStart);
    const high = Number(end);
    const len = high - low + 1;
    const isComposite = new Uint8Array(len);
    const sqrtHigh = Math.floor(Math.sqrt(high));

    for (const p of SMALL_PRIMES) {
      if (p > sqrtHigh) break;
      let first = Math.ceil(low / p) * p;
      if (first === p) first += p;
      for (let m = first; m <= high; m += p) {
        isComposite[m - low] = 1;
      }
    }

    const primes: bigint[] = [];
    let totalCount = 0;
    for (let i = 0; i < len; i++) {
      if (isComposite[i] === 0) {
        totalCount++;
        if (primes.length < MAX_DISPLAYED_RANGE_PRIMES) {
          primes.push(BigInt(low + i));
        }
      }
    }

    const truncatedList = totalCount > MAX_DISPLAYED_RANGE_PRIMES;
    return {
      start,
      end,
      primes,
      totalCount,
      truncatedList,
      method: 'sieve',
      note: truncatedList
        ? `Found ${totalCount.toLocaleString()} primes total. Displaying the first ${MAX_DISPLAYED_RANGE_PRIMES.toLocaleString()} to keep the page fast.`
        : null,
      error: null,
    };
  }

  // BigInt Miller-Rabin scan for very large ranges (capped at span 10,000)
  if (span > MAX_RANGE_SPAN_BIGINT) {
    return {
      start,
      end,
      primes: [],
      totalCount: 0,
      truncatedList: false,
      method: 'miller-rabin',
      note: null,
      error: `For very large integers above 10,000,000, please keep the range span to ${formatBigInt(MAX_RANGE_SPAN_BIGINT)} or fewer (requested ${formatBigInt(span)}).`,
    };
  }

  const primes: bigint[] = [];
  let totalCount = 0;
  let candidate = effectiveStart;
  if (candidate > 2n && (candidate & 1n) === 0n) candidate += 1n;

  while (candidate <= end) {
    if (isPrimeBigInt(candidate)) {
      totalCount++;
      if (primes.length < MAX_DISPLAYED_RANGE_PRIMES) {
        primes.push(candidate);
      }
    }
    candidate = candidate === 2n ? 3n : candidate + 2n;
  }

  const truncatedList = totalCount > MAX_DISPLAYED_RANGE_PRIMES;
  return {
    start,
    end,
    primes,
    totalCount,
    truncatedList,
    method: 'miller-rabin',
    note: truncatedList
      ? `Found ${totalCount.toLocaleString()} primes total. Displaying the first ${MAX_DISPLAYED_RANGE_PRIMES.toLocaleString()}.`
      : null,
    error: null,
  };
}
