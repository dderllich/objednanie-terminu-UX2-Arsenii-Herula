import type { Booking } from "../booking";
import Button from "../components/Button";
import Heading from "../components/Heading";
import { ArrowIcon, CheckIcon } from "../components/Icons";

type SuccessResultProps = { booking: Booking; fullName: string; onReset: () => void };

export default function SuccessResult({ booking, fullName, onReset }: SuccessResultProps) {
  const rows = [
    { label: "Služba", value: booking.service },
    { label: "Úrad", value: booking.office },
    { label: "Termín", value: `${booking.date}, ${booking.time}` },
    { label: "Meno a priezvisko", value: fullName },
    { label: "E-mail", value: booking.email },
    { label: "Telefón", value: booking.phone },
  ];

  return (
    <section className="result-section">
      <div className="result-status success">
        <span className="result-icon">
          <CheckIcon />
        </span>
        <div>
          <div className="eyebrow">Objednávka bola odoslaná</div>
          <Heading level={1}>Termín je objednaný</Heading>
          <p>
            Potvrdenie sme poslali na <strong>{booking.email}</strong>.
          </p>
        </div>
      </div>
      <div className="confirmation-number">
        <span>Číslo objednávky</span>
        <strong>OBJ-411686</strong>
      </div>
      <div className="summary-card">
        {rows.map((row) => (
          <div key={row.label}>
            <span>{row.label}</span>
            <strong>{row.value}</strong>
          </div>
        ))}
      </div>
      <Button onClick={onReset}>
        Objednať ďalší termín <ArrowIcon />
      </Button>
    </section>
  );
}
