const KEYS = [
  { keys: ['Tab'], text: 'presun na ďalší prvok (Shift + Tab späť)' },
  { keys: ['↑', '↓'], text: 'výber možnosti v zozname (služba, úrad, dátum, čas, pokračovanie)' },
  { keys: ['Enter'], text: 'potvrdenie tlačidla' },
];

export default function KeyboardHelp() {
  return (
    <aside className="kbd-help" aria-label="Nápoveda k ovládaniu klávesnicou">
      <details open>
        <summary>Ovládanie klávesnicou</summary>
        <dl>
          {KEYS.map(({ keys, text }) => (
            <div key={text} className="kbd-help__row">
              <dt>
                {keys.map((k) => (
                  <kbd key={k}>{k}</kbd>
                ))}
              </dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </details>
    </aside>
  );
}