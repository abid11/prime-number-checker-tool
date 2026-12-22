import type { BlogPost } from './blogTypes';

export const BLOG_POSTS_PART_2: BlogPost[] = [
  {
    slug: 'largest-known-prime-number',
    title: 'The Largest Known Prime Number & Mersenne Primes',
    excerpt:
      'Explore the quest for record-breaking prime numbers, why nearly every record holder is a Mersenne prime of the form 2ᵖ − 1, and how volunteers help discover them.',
    metaDescription:
      'Discover the largest known prime numbers, how Mersenne primes of the form 2^p - 1 dominate world records, and how distributed computing finds them.',
    category: 'Discovery',
    readTime: '6 min read',
    publishedDate: 'December 3, 2026',
    sections: [
      {
        heading: 'How big is the largest known prime number?',
        paragraphs: [
          'Because Euclid proved there are infinitely many primes, there is no absolute "largest prime number"—only the largest prime humans have discovered and verified so far. Every few years, a distributed computing project called GIMPS (the Great Internet Mersenne Prime Search) pushes the frontier forward by uncovering a prime tens of millions of digits long.',
          'In October 2024, researchers announced M136279841, equal to 2¹³⁶²⁷⁹⁸⁴¹ − 1, a staggering number containing 41,024,320 decimal digits. Printed in standard 12-point book type, it would fill thousands of thick volumes from cover to cover. Before that milestone, M82589933 (2⁸²⁵⁸⁹⁹³³ − 1, discovered in 2018) held the record at nearly 25 million digits.',
        ],
      },
      {
        heading: 'Why world records are almost always Mersenne primes',
        paragraphs: [
          'Notice that nearly every record-breaking prime over the past century shares the exact same compact formula: 2ᵖ − 1, where p itself is a prime exponent. Named after the seventeenth-century French monk Marin Mersenne, these special candidates allow mathematicians to apply the Lucas–Lehmer primality test—a remarkably swift algorithm tailored exclusively to numbers of the form 2ᵖ − 1.',
          'While general numbers with millions of digits remain practically impossible to prove prime deterministically, Lucas–Lehmer runs cleanly using fast Fourier transform multiplication on modern GPUs. Note that not every prime exponent p yields a Mersenne prime: 2² − 1 = 3, 2³ − 1 = 7, 2⁵ − 1 = 31, and 2⁷ − 1 = 127 are all prime, yet 2¹¹ − 1 = 2,047 = 23 × 89 is composite.',
        ],
        tips: [
          'You can test M61 = 2⁶¹ − 1 = 2,305,843,009,213,693,951 instantly right inside our Prime Number Checker example chips.',
          'M31 = 2³¹ − 1 = 2,147,483,647 is famous in computing as the maximum positive value of a signed 32-bit integer.',
          'Whether infinitely many Mersenne primes exist remains one of the great unsolved mysteries of mathematics.',
        ],
      },
      {
        heading: 'How volunteers discover record primes together',
        paragraphs: [
          'Rather than reserving supercomputers at national laboratories, GIMPS connects tens of thousands of volunteer home computers and cloud GPUs around the globe. Each machine checks assigned exponents in the background while idle. When a machine flags a probable Mersenne prime, independent volunteers re-verify the proof using different software and hardware to rule out silent memory errors before publishing the record.',
          'That collaborative spirit makes prime hunting one of the oldest and most rewarding citizen-science projects on the internet. Even without hunting 40-million-digit titans, exploring 19-digit Mersenne primes like 2⁶¹ − 1 in your own browser gives you a vivid sense of how swiftly modern arithmetic works.',
        ],
      },
      {
        heading: 'Why perfect numbers share a secret link with Mersenne primes',
        paragraphs: [
          'More than two thousand years ago, Euclid discovered a breathtaking connection between Mersenne primes and even perfect numbers—positive integers equal to the sum of all their proper divisors. Whenever 2ᵖ − 1 is prime, multiplying it by 2ᵖ⁻¹ automatically generates an even perfect number. Take p = 2: 2¹ × (2² − 1) = 6 (divisors 1 + 2 + 3 = 6). Take p = 3: 2² × (2³ − 1) = 28 (1 + 2 + 4 + 7 + 14 = 28). Centuries later, Leonhard Euler proved that every single even perfect number follows this exact formula. That means every newly discovered record Mersenne prime simultaneously unveils a brand-new record even perfect number with twice as many digits.',
        ],
      },
      {
        heading: 'Can you test record-scale primes in a web browser?',
        paragraphs: [
          'Testing a 41-million-digit number requires hours of FFT arithmetic on specialized GPUs, far beyond a single browser tab. Yet JavaScript BigInt handles 19-digit, 50-digit, and even 300-digit candidates smoothly in milliseconds using modular exponentiation and Miller–Rabin. Try testing 2³¹ − 1 (2,147,483,647), 2⁶¹ − 1 (2,305,843,009,213,693,951), or 2⁸⁹ − 1 (618,970,019,642,690,137,449,562,111) right inside our main checker to see deterministic and strong probable-prime verdicts firsthand.',
        ],
      },
    ],
    relatedSlugs: ['prime-number-patterns', 'prime-numbers-in-cryptography', 'how-to-check-if-a-number-is-prime'],
  },
  {
    slug: 'twin-primes-explained',
    title: 'Twin Primes Explained: Pairs, Patterns & the Famous Conjecture',
    excerpt:
      'What are twin primes like (11, 13) and (17, 19)? Learn how prime gaps behave, why every pair after (3, 5) wraps around a multiple of 6, and what remains unproven.',
    metaDescription:
      'Learn what twin primes are, browse examples up to 1000, understand why they surround multiples of 6, and read about the Twin Prime Conjecture.',
    category: 'Theory',
    readTime: '6 min read',
    publishedDate: 'December 7, 2026',
    sections: [
      {
        heading: 'What is a twin prime pair?',
        paragraphs: [
          'Twin primes are two prime numbers that differ by exactly 2. Because every prime larger than 2 is odd, 2 is the smallest possible gap between two odd primes. Early twin prime pairs include (3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43), (59, 61), and (71, 73). Notice that (2, 3) is the only prime pair separated by 1, since 2 is the sole even prime.',
          'Between 1 and 1,000, there are 35 twin prime pairs, concluding with (881, 883) in the final stretch before 1,000. Although primes grow sparser on average as integers climb higher, surprisingly snug twin pairs keep popping up millions and billions of digits out.',
        ],
      },
      {
        heading: 'Why twin primes always frame a multiple of 6',
        paragraphs: [
          'Look closely at the middle integer squeezed directly between any twin prime pair larger than (3, 5): 12 sits between 11 and 13; 18 sits between 17 and 19; 30 sits between 29 and 31; 42 sits between 41 and 43. Every single time, that middle number is a multiple of 6.',
          'The explanation is delightfully neat. Among any three consecutive integers, exactly one must be divisible by 3. Because neither member of the twin prime pair (larger than 3) can be divisible by 3, the number trapped between them must be. Moreover, both primes are odd, forcing their midpoint to be even. Any integer divisible by both 2 and 3 is necessarily divisible by 6.',
        ],
        tips: [
          'Twin primes (diff = 2), cousin primes (diff = 4, like 7 and 11), and sexy primes (diff = 6, like 5 and 11) are all studied as prime constellations.',
          'Brun’s theorem proved in 1919 that the sum of reciprocals of all twin primes converges to a finite constant (~1.90216), showing twins are rarer than primes overall.',
          'Use the Primes in Range tool on our home page to spot twin pairs quickly anywhere you choose.',
        ],
      },
      {
        heading: 'The Twin Prime Conjecture and modern breakthroughs',
        paragraphs: [
          'Mathematicians strongly believe there are infinitely many twin prime pairs, yet despite centuries of effort, nobody has written a complete proof. That open question is called the Twin Prime Conjecture.',
          'In 2013, mathematician Yitang Zhang stunned the world by proving there are infinitely many prime pairs separated by some gap smaller than 70 million. Within months, collaborative teams led by James Maynard and Terence Tao slashed that guaranteed infinite-gap bound all the way down to 246. Closing the final distance from 246 to 2 remains one of mathematics’ grandest active pursuits.',
        ],
      },
      {
        heading: 'Notable twin prime pairs and related prime gaps',
        paragraphs: [
          'Exploring twin primes across different magnitudes offers a compelling look at how stubbornly persistent they remain. Below 100 you meet eight pairs: (3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43), (59, 61), and (71, 73). Past one thousand, you immediately find (1019, 1021) and (1031, 1033). In 2016, distributed researchers uncovered the largest known twin prime pair to date—two massive integers containing 388,342 decimal digits each, separated by a razor-thin gap of exactly 2. That discovery reminds us that even among unimaginably huge numbers, primes never completely stop arriving in close companion pairs.',
        ],
      },
      {
        heading: 'How to spot twin primes faster with our tools',
        paragraphs: [
          'To test whether a specific prime p belongs to a twin pair, simply check it in our main Prime Number Checker and inspect its Next Prime and Previous Prime values right beneath the verdict. Whenever either neighbor sits exactly 2 away—such as 197 and 199, or 599 and 601—you have spotted a twin prime pair immediately without scanning a long list.',
        ],
      },
    ],
    relatedSlugs: ['prime-number-patterns', 'prime-numbers-1-to-1000', 'what-is-a-prime-number'],
  },
  {
    slug: 'prime-numbers-in-cryptography',
    title: 'How Prime Numbers Protect the Internet (RSA & Cryptography)',
    excerpt:
      'Every HTTPS padlock, online payment, and private message relies on the surprising asymmetry between multiplying primes and factoring them back apart.',
    metaDescription:
      'Understand how prime numbers power RSA encryption, Diffie-Hellman key exchange, and everyday HTTPS security through easy multiplication and hard factoring.',
    category: 'Security',
    readTime: '6 min read',
    publishedDate: 'December 11, 2026',
    sections: [
      {
        heading: 'The one-way mathematical trapdoor behind HTTPS',
        paragraphs: [
          'Whenever you sign into online banking, buy a book, or open a private chat, prime numbers quietly guard your data against eavesdroppers. Modern public-key cryptography rests on a remarkable one-way asymmetry: multiplying two giant prime numbers together takes a computer microseconds, yet reversing the process—factoring the resulting composite product back into those original two primes—takes astronomical time.',
          'Imagine mixing two secret paint colors together inside a sealed bucket. Handing someone the mixed result tells them very little about the exact proportions you started with. In RSA encryption, the product N = p × q acts as your public key shared openly with the world, while the hidden prime factors p and q remain locked securely inside your private key.',
        ],
      },
      {
        heading: 'How RSA keys use 300-digit prime numbers',
        paragraphs: [
          'Generating a standard 2048-bit RSA key involves picking two random prime numbers that are each roughly 309 decimal digits long. Your browser or server picks random odd candidates of that size and runs fast probable-prime checks—specifically Miller–Rabin—until two strong primes pass every round.',
          'Once multiplied together, N spans about 617 decimal digits. Even the world’s largest supercomputers cannot run classical factoring algorithms on a properly constructed 2048-bit semiprime in billions of years. You can witness this asymmetry firsthand on a smaller scale inside our Prime Number Checker: multiplying two 12-digit primes is instant, whereas testing and factoring large composites takes noticeably longer than testing a prime directly.',
        ],
        tips: [
          'Public-key algorithms like RSA establish shared secrets safely; fast symmetric ciphers like AES then encrypt the bulk data stream.',
          'Diffie–Hellman key exchange uses modular exponentiation modulo a huge prime p so two strangers can agree on a secret key over an insecure wire.',
          'Elliptic-curve cryptography (ECC) defines curves over finite prime fields to achieve comparable security using shorter, faster keys.',
        ],
      },
      {
        heading: 'Why strong randomness and prime tests matter',
        paragraphs: [
          'Prime numbers protect systems only when chosen genuinely at random. If two servers accidentally generate keys sharing one common prime factor p, an attacker can compute the greatest common divisor (GCD) between both public keys and shatter both secrets instantaneously in milliseconds. That is why real cryptographic libraries pair Miller–Rabin with cryptographically secure random number generators and extra sanity checks.',
          'Note that our client-side Prime Number Checker is built for education, exploration, and verification rather than generating live production encryption keys—always rely on audited libraries such as Web Crypto or OpenSSL for real security workloads.',
        ],
      },
      {
        heading: 'A miniature RSA example using small primes',
        paragraphs: [
          'To see RSA work concretely, pick two tiny primes: p = 61 and q = 53. Multiply them to get the public modulus N = 61 × 53 = 3,233. Compute Euler’s totient φ(N) = (61 − 1)(53 − 1) = 60 × 52 = 3,120. Pick a public exponent e = 17 (coprime to 3,120), then find the private exponent d such that (17 × d) mod 3,120 = 1, giving d = 2,753. Anyone can lock a message m by computing m¹⁷ mod 3,233, yet only someone knowing d (derived from the secret factors 61 and 53) can raise the ciphertext to the 2,753rd power mod 3,233 to recover m cleanly. Real TLS certificates run the exact same modular arithmetic—just with 309-digit primes instead of two-digit toy examples.',
        ],
      },
      {
        heading: 'What quantum computers mean for prime-based encryption',
        paragraphs: [
          'Because Shor’s quantum algorithm can theoretically factor large integers far faster than any classical algorithm, cryptographers have already developed post-quantum encryption standards built around mathematical lattices rather than integer factorization. Still, until fault-tolerant quantum machines capable of attacking 2048-bit keys exist, large primes and modular arithmetic remain the trusted backbone protecting everyday web traffic worldwide.',
        ],
      },
    ],
    relatedSlugs: ['prime-factorization-explained', 'how-to-check-if-a-number-is-prime', 'largest-known-prime-number'],
  },
  {
    slug: 'is-1-a-prime-number',
    title: 'Is 1 a Prime Number? Why Mathematicians Say No',
    excerpt:
      'For centuries, some textbooks included 1 as a prime number. Here is the exact reason modern math classifies 1 as neither prime nor composite.',
    metaDescription:
      'Find out why 1 is not a prime number—explained with the two-divisor rule, the Fundamental Theorem of Arithmetic, and the fascinating history behind the shift.',
    category: 'Fundamentals',
    readTime: '6 min read',
    publishedDate: 'December 15, 2026',
    sections: [
      {
        heading: 'The short answer: 1 is neither prime nor composite',
        paragraphs: [
          'By universal modern mathematical definition, 1 is not a prime number—and it is not composite either. It sits in its own special category called a unit. To qualify as prime, a positive integer must have exactly two distinct positive divisors: 1 and itself. Because 1 has only a single positive divisor (namely 1), it falls short of that requirement.',
          'This distinction trips up learners of all ages because 1 cannot be divided evenly by any other smaller number. Still, mathematics cares deeply about structural elegance rather than surface phrasing, and excluding 1 keeps dozens of core theorems clean and free from awkward exceptions.',
        ],
      },
      {
        heading: 'How counting 1 as prime would break unique factorization',
        paragraphs: [
          'The biggest reason mathematicians exclude 1 comes straight from the Fundamental Theorem of Arithmetic, which guarantees every integer greater than 1 has exactly one unique prime factorization. For example, 12 breaks down uniquely as 2 × 2 × 3.',
          'If 1 were labeled prime, that uniqueness would collapse immediately. You could write 12 as 2 × 2 × 3, or 1 × 2 × 2 × 3, or 1 × 1 × 1 × 2 × 2 × 3 forever. Every theorem, proof, sieve, and cryptographic formula referencing prime factorizations would have to begin with the clumsy phrase "every prime number except 1."',
        ],
        tips: [
          'Primes (exactly 2 positive divisors): 2, 3, 5, 7, 11, 13, …',
          'Composites (3 or more positive divisors): 4, 6, 8, 9, 10, 12, …',
          'Unit (exactly 1 positive divisor): 1 only.',
          'Zero (infinitely many positive divisors) and negative integers are neither prime nor composite.',
        ],
      },
      {
        heading: 'Wait—did old books really call 1 a prime?',
        paragraphs: [
          'Yes! Before the twentieth century, mathematicians were split. Henri Lebesgue included 1 among the primes in 1899, and some tables listed 1 through the early 1900s. Yet as abstract algebra grew more formal, standard definitions crystallized around the two-divisor rule so that primes cleanly match irreducible elements inside the positive integers.',
          'When you enter 1, 0, or any negative number into our Prime Number Checker, it gives you a clear NO — Not prime verdict along with this exact plain-English explanation and points you directly to the next prime (2).',
        ],
      },
      {
        heading: 'How the exclusion of 1 simplifies famous theorems',
        paragraphs: [
          'Beyond unique factorization, practically every classic statement in number theory runs smoother with 1 excluded. The Sieve of Eratosthenes would erase every integer on Earth instantly if 1 were treated as prime and its multiples crossed out. Euler’s product formula for the Riemann zeta function depends strictly on multiplying over primes p ≥ 2. Wilson’s theorem states that (p − 1)! ≡ −1 (mod p) holds for primes, which makes meaningful structure starting at 2. Wilson’s criterion, Fermat’s Little Theorem, and Dirichlet’s theorem all rely on the exact same crisp definition: a prime number possesses precisely two distinct positive divisors.',
        ],
      },
      {
        heading: 'What about 0 and negative integers?',
        paragraphs: [
          'Zero is even further from being prime: every non-zero integer divides 0 evenly (0 ÷ 7 = 0, 0 ÷ 42 = 0), giving it infinitely many positive divisors rather than two. Negative integers like −7 or −13 are also excluded by convention in standard arithmetic so prime factorizations remain positive and unambiguous. If you test 1, 0, or −7 in our Prime Number Checker on the home page, each returns a clear explanation showing why it is excluded and points directly to 2 as the smallest prime.',
        ],
      },
    ],
    relatedSlugs: ['what-is-a-prime-number', 'prime-factorization-explained', 'prime-numbers-1-to-1000'],
  },
  {
    slug: 'prime-number-patterns',
    title: 'Prime Number Patterns: Gaps, Spirals & Surprising Rules',
    excerpt:
      'Primes appear random up close yet reveal astonishing structure from afar—discover Ulam spirals, prime gaps, last-digit patterns, and Dirichlet’s theorem.',
    metaDescription:
      'Explore hidden prime number patterns including prime gaps, the Ulam diagonal spiral, the 6k±1 rule, last-digit distribution, and prime-free deserts.',
    category: 'Theory',
    readTime: '6 min read',
    publishedDate: 'December 19, 2026',
    sections: [
      {
        heading: 'Randomness up close, breathtaking order from afar',
        paragraphs: [
          'Stare at a list of primes for a minute and they seem stubbornly unpredictable. Sometimes two primes sit right next to each other (like 101 and 103); other times you pass long stretches of composites with no prime in sight. Yet zoom out across thousands or millions of integers and unmistakable patterns emerge—turning primes into one of the most visually captivating topics in mathematics.',
        ],
      },
      {
        heading: 'The Ulam spiral reveals diagonal highways',
        paragraphs: [
          'In 1963, mathematician Stanisław Ulam was doodling during a boring conference lecture. He wrote consecutive integers outward in a square spiral starting at 1 in the center, then circled every prime number. Instead of uniform static noise, the circled primes unexpectedly lined up along stark diagonal tracks across the page.',
          'Those diagonal lines correspond to quadratic polynomials like n² + n + 41—Euler’s famous prime-generating formula, which spits out an unbroken streak of 40 prime numbers for n = 0 through 39 before finally producing a composite at n = 40 (41²).',
        ],
      },
      {
        heading: 'Prime gaps and arbitrarily long composite deserts',
        paragraphs: [
          'Even though twin primes sit just 2 apart, prime gaps can also grow as wide as you want. Want a guaranteed stretch of 100 consecutive composite numbers with zero primes inside? Take 101! (101 factorial) and form the sequence 101! + 2, 101! + 3, …, 101! + 101. Every term shares an obvious divisor (2 divides the first, 3 divides the second, up to 101), proving there are zero primes anywhere in that entire 100-number corridor.',
        ],
        tips: [
          'Beyond 5, primes can only end in 1, 3, 7, or 9—and Dirichlet’s theorem proves all four endings occur infinitely often in nearly equal long-run shares.',
          'Every prime larger than 3 sits strictly adjacent to a multiple of 6 (the 6k ± 1 pattern).',
          'Goldbach’s conjecture suggests every even integer greater than 2 can be written as the sum of two primes—verified past 4 × 10¹⁸, though still formally unproven.',
          'Explore prime clustering directly inside our interactive 1–1000 chart on the home page.',
        ],
      },
      {
        heading: 'Discovering patterns yourself with our range tools',
        paragraphs: [
          'Watching prime density shift across ranges builds instant mathematical intuition. Try comparing the Primes in Range output from 1 to 100 (25 primes) against 10,000 to 10,100 (only 11 primes), or inspect gaps around huge BigInt values using Next Prime and Previous Prime in our checker. Seeing real numbers behave side by side brings abstract theory to life immediately.',
        ],
      },
      {
        heading: 'Sophie Germain primes, safe primes, and palindromic primes',
        paragraphs: [
          'Number theorists delight in naming quirky families of primes that satisfy extra symmetry rules. A Sophie Germain prime is a prime p where 2p + 1 is also prime—for instance, 11 qualifies because 2(11) + 1 = 23 is prime, and the resulting 23 is called a safe prime prized in cryptography. Palindromic primes read identically forward and backward, such as 101, 131, 151, 727, and 929. Emirps ("prime" spelled backward) are primes that become a different prime when their digits are reversed, like 13 and 31, or 17 and 71. Checking whether reversed candidates are prime takes one click inside our BigInt analyzer.',
        ],
      },
      {
        heading: 'Why prime patterns still fascinate researchers',
        paragraphs: [
          'Perhaps the greatest mystery sitting at the heart of modern mathematics—the Riemann Hypothesis—deals directly with how tightly actual prime counts track the smooth logarithmic estimate predicted by the Prime Number Theorem. Even after centuries of breakthroughs, prime numbers strike an extraordinary balance: simple enough for any curious student to define in one sentence, yet rich enough to challenge the sharpest minds alive.',
        ],
      },
    ],
    relatedSlugs: ['twin-primes-explained', 'prime-numbers-1-to-1000', 'largest-known-prime-number'],
  },
];
