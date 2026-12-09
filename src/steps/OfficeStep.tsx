import ChoiceCard from "../components/ChoiceCard";
import Heading from "../components/Heading";
import Navigation from "../components/Navigation";
import { offices } from "../data/options";

type OfficeStepProps = {
  value: string;
  onChange: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
};

export default function OfficeStep({ value, onChange, onBack, onNext }: OfficeStepProps) {
  return (
    <section className="content-section">
      <div className="eyebrow">Krok 2 z 5</div>
      <Heading level={1}>Vyberte úrad</Heading>
      <p className="lead">Na ktorom úrade si chcete objednať termín?</p>
      <div className="choice-list">
        {offices.map((office) => (
          <ChoiceCard
            checked={value === office}
            key={office}
            name="office"
            onChange={onChange}
            value={office}
          />
        ))}
      </div>
      <Navigation nextDisabled={!value} onBack={onBack} onNext={onNext} />
    </section>
  );
}
