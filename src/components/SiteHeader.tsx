import Button from "./Button";

type SiteHeaderProps = {
  voiceEnabled: boolean;
  onHome: () => void;
  onToggleVoice: () => void;
};

export default function SiteHeader({ voiceEnabled, onHome, onToggleVoice }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button aria-label="Objednanie na úrade — domov" className="brand" onClick={onHome}>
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
          onClick={onToggleVoice}
          variant="secondary"
        >
          {voiceEnabled ? "Vypnúť hlasové ovládanie" : "Zapnúť hlasové ovládanie"}
        </Button>
      </div>
    </header>
  );
}
