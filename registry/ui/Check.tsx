type CheckProps = {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  count?: number;
};

export function Check({ checked, onChange, label, count }: CheckProps) {
  return (
    <label className="checkbox">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="box" />
      <span>{label}</span>
      {count != null && <span className="count tnum">{count}</span>}
    </label>
  );
}
