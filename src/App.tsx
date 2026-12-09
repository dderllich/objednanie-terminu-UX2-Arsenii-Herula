import { createElement, FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import KeyboardHelp from './components/KeyboardHelp';<KeyboardHelp />
type Step = 1 | 2 | 3 | 4 | 5;
type Outcome = "success" | "error" | null;
type VoiceStatus = "off" | "listening" | "unrecognized";

type Booking = {
  service: string;
  office: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

const initialBooking: Booking = {
  service: "",
  office: "",
  date: "",
  time: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

const services = [
  "Obnovenie občianskeho preukazu",
  "Žiadosť o cestovný pas",
  "Zmena trvalého pobytu",
  "Overenie podpisu",
];

const offices = [
  "Okresný úrad Bratislava, Staromestská 6",
  "Okresný úrad Košice, Hlavná 27",
  "Okresný úrad Žilina, Námestie 1",
];

const dates = [
  "streda 18. novembra",
  "štvrtok 19. novembra",
  "piatok 20. novembra",
  "pondelok 23. novembra",
  "utorok 24. novembra",
];

const times = [
  { label: "08:00", available: true },
  { label: "09:30", available: true },
  { label: "11:00", available: false },
  { label: "13:30", available: true },
  { label: "14:30", available: false },
  { label: "15:30", available: true },
];

const steps = ["Služba", "Úrad", "Termín", "Údaje", "Kontrola"];

function Heading({
  level,
  children,
  className = "",
}: {
  level: 1 | 2 | 3;
  children: ReactNode;
  className?: string;
}) {
  return createElement(
    `h${level}`,
    { className: `heading heading-${level} ${className}` },
    children,
  );
}

function Button({
  children,
  variant = "primary",
  type = "button",
  onClick,
  disabled,
  ariaPressed,
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaPressed?: boolean;
  className?: string;
}) {
  return (
    <button
      aria-pressed={ariaPressed}
      className={`button button-${variant} ${className}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}

function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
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

function CheckIcon() {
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

function AlertIcon() {
  return (
    <svg aria-hidden="true" className="status-icon" fill="none" viewBox="0 0 24 24">
      <path d="M12 7.5v5M12 16.5h.01" stroke="currentColor" strokeLinecap="round" />
    </svg>
  );
}

function Progress({ current }: { current: Step }) {
  return (
    <nav aria-label="Postup objednávky" className="progress">
      <ol className="progress-list">
        {steps.map((label, index) => {
          const number = index + 1;
          const state = number < current ? "complete" : number === current ? "current" : "upcoming";
          return (
            <li
              aria-current={state === "current" ? "step" : undefined}
              className={`progress-item ${state}`}
              key={label}
            >
              <span className="progress-mark">
                {state === "complete" ? (
                  <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
                    <path
                      d="m3.5 8 3 3 6-6"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  number
                )}
              </span>
              <span className="progress-label">{label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  disabled = false,
  meta,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
  meta?: string;
}) {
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

function TextField({
  id,
  label,
  hint,
  value,
  onChange,
  error,
  inputMode,
  type = "text",
}: {
  id: keyof Booking;
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  inputMode?: "email" | "tel";
  type?: "text" | "email" | "tel";
}) {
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

function ReviewRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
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

function Navigation({
  onBack,
  onNext,
  nextLabel = "Pokračovať",
  nextDisabled = false,
  submit = false,
}: {
  onBack: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  submit?: boolean;
}) {
  return (
    <div className="navigation">
      <Button onClick={onBack} variant="secondary">
        <ArrowIcon direction="left" />
        Späť
      </Button>
      <Button disabled={nextDisabled} onClick={onNext} type={submit ? "submit" : "button"}>
        {nextLabel}
        <ArrowIcon />
      </Button>
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState<Step>(1);
  const [booking, setBooking] = useState<Booking>(initialBooking);
  const [errors, setErrors] = useState<Partial<Record<keyof Booking, string>>>({});
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [announced, setAnnounced] = useState("");
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("off");
  const mainRef = useRef<HTMLElement>(null);
  const voiceEnabled = voiceStatus !== "off";

  useEffect(() => {
    mainRef.current?.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, outcome]);

  useEffect(() => {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    const message = outcome
      ? outcome === "success"
        ? "Termín je objednaný."
        : "Objednávku sa nepodarilo odoslať. Skúste to znova."
      : `Krok ${step} z 5. ${steps[step - 1]}.`;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = "sk-SK";
    window.speechSynthesis.speak(utterance);
  }, [outcome, step, voiceEnabled]);

  useEffect(() => {
    if (voiceStatus !== "listening") return;

    setAnnounced("Počúvame vás. Povedzte, čo chcete urobiť.");
    const timeout = window.setTimeout(() => {
      setVoiceStatus("unrecognized");
      setAnnounced(
        "Príkaz sa nepodarilo rozpoznať. Skúste ho zopakovať alebo pokračujte klávesnicou.",
      );
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [voiceStatus]);

  function startVoiceListening() {
    setVoiceStatus("listening");
  }

  function stopVoiceListening() {
    setVoiceStatus("off");
    setAnnounced("Hlasové ovládanie je vypnuté.");
    window.speechSynthesis?.cancel();
  }

  function update(field: keyof Booking, value: string) {
    setBooking((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function goTo(next: Step) {
    setStep(next);
    setAnnounced(`Krok ${next} z 5: ${steps[next - 1]}`);
  }

  function validateDetails() {
    const nextErrors: Partial<Record<keyof Booking, string>> = {};
    if (!booking.firstName.trim()) nextErrors.firstName = "Zadajte meno.";
    if (!booking.lastName.trim()) nextErrors.lastName = "Zadajte priezvisko.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email))
      nextErrors.email = "Zadajte platnú e-mailovú adresu.";
    if (booking.phone.replace(/\D/g, "").length < 9)
      nextErrors.phone = "Zadajte platné telefónne číslo.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setAnnounced("Vo formulári sú chyby. Skontrolujte označené polia.");
      return false;
    }
    return true;
  }

  function handleDetails(event: FormEvent) {
    event.preventDefault();
    if (validateDetails()) goTo(5);
  }

  function submitBooking(event: FormEvent) {
    event.preventDefault();
    if (booking.email.toLowerCase().includes("error")) {
      setOutcome("error");
      return;
    }
    setOutcome("success");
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
<KeyboardHelp />
      <header className="site-header">
        <div className="header-inner">
          <button aria-label="Objednanie na úrade — domov" className="brand" onClick={reset}>
            <span aria-hidden="true" className="brand-mark">
              S
            </span>
            <span className="brand-copy">
              <span className="brand-name">Objednanie na úrade</span>
              <span className="brand-subtitle">Elektronické verejné služby</span>
            </span>
          </button>
          <Button
            ariaPressed={voiceEnabled}
            className="voice-button"
            onClick={voiceEnabled ? stopVoiceListening : startVoiceListening}
            variant="secondary"
          >
            {voiceEnabled ? "Vypnúť hlasové ovládanie" : "Zapnúť hlasové ovládanie"}
          </Button>
        </div>
      </header>

      {voiceStatus !== "off" && (
        <aside
          aria-atomic="true"
          aria-live={voiceStatus === "unrecognized" ? "assertive" : "polite"}
          className={`voice-notice ${voiceStatus}`}
          role={voiceStatus === "unrecognized" ? "alert" : "status"}
        >
          <div className="voice-notice-inner">
            {voiceStatus === "listening" ? (
              <>
                <span aria-hidden="true" className="listening-indicator">
                  <span />
                  <span />
                  <span />
                </span>
                <div className="voice-notice-copy">
                  <strong>Počúvame vás</strong>
                  <span>Povedzte, čo chcete urobiť. Čakáme na váš príkaz.</span>
                </div>
              </>
            ) : (
              <div className="voice-error-content">
                <div className="voice-notice-copy">
                  <strong>Príkaz sa nepodarilo rozpoznať</strong>
                  <span>
                    Skúste ho zopakovať alebo pokračujte klávesnicou. Vaše údaje sú zachované.
                  </span>
                </div>
                <div className="voice-notice-actions">
                  <Button onClick={startVoiceListening}>Zopakovať príkaz</Button>
                  <Button onClick={stopVoiceListening} variant="secondary">
                    Pokračovať klávesnicou
                  </Button>
                </div>
              </div>
            )}
          </div>
        </aside>
      )}

      <main className="main" ref={mainRef} tabIndex={-1}>
        {!outcome && <Progress current={step} />}

        {!outcome && step === 1 && (
          <section className="content-section">
            <div className="eyebrow">Krok 1 z 5</div>
            <Heading level={1}>Vyberte službu</Heading>
            <p className="lead">Akú službu potrebujete vybaviť?</p>
            <div className="choice-list">
              {services.map((service) => (
                <ChoiceCard
                  checked={booking.service === service}
                  key={service}
                  name="service"
                  onChange={(value) => update("service", value)}
                  value={service}
                />
              ))}
            </div>
            <Navigation nextDisabled={!booking.service} onBack={reset} onNext={() => goTo(2)} />
          </section>
        )}

        {!outcome && step === 2 && (
          <section className="content-section">
            <div className="eyebrow">Krok 2 z 5</div>
            <Heading level={1}>Vyberte úrad</Heading>
            <p className="lead">Na ktorom úrade si chcete objednať termín?</p>
            <div className="choice-list">
              {offices.map((office) => (
                <ChoiceCard
                  checked={booking.office === office}
                  key={office}
                  name="office"
                  onChange={(value) => update("office", value)}
                  value={office}
                />
              ))}
            </div>
            <Navigation
              nextDisabled={!booking.office}
              onBack={() => goTo(1)}
              onNext={() => goTo(3)}
            />
          </section>
        )}

        {!outcome && step === 3 && (
          <section className="content-section">
            <div className="eyebrow">Krok 3 z 5</div>
            <Heading level={1}>Vyberte dátum a čas</Heading>
            <p className="lead">Najprv vyberte deň, potom dostupný čas.</p>
            <Heading className="section-heading" level={2}>
              Dátum
            </Heading>
            <div className="choice-list compact">
              {dates.map((date) => (
                <ChoiceCard
                  checked={booking.date === date}
                  key={date}
                  name="date"
                  onChange={(value) => {
                    update("date", value);
                    update("time", "");
                  }}
                  value={date}
                />
              ))}
            </div>
            <Heading className="section-heading time-heading" level={2}>
              Čas
            </Heading>
            <div className="time-grid">
              {times.map((time) => (
                <ChoiceCard
                  checked={booking.time === time.label}
                  disabled={!time.available || !booking.date}
                  key={time.label}
                  meta={!time.available ? "Obsadené" : undefined}
                  name="time"
                  onChange={(value) => update("time", value)}
                  value={time.label}
                />
              ))}
            </div>
            <Navigation
              nextDisabled={!booking.date || !booking.time}
              onBack={() => goTo(2)}
              onNext={() => goTo(4)}
            />
          </section>
        )}

        {!outcome && step === 4 && (
          <section className="content-section">
            <div className="eyebrow">Krok 4 z 5</div>
            <Heading level={1}>Vyplňte svoje údaje</Heading>
            <p className="lead">Všetky polia sú povinné.</p>
            {Object.keys(errors).length > 0 && (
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
            <form className="details-form" noValidate onSubmit={handleDetails}>
              <div className="field-grid">
                <TextField
                  error={errors.firstName}
                  hint="Napríklad Jana"
                  id="firstName"
                  label="Meno"
                  onChange={(value) => update("firstName", value)}
                  value={booking.firstName}
                />
                <TextField
                  error={errors.lastName}
                  hint="Napríklad Nováková"
                  id="lastName"
                  label="Priezvisko"
                  onChange={(value) => update("lastName", value)}
                  value={booking.lastName}
                />
              </div>
              <TextField
                error={errors.email}
                hint="Pošleme sem potvrdenie"
                id="email"
                inputMode="email"
                label="E-mail"
                onChange={(value) => update("email", value)}
                type="email"
                value={booking.email}
              />
              <TextField
                error={errors.phone}
                hint="Napríklad 0911 123 456"
                id="phone"
                inputMode="tel"
                label="Telefón"
                onChange={(value) => update("phone", value)}
                type="tel"
                value={booking.phone}
              />
              <Navigation onBack={() => goTo(3)} submit />
            </form>
          </section>
        )}

        {!outcome && step === 5 && (
          <section className="content-section review-section">
            <div className="eyebrow">Krok 5 z 5</div>
            <Heading level={1}>Skontrolujte údaje pred odoslaním</Heading>
            <p className="lead">Ak je všetko správne, odošlite objednávku.</p>
            <form onSubmit={submitBooking}>
              <div className="review-card">
                <ReviewRow label="Služba" onEdit={() => goTo(1)} value={booking.service} />
                <ReviewRow label="Úrad" onEdit={() => goTo(2)} value={booking.office} />
                <ReviewRow
                  label="Termín"
                  onEdit={() => goTo(3)}
                  value={`${booking.date}, ${booking.time}`}
                />
                <ReviewRow label="Meno a priezvisko" onEdit={() => goTo(4)} value={fullName} />
                <ReviewRow label="E-mail" onEdit={() => goTo(4)} value={booking.email} />
                <ReviewRow label="Telefón" onEdit={() => goTo(4)} value={booking.phone} />
              </div>
              <p className="submission-note">
                Odoslaním súhlasíte so spracovaním údajov na účely rezervácie termínu.
              </p>
              <Navigation onBack={() => goTo(4)} nextLabel="Odoslať objednávku" submit />
            </form>
          </section>
        )}

        {outcome === "success" && (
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
              <div>
                <span>Služba</span>
                <strong>{booking.service}</strong>
              </div>
              <div>
                <span>Úrad</span>
                <strong>{booking.office}</strong>
              </div>
              <div>
                <span>Termín</span>
                <strong>
                  {booking.date}, {booking.time}
                </strong>
              </div>
              <div>
                <span>Meno a priezvisko</span>
                <strong>{fullName}</strong>
              </div>
              <div>
                <span>E-mail</span>
                <strong>{booking.email}</strong>
              </div>
              <div>
                <span>Telefón</span>
                <strong>{booking.phone}</strong>
              </div>
            </div>
            <Button onClick={reset}>
              Objednať ďalší termín <ArrowIcon />
            </Button>
          </section>
        )}

        {outcome === "error" && (
          <section className="result-section">
            <div className="result-status error" role="alert">
              <span className="result-icon">
                <AlertIcon />
              </span>
              <div>
                <div className="eyebrow">Objednávku sa nepodarilo odoslať</div>
                <Heading level={1}>Nastala chyba</Heading>
                <p>Vaše údaje zostali uložené. Skúste objednávku odoslať znova.</p>
              </div>
            </div>
            <div className="error-actions">
              <Button onClick={() => setOutcome("success")}>
                Skúsiť znova <ArrowIcon />
              </Button>
              <Button
                onClick={() => {
                  setOutcome(null);
                  goTo(5);
                }}
                variant="secondary"
              >
                Skontrolovať údaje
              </Button>
            </div>
            <p className="error-help">
              Ak problém pretrváva, skúste to neskôr alebo kontaktujte príslušný úrad.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
