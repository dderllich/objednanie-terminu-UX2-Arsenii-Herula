import type { VoiceStatus } from "../booking";
import Button from "./Button";

type VoiceNoticeProps = {
  status: VoiceStatus;
  onRetry: () => void;
  onStop: () => void;
};

export default function VoiceNotice({ status, onRetry, onStop }: VoiceNoticeProps) {
  if (status === "off") return null;

  return (
    <aside
      aria-atomic="true"
      aria-live={status === "unrecognized" ? "assertive" : "polite"}
      className={`voice-notice ${status}`}
      role={status === "unrecognized" ? "alert" : "status"}
    >
      <div className="voice-notice-inner">
        {status === "listening" ? (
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
              <Button onClick={onRetry}>Zopakovať príkaz</Button>
              <Button onClick={onStop} variant="secondary">
                Pokračovať klávesnicou
              </Button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
