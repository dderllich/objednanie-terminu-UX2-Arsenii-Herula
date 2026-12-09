import ChoiceCard from "../components/ChoiceCard";
import Heading from "../components/Heading";
import Navigation from "../components/Navigation";
import { dates, times } from "../data/options";

type DateTimeStepProps = {
  date: string;
  time: string;
  onDateChange: (value: string) => void;
  onTimeChange: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

export default function DateTimeStep({
  date,
  time,
  onDateChange,
  onTimeChange,
  onBack,
  onNext,
}: DateTimeStepProps) {
  return (
    <section className="content-section">
      <div className="eyebrow">Krok 3 z 5</div>
      <Heading level={1}>Vyberte dátum a čas</Heading>
      <p className="lead">Najprv vyberte deň, potom dostupný čas.</p>
      <Heading className="section-heading" level={2}>
        Dátum
      </Heading>
      <div className="choice-list compact">
        {dates.map((item) => (
          <ChoiceCard
            checked={date === item}
            key={item}
            name="date"
            onChange={onDateChange}
            value={item}
          />
        ))}
      </div>
      <Heading className="section-heading time-heading" level={2}>
        Čas
      </Heading>
      <div className="time-grid">
        {times.map((slot) => (
          <ChoiceCard
            checked={time === slot.label}
            disabled={!slot.available || !date}
            key={slot.label}
            meta={!slot.available ? "Obsadené" : undefined}
            name="time"
            onChange={onTimeChange}
            value={slot.label}
          />
        ))}
      </div>
      <Navigation nextDisabled={!date || !time} onBack={onBack} onNext={onNext} />
    </section>
  );
}
