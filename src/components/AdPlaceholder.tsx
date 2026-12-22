interface AdPlaceholderProps {
  label?: string;
}

export function AdPlaceholder({ label = 'Advertisement' }: AdPlaceholderProps) {
  return (
    <aside
      aria-label={label}
      className="mx-auto my-10 w-full max-w-4xl rounded-xl border border-dashed border-slate-300 bg-slate-100/70 px-4 py-6 text-center"
    >
      <div className="text-[11px] font-medium tracking-wide text-slate-500">
        {label}
      </div>
      <div className="mt-2 h-16 rounded-lg border border-slate-200/70 bg-white/80" />
    </aside>
  );
}
