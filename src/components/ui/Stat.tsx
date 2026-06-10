export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center sm:text-left">
      <p className="font-display text-4xl font-semibold text-gold sm:text-5xl">
        {value}
      </p>
      <p className="mt-2 text-sm tracking-wide text-cream/70 uppercase">
        {label}
      </p>
    </div>
  );
}
