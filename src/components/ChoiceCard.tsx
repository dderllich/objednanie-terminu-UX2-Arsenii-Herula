type ChoiceCardProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
  meta?: string;
};

export default function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  disabled = false,
  meta,
}: ChoiceCardProps) {
  return (
    <label className={`choice-card ${checked ? "selected" : ""} ${disabled ? "disabled" : ""}`}>
      <input
        checked={checked}
        disabled={disabled}
        name={name}
        onChange={() => onChange(value)}
        type="radio"
        value={value}
      />
      <span className="radio-mark" />
      <span className="choice-copy">
        <span className="choice-label">{value}</span>
        {meta && <span className="choice-meta">{meta}</span>}
      </span>
    </label>
  );
}
