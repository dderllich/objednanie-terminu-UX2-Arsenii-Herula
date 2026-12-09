import ChoiceCard from "../components/ChoiceCard";
import Heading from "../components/Heading";
import Navigation from "../components/Navigation";
import { services } from "../data/options";

type ServiceStepProps = {
  value: string;
  onChange: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

export default function ServiceStep({ value, onChange, onBack, onNext }: ServiceStepProps) {
  return (
    <section className="content-section">
      <div className="eyebrow">Krok 1 z 5</div>
      <Heading level={1}>Vyberte službu</Heading>
      <p className="lead">Akú službu potrebujete vybaviť?</p>
      <div className="choice-list">
        {services.map((service) => (
          <ChoiceCard
            checked={value === service}
            key={service}
            name="service"
            onChange={onChange}
            value={service}
          />
        ))}
      </div>
      <Navigation nextDisabled={!value} onBack={onBack} onNext={onNext} />
    </section>
  );
}
