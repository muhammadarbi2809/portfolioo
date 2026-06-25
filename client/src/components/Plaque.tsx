/* Exhibit plaque label: "/ 03 — CAREER" with glowing tick. */
export default function Plaque({ no, label }: { no: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono-plaque text-xs tracking-[0.3em] uppercase text-muted-foreground" data-reveal>
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[--cyan] shadow-[0_0_12px_var(--cyan)]" />
      <span className="text-[--cyan]">/ {no}</span>
      <span className="h-px w-8 bg-border" />
      <span>{label}</span>
    </div>
  );
}
