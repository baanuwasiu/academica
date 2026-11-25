/**
 * AMIS mark: an eight-point geometric star with a crescent at its centre.
 * Drawn in currentColor so it can sit on green (gold mark) or on cream (green mark).
 */
export function AmisMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <rect x="9" y="9" width="30" height="30" rx="1.5" fill="currentColor" opacity="0.95" />
      <rect
        x="9"
        y="9"
        width="30"
        height="30"
        rx="1.5"
        fill="currentColor"
        opacity="0.55"
        transform="rotate(45 24 24)"
      />
      <circle cx="24" cy="24" r="8.4" fill="var(--mark-core, #0B3A2C)" />
      <path
        d="M24 17.2a6.8 6.8 0 1 0 4.6 11.7 7.9 7.9 0 1 1-4.6-11.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Lockup used in headers: mark, product name, and the AMIS affiliation. */
export function AmisLockup({
  subtitle,
  light = false,
  compact = false,
}: {
  subtitle?: string;
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <div
        className={`grid place-items-center rounded-xl shrink-0 ${
          light
            ? "bg-[hsl(var(--gold))] text-[hsl(var(--gold-foreground))]"
            : "bg-primary-foreground/10 text-[hsl(var(--gold))]"
        } ${compact ? "h-9 w-9" : "h-11 w-11"}`}
      >
        <AmisMark className={compact ? "h-5 w-5" : "h-6 w-6"} />
      </div>
      <div className="min-w-0 leading-tight">
        <p className={`font-display font-bold truncate ${compact ? "text-[15px]" : "text-lg"} ${light ? "text-foreground" : "text-sidebar-foreground"}`}>
          Academica
        </p>
        <p className={`truncate ${compact ? "text-[10px]" : "text-[11px]"} ${light ? "text-muted-foreground" : "text-sidebar-foreground/60"}`}>
          {subtitle ?? "for AMIS member schools"}
        </p>
      </div>
    </div>
  );
}
