type PillTone = "neutral" | "primary" | "soft";

const tones: Record<PillTone, { bg: string; color: string }> = {
  neutral: { bg: "var(--surface-container-high)", color: "var(--on-surface)" },
  primary: { bg: "var(--primary-container)", color: "white" },
  soft: { bg: "var(--orange-chip)", color: "var(--on-surface)" },
};

type PillProps = {
  children: React.ReactNode;
  tone?: PillTone;
};

export function Pill({ children, tone = "neutral" }: PillProps) {
  const t = tones[tone];
  return (
    <span
      style={{
        background: t.bg,
        color: t.color,
        padding: "2px 8px",
        borderRadius: "999px",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.04em",
      }}
    >
      {children}
    </span>
  );
}
