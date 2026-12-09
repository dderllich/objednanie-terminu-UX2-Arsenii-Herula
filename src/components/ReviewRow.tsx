import Button from "./Button";

type ReviewRowProps = { label: string; value: string; onEdit: () => void };

export default function ReviewRow({ label, value, onEdit }: ReviewRowProps) {
  return (
    <div className="review-row">
      <div className="review-copy">
        <span className="review-label">{label}</span>
        <span className="review-value">{value}</span>
      </div>
      <Button onClick={onEdit} variant="quiet">
        Zmeniť
      </Button>
    </div>
  );
}
