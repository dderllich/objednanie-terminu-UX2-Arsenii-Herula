# Objednanie termínu na úrade – implementovaný prototyp

Webový prototyp služby na objednanie termínu na úrade pre používateľov s obmedzenou motorikou. Hlavný scenár **PP01** umožňuje objednať termín len pomocou klávesnice. Problémový scenár **PP02** rieši zlyhanie hlasového ovládania bez straty už zadaných údajov.

Projekt vznikol v rámci predmetu Používateľské rozhrania a používateľský zážitok (3. odovzdávka).
Použité technológie: React, TypeScript, Vite, HTML, CSS.

## Inštalácia a spustenie

Požiadavky: [Node.js](https://nodejs.org) (odporúčaná verzia LTS) a Git.

1. Naklonujte repozitár:
   ```
   git clone https://github.com/dderllich/objednanie-terminu-UX2-Arsenii-Herula.git
   cd objednanie-terminu-UX2-Arsenii-Herula
   ```
2. Nainštalujte správcu balíkov pnpm (iba ak ho ešte nemáte):
   ```
   npm install -g pnpm
   ```
3. Nainštalujte závislosti:
   ```
   pnpm install
   ```
4. Spustite vývojový server:
   ```
   pnpm dev
   ```
5. Otvorte v prehliadači adresu zobrazenú v termináli (zvyčajne `http://localhost:5173`).

Produkčný build vytvoríte príkazom `pnpm build` (výstup je v priečinku `dist/`).

Poznámka pre Windows PowerShell: ak sa pri `npm` alebo `pnpm` zobrazí chyba o zakázanom spúšťaní skriptov, spustite raz
`Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

### Ako vyskúšať scenáre

- **PP01 (hlavný):** prejdite všetkými krokmi (služba, úrad, dátum a čas, údaje, kontrola, potvrdenie) len pomocou klávesnice: `Tab` / `Shift + Tab` na presun, šípky `↑` `↓` na výber v zozname,a `Enter` na potvrdenie tlačidla.
- **PP02 (problémový):** v hlavičke stlačte „Zapnúť hlasové ovládanie“. Po 3 sekundách sa zobrazí chybové hlásenie, že príkaz sa nepodarilo rozpoznať. Zvoľte „Zopakovať príkaz“ alebo „Pokračovať klávesnicou“. Zadané údaje zostanú zachované.
- **Chyba formulára:** na kroku 4 nechajte polia prázdne alebo zadajte neplatný e-mail a stlačte „Pokračovať“.
- **Chyba odoslania:** ak e-mail obsahuje text `error`, odoslanie objednávky zlyhá a zobrazí sa stav „Nastala chyba“ (údaje zostanú uložené).

## Videoprezentácia

Videoprezentácia finálneho prototypu (max. 3 minúty, hlavný scenár, problémový scenár a responzivita):

https://youtu.be/0J_8bia3kIs

## Reflexia

**Výsledok.** Výsledkom je funkčný React prototyp objednania termínu, ktorý sa dá celý ovládať klávesnicou, má viditeľný fokus, responzívne rozloženie a simulovaný scenár zlyhania hlasového ovládania. Údaje objednávky sú uložené v jednom stave aplikácie, preto sa pri zmene spôsobu ovládania nestratia. Kód je rozdelený na komponenty, kroky, hook a dáta. Som spokojný, že ide o moju prvú väčšiu prácu s Reactom a vo Figme a výsledok považujem za pomerne dobrý.

**Najdôležitejšie zmeny oproti digitálnemu prototypu.**
- Pridaná nápoveda „Ovládanie klávesnicou“ na krokoch 1 až 5 (výsledok používateľského testovania).
- Prechod z návrhu vo Figme na implementáciu v Reacte s rozdelením do modulov (komponenty, kroky, hook, dáta, validácia).
- Oprava zobrazovania chybovej plochy vo formulári: po oprave všetkých polí sa upozornenie už nezobrazuje.

**Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne.** Predpokladal som, že používatelia budú vedieť, ako sa web ovláda klávesnicou (`Tab`, šípky, `Enter`), a samotné rozhranie to nebude treba vysvetľovať. Pri používateľskom testovaní mali s týmto problém 4 z 5 účastníkov, preto som pridal stručnú nápovedu k ovládaniu.

**Ktorý problém zostal nevyriešený.**
- Hlasové ovládanie je len simulované: nerozpoznáva reč a po 3 sekundách vždy zlyhá, aby bolo možné ukázať scenár PP02. Skutočné rozpoznávanie reči nie je implementované.
- Dáta (služby, úrady, termíny) sú lokálne a pevne dané, bez databázy a bez backendu.
- Používateľské testovanie prebehlo len s bežnými ľuďmi, ktorých som požiadal, aby používali iba klávesnicu, nie s osobami s reálnymi motorickými obmedzeniami.
- Implementovaný prototyp som už znova netestoval s používateľmi.

**Čo by som testoval alebo zmenil v ďalšej iterácii.**
- Zopakoval by som používateľské testovanie už implementovaného prototypu a porovnal by som ho s prvým testovaním (pomohla nápoveda, alebo ju účastníci prehliadajú?).
- Otestoval by som reálne hlasové ovládanie, napríklad cez Web Speech API.
- Web by som sa snažil ešte viac zjednodušiť. Konkrétny spôsob zatiaľ nemám, určil by som ho na základe opakovaného testovania.

## Deklarácia použitia generatívnej AI

- **Použitie AI:** Áno
- **Nástroje:** Claude (Anthropic), Figma Make
- **Účely:** Claude: Návrh toho, ako by mohla webová stránka vyzerať, pomoc s Git tokenom, príprava koncepcie tohto README (štruktúra a návrh textov, ktoré som doplnil a upravil). Figma Make: prenesenie obrazoviek do projektu React a nastavenie očakávaného hlasového príkazu podľa mojej úlohy. Občas som používal Claudea ako poradcu, keď som sa pýtal, ako niečo vylepšiť.
- **Kritické posúdenie:** Umelá inteligencia navrhla, aby bol ovládací blok statickým štvorcom, ja som však mal opačný názor, a preto som z neho urobil vysúvací blok.
- **Overenie:** Kód som spustil lokálne, prešiel som oba scenáre a overil som responzivitu a prístupnosť (Lighthouse Accessibility 100/100 pre Desktop aj Mobile).

## Nepovinné podklady

### Prehľad zmien oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
|---|---|---|---|
| Používatelia nevedeli, ako sa web ovláda klávesnicou | Komponent `KeyboardHelp` s nápovedou k ovládaniu (zbaliteľný blok na krokoch 1 až 5) | Používateľské testovanie (2. odovzdávka) | Overené v prehliadači; opakované testovanie s používateľmi sa nevykonalo |
| Upozornenie o chybách vo formulári zostalo zobrazené aj po oprave polí | Podmienka zobrazenia sa riadi skutočnými chybami | Kontrola kódu pri refaktoringu (s pomocou AI) | Overené manuálne |
| Celý kód v jednom súbore `App.tsx` | Rozdelenie na komponenty, kroky, hook, dáta a validáciu | Požiadavka zadania na modulárnu štruktúru | `pnpm build` prebehol bez chýb |

### Prístupnosť

Lighthouse Accessibility: 100/100 (Desktop aj Mobile). Doplnkovo som ovládanie overil manuálne klávesnicou.

### Odkazy

- FigJam (2. odovzdávka): https://www.figma.com/board/nU29dxcVHOsKgClOqAog4O/Arsenii-Herula-UX02?t=6snXJXHnrkZCm26M-0
- Figma Design: https://www.figma.com/design/WEQlZtR0akDmVIE7mqFW4x/Arsenii-Herula-UX02?t=6snXJXHnrkZCm26M-1


### Štruktúra projektu

```
src/
  App.tsx                  stav objednávky a skladanie obrazoviek
  booking.ts               typy a prázdna objednávka
  validation.ts            kontrola formulára
  data/options.ts          lokálne dáta (služby, úrady, termíny)
  hooks/useVoiceControl.ts simulácia hlasového ovládania
  components/              Button, Heading, Icons, Progress, ChoiceCard, TextField,
                           ReviewRow, Navigation, SiteHeader, VoiceNotice, KeyboardHelp
  steps/                   ServiceStep, OfficeStep, DateTimeStep, DetailsStep,
                           ReviewStep, SuccessResult, ErrorResult
  index.css                štýly
```
