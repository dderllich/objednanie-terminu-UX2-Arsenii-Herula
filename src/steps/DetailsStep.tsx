import type { FormEvent } from "react";
import type { Booking, BookingErrors } from "../booking";
import { AlertIcon } from "../components/Icons";
import Heading from "../components/Heading";
import Navigation from "../components/Navigation";
import TextField from "../components/TextField";

type DetailsStepProps = {
  booking: Booking;
  errors: BookingErrors;
  onChange: (field: keyof Booking, value: string) => void;
  onBack: () => void;
  onSubmit: (event: FormEvent) => void;
};

export default function DetailsStep({
  booking,
  errors,
  onChange,
  onBack,
  onSubmit,
}: DetailsStepProps) {
  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <section className="content-section">
      <div className="eyebrow">Krok 4 z 5</div>
      <Heading level={1}>Vyplňte svoje údaje</Heading>
      <p className="lead">Všetky polia sú povinné.</p>
      {hasErrors && (
        <div className="form-alert" role="alert">
          <span className="alert-badge">
            <AlertIcon />
          </span>
          <div>
            <Heading level={2}>Skontrolujte zadané údaje</Heading>
            <p>Niektoré polia nie sú vyplnené správne. Chyby sme označili nižšie.</p>
          </div>
        </div>
      )}
      <form className="details-form" noValidate onSubmit={onSubmit}>
        <div className="field-grid">
          <TextField
            error={errors.firstName}
            hint="Napríklad Jana"
            id="firstName"
            label="Meno"
            onChange={(value) => onChange("firstName", value)}
            value={booking.firstName}
          />
          <TextField
            error={errors.lastName}
            hint="Napríklad Nováková"
            id="lastName"
            label="Priezvisko"
            onChange={(value) => onChange("lastName", value)}
            value={booking.lastName}
          />
        </div>
        <TextField
          error={errors.email}
          hint="Pošleme sem potvrdenie"
          id="email"
          inputMode="email"
          label="E-mail"
          onChange={(value) => onChange("email", value)}
          type="email"
          value={booking.email}
        />
        <TextField
          error={errors.phone}
          hint="Napríklad 0911 123 456"
          id="phone"
          inputMode="tel"
          label="Telefón"
          onChange={(value) => onChange("phone", value)}
          type="tel"
          value={booking.phone}
        />
        <Navigation onBack={onBack} submit />
      </form>
    </section>
  );
}
