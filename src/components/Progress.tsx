import type { Step } from "../booking";
import { steps } from "../data/options";

export default function Progress({ current }: { current: Step }) {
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
