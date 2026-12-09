export function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "left" ? "icon icon-left" : "icon"}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="M4 10h12M11 5l5 5-5 5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg aria-hidden="true" className="status-icon" fill="none" viewBox="0 0 24 24">
      <path
        d="m6.5 12.5 3.5 3.5 7.5-8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AlertIcon() {
  return (
    <svg aria-hidden="true" className="status-icon" fill="none" viewBox="0 0 24 24">
      <path d="M12 7.5v5M12 16.5h.01" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}
