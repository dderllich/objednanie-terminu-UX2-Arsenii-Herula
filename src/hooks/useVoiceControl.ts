import { useEffect, useState } from "react";
import type { Outcome, Step, VoiceStatus } from "../booking";
import { steps } from "../data/options";

// Simulované hlasové ovládanie: po 3 s vždy zlyhá (scenár PP02).
export function useVoiceControl(
  step: Step,
  outcome: Outcome,
  announce: (message: string) => void,
) {
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("off");
  const voiceEnabled = voiceStatus !== "off";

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

    announce("Počúvame vás. Povedzte, čo chcete urobiť.");
    const timeout = window.setTimeout(() => {
      setVoiceStatus("unrecognized");
      announce("Príkaz sa nepodarilo rozpoznať. Skúste ho zopakovať alebo pokračujte klávesnicou.");
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [voiceStatus, announce]);

  function startListening() {
    setVoiceStatus("listening");
  }

  function stopListening() {
    setVoiceStatus("off");
    announce("Hlasové ovládanie je vypnuté.");
    window.speechSynthesis?.cancel();
  }

  return { voiceStatus, voiceEnabled, startListening, stopListening };
}
