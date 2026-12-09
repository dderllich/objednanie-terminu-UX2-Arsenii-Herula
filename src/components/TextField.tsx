import type { Booking } from "../booking";

type TextFieldProps = {
  id: keyof Booking;
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  inputMode?: "email" | "tel";
  type?: "text" | "email" | "tel";
};

export default function TextField({
  id,
  label,
  hint,
  value,
  onChange,
  error,
  inputMode,
  type = "text",
}: TextFieldProps) {
  const describedBy = error ? `${id}-hint ${id}-error` : `${id}-hint`;
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <input
        aria-describedby={describedBy}
        aria-invalid={Boolean(error)}
        className="text-input"
        id={id}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
        type={type}
        value={value}
      />
      <span className="field-hint" id={`${id}-hint`}>
        {hint}
      </span>
      {error && (
        <span className="field-error" id={`${id}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
