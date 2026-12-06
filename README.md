# KI-Grenzgänger

**Was darf ich mit KI? Klare Antworten für die Arbeit in der Schweiz.**

→ **[ki-grenzgänger.ch](https://ki-grenzgänger.ch/)**

![KI-Grenzgänger – Was darf ich mit KI?](grenzgaenger/static/og-bild.png)

Der One-Stop-Shop für Betriebe jeder Grösse, Selbständige und ihre Teams, die KI sicher nutzen wollen (mit einer Seite dazu, was privat gilt):

- **Darf ich das?** – über 50 Alltagsfragen mit Ampel, Antwort in einem Satz, Beispiel, «So geht's / Finger weg» und Quellen
- **Tools** – über 100 KI-Tools, eingeordnet nach Datenort und Datenschutz; Berater in drei Fragen
- **Absichern** – Starter-Plan in fünf Schritten, KI-Richtlinie zum Ausfüllen, Vorlagen, Merkblatt, Notfall-Ablauf
- **Wissen** – Rechtsgebiete, Rechts-Radar, EU-AI-Act-Fragebaum, Mythen, Zahlen, Glossar, Quellen

- Unabhängig: keine Werbung, keine Affiliate-Links, keine Cookies; nur eine anonyme Besucherstatistik (PostHog, EU-Server)
- Ampeln für Personendaten und Berufsgeheimnis, mit Quellen in jedem Steckbrief
- Keine Rechtsberatung – massgeblich ist immer der Vertrag mit dem Anbieter

**Fehler gefunden?** → [Issue eröffnen](../../issues/new?template=fehler-melden.yml) (auch Anbieter sind willkommen).

**Lizenz:** Texte und Daten [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de) (frei teilbar mit Quellenangabe
«KI-Grenzgänger»), Code MIT – siehe [LICENSE](LICENSE).

---

## Für Mitwirkende

Statische Website, gebaut aus `docs/` und veröffentlicht auf **GitHub Pages** – ohne Server, ohne Datenbank.

### Lokal ansehen (Windows)

```powershell
python -m venv .venv                        # nur beim ersten Mal
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python build.py --serve
```

Dann http://127.0.0.1:8000 öffnen. Änderungen in `docs/` oder `grenzgaenger/` werden automatisch neu gebaut
(Seite im Browser neu laden). Nur bauen: `.venv\Scripts\python build.py` → Ergebnis in `_site/`.

### Veröffentlichen

1. Code auf den Branch `main` pushen.
2. In GitHub: **Settings → Pages → Build and deployment → Source: «GitHub Actions»**.
3. Bei jedem Push baut `.github/workflows/pages.yml` die Seite (inkl. Datencheck) und veröffentlicht sie.
   Enthalten die Daten Fehler, bricht der Build ab und die alte Version bleibt online.
4. Pull Requests durchlaufen dieselben Prüfungen (Datencheck, Build, Suchtest), werden aber nicht veröffentlicht.
   So zeigt sich ein Fehler schon im PR und nicht erst nach dem Zusammenführen.

Die Website läuft unter der eigenen Domain **https://ki-grenzgänger.ch/** (technisch `xn--ki-grenzgnger-jfb.ch`;
so steht sie auch in GitHub unter **Settings → Pages → Custom domain**). Der Workflow setzt zwei Adressen:
`GRENZGAENGER_SITE_URL` (fest auf die Domain – für Canonical-Links, Sitemap und LinkedIn-Vorschau; `build.py` wandelt
den Umlaut um) und `GRENZGAENGER_REPO_URL` (für «Fehler melden»). Lokal sind beide leer; die Seite funktioniert trotzdem.
Bei einem Domainwechsel auch den Hostnamen der Besucherstatistik in `grenzgaenger/templates/base.html` anpassen.

### Google, Bing und KI-Suchen

Der Build erzeugt automatisch:

- `sitemap.xml` (alle indexierbaren Seiten) und `robots.txt` (Suchmaschinen und KI-Crawler ausdrücklich erlaubt)
- `llms.txt` (Überblick für KI-Assistenten) und `llms-full.txt` (alle Antworten im Volltext)
- strukturierte Daten (schema.org): Website/Herausgeber, Brotkrümel, Fragen-Antworten (Karten, Mythen), Glossar
- Canonical-Links, Vorschau-Tags und Favicons (`design/build_favicons.py`)

Einmalig von Hand:

1. [Google Search Console](https://search.google.com/search-console): Eigenschaft «URL-Präfix» mit der öffentlichen Adresse anlegen,
   Methode «HTML-Tag» wählen und nur den Code aus `content="…"` in GitHub unter
   **Settings → Secrets and variables → Actions → Variables** als `GOOGLE_SITE_VERIFICATION` speichern.
   Workflow neu laufen lassen, dann bestätigen und unter «Sitemaps» `sitemap.xml` einreichen.
2. [Bing Webmaster Tools](https://www.bing.com/webmasters): Seite aus der Search Console importieren
   (oder Code als `BING_SITE_VERIFICATION`). Bing speist auch ChatGPT-Suche, Copilot und DuckDuckGo.
3. Die Eigenschaften für die eigene Domain `ki-grenzgänger.ch` anlegen. Nur dort lesen Suchmaschinen `robots.txt`
   und `llms.txt`, weil diese Dateien im Hauptverzeichnis einer Domain liegen müssen.

### Seiten

Navigation mit fünf Punkten: **Fragen · Tools · Absichern · Wissen · Über uns**. Die Startseite folgt der Storyline
Beruhigen → Einordnen → Antworten → Handeln → Absichern → Dranbleiben und bietet drei Türen
(konkrete Frage · passendes Tool · Betrieb absichern).

| Seite | Inhalt |
| --- | --- |
| `/` | Startseite: Leitsatz, drei Türen, fünf Fragen vor jedem KI-Einsatz, häufigste Fragen, Starter-Plan, Radar |
| `/darf-ich/` | Alle Szenario-Karten mit Suche und Filtern (Branche, Daten, Thema, Ampel, EU). Filter in der Adresse (`?branche=gesundheit&daten=berufsgeheimnis`). |
| `/darf-ich/<slug>/` | Eine Karte in drei Ebenen: Ampel + ein Satz · Warum, Beispiel, So geht's / Finger weg · «Für Fachleute» mit Fachfassung, Artikeln, Quellen. Genau ein nächster Schritt. |
| `/daten-einordnen/` | Helfer «Welche Daten habe ich?» (Ja/Nein-Fragen → Datenklasse), funktioniert ohne JavaScript |
| `/branchen/`, `/branchen/<id>/` | 14 Branchen-Einstiege: drei Hinweise, passende Karten, passender Berater-Pfad |
| `/absichern/` | Starter-Plan (Fortschritt nur im Browser gespeichert), dazu `ki-richtlinie/` (Generator), `vorlagen/`, `merkblatt/`, `notfall/`, `fachperson/` |
| `/wissen/` | Kernbotschaften, dazu `was-gilt/`, `was-kommt/`, `eu-ai-act/`, `mythen/`, `zahlen/`, `glossar/`, `quellen/` |
| `/berater/` – **Berater** | Drei Fragen (Datenart, Datenort, Einsatzzweck) → bis zu drei Empfehlungen. Fallen Leistung und Datenschutz auseinander: «Beste Leistung», «Bester Datenschutz», «Guter Kompromiss». Erfüllt ein Tool beides: «Beste Wahl» + «Ebenfalls passend». Jede Kombination ist eine eigene Seite mit eigener Vorschau, z.B. `/berater/personendaten/europa/chat/`. |
| `/verzeichnis/` | Alle Tools mit Filtern und Sortierung. Filter stehen in der Adresse (`?sens=pd&ort=ch`). |
| `/tool/<id>/` | Steckbrief, mit Link «Fehler melden». Zusätzlich `steckbrief.html` als Fragment für die seitliche Schublade. |
| `/grundlagen/` | So bewerten wir Tools: Faustregeln, Ampeln, Leistungsstufen |
| `/marktanalyse/` | Die Marktanalyse aus `docs/Marktanalyse*.md` |
| `/ueber/` | Vertrauensseite: wer, wie geprüft (Quellenhierarchie, Verständlichkeit), was neu ist, Fehler melden, Lizenz |

**Leichtes Profil:** Branche und Datenart lassen sich freiwillig wählen («Ihre Sicht»). Gespeichert wird nur im
Browser (localStorage) – kein Konto, kein Server.

**Die Berater-Adressen nicht mehr umbenennen** (`PFAD_NAMEN` in `grenzgaenger/site.py`) – sie stehen in geteilten Links. Die Berater-Startseite liegt seit dem Ausbau unter `/berater/`; die Startseite `/` ist neu der Einstieg mit den drei Türen.

### Daten aktualisieren

Alle Inhalte kommen aus `docs/`:

| Datei | Inhalt |
| --- | --- |
| `docs/ki_tools_verzeichnis.json` | Tool-Verzeichnis |
| `docs/szenario-karten.json` | Szenario-Karten «Darf ich das?» und Taxonomie (Branchen, Datenklassen, Kategorien) |
| `docs/quellen.json` | Zentrales Quellenverzeichnis (Q-IDs) mit Typ und Prüfstatus |
| `docs/wissen.json` | Texte für Startseite, Wissen, Absichern, Branchen, Daten-Helfer, Glossar, Zeitleiste, Zahlen |
| `docs/Marktanalyse*.md` | Marktanalyse |

**Szenario-Karten pflegen:** Jede Karte hat eine Fachfassung (`kurz`, `warum`) und eine einfache Fassung
(`kurz_einfach`, `warum_einfach`, `beispiel`). Für die einfache Fassung gelten die Schreibregeln: höchstens
15 Wörter pro Satz, Alltagswort zuerst, «Sie»-Anrede. Der Build misst sie mit der 1. Wiener Sachtextformel
(Ziel ≤ 7 bzw. ≤ 9) und meldet Ausreisser. `weiter` bestimmt den einen nächsten Schritt
(`tool`, `richtlinie`, `notfall`, `fachperson`, `eu-ai-act` oder `vorlage:<id>`). Jede Quelle braucht einen Eintrag in
`docs/quellen.json`. **Die Adresse (`slug`) einer veröffentlichten Karte nicht mehr ändern** – sie steht in geteilten Links.

- Mit Claude Code: Skill **`/inhalt-aktualisieren`** prüft die ganze Website auf Aktualität und erweitert sie
  (Inventar zuerst: `.venv\Scripts\python .claude\skills\inhalt-aktualisieren\inventar.py`).
  Nur Tool-Einträge: **`/ki-daten-aktualisieren`** (`.claude/skills/ki-daten-aktualisieren/SKILL.md`).
- Danach immer prüfen: `.venv\Scripts\python datencheck.py --fix` (prüft auch Karten, Quellen und Wissensdaten:
  unbekannte Quellen, Karten-Verweise, Branchen oder Datenklassen brechen den Build ab)

### Marktanalyse schreiben

Normales Markdown (Tabellen erlaubt; `## Überschriften` bilden das Inhaltsverzeichnis). Zusätzlich:

- `[Infomaniak](tool:ch-infomaniak-ai-services)` verlinkt auf einen Steckbrief. Unbekannte IDs brechen den Build ab.
- `[Verzeichnis](seite:verzeichnis)`, `seite:grundlagen`, `seite:berater` verlinken auf Seiten der Website.
- Kennzahlen werden beim Bauen eingesetzt: `{{ anzahl }}`, `{{ anzahl_schweiz }}`, `{{ anzahl_europa }}`, `{{ anzahl_usa }}`,
  `{{ anzahl_andere }}`, `{{ anzahl_ch_moeglich }}`, `{{ anzahl_eu_moeglich }}`, `{{ anzahl_ch_oder_eu }}`, `{{ anzahl_vischer }}`,
  `{{ anzahl_pruefpunkte }}`, `{{ stand }}`.

### Struktur

```
docs/                     Daten (JSON) und Marktanalyse (Markdown)
build.py                  Baut die Website nach _site/ (--serve: lokale Vorschau)
datencheck.py             Validierung der Daten (--fix korrigiert Zähler)
grenzgaenger/data.py           Tool-Verzeichnis laden + Übersetzung in einfache Sprache (Ampeln, Kategorien, Empfehlungen)
grenzgaenger/karten.py         Karten, Quellen, Wissen laden und prüfen; Glossar-Tooltips; Wiener Sachtextformel
grenzgaenger/site.py           Alle Seiten erzeugen
grenzgaenger/ui.py             Icons und kleine HTML-Bausteine
grenzgaenger/templates/        HTML (Jinja2)
grenzgaenger/static/           CSS, JS, Vorschaubild für LinkedIn (og-bild.png)
design/                   Entwürfe: Design-Vorschau und Vorlage des Vorschaubilds
.github/                  Veröffentlichung auf GitHub Pages, Formular «Fehler melden»
```

Vorschaubild ändern: `design/og-bild.html` anpassen, dann `.venv\Scripts\python design\build_og_bild.py` (braucht Edge oder Chrome).
