type SwitchProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
};

export function Switch({ checked, onChange, label }: SwitchProps) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "7px 0",
        cursor: "pointer",
        fontSize: 13,
      }}
    >
      <span className="switch">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="slider" />
      </span>
      <span style={{ color: "var(--on-surface)" }}>{label}</span>
    </label>
  );
}
