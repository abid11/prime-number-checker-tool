import { Mail } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Contact us
        </h1>

        <p className="text-[15px] sm:text-base leading-relaxed text-slate-600">
          Found an interesting edge case, want to suggest a new number-theory guide, or have a
          question about Prime Number Checker? Email us directly below.
        </p>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500">Email</div>
            <div className="mt-1 font-mono text-sm sm:text-base font-medium text-slate-900 break-all">
              m.huzaifa1abid@gmail.com
            </div>
          </div>

          <a
            href="mailto:m.huzaifa1abid@gmail.com?subject=Prime%20Number%20Checker%20Feedback"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 whitespace-nowrap shrink-0"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Send email</span>
          </a>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          This site is 100% client-side with no backend form processor, so all messages go
          straight through your default email client.
        </p>
      </article>
    </div>
  );
}
