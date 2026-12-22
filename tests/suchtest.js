// Prüft die Fragen-Suche (grenzgaenger/static/suche.js) mit echten Formulierungen.
// Läuft bei jedem Build (build.py), sobald Node installiert ist; von Hand: node tests/suchtest.js _site/karten.json
//
// «erst»: Eine dieser Fragen muss ganz oben stehen. «unter3»: Sie muss unter den ersten drei sein.
// Neue Fälle einfach ergänzen – am besten Formulierungen, mit denen die Suche einmal danebenlag.
"use strict";
const fs = require("fs");
const path = require("path");
const Suche = require(path.join(__dirname, "..", "grenzgaenger", "static", "suche.js"));

const FAELLE = [
  // Ganze Fragen
  { q: "Darf ich Bewerbungen mit ChatGPT sortieren?", erst: ["B1"] },
  { q: "Darf ein KI-Agent für mich bestellen?", erst: ["A16"] },
  { q: "Darf ich den Comet-Browser mit meinem Mailkonto nutzen?", unter3: ["A17"] },
  { q: "Sieht Copilot alle unsere Dateien?", unter3: ["A18"] },
  { q: "Lieferant hat eine neue IBAN geschickt", erst: ["F3"] },
  { q: "Darf ich mit der Meta-Brille filmen?", erst: ["H4"] },
  { q: "Kann ich Kundendaten in ChatGPT eingeben?", erst: ["A1", "A3"] },
  { q: "Darf ich unsere Teams-Meetings aufnehmen und protokollieren lassen?", erst: ["D1"] },
  { q: "Darf ich die Lohnabrechnung mit KI machen?", erst: ["T1"] },
  { q: "Darf ich Fotos von Patienten hochladen?", erst: ["A4"] },
  { q: "Ist DeepL erlaubt?", erst: ["A8", "A14"] },
  { q: "Darf ich einen Chatbot auf unsere Website stellen?", erst: ["C1"] },
  { q: "Darf ich eine Offerte von der KI schreiben lassen?", erst: ["A6"] },
  { q: "Muss ich angeben, dass ein Text von KI ist?", erst: ["C6"] },
  { q: "Darf ich Google-Bewertungen von ChatGPT schreiben lassen?", erst: ["C3"] },
  { q: "Kann ich meine Mitarbeiter mit KI überwachen?", erst: ["B3"] },
  { q: "Ein Mitarbeiter hat aus Versehen Kundendaten in ChatGPT kopiert, was nun?", erst: ["A11"], unter3: ["A1"] },
  { q: "Dürfen meine Leute ihr privates ChatGPT im Geschäft benutzen?", erst: ["B5"] },
  { q: "Darf ich mit Midjourney Bilder für Instagram machen?", erst: ["C2"] },
  { q: "Kann ich Telefongespräche mit Kunden aufzeichnen und auswerten?", erst: ["D2"] },
  { q: "Darf ich Gesichtserkennung im Laden einsetzen?", erst: ["H1"] },
  { q: "Darf ich meine Kunden mit KI anrufen lassen für Termine?", erst: ["D3"] },
  { q: "Kann ich mit KI ein Stelleninserat schreiben?", erst: ["B7"] },
  { q: "Darf ich Excel-Formeln von ChatGPT erklären lassen?", erst: ["A15"] },
  { q: "Darf ich ein Gesetz von der KI zusammenfassen lassen?", erst: ["A13"] },
  { q: "Gilt der AI Act auch für mich, wenn ich nach Deutschland verkaufe?", erst: ["E2", "P1"] },
  { q: "Unser Chef ruft an und will eine dringende Überweisung", erst: ["F1"] },
  { q: "Darf ich meine Kundendaten benutzen, um eine eigene KI zu trainieren?", erst: ["A9"] },
  { q: "Darf die KI Absagen an Bewerber verschicken?", erst: ["B2"] },
  { q: "Darf ich Arztberichte diktieren und von KI schreiben lassen?", erst: ["M3"] },
  { q: "Darf ich in der Sprechstunde eine KI mitschreiben lassen?", erst: ["M1"] },
  { q: "Ich bin Anwalt, darf ich Mandantendaten in KI eingeben?", erst: ["A5"] },
  { q: "Ich arbeite bei einer Bank, darf ich ChatGPT nutzen?", erst: ["A19"] },
  { q: "Gilt das Bankgeheimnis auch bei ChatGPT?", erst: ["A19"] },
  { q: "Ich bin Vermögensverwalter, darf ich Kundendossiers mit Copilot bearbeiten?", erst: ["A20"] },
  { q: "Darf ich die Stimme meines Chefs mit KI klonen?", erst: ["C4"] },
  { q: "Darf ich Mietbewerbungen automatisch prüfen lassen?", unter3: ["E3"] },  // zweideutig: B2 nennt «automatisch» und «prüfen» wörtlich
  { q: "Darf ich ChatGPT mit meinem Outlook-Postfach verbinden?", erst: ["A21"] },
  { q: "Stimmt die Kündigungsfrist, die mir ChatGPT nennt?", unter3: ["A22"] },
  { q: "Darf ich ein Arbeitszeugnis von ChatGPT schreiben lassen?", erst: ["B8"] },
  { q: "Darf ich Leute entlassen, weil die KI ihre Arbeit macht?", unter3: ["B9"] },
  { q: "ChatGPT nennt falsche Öffnungszeiten von meinem Restaurant", erst: ["C11"] },
  { q: "Quittung verloren, darf ich sie mit KI nachmachen?", erst: ["F4"] },
  // Stichworte, Tippfehler, andere Produkte
  { q: "Bewerbungen", erst: ["B1"] },
  { q: "bewerbng", unter3: ["B1"] },
  { q: "chatgtp gratis", unter3: ["A1", "A2"] },
  { q: "Meeting", erst: ["D1"] },
  { q: "Claude Kundenmail", erst: ["A1"] },
  { q: "Newsletter", erst: ["C8"] },
  { q: "Arbeitszeugnis", erst: ["B8"] },
  { q: "Spesen Beleg", erst: ["F4"] },
  { q: "Lohnkonto", erst: ["F3"] },
  { q: "Bonität", erst: ["E1"] },
  { q: "Sturzerkennung", erst: ["H3"] },
  { q: "Baustelle Kamera", erst: ["H2"] },
  { q: "Treuhand", erst: ["T1"] },
  { q: "Bankgeheimnis", erst: ["A19"] },
  { q: "Vermögensverwaltung", erst: ["A20"] },
  { q: "Kundenberater Bank", erst: ["A19"] },
  // Umgangssprache, Schweizer Ausdrücke, Englisch
  { q: "kann ich chatgpt für kundenmails brauchen", erst: ["A1"] },
  { q: "Mail an Kunden mit ChatGPT beantworten", erst: ["A1"] },
  { q: "Ist die Gratisversion von ChatGPT ok für Kundendaten?", erst: ["A1"] },
  { q: "Brauchen wir ChatGPT Team oder Enterprise?", erst: ["A3"] },
  { q: "Business-Version mit Vertrag", erst: ["A3"] },
  { q: "Auftragsverarbeitungsvertrag", unter3: ["A3"] },
  { q: "DPA", erst: ["A3"] },
  { q: "Copilot für Kundendaten", unter3: ["A3", "A1"] },
  { q: "Arztpraxis ChatGPT", unter3: ["A4", "M2"] },
  { q: "Krankengeschichte in KI", erst: ["A4"] },
  { q: "Gesundheitsdaten", erst: ["A4"] },
  { q: "Spitex Pflegedokumentation mit KI", unter3: ["A4", "H3"] },
  { q: "Berufsgeheimnis", erst: ["A5"] },
  { q: "Anwaltskanzlei", erst: ["A5"] },
  { q: "Notar KI", erst: ["A5"] },
  { q: "Darf ich einen Vertrag von ChatGPT prüfen lassen?", erst: ["A6"] },
  { q: "Strategiepapier hochladen", erst: ["A6"] },
  { q: "Geschäftsgeheimnisse in ChatGPT", unter3: ["A6"] },
  { q: "PDF hochladen", unter3: ["A6", "A13"] },
  { q: "Ist die Websuche von ChatGPT gefährlich?", erst: ["A7"] },
  { q: "Recherche mit Perplexity", unter3: ["A7"] },
  { q: "Darf ich ein Dokument übersetzen lassen?", unter3: ["A8", "A14"] },
  { q: "übersetzung", unter3: ["A8", "A14"] },
  { q: "Google Translate", unter3: ["A8", "A14"] },
  { q: "Website auf Französisch übersetzen", erst: ["A14"] },
  { q: "Eigenes Modell mit Kundendaten trainieren", erst: ["A9"] },
  { q: "fine tuning", erst: ["A9"] },
  { q: "Ich bin eine Agentur und arbeite für Kunden mit KI", erst: ["A10"] },
  { q: "IT-Dienstleister", erst: ["A10"] },
  { q: "Datenpanne", erst: ["A11"] },
  { q: "Was tun wenn Daten falsch eingegeben wurden?", unter3: ["A11"] },
  { q: "Muss ich das dem EDÖB melden?", erst: ["A11"] },
  { q: "Lebensläufe mit KI auswerten", unter3: ["B1"] },  // zweideutig: E3 heisst wörtlich «… mit KI auswerten»
  { q: "CV screening", erst: ["B1"] },
  { q: "Recruiting mit KI", erst: ["B1"] },
  { q: "Absage", erst: ["B2"] },
  { q: "Absagen per KI an Bewerbende", erst: ["B2"] },
  { q: "Darf ich die Leistung meiner Angestellten überwachen?", erst: ["B3"] },
  { q: "Homeoffice kontrollieren", erst: ["B3"] },
  { q: "Mitarbeiterüberwachung", erst: ["B3"] },
  { q: "Emotionserkennung", erst: ["B4"] },
  { q: "Video-Interview mit KI auswerten", erst: ["B4"] },
  { q: "Schatten-KI", erst: ["B5"] },
  { q: "Mitarbeiter nutzen privat ChatGPT", erst: ["B5"] },
  { q: "Darf ich ChatGPT im Betrieb verbieten?", unter3: ["B5", "B6"] },
  { q: "KI-Richtlinie für Mitarbeitende", erst: ["B6"] },
  { q: "Weisung KI Nutzung", erst: ["B6"] },
  { q: "Chatbot", erst: ["C1"] },
  { q: "Kundenservice Bot", erst: ["C1"] },
  { q: "Bilder mit Midjourney", unter3: ["C2", "C7"] },
  { q: "KI-Bild für Werbung", erst: ["C2"] },
  { q: "Fake-Bewertungen", erst: ["C3"] },
  { q: "Google Reviews schreiben lassen", erst: ["C3"] },
  { q: "Deepfake", unter3: ["C4", "F1", "F2"] },
  { q: "Avatar mit meiner Stimme", unter3: ["C4"] },
  { q: "Stimme klonen", erst: ["C4"] },
  { q: "im Stil von Picasso", erst: ["C5"] },
  { q: "Muss man KI-Inhalte kennzeichnen?", erst: ["C6"] },
  { q: "Kennzeichnungspflicht", erst: ["C6"] },
  { q: "Wem gehört ein KI-Bild?", unter3: ["C7"] },
  { q: "Logo mit KI urheberrechtlich schützen", erst: ["C7"] },
  { q: "Newsletter personalisieren", erst: ["C8"] },
  { q: "Massenmail mit KI", erst: ["C8"] },
  { q: "Profiling", erst: ["C9"] },
  { q: "Personalisierte Angebote im Onlineshop", unter3: ["C9"] },
  { q: "Teams Protokoll", erst: ["D1"] },
  { q: "Zoom Transkription", erst: ["D1"] },
  { q: "Otter Fireflies Meeting-Notizen", erst: ["D1"] },
  { q: "Callcenter Gespräche auswerten", erst: ["D2"] },
  { q: "Telefonaufzeichnung", erst: ["D2"] },
  { q: "Voicebot für Reservationen", erst: ["D3"] },
  { q: "Restaurant Telefon KI Reservation", erst: ["D3"] },
  { q: "Kreditprüfung", erst: ["E1"] },
  { q: "Scoring von Kunden", erst: ["E1"] },
  { q: "EU AI Act", unter3: ["E2", "P1"] },
  { q: "Kunden in Deutschland Chatbot", erst: ["E2"] },
  { q: "Wohnungsbewerbungen", erst: ["E3"] },
  { q: "Liegenschaftsverwaltung Mieter auswählen", erst: ["E3"] },
  { q: "Noten von KI", erst: ["E4"] },
  { q: "Prüfungen korrigieren lassen", erst: ["E4"] },
  { q: "Videoüberwachung im Laden", erst: ["H1"] },
  { q: "Gesichtserkennung", erst: ["H1"] },
  { q: "Lager überwachen", erst: ["H2"] },
  { q: "Sturz Sensor Pflegeheim", erst: ["H3"] },
  { q: "Ambient Scribe", erst: ["M1"] },
  { q: "Arztgespräch aufnehmen", unter3: ["M1"] },
  { q: "Diagnose mit ChatGPT", erst: ["M2"] },
  { q: "Medizinprodukt", erst: ["M2"] },
  { q: "Diktat Arztbericht", erst: ["M3"] },
  { q: "Bexio Abacus KI", erst: ["T1"] },
  { q: "Steuererklärung Kunden KI", erst: ["T1"] },
  { q: "Buchhaltung automatisieren", unter3: ["T1"] },  // zweideutig: B2 heisst «… automatisch verschicken»
  { q: "Software mit KI in die EU verkaufen", erst: ["P1"] },
  { q: "CEO-Betrug", erst: ["F1"] },
  { q: "Anruf vom Chef wegen Zahlung", erst: ["F1"] },
  { q: "Videos der Geschäftsleitung auf LinkedIn", erst: ["F2"] },
  { q: "Brainstorming", erst: ["A12"] },
  { q: "Namen für ein Produkt finden", erst: ["A12"] },
  { q: "Gesetz zusammenfassen", erst: ["A13"] },
  { q: "Excel Formel", erst: ["A15"] },
  { q: "Programmieren mit Copilot", erst: ["A15"] },
  { q: "Stellenanzeige schreiben", erst: ["B7"] },
  { q: "Jobinserat", erst: ["B7"] },
  { q: "Produktbeschreibungen für den Onlineshop", erst: ["C10"] },
  { q: "SEO Texte", erst: ["C10"] },
  { q: "Social Media Post schreiben", unter3: ["A2", "C2"] },
  // Nachträglich ohne Abstimmung geschrieben (Erstlauf: 22/30 auf Platz 1, 26/30 unter den ersten drei)
  { q: "Darf mein Team Kundenadressen in Gemini einfügen?", unter3: ["A1", "A3"] },
  { q: "Ist Microsoft Copilot mit Firmenlizenz sicher für Kundendaten?", unter3: ["A3"] },
  { q: "Darf ich Röntgenbilder mit KI anschauen lassen?", unter3: ["A4", "M2"] },
  { q: "Kann ich Patientenakten zusammenfassen lassen?", erst: ["A4"] },
  { q: "Verträge mit KI übersetzen", unter3: ["A8", "A6"] },
  { q: "Bewerbungsgespräch mit KI analysieren", erst: ["B4"] },
  { q: "Kann ich mit KI die Arbeitszeit meiner Leute kontrollieren?", erst: ["B3"] },
  { q: "Dürfen Lehrlinge ChatGPT benutzen?", unter3: ["B5", "B6"] },
  { q: "Werbung mit KI-Bildern", erst: ["C2"] },
  { q: "Darf ich ein Foto von einem Promi mit KI verändern?", unter3: ["C4", "C5"] },
  { q: "Muss auf der Website stehen, dass der Chat ein Roboter ist?", erst: ["C1"] },
  { q: "Darf ich Kunden SMS mit KI schicken?", erst: ["C8"] },
  { q: "Gespräche im Callcenter mithören", erst: ["D2"] },
  { q: "Anrufbeantworter mit KI", unter3: ["D3"] },
  { q: "Darf ich Leasingkunden per KI einstufen?", erst: ["E1"] },
  { q: "Kursnoten automatisch vergeben", unter3: ["E4"] },
  { q: "Mieterauswahl mit Software", erst: ["E3"] },
  { q: "Diebstahl im Lager mit Kameras verhindern", erst: ["H2"] },
  { q: "Bewohner im Altersheim überwachen", erst: ["H3"] },
  { q: "Konsultation mitschreiben lassen", erst: ["M1"] },
  { q: "Zahnarzt Bericht KI", erst: ["M3"] },
  { q: "Lohnausweise mit KI erstellen", erst: ["T1"] },
  { q: "Maschine mit KI in Deutschland verkaufen", erst: ["P1"] },
  { q: "Telefonbetrug mit gefälschter Stimme", erst: ["F1"] },
  { q: "Darf ich ChatGPT Slogans erfinden lassen?", unter3: ["A12"] },
  { q: "Merkblatt der Behörde zusammenfassen", erst: ["A13"] },
  { q: "Programmcode mit KI", erst: ["A15"] },
  { q: "Stellenausschreibung formulieren", erst: ["B7"] },
  { q: "Webshop Texte mit KI", unter3: ["C10"] },
  { q: "Was mache ich nach einem Datenleck?", erst: ["A11"] },
  // Tippfehler, Kleinschrift, ohne Umlaute
  { q: "uberwachung mitarbeiter", erst: ["B3"] },
  { q: "uebersetzen deepl", erst: ["A8"] },
  { q: "gesichtserkenung", erst: ["H1"] },
  { q: "transkribtion", erst: ["D1"] },
  { q: "kreditwürdigkeit", erst: ["E1"] },
  { q: "chat gpt kundendaten", unter3: ["A1", "A3"] },
];

const datei = process.argv[2] || path.join(__dirname, "..", "_site", "karten.json");
const karten = JSON.parse(fs.readFileSync(datei, "utf8")).map((k) => ({ id: k.id, titel: k.t, stichworte: k.w, text: k.s }));
const idx = Suche.index(karten);

let fehler = 0, platz1 = 0, top3 = 0, mrr = 0, laenge = 0;
for (const f of FAELLE) {
  const ids = Suche.suchen(idx, f.q).map((e) => e.karte.id);
  const ziel = f.erst || f.unter3;
  const pos = ids.findIndex((id) => ziel.includes(id));
  if (pos === 0) platz1++;
  if (pos >= 0 && pos < 3) top3++;
  if (pos >= 0) mrr += 1 / (pos + 1);
  laenge += ids.length;
  const probleme = [];
  if (f.erst && !f.erst.includes(ids[0])) probleme.push(`zuoberst erwartet ${f.erst.join("/")}`);
  if (f.unter3 && !f.unter3.some((id) => ids.slice(0, 3).includes(id))) probleme.push(`unter den ersten drei erwartet ${f.unter3.join("/")}`);
  if (probleme.length) {
    fehler++;
    console.log(`FEHLER   «${f.q}»: ${probleme.join(", ")} – gefunden: ${ids.slice(0, 5).join(", ") || "nichts"}`);
  }
}
// Ähnliche, aber andere Wörter sind keine Tippfehler
for (const [q, nicht] of [["Bewerbungen", "C3"], ["Bewertungen", "B1"]]) {
  if (Suche.suchen(idx, q).some((e) => e.karte.id === nicht)) { fehler++; console.log(`FEHLER   «${q}» sollte ${nicht} nicht finden`); }
}
// Reine Füllwörter sind keine Suche
if (Suche.suchen(idx, "Darf ich das?").length) { fehler++; console.log("FEHLER   «Darf ich das?» sollte keine Suche auslösen"); }

if (process.argv.includes("--bericht")) {
  const pz = (x) => `${Math.round((100 * x) / FAELLE.length)} %`;
  console.log(`Platz 1: ${pz(platz1)} · unter den ersten 3: ${pz(top3)} · MRR ${(mrr / FAELLE.length).toFixed(3)} · Ø ${(laenge / FAELLE.length).toFixed(1)} Treffer`);
}
console.log(fehler ? `Suchtest: ${fehler} von ${FAELLE.length + 3} Fällen falsch.` : `Suchtest: alle ${FAELLE.length + 3} Fälle ok.`);
process.exit(fehler ? 1 : 0);
