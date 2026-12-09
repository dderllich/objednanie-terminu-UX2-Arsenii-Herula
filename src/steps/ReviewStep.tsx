import type { FormEvent } from "react";
import type { Booking, Step } from "../booking";
import Heading from "../components/Heading";
import Navigation from "../components/Navigation";
import ReviewRow from "../components/ReviewRow";

type ReviewStepProps = {
  booking: Booking;
  fullName: string;
  onEdit: (step: Step) => void;
  onSubmit: (event: FormEvent) => void;
};

export default function ReviewStep({ booking, fullName, onEdit, onSubmit }: ReviewStepProps) {
  return (
    <section className="content-section review-section">
      <div className="eyebrow">Krok 5 z 5</div>
      <Heading level={1}>Skontrolujte údaje pred odoslaním</Heading>
      <p className="lead">Ak je všetko správne, odošlite objednávku.</p>
      <form onSubmit={onSubmit}>
        <div className="review-card">
          <ReviewRow label="Služba" onEdit={() => onEdit(1)} value={booking.service} />
          <ReviewRow label="Úrad" onEdit={() => onEdit(2)} value={booking.office} />
          <ReviewRow
            label="Termín"
            onEdit={() => onEdit(3)}
            value={`${booking.date}, ${booking.time}`}
          />
          <ReviewRow label="Meno a priezvisko" onEdit={() => onEdit(4)} value={fullName} />
          <ReviewRow label="E-mail" onEdit={() => onEdit(4)} value={booking.email} />
          <ReviewRow label="Telefón" onEdit={() => onEdit(4)} value={booking.phone} />
        </div>
        <p className="submission-note">
          Odoslaním súhlasíte so spracovaním údajov na účely rezervácie termínu.
        </p>
        <Navigation onBack={() => onEdit(4)} nextLabel="Odoslať objednávku" submit />
      </form>
    </section>
  );
}
