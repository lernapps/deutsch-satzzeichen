// K-15 Satzbaukasten, Erweiterung von E04 (lernapps/deutsch-satzzeichen, src/components/SatzbaukastenZeichen.ts):
// Sätze mit Lücken für Satzzeichen. Das Modul baut auf den Ergebnissen von `baue` (Satzbaukasten.ts, Kern
// unverändert) und kennt deshalb die Lösung jeder Lücke: Zeichen muss, darf, keins.
//
// Ein `ZSatz` ist eine Kartenfolge. Nach jeder Karte liegt eine Lücke (`nach` = Index der Karte); bei wörtlicher Rede
// liegt eine Lücke vor der ersten Karte (`nach` = -1). Der Bauplan nennt die Art im Feld `extra.zeichen`.
import { nebensatzStellung, type Stellung } from "./SatzbaukastenNebensatz.ts";
import { inSatzart, type Satzart } from "./SatzbaukastenSatzarten.ts";
import {
  adjektivForm,
  artikelForm,
  baue,
  type AdjektivEintrag,
  type Bauplan,
  type Genus,
  type Lexikon,
  type NomenEintrag,
  nomenForm,
  type Satz,
  zufall,
} from "./Satzbaukasten.ts";

/** Was ein Bauplan im Feld `extra.zeichen` festlegt. */
export interface ZeichenPlan {
  /** reihe (Aufzählung), sondern (nicht … sondern …). */
  art: string;
  /** Zahl der gleichrangigen Glieder (von, bis). */
  anzahl?: number[];
  /** Form der Glieder: plural (ohne Artikel), ein (unbestimmter Artikel), adj (mit Adjektiv), bestimmt. */
  stil?: string[];
  /** Verbindung des letzten Gliedes: und, oder, keine. */
  konj?: string[];
  /** rede: Stellung des Begleitsatzes (vorn, hinten, mitte). */
  stellung?: string[];
  /** ende, text, rede: die Satzarten, aus denen gewählt wird (aussage, entscheidungsfrage, ergaenzungsfrage, aufforderung). */
  satzart?: string[];
}

/** Ein Redeverb (src/data/redeverben.yaml): er = dritte Person Singular im Präsens, art = Satzarten der Rede, zu denen es passt. */
export interface Redeverb {
  id: string;
  er: string;
  art: string[];
}

export interface ZKarte {
  text: string;
  pfosten: boolean;
  /** subjekt, pfosten, glied (Teil einer Reihe), konjunktion, rest. */
  rolle: string;
}

/** Eine Lücke: das Zeichen, das stehen muss (leer: keins), und die Zeichenfolgen, die auch richtig sind. */
export interface ZLuecke {
  /** Index der Karte, nach der die Lücke liegt (-1: vor der ersten Karte). */
  nach: number;
  muss: string;
  darf: string[];
  /** Art der Lücke: Schlüssel der Meldung (glied, reihe, vorkonj, nachkonj, sondern, ende). */
  art: string;
  /** Text der Karte davor und danach, für die Meldung. */
  a: string;
  b: string;
}

export interface ZSatz {
  plan: string;
  karten: ZKarte[];
  luecken: ZLuecke[];
  absurd: boolean;
}

/** Ist `antwort` für die Lücke richtig? */
export const luckeRichtig = (l: ZLuecke, antwort: string): boolean => antwort === l.muss || l.darf.includes(antwort);

const kartenText = (satz: Satz, karte: number) =>
  (satz.karten[karte]?.woerter ?? []).map((i) => satz.woerter[i]?.text ?? "").join(" ");

/** Baut aus den Karten und den Arten der Lücken die Lücken. */
function luecken(karten: ZKarte[], arten: { muss: string; darf?: string[]; art: string }[]): ZLuecke[] {
  return arten.map((x, i) => ({
    nach: i,
    muss: x.muss,
    darf: x.darf ?? [],
    art: x.art,
    a: karten[i]?.text ?? "",
    b: karten[i + 1]?.text ?? "",
  }));
}

interface Glied {
  text: string;
  nomen: NomenEintrag;
}

/** Eine Nominalgruppe im Akkusativ nach dem Stil. */
function gruppe(stil: string, n: NomenEintrag, lex: Lexikon, z: ReturnType<typeof zufall>): string {
  const genus = n.genus as Genus;
  const pl = stil === "plural" || (stil === "adj-plural" && !!n.plural);
  const adjektive = lex.adjektive.filter((a) => a.attributiv !== false && a.gruppen.includes(n.gruppe));
  const mitAdj = (stil === "adj" || stil === "adj-plural") && adjektive.length > 0;
  const adj: AdjektivEintrag | undefined = mitAdj ? z.wahl(adjektive) : undefined;
  if (pl) {
    const nom = nomenForm(n, "akk", "pl");
    return adj ? `${adjektivForm(adj, "stark", "akk", genus, "pl")} ${nom}` : nom;
  }
  const art = stil === "bestimmt" ? "bestimmt" : "unbestimmt";
  const a = artikelForm(art, "akk", genus, "sg");
  const nom = nomenForm(n, "akk", "sg");
  const aform = adj ? adjektivForm(adj, art === "bestimmt" ? "schwach" : "gemischt", "akk", genus, "sg") : "";
  return [a, aform, nom].filter(Boolean).join(" ");
}

/**
 * Aufzählung und Gegensatz: Subjekt, Prädikat und Objekt kommen aus `baue`; das Objekt wird durch zwei bis fünf
 * gleichrangige Glieder ersetzt (aus den Sachgruppen, die das Verb als Akkusativobjekt nimmt).
 */
function reihe(plan: Bauplan, zp: ZeichenPlan, seed: number, lex: Lexikon, plaene: Bauplan[]): ZSatz {
  const satz = baue(plan, seed, lex, plaene);
  const z = zufall(seed * 6151 + 29);
  const teil = satz.teilsaetze[0];
  if (!teil) throw new Error(`Bauplan ${plan.id}: kein Teilsatz`);
  const finit = satz.woerter[teil.finit];
  const verb = lex.verben.find((v) => v.id === finit?.lex);
  const subjektKarte = satz.karten.findIndex((k) => k.rolle === "subjekt");
  const pfostenKarte = finit?.karte ?? 1;
  const objektKarte = satz.karten.findIndex((k) => k.rolle === "objekt");
  if (!verb || subjektKarte < 0 || objektKarte < 0) throw new Error(`Bauplan ${plan.id}: Subjekt, Verb, Objekt fehlen`);
  const subjektNomen = satz.woerter.filter((w) => w.karte === subjektKarte && w.wortart === "nomen").map((w) => w.lex);

  const stil = z.wahl(zp.stil ?? ["plural"]);
  const [von, bis] = [zp.anzahl?.[0] ?? 2, zp.anzahl?.[1] ?? 4];
  z.zahl();
  z.zahl();
  const absurd = z.zahl() < (plan.absurd ?? 0.15);
  const wunsch = zp.art === "sondern" ? 2 : von + z.ganz(bis - von + 1);
  const gruppenDesVerbs = verb.akk ?? [];
  const braucheMehrzahl = stil === "plural" || stil === "adj-plural";
  let pool = lex.nomen.filter(
    (n) =>
      !subjektNomen.includes(n.id) &&
      (absurd ? n.gruppe !== "person" : gruppenDesVerbs.includes(n.gruppe)) &&
      (!braucheMehrzahl || !!n.plural),
  );
  // Hat das Verb nur wenige passende Nomen, sind es weniger Glieder (mindestens zwei).
  const anzahl = Math.max(2, Math.min(wunsch, pool.length));
  if (pool.length < 2) throw new Error(`Bauplan ${plan.id}: zu wenige Nomen für ${verb.id}`);
  const glieder: Glied[] = [];
  const grundGenutzt = new Set<string>();
  for (let k = 0; k < anzahl; k++) {
    const frei = pool.filter((n) => !glieder.some((g) => g.nomen.id === n.id) && !grundGenutzt.has(n.grund));
    const n = z.wahl(frei.length > 0 ? frei : pool);
    grundGenutzt.add(n.grund);
    glieder.push({ nomen: n, text: gruppe(stil, n, lex, z) });
  }

  const karten: ZKarte[] = [
    { text: kartenText(satz, subjektKarte), pfosten: false, rolle: "subjekt" },
    { text: kartenText(satz, pfostenKarte), pfosten: true, rolle: "pfosten" },
  ];
  const arten: { muss: string; darf?: string[]; art: string }[] = [
    { muss: "", art: "glied" },
    { muss: "", art: "glied" },
  ];
  if (zp.art === "sondern") {
    karten.push({ text: `nicht ${glieder[0]?.text ?? ""}`, pfosten: false, rolle: "glied" });
    arten.push({ muss: ",", art: "sondern" });
    karten.push({ text: "sondern", pfosten: false, rolle: "konjunktion" });
    arten.push({ muss: "", art: "nachkonj" });
    karten.push({ text: glieder[1]?.text ?? "", pfosten: false, rolle: "glied" });
    arten.push({ muss: ".", art: "ende" });
  } else {
    const konj = z.wahl(zp.konj ?? ["und"]);
    glieder.forEach((g, i) => {
      const letzte = i === glieder.length - 1;
      if (letzte && konj !== "keine") {
        // Die Karte davor liegt vor der Konjunktion: dort steht kein Komma.
        arten[arten.length - 1] = { muss: "", art: "vorkonj" };
        karten.push({ text: konj, pfosten: false, rolle: "konjunktion" });
        arten.push({ muss: "", art: "nachkonj" });
      }
      karten.push({ text: g.text, pfosten: false, rolle: "glied" });
      arten.push(letzte ? { muss: ".", art: "ende" } : { muss: ",", art: "reihe" });
    });
  }
  return { plan: plan.id, karten, luecken: luecken(karten, arten), absurd: satz.absurd || absurd };
}

/**
 * Ein Satz aus `baue` in einer Satzart. Nicht jeder Satz geht in jede Satzart (Aufforderungen brauchen eine Befehlsform):
 * dann wird ein verwandter Seed versucht.
 */
function satzInArt(plan: Bauplan, art: string, seed: number, lex: Lexikon, plaene: Bauplan[]): Satz {
  for (let k = 0; k < 60; k++) {
    const satz = baue(plan, seed + k * 7919, lex, plaene);
    const neu = inSatzart(satz, art as Satzart, seed + k, lex);
    if (!neu) continue;
    // „Wer“ und „was“ als Subjekt verlangen die dritte Person Singular („Wer trägt die Eier?“). Der Satz aus
    // SatzbaukastenSatzarten.ts behält aber das Verb im Plural; solche Sätze werden hier übersprungen.
    const fw = neu.extra?.["fragewort"];
    const pfosten = neu.woerter[neu.teilsaetze[0]?.finit ?? 0];
    if ((fw === "wer" || fw === "was") && neu.karten[0]?.rolle === "subjekt" && pfosten?.merkmale.numerus === "pl")
      continue;
    // „Mal den Elefanten!“ wirkt wie das Adverb „mal“, nicht wie die Befehlsform von „malen“: überspringen.
    if (neu.woerter[0]?.text.toLowerCase() === "mal") continue;
    return neu;
  }
  throw new Error(`Bauplan ${plan.id}: kein Satz in der Satzart ${art}`);
}

/** Das Zeichen am Ende eines Satzes und die auch richtigen: Aufforderung mit Ausrufezeichen oder Punkt (§ 68 E1). */
function endeZeichen(satz: Satz): { muss: string; darf: string[] } {
  const muss = satz.luecken[satz.luecken.length - 1]?.muss || ".";
  // Aufforderung: Ausrufezeichen oder Punkt (§ 68 E1, § 67 E1). Aussage: Punkt; mit besonderem Nachdruck darf ein
  // Ausrufezeichen stehen (§ 68 E1).
  return { muss, darf: muss === "!" ? ["."] : muss === "." ? ["!"] : [] };
}

/** Ein oder mehrere Sätze, nur am Satzende liegen Lücken (Satzschlusszeichen). */
function endeSatz(plan: Bauplan, zp: ZeichenPlan, seed: number, lex: Lexikon, plaene: Bauplan[], text: boolean): ZSatz {
  const z = zufall(seed * 3331 + 17);
  z.zahl();
  z.zahl();
  const arten = zp.satzart ?? ["aussage"];
  const n = text ? (zp.anzahl?.[0] ?? 2) + z.ganz((zp.anzahl?.[1] ?? 3) - (zp.anzahl?.[0] ?? 2) + 1) : 1;
  const karten: ZKarte[] = [];
  const luecken: ZLuecke[] = [];
  let absurd = false;
  for (let i = 0; i < n; i++) {
    const art = z.wahl(arten);
    const satz = satzInArt(plan, art, seed * 31 + i * 101, lex, plaene);
    absurd = absurd || satz.absurd;
    const e = endeZeichen(satz);
    const teilKarten = satz.karten.map((_, ki) => kartenText(satz, ki));
    const t0 = satz.teilsaetze[0];
    const pfostenKarte = satz.karten.findIndex((k) => t0 && k.woerter.includes(t0.finit));
    teilKarten.forEach((t, ki) => {
      karten.push({ text: t, pfosten: ki === pfostenKarte, rolle: ki === pfostenKarte ? "pfosten" : "glied" });
      // Im Text ohne Zeichen liegt nach jeder Karte eine Lücke: Das Kind sucht selbst, wo ein Satz endet.
      if (text && ki < teilKarten.length - 1) {
        luecken.push({
          nach: karten.length - 1,
          muss: "",
          darf: [],
          art: "satzmitte",
          a: t,
          b: teilKarten[ki + 1] ?? "",
        });
      }
    });
    const nach = karten.length - 1;
    luecken.push({ nach, muss: e.muss, darf: e.darf, art: `ende-${art}`, a: karten[nach]?.text ?? "", b: "" });
  }
  return { plan: plan.id, karten, luecken, absurd };
}

/**
 * Wörtliche Rede (§ 79 E1 des Amtlichen Regelwerks): Eine Rede (ein Satz aus `baue`) und ein Begleitsatz mit Redeverb,
 * vorn, hinten oder in der Mitte. Zeichen: Anführungszeichen, Doppelpunkt, Komma; der Punkt der Rede entfällt vor dem
 * Begleitsatz, Frage- und Ausrufezeichen bleiben. Jede Lücke trägt die ganze Zeichenfolge (zum Beispiel `“,`).
 */
function rede(
  plan: Bauplan,
  zp: ZeichenPlan,
  seed: number,
  lex: Lexikon,
  plaene: Bauplan[],
  verben: Redeverb[],
): ZSatz {
  const z = zufall(seed * 4909 + 131);
  z.zahl();
  z.zahl();
  const stellung = z.wahl(zp.stellung ?? ["hinten"]);
  const satz = satzInArt(plan, z.wahl(zp.satzart ?? ["aussage"]), seed, lex, plaene);
  const teil = satz.teilsaetze[0];
  if (!teil) throw new Error(`Bauplan ${plan.id}: kein Teilsatz`);
  const texte = satz.karten.map((_, i) => kartenText(satz, i));
  const ende = satz.luecken[satz.luecken.length - 1];
  const endeMuss = ende?.muss || ".";
  const endeVarianten = endeMuss === "." ? [".", "!"] : endeMuss === "!" ? ["!", "."] : [endeMuss];
  const art = endeMuss === "?" ? "frage" : endeMuss === "!" ? "aufforderung" : "aussage";
  const passend = verben.filter((v) => v.art.includes(art));
  if (passend.length === 0) throw new Error(`Bauplan ${plan.id}: kein Redeverb für ${art}`);
  const verb = z.wahl(passend);
  const subjektNomen = satz.woerter.filter((w) => w.wortart === "nomen").map((w) => w.lex);
  const sprecher = z.wahl(
    lex.nomen.filter((n) => (n.gruppe === "tier" || n.gruppe === "person") && !subjektNomen.includes(n.id)),
  );
  const wer = `${artikelForm("bestimmt", "nom", sprecher.genus as Genus, "sg")} ${nomenForm(sprecher, "nom", "sg")}`;
  const gross = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  const hinten = `${verb.er} ${wer}`;
  const vorn = gross(`${wer} ${verb.er}`);
  const karten: ZKarte[] = [];
  const arten: { muss: string; darf?: string[]; art: string }[] = [];
  const mitSchluss = (zeichen: string) => `${zeichen}“`;
  // Die Rede wird nur geteilt, wenn der erste Teil mindestens zwei Wörter hat und ein Rest bleibt („Was“ allein nicht).
  const teilungen = [1, 2].filter((k) => k < texte.length && texte.slice(0, k).join(" ").split(" ").length >= 2);
  let echteStellung = stellung;
  if (stellung === "mitte" && teilungen.length === 0) echteStellung = "hinten";
  if (echteStellung === "vorn") {
    karten.push(
      { text: vorn, pfosten: false, rolle: "begleit" },
      { text: texte.join(" "), pfosten: false, rolle: "rede" },
    );
    arten.push({ muss: ":„", art: "rede-doppelpunkt" });
    arten.push({ muss: mitSchluss(endeMuss), darf: endeVarianten.slice(1).map(mitSchluss), art: "rede-schluss-vorn" });
    return { plan: plan.id, karten, luecken: luecken(karten, arten), absurd: satz.absurd };
  }
  if (echteStellung === "hinten") {
    karten.push(
      { text: texte.join(" "), pfosten: false, rolle: "rede" },
      { text: hinten, pfosten: false, rolle: "begleit" },
    );
    const komma = (e: string) => (e === "." ? "“," : `${e}“,`);
    arten.push({ muss: komma(endeMuss), darf: endeVarianten.slice(1).map(komma), art: "rede-schluss-komma" });
    arten.push({ muss: ".", art: "rede-ende" });
    const l = luecken(karten, arten);
    return {
      plan: plan.id,
      karten,
      luecken: [{ nach: -1, muss: "„", darf: [], art: "rede-anfang", a: "", b: karten[0]?.text ?? "" }, ...l],
      absurd: satz.absurd,
    };
  }
  // mitte: Die Rede wird nach dem ersten oder zweiten Satzglied geteilt.
  // Lieber nach dem Pfosten teilen („Ich werde“ … besser: „Du siehst“, sagte die Mutter, „recht gut aus.“), selten nach dem Subjekt.
  const k = teilungen.includes(2) && z.zahl() < 0.75 ? 2 : z.wahl(teilungen);
  karten.push(
    { text: texte.slice(0, k).join(" "), pfosten: false, rolle: "rede" },
    { text: hinten, pfosten: false, rolle: "begleit" },
    { text: texte.slice(k).join(" "), pfosten: false, rolle: "rede" },
  );
  arten.push({ muss: "“,", art: "rede-schluss-komma" });
  arten.push({ muss: ",„", art: "rede-mitte-komma" });
  arten.push({ muss: mitSchluss(endeMuss), darf: endeVarianten.slice(1).map(mitSchluss), art: "rede-schluss-vorn" });
  const l = luecken(karten, arten);
  return {
    plan: plan.id,
    karten,
    luecken: [{ nach: -1, muss: "„", darf: [], art: "rede-anfang", a: "", b: karten[0]?.text ?? "" }, ...l],
    absurd: satz.absurd,
  };
}

/**
 * Satzreihe und Satzgefüge (§ 70, § 71 E2/E3, § 73 des Amtlichen Regelwerks): Zwei Teilsätze aus `baue` (Bauplan mit
 * `verbunden`). Zwischen zwei Hauptsätzen ohne Konjunktion oder mit „aber“ und „denn“ steht ein Komma; vor „und“ und
 * „oder“ darf es stehen, muss aber nicht (Kann-Komma, § 71 E3). Der Nebensatz steht vorn, hinten oder in der Mitte und
 * bekommt das Komma auf jeder Seite, auf der der Hauptsatz weitergeht (§ 73 E1). Jede Karte hat eine Lücke dahinter.
 */
function teilsaetze(plan: Bauplan, zp: ZeichenPlan, seed: number, lex: Lexikon, plaene: Bauplan[]): ZSatz {
  const z = zufall(seed * 2503 + 41);
  z.zahl();
  z.zahl();
  const stellung = z.wahl(zp.stellung ?? ["hinten"]) as Stellung;
  let satz: Satz | undefined;
  for (let k = 0; k < 80 && !satz; k++) {
    const roh = baue(plan, seed + k * 7919, lex, plaene);
    satz = roh.teilsaetze.some((t) => t.art === "neben") ? nebensatzStellung(roh, stellung) : roh;
  }
  if (!satz) throw new Error(`Bauplan ${plan.id}: kein Satz mit dem Nebensatz ${stellung}`);
  const gefuege = satz.teilsaetze.some((t) => t.art === "neben");
  const pfosten = new Set(satz.teilsaetze.map((t) => satz.woerter[t.finit]?.karte));
  const karten: ZKarte[] = satz.karten.map((k, i) => ({
    text: kartenText(satz, i),
    pfosten: pfosten.has(i),
    rolle: k.rolle === "konjunktion" ? "konjunktion" : pfosten.has(i) ? "pfosten" : "glied",
  }));
  const arten = satz.luecken.map((l, i) => {
    const karte = satz.woerter[l.nach]?.karte ?? i;
    const letzte = karte === satz.karten.length - 1;
    if (letzte) return { muss: l.muss || ".", art: "ende" };
    if (satz.karten[karte]?.rolle === "konjunktion") return { muss: "", art: "nachkonj-satz" };
    if (l.muss === ",") return { muss: ",", art: gefuege ? "gefuege-komma" : "satzreihe-komma" };
    if (l.darf.includes(",")) return { muss: "", darf: [","], art: "satzreihe-kann" };
    return { muss: l.muss, art: "teilglied" };
  });
  return { plan: plan.id, karten, luecken: luecken(karten, arten), absurd: satz.absurd };
}

/** Der Satz mit Lücken für einen Bauplan, der `extra.zeichen` trägt. */
export function zeichenSatz(
  plan: Bauplan,
  seed: number,
  lex: Lexikon,
  plaene: Bauplan[] = [],
  redeverben: Redeverb[] = [],
): ZSatz {
  const zp = (plan.extra as { zeichen?: ZeichenPlan } | undefined)?.zeichen;
  if (!zp) throw new Error(`Bauplan ${plan.id} hat kein extra.zeichen`);
  if (zp.art === "reihe" || zp.art === "sondern") return reihe(plan, zp, seed, lex, plaene);
  if (zp.art === "teilsaetze") return teilsaetze(plan, zp, seed, lex, plaene);
  if (zp.art === "ende") return endeSatz(plan, zp, seed, lex, plaene, false);
  if (zp.art === "text") return endeSatz(plan, zp, seed, lex, plaene, true);
  if (zp.art === "rede") return rede(plan, zp, seed, lex, plaene, redeverben);
  throw new Error(`Bauplan ${plan.id}: unbekannte Art ${zp.art}`);
}

/**
 * Der Satz als Text mit den Zeichen einer Antwort (je Lücke eine Zeichenfolge). Ein öffnendes „ steht mit einem
 * Leerzeichen davor und hängt am nächsten Wort.
 */
export function satzMitZeichen(satz: Pick<ZSatz, "karten" | "luecken">, antwort: string[]): string {
  const anfang = satz.luecken.findIndex((l) => l.nach === -1);
  let s = anfang >= 0 ? (antwort[anfang] ?? "") : "";
  let klebt = s.endsWith("„");
  satz.karten.forEach((k, i) => {
    const li = satz.luecken.findIndex((x) => x.nach === i);
    const g = li >= 0 ? (antwort[li] ?? "") : "";
    s += (s && !klebt ? " " : "") + k.text;
    klebt = false;
    if (g.endsWith("„")) {
      s += `${g.slice(0, -1)} „`;
      klebt = true;
    } else s += g;
  });
  return s.trim();
}
