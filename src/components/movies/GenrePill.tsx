interface GenrePillProps {
  label: string;
}

export function GenrePill({ label }: GenrePillProps) {
  return (
    <span className="inline-flex rounded-full border border-ink-200 bg-ink-50 px-3 py-1 text-xs font-medium text-ink-700">
      {label}
    </span>
  );
}
