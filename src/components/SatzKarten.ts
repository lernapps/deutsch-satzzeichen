// Herkunft: Kopie aus lernapps/deutsch-saetze-bauen, Branch work, Commit a0e0225, src/components/SatzKarten.ts. Erweiterung dieser App (E04): Modus zeichen.
// K-04 Satzglied-Karten: die Logik von SatzKarten.vue, verteilt nach `modus`. Zuerst gebaut in
// lernapps/deutsch-saetze-bauen (src/components/SatzKarten.ts), nach docs/konzepte/K-04-satzkarten.md im Branch
// konzepte/deutsch von lernapps/app-templates. Kopien nennen diese Herkunft. Ein neuer Modus ist eine Datei
// SatzKarten<Modus>.ts mit generate, check, solution, wrong, reason, describe, show und eine Zeile in MODI.
// Props (mit dem Orchestrator entschieden, 2026-12-13): modus, einheit, rollen, plaene, Daten-Props, texte; den Satz
// baut generate aus dem Seed, weil ein YAML-Block keinen gebauten Satz übergeben kann.
import type { Props } from "./SatzKartenKern.ts";
import { t } from "./SatzKartenKern.ts";
import * as schneiden from "./SatzKartenSchneiden.ts";
import * as umstellen from "./SatzKartenUmstellen.ts";
import * as zeichen from "./SatzKartenZeichen.ts";

export type { Props } from "./SatzKartenKern.ts";
export type Task = umstellen.Aufgabe | schneiden.Aufgabe;
export type Answer = number[];
/** E04: Der Modus zeichen hat eigene Typen: je Lücke eine Zeichenfolge. Er läuft durch dieselben Funktionen (Verteilung nach `modus`). */
export type TaskZeichen = zeichen.Aufgabe;
export type AnswerZeichen = zeichen.Antwort;

interface Modus {
  generate(seed: number, d: Props): Task;
  check(task: Task, answer: Answer | undefined): boolean;
  solution(task: Task): Answer;
  wrong(task: Task): Answer;
  reason(task: Task, answer: Answer | undefined, d: Props): string | undefined;
  describe(task: Task, d: Props): { task: string; solution: string };
  show(answer: Answer, task: Task, d: Props): string;
  template(d: Props): string;
  params(task: Task): Record<string, string>;
  mistakes(task: Task): (Answer | undefined)[];
}

const MODI: Record<string, Modus> = {
  umstellen: umstellen as unknown as Modus,
  schneiden: schneiden as unknown as Modus,
  zeichen: zeichen as unknown as Modus, // E04
};

function modus(name: string): Modus {
  const m = MODI[name];
  if (!m) throw new Error(`SatzKarten: unbekannter Modus ${name}`);
  return m;
}

export const generate = (seed: number, props: Props): Task => modus(props.modus).generate(seed, props);
export const check = (task: Task, answer: Answer | undefined): boolean => modus(task.modus).check(task, answer);
export const solution = (task: Task): Answer => modus(task.modus).solution(task);
export const wrong = (task: Task): Answer => modus(task.modus).wrong(task);
export const reason = (task: Task, answer: Answer | undefined, props: Props, _lang?: string) =>
  modus(task.modus).reason(task, answer, props);
export const unanswered = (props: Props, _lang?: string): string => t(props, `sk.unanswered.${props.modus}`);
export const describe = (task: Task, props: Props, _lang: string) => modus(task.modus).describe(task, props);
export const show = (answer: Answer, task: Task, props: Props, _lang: string) =>
  modus(task.modus).show(answer, task, props);

export const template = (props: Props, _lang: string) => modus(props.modus).template(props);
export const params = (task: Task, _props: Props, _lang: string) => modus(task.modus).params(task);
/** Die Fehler von `about`: erst die drei der Kernmodi, dann die von `zeichen` (E04). Jeder Modus füllt seine Stellen. */
export const mistakes = (task: Task, _props: Props): (Answer | undefined)[] => {
  const eigene = modus(task.modus).mistakes(task);
  return (task.modus as string) === "zeichen"
    ? [undefined, undefined, undefined, ...eigene]
    : [...eigene, undefined, undefined, undefined, undefined];
};

export const about = {
  task: "Ein generierter Satz liegt als Reihe von Wort- oder Satzglied-Karten da. Das gebeugte Verb ist ein fester Pfosten. Je nach Modus stellt das Kind Wörter um (Umstellprobe) oder setzt Grenzen zwischen die Satzglieder. Danach drückt es „Prüfen“.",
  answer:
    "Die neue Reihenfolge der Wörter oder Karten (umstellen), die gesetzten Grenzen (schneiden) oder je Lücke ein Zeichen oder keins (zeichen).",
  correct:
    "Umstellen: Vor dem Pfosten steht genau das gesuchte Satzglied, ganz und mit allen seinen Wörtern; die übrigen Karten sind nicht zerrissen. Schneiden: Die Grenzen sind genau die Grenzen der Satzglieder. Zeichen: In jeder Lücke steht das Zeichen, das der Satzbau verlangt, oder keins; wo ein Zeichen freiwillig ist, gelten beide Antworten.",
  mistakes: [
    "Nur ein Wort eines Satzglieds nach vorn geholt, zum Beispiel das Nomen ohne seinen Artikel (die Karte ist zerrissen).",
    "Zwei Satzglieder vor dem Pfosten gelassen: Vor dem gebeugten Verb hat im Aussagesatz nur ein Satzglied Platz.",
    "Beim Schneiden eine Wortgruppe getrennt, die beim Umstellen zusammen wandert.",
    "Zeichen: Ein Komma vor „und“ oder „oder“ gesetzt, obwohl die Konjunktion schon verbindet.",
    "Zeichen: Ein Komma zwischen gleichrangigen Gliedern ohne „und“ vergessen.",
    "Zeichen: Ein Komma zwischen Subjekt, Verb und Objekt gesetzt, weil man beim Sprechen Luft holt.",
    "Zeichen: Das Zeichen am Satzende vergessen.",
  ],
};
