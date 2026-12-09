import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { initialBooking } from "./booking";
import type { Booking, BookingErrors, Outcome, Step } from "./booking";
import { steps } from "./data/options";
import { useVoiceControl } from "./hooks/useVoiceControl";
import { validateDetails } from "./validation";
import KeyboardHelp from "./components/KeyboardHelp";
import Progress from "./components/Progress";
import SiteHeader from "./components/SiteHeader";
import VoiceNotice from "./components/VoiceNotice";
import DateTimeStep from "./steps/DateTimeStep";
import DetailsStep from "./steps/DetailsStep";
import ErrorResult from "./steps/ErrorResult";
import OfficeStep from "./steps/OfficeStep";
import ReviewStep from "./steps/ReviewStep";
import ServiceStep from "./steps/ServiceStep";
import SuccessResult from "./steps/SuccessResult";

export default function App() {
  const [step, setStep] = useState<Step>(1);
  const [booking, setBooking] = useState<Booking>(initialBooking);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [announced, setAnnounced] = useState("");
  const mainRef = useRef<HTMLElement>(null);
  const voice = useVoiceControl(step, outcome, setAnnounced);

  useEffect(() => {
    mainRef.current?.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, outcome]);

  function update(field: keyof Booking, value: string) {
    setBooking((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function goTo(next: Step) {
    setStep(next);
    setAnnounced(`Krok ${next} z 5: ${steps[next - 1]}`);
  }

  function handleDetails(event: FormEvent) {
    event.preventDefault();
    const nextErrors = validateDetails(booking);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setAnnounced("Vo formulári sú chyby. Skontrolujte označené polia.");
      return;
    }
    goTo(5);
  }

  function submitBooking(event: FormEvent) {
    event.preventDefault();
    // Simulovaná chyba odoslania: e-mail obsahujúci "error".
    setOutcome(booking.email.toLowerCase().includes("error") ? "error" : "success");
  }

  function reset() {
    setBooking(initialBooking);
    setErrors({});
    setOutcome(null);
    goTo(1);
  }

  const fullName = `${booking.firstName} ${booking.lastName}`.trim();

  return (
    <div className="app-shell">
      <span aria-live="polite" className="sr-only">
        {announced}
      </span>

      <SiteHeader
        onHome={reset}
        onToggleVoice={voice.voiceEnabled ? voice.stopListening : voice.startListening}
        voiceEnabled={voice.voiceEnabled}
      />

      <VoiceNotice
        onRetry={voice.startListening}
        onStop={voice.stopListening}
        status={voice.voiceStatus}
      />

      <main className="main" ref={mainRef} tabIndex={-1}>
        {!outcome && (
          <>
            <Progress current={step} />
            <KeyboardHelp />
          </>
        )}

        {!outcome && step === 1 && (
          <ServiceStep
            onBack={reset}
            onChange={(value) => update("service", value)}
            onNext={() => goTo(2)}
            value={booking.service}
          />
        )}

        {!outcome && step === 2 && (
          <OfficeStep
            onBack={() => goTo(1)}
            onChange={(value) => update("office", value)}
            onNext={() => goTo(3)}
            value={booking.office}
          />
        )}

        {!outcome && step === 3 && (
          <DateTimeStep
            date={booking.date}
            onBack={() => goTo(2)}
            onDateChange={(value) => {
              update("date", value);
              update("time", "");
            }}
            onNext={() => goTo(4)}
            onTimeChange={(value) => update("time", value)}
            time={booking.time}
          />
        )}

        {!outcome && step === 4 && (
          <DetailsStep
            booking={booking}
            errors={errors}
            onBack={() => goTo(3)}
            onChange={update}
            onSubmit={handleDetails}
          />
        )}

        {!outcome && step === 5 && (
          <ReviewStep
            booking={booking}
            fullName={fullName}
            onEdit={goTo}
            onSubmit={submitBooking}
          />
        )}

        {outcome === "success" && (
          <SuccessResult booking={booking} fullName={fullName} onReset={reset} />
        )}

        {outcome === "error" && (
          <ErrorResult
            onRetry={() => setOutcome("success")}
            onReview={() => {
              setOutcome(null);
              goTo(5);
            }}
          />
        )}
      </main>
    </div>
  );
}
