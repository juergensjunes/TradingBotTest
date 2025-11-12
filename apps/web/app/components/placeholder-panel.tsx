interface PlaceholderPanelProps {
  title: string;
  description: string;
}

export function PlaceholderPanel({ title, description }: PlaceholderPanelProps) {
  return (
    <article className="flex flex-col gap-2 rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-5">
      <h3 className="text-lg font-medium">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
      <p className="text-xs uppercase tracking-widest text-slate-500">
        Implementation pending – this panel will stream live data in future iterations.
      </p>
    </article>
  );
}
