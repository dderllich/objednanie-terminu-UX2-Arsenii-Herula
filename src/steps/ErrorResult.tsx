import Button from "../components/Button";
import Heading from "../components/Heading";
import { AlertIcon, ArrowIcon } from "../components/Icons";

type ErrorResultProps = { onRetry: () => void; onReview: () => void };

export default function ErrorResult({ onRetry, onReview }: ErrorResultProps) {
  return (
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
        <Button onClick={onRetry}>
          Skúsiť znova <ArrowIcon />
        </Button>
        <Button onClick={onReview} variant="secondary">
          Skontrolovať údaje
        </Button>
      </div>
      <p className="error-help">
        Ak problém pretrváva, skúste to neskôr alebo kontaktujte príslušný úrad.
      </p>
    </section>
  );
}
