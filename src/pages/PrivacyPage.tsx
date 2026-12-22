interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Last updated: December 22, 2026
          </p>
        </div>

        <section className="space-y-3 text-[15px] leading-relaxed text-slate-700">
          <h2 className="font-display text-xl font-bold text-slate-900">
            1. 100% browser-based calculations
          </h2>
          <p>
            Prime Number Checker runs strictly inside your web browser using JavaScript BigInt
            arithmetic. Numbers you test, factor, or search across ranges never leave your device
            and are never sent to a server. We require no login, no account, and no API key.
          </p>
        </section>

        <section className="space-y-3 text-[15px] leading-relaxed text-slate-700">
          <h2 className="font-display text-xl font-bold text-slate-900">
            2. Cookie consent and localStorage
          </h2>
          <p>
            No analytics or advertising tracking scripts run before you grant consent. When you
            click Accept or Decline on the cookie banner, your choice is stored only inside your
            browser&apos;s <span className="font-mono text-sm">localStorage</span> under{' '}
            <span className="font-mono text-sm">prime_checker_cookie_consent</span> so the banner
            remembers your decision. You can clear site storage anytime in your browser settings.
          </p>
        </section>

        <section className="space-y-3 text-[15px] leading-relaxed text-slate-700">
          <h2 className="font-display text-xl font-bold text-slate-900">
            3. Future cookies and Google AdSense advertising
          </h2>
          <p>
            We reserve labeled Advertisement areas on this site for future third-party
            advertising such as Google AdSense. No advertising script or publisher identifier is
            active until approved and enabled after user consent. Once enabled, third-party
            vendors including Google may use cookies to serve ads based on a visitor&apos;s prior
            visits to this site or other websites.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Manage or opt out of personalized ads at{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-teal-800 underline underline-offset-2"
              >
                Google Ads Settings
              </a>
              .
            </li>
            <li>
              Opt out of participating third-party ad networks at{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-teal-800 underline underline-offset-2"
              >
                aboutads.info
              </a>
              .
            </li>
            <li>
              Declining optional cookies does not limit your access to any feature of Prime
              Number Checker.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-[15px] leading-relaxed text-slate-700">
          <h2 className="font-display text-xl font-bold text-slate-900">
            4. Contact
          </h2>
          <p>
            Questions about this privacy policy can be sent to{' '}
            <a
              href="mailto:m.huzaifa1abid@gmail.com"
              className="font-medium text-teal-800 underline underline-offset-2"
            >
              m.huzaifa1abid@gmail.com
            </a>{' '}
            or via our{' '}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="font-medium text-teal-800 underline underline-offset-2"
            >
              Contact page
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
