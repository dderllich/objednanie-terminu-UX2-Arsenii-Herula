import Button from "./Button";
import { ArrowIcon } from "./Icons";

type NavigationProps = {
  onBack: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  submit?: boolean;
};

export default function Navigation({
  onBack,
  onNext,
  nextLabel = "Pokračovať",
  nextDisabled = false,
  submit = false,
}: NavigationProps) {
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
