# KI-Tools in der Schweiz und Europa 2026: Wo bleiben Ihre Daten?

Diese Analyse ordnet den Markt für KI-Werkzeuge aus Sicht von Schweizer Betrieben ein: Welche Angebote gibt es, wo werden die Daten gespeichert und verarbeitet, und worauf müssen Sie bei Verträgen und Einstellungen achten? Sie ergänzt das [Verzeichnis](seite:verzeichnis) mit seinen {{ anzahl }} Einträgen um den Überblick. Die einzelnen Tools sind jeweils im Steckbrief verlinkt.

Stand der Daten: {{ stand }}. Dies ist eine redaktionelle Einschätzung auf Basis öffentlicher Quellen, keine Rechtsberatung.

## Das Wichtigste in Kürze

- **«Hosting in der Schweiz» reicht als Angabe nicht.** Wer wissen will, wo die Daten sind, muss vier Dinge prüfen: wo gespeichert wird, wo die KI rechnet, wem der Anbieter gehört und welche weiteren Dienstleister mitlesen (zum Beispiel bei der Websuche). Mehr dazu im nächsten Kapitel.
- **Echte Schweizer Datenhaltung gibt es, aber nur mit offenen Modellen.** Infomaniak, Swisscom, Sunrise/PHOENIQS und weitere Anbieter betreiben frei verfügbare Modelle (z.B. Qwen, Mistral, DeepSeek, gpt-oss oder das Schweizer Apertus) in Schweizer Rechenzentren. Die Preise liegen teils unter einem Franken pro Million Wörter-Bausteine (Tokens).
- **ChatGPT, Claude und Gemini laufen bestenfalls in Europa, kaum je nur in der Schweiz.** Für die bekannten US-Modelle ist die «EU-Datenzone» meist die beste verfügbare Option, und die Schweiz ist darin oft eingeschlossen.
- **Die Websuche ist die grösste Lücke.** Sobald ein KI-Assistent im Internet sucht, gehen Ihre Fragen häufig an eine Suchmaschine, für die der Datenschutzvertrag nicht gilt. Für sensible Daten sollte die Websuche ausgeschaltet sein.
- **Gratis- und Privatversionen sind für Firmendaten ungeeignet.** Das gilt für alle Anbieter ohne Ausnahme.
- **Der Markt bewegt sich schnell.** 2026 haben Cohere und Aleph Alpha ihre Fusion vereinbart, DeepL arbeitet neu mit AWS, Sunrise und Kuble sind mit Schweizer KI-Plattformen gestartet, GitHub Copilot bietet eine EU-Datenhaltung an, und Microsoft betreibt einzelne Claude-Modelle in Copilot seit Dezember 2026 in der EU Data Boundary. Prüfen Sie Verträge und Einstellungen darum regelmässig.

**Das Verzeichnis in Zahlen:** {{ anzahl }} Tools, davon {{ anzahl_schweiz }} von Schweizer, {{ anzahl_europa }} von europäischen und {{ anzahl_usa }} von US-Anbietern. Bei {{ anzahl_ch_moeglich }} Tools können die Daten vollständig in der Schweiz bleiben, bei weiteren {{ anzahl_eu_moeglich }} in Europa (inkl. Schweiz). {{ anzahl_vischer }} Einträge hat die Kanzlei VISCHER rechtlich bewertet.

## Datenhaltung: vier Fragen statt einer

Viele Anbieter werben mit «Swiss hosted» oder «Hosting in Deutschland». Das stimmt oft, beschreibt aber nur einen Teil des Weges, den Ihre Daten nehmen. Für eine verlässliche Aussage braucht es vier Antworten:

| Frage | Was gemeint ist | Typische Falle |
| --- | --- | --- |
| **Wo wird gespeichert?** | Ablageort von Chats, Dateien und Wissensdatenbanken | Speicherung in der Schweiz, aber Verarbeitung in den USA |
| **Wo rechnet die KI?** | Ort des Rechenzentrums, in dem das Modell Ihre Anfrage verarbeitet | Neue Modelle laufen zuerst «global», erst später in Europa |
| **Wem gehört der Anbieter?** | Rechtsordnung, der die Betreiberfirma untersteht | Ein US-Konzern untersteht dem US CLOUD Act, auch mit Rechenzentrum in Europa |
| **Wer hilft im Hintergrund mit?** | Weitere Dienstleister (Sub-Prozessoren) wie Modellhersteller, Cloud oder Suchmaschine | Eine deutsche Plattform nutzt im Hintergrund OpenAI über Microsoft |

**Beispiel:** Eine Chat-Plattform speichert Ihre Gespräche in Frankfurt, schickt die Anfragen aber an GPT bei Microsoft und die Websuche an Bing. Die Speicherung liegt damit in der EU, die Verarbeitung in der EU-Datenzone eines US-Konzerns und die Websuche ausserhalb des Datenschutzvertrags.

Das Verzeichnis leitet den Datenort darum aus mehreren Feldern ab und zeigt bei jedem Tool, unter welcher Bedingung eine Angabe gilt (zum Beispiel «Region explizit wählen» oder «Websuche ausschalten»).

## Wie der Markt aufgebaut ist

KI-Angebote lassen sich in sechs Schichten einteilen. Für den Datenschutz zählt jede Schicht einzeln: Eine Schweizer Oberfläche über einem US-Modell schützt die Daten nicht besser als das US-Modell selbst.

| Schicht | Was es ist | Beispiele |
| --- | --- | --- |
| **Modelle** | Das eigentliche «Gehirn»: offen (Open-Weight) oder geschlossen | [Apertus](tool:ch-apertus-model) (offen, CH), Mistral, Qwen, GPT, Claude, Gemini |
| **Rechenleistung** | GPU-Server, um Modelle selbst zu betreiben | [cloudscale](tool:ch-cloudscale-gpu), [Nine](tool:ch-nine-gpu), [Firestorm](tool:ch-firestorm-gpu) |
| **Modelle per API** | Modelle zum Einbauen in eigene Software | [Infomaniak](tool:ch-infomaniak-ai-services), [Mistral](tool:eu-mistral-api), [Azure OpenAI](tool:us-azure-openai) |
| **Bausteine** | Modell-Router, Vektordatenbanken, Such-Bausteine | [Keera](tool:ch-keera), [Qdrant](tool:eu-qdrant), [Cortecs](tool:eu-cortecs) |
| **Plattformen & Assistenten** | Chat und Wissensdatenbank für das ganze Team | [Euria](tool:ch-infomaniak-euria), [Langdock](tool:eu-langdock), [ChatGPT Business](tool:us-openai-chatgpt-business) |
| **Spezialwerkzeuge & Branchen** | Übersetzung, Meetings, Dokumente, Recht, Finanz | [DeepL](tool:eu-deepl-pro), [Supertext](tool:ch-supertext), [DeepJudge](tool:ch-deepjudge) |

Offene Modelle können von jedem Anbieter betrieben werden, auch in der Schweiz oder auf eigenen Servern. Geschlossene Spitzenmodelle (GPT, Claude, Gemini) gibt es dagegen nur über den Hersteller oder dessen grosse Cloud-Partner.

## Schweiz: echte Schweizer Datenhaltung mit offenen Modellen

Der Schweizer Markt bietet 2026 Verarbeitung ausschliesslich in der Schweiz, aber nur mit offenen Modellen. Wer GPT, Claude oder Gemini braucht, landet in den EU-Zonen der US-Cloud-Anbieter.

### Modelle per API aus Schweizer Rechenzentren

| Anbieter | Rechenzentrum | Modelle (Auswahl) | Besonderheit |
| --- | --- | --- | --- |
| [Infomaniak AI Services](tool:ch-infomaniak-ai-services) | eigenes RZ Genf | Qwen, Kimi, Mistral Small, Apertus | Anfragen werden nicht gespeichert |
| [Swisscom Swiss AI Platform](tool:ch-swisscom-swiss-ai-platform) | Swisscom-RZ | Apertus u.a. | auf Grossunternehmen ausgerichtet |
| [PHOENIQS AI](tool:ch-phoeniqs-kvant-ai) (früher kvant AI) | Basel, Zürich | GLM, DeepSeek, Qwen, Llama, Apertus | Technik hinter Sunrise und Safe Swiss Cloud |
| [stepping stone](tool:ch-steppingstone-models) | eigene RZ | DeepSeek, gpt-oss, OCR-Modelle | Partner von Keera |
| [Safe Swiss Cloud](tool:ch-safeswisscloud-pai-api) | CH | über 25 offene Modelle | AVV öffentlich |
| [MTF Private Cloud AI](tool:ch-mtf-private-cloud-ai) | MTF-RZ | über 15 offene Modelle | von VISCHER bewertet |
| [Exoscale](tool:ch-exoscale-dedicated-inference) | Zone Genf wählbar | beliebige Hugging-Face-Modelle | eigene, dedizierte Instanz |

**Preisbeispiel Apertus 70B** (CHF pro Million Tokens, Eingabe/Ausgabe): PHOENIQS 0.62/2.22, Infomaniak 0.70/2.50, Safe Swiss Cloud 0.71/2.55. Die Preise der Schweizer Hoster liegen damit nahe beieinander. Das günstige Angebot des Rechenzentrums [CSCS](tool:ch-cscs-apertus) ist bei Keera nicht mehr gelistet.

### Assistenten und Plattformen für Betriebe

- **Firmen-Chat mit Schweizer Datenhaltung:** [Euria](tool:ch-infomaniak-euria) von Infomaniak (gratis), [Swiss AI Assistant](tool:ch-swisscom-swiss-ai-assistant) von Swisscom (Pauschalpreis), [Sunrise Business AI Assistant](tool:ch-sunrise-business-ai-assistant) (neu seit September 2026, ab CHF 7.90 pro Person und Monat), [SwissGPT](tool:ch-alpineai-swissgpt) von AlpineAI, [Nectos](tool:ch-nectos) sowie PAI Chat, MATE Business und EagleGPT.
- **Neu im Verzeichnis (Dezember 2026):** [PeakPrivacy](tool:ch-freihandlabor-peakprivacy), [evoya AI](tool:ch-evoya-ai), [aibox](tool:ch-ainow-aibox), [yeos](tool:ch-cellconsult-yeos), [Deeplink](tool:ch-deeplink), [DigLM](tool:ch-dnsolution-diglm) und [ALUMIS](tool:ch-puzzle-alumis). Bei mehreren sind auch US-Modelle wählbar. Dann gilt die Schweizer Datenhaltung nur, wenn Sie diese sperren und den Datenort im Vertrag festhalten.
- **Mit Vorsicht «Swiss hosted»:** Beim [Swiss AI Desk](tool:ch-kuble-swiss-ai-desk) von Kuble läuft die Plattform in der Schweiz, wählbar sind aber auch ChatGPT, Claude und Gemini. Damit gehen die Anfragen an US-Anbieter.
- **Router und Baukästen:** [Keera](tool:ch-keera) (Bern) bündelt mehrere Schweizer Hoster. Modelle im Ausland bleiben gesperrt, bis Sie sie freigeben. Der [Swiss AI Hub](tool:ch-bbv-swiss-ai-hub) ist ein Open-Source-Baukasten, [Pilae](tool:ch-pilae) betreibt Open-Source-Werkzeuge als Dienstleistung.
- **KI-Server vor Ort:** [onprem.ai](tool:ch-onprem-ai) liefert Hardware und Software für das eigene Haus.
- **Recht:** [Swisslex ONE](tool:ch-swisslex-one) betreibt offene Modelle auf eigenen Servern in der Schweiz und bindet sich im Vertrag als Hilfsperson an das Berufsgeheimnis. [CASUS](tool:ch-casus), [DeepJudge](tool:ch-deepjudge) und [Omnilex](tool:ch-omnilex) nutzen dagegen US-Clouds.
- **Gesundheit:** Für Diktat und Berichte gibt es [Haidy](tool:ch-44ai-haidy), [PlaynVoice](tool:ch-playn-playnvoice), [DOCumenter](tool:ch-documenter), [Voicepoint Xenon](tool:ch-voicepoint-xenon) und [Swiss HealthAssist](tool:ch-hin-swiss-healthassist) von HIN. Alle nennen die Schweiz als Datenort. Die Bindung an das Berufsgeheimnis sollten Sie sich schriftlich geben lassen.
- **Protokolle und Telefon:** [Swiss Transcript](tool:ch-swissmachina-swiss-transcript) und [Meeting Agent](tool:ch-arcon-meeting-agent) schreiben Sitzungen mit, [botts.ai](tool:ch-botts-ai) beantwortet Kundenfragen.
- **Weitere Branchen:** [Unique AI](tool:ch-unique-ai) für Banken (Azure Region Schweiz), [CMI KI+](tool:ch-cmi-ki-plus) für Verwaltungen, [TreuFlow](tool:ch-connectai-treuflow) für Treuhandbüros (KI läuft in der EU), [Supertext](tool:ch-supertext) für Übersetzungen (auch Schweizerdeutsch), [Parashift](tool:ch-parashift) und [Acodis](tool:ch-acodis) zum Auslesen von Dokumenten.

### Apertus: das Schweizer Modell

[Apertus](tool:ch-apertus-model) ist ein offenes Sprachmodell von ETH, EPFL und CSCS. Mehrere Schweizer Hoster bieten es an. Laut [SRF](https://www.srf.ch/news/schweizer-ki-sprachmodell-warum-hinkt-apertus-der-kommerziellen-konkurrenz-hinterher) liegt es leistungsmässig noch hinter der kommerziellen Konkurrenz und wird bisher erst vereinzelt produktiv genutzt. Die deutlich grössere Version 2.0 ist für das erste Quartal 2027 geplant ([swissinfo](https://www.swissinfo.ch/eng/swiss-ai/one-year-on-has-swiss-ai-model-apertus-lived-up-to-the-hype/91984276)).

**Achtung:** «Apertus» heisst nicht automatisch «in der Schweiz verarbeitet». Über die [Public-AI-Schnittstelle](tool:ch-publicai-apertus) läuft das Modell bei einer US-Organisation, ohne Auftragsbearbeitungsvertrag.

### Weitere Beobachtungen

- **Proton** nennt für seinen KI-Assistenten [Lumo](tool:ch-proton-lumo) heute Server in der Schweiz und in der EU. Eine Beschränkung auf die Schweiz ist nicht dokumentiert. Neu sind [Lumo Code und die Lumo API](tool:ch-proton-lumo-code) für Entwickler.
- **Eigentümer wechseln:** Nexus übernimmt die Mehrheit an Voicepoint (Dezember 2026). CMI hat im September die Lösung Gemeinde-KI übernommen.
- **Gratis heisst oft Training:** Auch bei Schweizer Anbietern gilt das Kleingedruckte. [Supertext](tool:ch-supertext) nutzt Texte aus der Gratisversion für das Training, Texte aus bezahlten Abos nicht.
- **Regulierung:** Die Schweiz hat kein eigenes KI-Gesetz. Es gelten das Datenschutzgesetz (DSG), das Berufs- und das Bankgeheimnis und Branchenregeln wie jene der FINMA. Die Vernehmlassung zu einem Schweizer KI-Gesetz ist laut Bundesrat für Frühling 2027 geplant ([Bundesamt für Justiz](https://www.bj.admin.ch/de/kuenstliche-intelligenz)).

## Europa: grosse Auswahl, aber den Datenpfad prüfen

Europa hat eine breite Auswahl an Anbietern, die KI-Modelle in eigenen Rechenzentren betreiben. Viele Chat-Plattformen aus dem deutschsprachigen Raum leiten die bekannten Spitzenmodelle aber weiterhin über US-Konzerne. «Hosting in Deutschland» meint dann nur den Speicherort.

### Europäische KI-Modelle per API

| Anbieter | Land | Verarbeitung | Speicherung der Anfragen |
| --- | --- | --- | --- |
| [Mistral](tool:eu-mistral-api) | FR | EU nur mit der Adresse api.eu.mistral.ai | 30 Tage, auf Antrag keine |
| [Scaleway](tool:eu-scaleway-genapi) | FR | Paris | grundsätzlich keine |
| [OVHcloud](tool:eu-ovh-ai-endpoints) | FR | Frankreich | keine |
| [IONOS](tool:eu-ionos-model-hub) | DE | Deutschland | nur für die Leistung |
| [STACKIT](tool:eu-stackit-model-serving) | DE | Deutschland | noch offen |
| [T-Systems](tool:eu-tsystems-aifs) | DE | Deutschland bzw. EU-Cloud | je nach Modell |
| [Nebius](tool:eu-nebius-token-factory) | NL | öffentliche Endpunkte «global», EU nur dediziert | im Konto abschaltbar |
| [Berget AI](tool:eu-berget-ai), [evroc](tool:eu-evroc) | SE | Schweden/EU | keine |
| [Regolo](tool:eu-regolo) | IT | Italien | keine |
| [Hetzner](tool:eu-hetzner-inference) (neu) | DE | EU | keine |
| [TNG TrustedTokens](tool:eu-tng-trustedtokens) (neu) | DE | Raum München | keine |

Für Entwickler gibt es Router mit EU-Beschränkung, zum Beispiel [Cortecs](tool:eu-cortecs) (Sovereign-Modus aktiv einschalten), [EUrouter](tool:eu-eurouter), [Requesty EU](tool:eu-requesty-eu) (Protokollierung zuerst abschalten) und [Opper](tool:eu-opper).

### Chat-Plattformen aus dem deutschsprachigen Raum

Laut einem Vergleich von [WZ-IT](https://wz-it.com/blog/ki-plattformen-vergleich/) haben die meisten dieser Plattformen Microsoft, Google, AWS oder OpenAI als Dienstleister im Hintergrund, zwar über deren EU-Gesellschaften, aber mit US-Konzern. Ohne US-Konzern kommen meist nur die Mistral-Modelle aus. Ausnahmen mit offenen Modellen in deutschen Rechenzentren sind [Alan](tool:eu-alan) (im Standardmodus), [plusKI](tool:eu-pluski), [WZ-IT](tool:eu-wzit) und [Adacor](tool:eu-adacor-kiworkplace). Die meisten dieser Zusätze regeln nur deutsches Recht. Eine Vereinbarung nach Schweizer Recht (Art. 321 StGB) bieten [Logicc](tool:eu-logicc) und [basebox](tool:eu-basebox) an.

| Plattform | Zusatz für Berufsgeheimnis (§203 DE) | Einstiegspreis netto |
| --- | --- | --- |
| [Langdock](tool:eu-langdock) | auf Anfrage | EUR 29 pro Person |
| [Logicc](tool:eu-logicc) | ab Plan «Secure+» | EUR 49.90 pro Person |
| [meinGPT](tool:eu-meingpt) | separate Vereinbarung | EUR 29 pro Person |
| [nele.ai](tool:eu-neleai) | im AVV enthalten, nicht für alle Modelle | nach Verbrauch |
| [DeutschlandGPT](tool:eu-deutschlandgpt) | im Business-Plan | EUR 24 pro Person |
| [CompanyGPT](tool:eu-companygpt) | über Microsoft-Zusatz | EUR 14'990 einmalig plus 399 pro Monat |
| [Alan](tool:eu-alan) | nicht erwähnt | EUR 25 pro Person, mind. 100 |

Beide Vergleichsquellen ([WZ-IT](https://wz-it.com/blog/ki-plattformen-vergleich/), [innFactory](https://innfactory.ai/de/leistungen/companygpt/ki-plattformen-vergleich-2026/)) stammen von Firmen, die selbst solche Plattformen anbieten.

### Was sich 2026 verändert hat

- **Cohere und Aleph Alpha fusionieren.** Der Vertrag ist seit September 2026 unterzeichnet, die Genehmigungen stehen noch aus. Ein Aushängeschild der deutschen KI-Souveränität tritt damit künftig als «Cohere» auf, ein kanadisches Unternehmen ([Cohere](https://cohere.com/blog/cohere-and-aleph-alpha-sign-agreement)).
- **Microsoft 365 Copilot und Claude.** Seit dem 9. Dezember 2026 laufen Opus 5.5 und Sonnet 5.5 in Copilot in der EU Data Boundary, andere Claude-Modelle nicht. Claude ist seither meist eingeschaltet. Die Administration kann «Models hosted within the EU» wählen oder Claude mit «No users» abschalten ([Microsoft](https://learn.microsoft.com/en-us/microsoft-365/copilot/connect-to-ai-subprocessor)).
- **ChatGPT Business mit Speicherregion.** Neue Business-Arbeitsbereiche können eine Speicherregion wählen. Die Verarbeitung bleibt aber global, und eine Kopie der Eingaben liegt für die Missbrauchskontrolle in den USA. Europa als Daten- und Verarbeitungsort gibt es weiterhin nur bei [ChatGPT Enterprise](tool:us-openai-chatgpt-enterprise) ([OpenAI](https://help.openai.com/en/articles/20001418-where-your-chatgpt-business-content-is-stored)).
- **Neue europäische Alternativen im Verzeichnis:** [jamie](tool:eu-jamie) für Meeting-Notizen ohne Bot (Daten im EWR und in der Schweiz) und der [Nextcloud Assistant](tool:eu-nextcloud-assistant) für KI auf eigenen Servern.
- **DeepL arbeitet mit AWS.** Seit Mai/Juni 2026 ist Amazon Web Services Dienstleister von [DeepL](tool:eu-deepl-pro). Eine reine EU-Verarbeitung gibt es nur noch mit dem Zusatz «Data Residency» oder mit «DeepL for Sovereign Markets» ([heise](https://heise.de/-11297583)). Eine Schweizer Alternative ist [Supertext](tool:ch-supertext).
- **AWS European Sovereign Cloud:** Seit Januar 2026 in Brandenburg verfügbar, inklusive [KI-Modellen über Bedrock](tool:eu-aws-esc-bedrock) ([AWS](https://aws.amazon.com/blogs/aws/opening-the-aws-european-sovereign-cloud)).
- **Mistral** hat seinen Assistenten Le Chat in [Vibe](tool:eu-mistral-vibe) umbenannt und betreibt eigene Rechenzentren bei Paris. Im Team-Abo ist das Training mit Ihren Daten ab Werk eingeschaltet, also zuerst abschalten.
- **Sicherheitsvorfälle bei KI-Anbietern:** [Fireworks AI](tool:us-fireworks) meldete im Herbst 2026 zwei Einbrüche, davon war auch [Notion](tool:us-notion-ai) betroffen. Bei [basebox](tool:eu-basebox) gab es im Dezember einen kleineren Vorfall. Fragen Sie nach, welche Dienstleister Ihr Tool im Hintergrund nutzt.
- **EU AI Act:** Die Hinweispflichten gelten seit dem 2. August 2026. Die Pflichten für Hochrisiko-KI folgen ab dem 2. Dezember 2027. Das betrifft auch Schweizer Firmen mit Kunden in der EU.

## US-Anbieter: Was in der Schweiz und in Europa möglich ist

Die bekannten US-Modelle lassen sich 2026 mit Verarbeitung in Europa nutzen, aber kaum je nur in der Schweiz. Jede Plattform hat ihre eigenen Ausnahmen.

| Produkt | Nur Schweiz? | Nur Europa? | Wichtigste Falle |
| --- | --- | --- | --- |
| [Azure OpenAI](tool:us-azure-openai) | nur ältere Modelle (bis GPT-5.1) | Ja, EU-Datenzone inkl. CH | Websuche über Bing ist nicht vom Datenschutzvertrag gedeckt |
| [Microsoft 365 Copilot](tool:us-ms-m365-copilot) | nur Speicherung, wenn «Data Location» aktiv ist | bedingt (EU Data Boundary) | Flex Routing kann Anfragen in die USA schicken; Websuche läuft ausserhalb |
| [OpenAI API](tool:us-openai-api) | Nein | Ja, mit Projekt-Region Europa | ohne Freigabe 30 Tage Speicherung zur Missbrauchskontrolle |
| [ChatGPT Enterprise](tool:us-openai-chatgpt-enterprise) | Nein | Ja, seit Januar 2026 | nur für neu eingerichtete Workspaces |
| [Claude (direkt)](tool:us-anthropic-claude-team-ent) | Nein | Nein | Anthropic kennt nur «USA» und «global» |
| [Claude über AWS Bedrock](tool:us-bedrock-claude) | Nein, in Zürich läuft kein Sprachmodell mehr | Ja, mit EU-Profil | die neusten Modelle gibt es nur «global» |
| [Claude in Microsoft Foundry](tool:us-azure-foundry-claude) | Nein | Nein | keine EU-Datenzone |
| [Gemini über Google Cloud](tool:us-google-agent-platform) | Nein, in Zürich nur Such-Bausteine | Ja, EU-Multiregion | Standard ist der globale Endpunkt |
| [Gemini API in AI Studio](tool:us-google-ai-studio) | Nein | Nein | keine Vertraulichkeitszusage |
| [GitHub Copilot](tool:us-github-copilot) | Nein | Ja, seit April 2026 (inkl. CH) | nur mit GitHub Enterprise Cloud auf GHE.com und eingeschalteter Richtlinie |
| [Zoom AI Companion](tool:us-zoom-ai-companion) | Nein | Ja, mit «nur Zoom-Modelle» | Standard in Europa nutzt Claude über AWS |

**Drei Muster, die sich durchziehen:**

1. **Weg von Länderregionen.** Neue Modelle erscheinen zuerst «global», dann in Datenzonen wie «EU» und zuletzt, wenn überhaupt, in einzelnen Ländern. Wer nur Schweizer Verarbeitung akzeptiert, bekommt die neuesten Modelle erst spät oder gar nicht.
2. **Missbrauchskontrolle.** Viele Anbieter speichern Anfragen eine Zeit lang und lassen sie im Verdachtsfall von Mitarbeitenden ansehen. Für Berufsgeheimnisse ist das das zentrale Problem. Bei Azure kann man das bisher nur als direkt betreuter Kunde abschalten ([VISCHER](https://www.vischer.com/de/insights/teil-31-ki-tools-wie-es-um-den-schutz-der-daten-steht-2026)). Laut [Red Ink](https://redink.ai/setup-and-support/providers/api-providers/) (Dezember 2026) gewährt auch Google die Abschaltung nur noch Grosskunden.
3. **US CLOUD Act.** Alle US-Konzerne unterstehen ihm, auch mit Rechenzentrum in Europa. Zusicherungen wie die AWS European Sovereign Cloud mindern das Risiko, beseitigen es aber nicht. VISCHER hält die Debatte für teilweise überzeichnet und empfiehlt eine Abwägung im Einzelfall.

**Konsumentenprodukte** wie ChatGPT Free/Plus, Claude Free/Pro, Microsoft Copilot für Privatkunden und die Gemini-Apps sind für Firmendaten durchwegs ungeeignet.

## Spezialwerkzeuge: Meetings, Programmieren, Bilder

Neben Chat-Assistenten verbreiten sich in Betrieben vor allem drei Arten von KI-Werkzeugen, oft ohne dass die IT davon weiss:

- **Meeting-Assistenten** nehmen Besprechungen auf, schreiben mit und fassen zusammen. [Fireflies](tool:us-fireflies) verarbeitet alles in den USA und tritt Meetings selbständig bei, auch bei Kunden. [tl;dv](tool:eu-tldv) speichert in der EU, die Zusammenfassung kann aber über US-Modelle laufen. [Zoom AI Companion](tool:us-zoom-ai-companion) lässt sich auf Europa beschränken. In allen Fällen gilt: Teilnehmende vorher informieren und um Einwilligung bitten.
- **Programmier-Assistenten** wie [GitHub Copilot](tool:us-github-copilot) sehen den ganzen Code, oft samt Zugangsdaten und Kundendaten aus Testsystemen. Nur Business- und Enterprise-Lizenzen schliessen das Training mit Ihren Daten aus.
- **Team-Software mit eingebauter KI:** [Notion](tool:us-notion-ai), [Atlassian Rovo](tool:us-atlassian-rovo) und [Slack](tool:us-slack-ai) bringen die KI gleich mit. Atlassian und Slack können Daten in Zürich speichern. Für die KI-Verarbeitung gilt das nicht.
- **Bild- und Sprachgeneratoren:** [FLUX von Black Forest Labs](tool:eu-bfl-flux) ist eine europäische Alternative für Bilder (EU-Endpunkt verwenden). [ElevenLabs](tool:us-elevenlabs) bietet eine EU-Datenhaltung für Sprache nur im Enterprise-Vertrag an. In den kleineren Plänen ist das Training mit Ihren Inhalten voreingestellt. Stimmen und Fotos echter Personen nur mit deren Einwilligung verwenden.

## Rechtliche Einordnung: die VISCHER-Tabelle

Die Zürcher Kanzlei VISCHER (David Rosenthal) veröffentlicht regelmässig eine Übersicht «Gängige KI-Tools: Wie steht es um den Schutz der Daten?» ([PDF, Stand 8.7.2026](https://rosenthal.ch/downloads/VISCHER_ki-tools-07-26.pdf); [Blogbeitrag](https://www.vischer.com/de/insights/teil-31-ki-tools-wie-es-um-den-schutz-der-daten-steht-2026)). Sie bewertet die Verträge der Anbieter für Schweizer Kunden, nicht aber den Datenstandort. Wo VISCHER ein Tool bewertet hat, übernimmt das Verzeichnis diese Einschätzung und kennzeichnet es mit «VISCHER-geprüft».

### Die Kernaussagen (sinngemäss)

- **Konsumentenangebote** aller Anbieter sind für Unternehmen nicht geeignet.
- **OpenAI und Anthropic:** Die Geschäftsangebote sind grundsätzlich nutzbar, die Verträge schliessen aber besonders schützenswerte Personendaten (z.B. Gesundheitsdaten) aus. Für Berufs- und Amtsgeheimnisse kommen beide direkt nicht in Frage. Für sensible Fälle empfiehlt VISCHER, die Modelle über die grossen Cloud-Anbieter zu nutzen.
- **Microsoft:** Copilot und Azure OpenAI sind mit Zusatzvereinbarungen auch für Berufsgeheimnisse nutzbar, allerdings nur ohne Bing-Websuche, ohne Claude-Modelle und (bei Azure) mit abgeschalteter Missbrauchskontrolle.
- **Google:** Geeignet sind nur Angebote unter dem Google-Cloud-Vertrag, «Gemini Enterprise: Business Edition» trotz des Namens nicht. Googles «Web Grounding for Enterprise» ist laut VISCHER die einzige Websuche am Markt, die auch für Berufsgeheimnisse taugt.
- **DeepL Pro:** nutzbar für Personendaten, für Berufsgeheimnisse nur mit verhandeltem Zusatz.
- **Schweizer Anbieter:** [MTF](tool:ch-mtf-private-cloud-ai) und [AlpineAI](tool:ch-alpineai-swissgpt) sind mit passendem Zusatz auch für Berufsgeheimnisse möglich. VISCHER stellt dafür eine [Musterklausel](https://www.rosenthal.ch/downloads/VISCHER_Musterklausel_Berufsgeheimnis_KI.docx) bereit.

**Banken und Vermögensverwalter:** VISCHER bewertet das Berufsgeheimnis nach Art. 321 StGB, nicht das Bankgeheimnis (Art. 47 BankG, Art. 69 FINIG). Laut [Cloud-Leitfaden der Bankiervereinigung](https://www.swissbanking.ch/de/themen/digitalisierung-innovation-cyber-security/cloud-computing) (November 2025) dürfen Cloud-Anbieter als Beauftragte mithelfen, wenn Vertrag und technische Massnahmen ihren Zugriff eng begrenzen. Für das Bankgeheimnis ist die Ampel im Verzeichnis darum ein Anhaltspunkt. Massgeblich sind die Freigabe durch das Institut und die Regeln der FINMA zur Auslagerung.

### Was das Verzeichnis ergänzt

| Thema | VISCHER-Tabelle | Verzeichnis |
| --- | --- | --- |
| Verträge und rechtliche Eignung | ausführlich, rund 30 Dienste von 7 Anbietern | übernommen, wo vorhanden |
| Speicherort und Verarbeitungsort | nicht bewertet | bei jedem Tool |
| US CLOUD Act | im Text erwähnt | eigenes Merkmal und Filter |
| Europäische und Schweizer Hoster | nur MTF und AlpineAI | {{ anzahl_schweiz }} Schweizer und {{ anzahl_europa }} europäische Einträge |
| Bausteine, Spezialwerkzeuge, Preise | nicht im Fokus | soweit öffentlich |

VISCHER bietet mit [Red Ink](tool:ch-redink) selbst ein Produkt an. Das schmälert die Qualität der Analyse nicht, sollte aber transparent sein.

## So gehen Sie vor

1. **Daten einordnen.** Geht es um allgemeine Informationen, um Personendaten oder um ein Berufs- oder Bankgeheimnis? Davon hängt alles Weitere ab. Der [Berater](seite:berater) führt Sie in drei Fragen dorthin.
2. **Datenort festlegen.** Für die meisten Betriebe genügt Europa inklusive Schweiz. Nur Schweiz schränkt die Auswahl auf offene Modelle ein.
3. **Geschäftsversion wählen und Vertrag abschliessen.** Ohne Auftragsverarbeitungsvertrag (AVV) keine Personendaten. Den AVV muss man oft aktiv abschliessen.
4. **Richtig einstellen.** Region wählen, Websuche bei sensiblen Daten ausschalten und Training mit Ihren Daten ausschliessen.
5. **Beim Anbieter nachfragen**, wenn im Verzeichnis «noch offen» steht. Bewährte Fragen:
   - Wo werden die Daten gespeichert, und wo rechnet das Modell? Gilt das auch für Backups und Support?
   - Welche Dienstleister (Sub-Prozessoren) sind beteiligt, und wie werden Sie über Änderungen informiert?
   - Werden Eingaben gespeichert oder von Mitarbeitenden eingesehen (Missbrauchskontrolle)? Lässt sich das abschalten?
   - Über welchen Anbieter läuft die Websuche, und gilt dafür der Datenschutzvertrag?
   - Gibt es einen Zusatz zum Berufs- oder Bankgeheimnis, zum Beispiel nach der VISCHER-Musterklausel?
6. **Regelmässig prüfen.** Anbieter ändern Regionen und Dienstleister laufend. Das Verzeichnis prüft jeden Eintrag spätestens alle 45 Tage.

## Was wir beobachten

- **Microsoft 365:** Seit dem **14. Dezember 2026** speichert Microsoft Copilot-Daten nur dann in der Schweiz, wenn die Einstellung «Data Location» eingeschaltet ist. Prüfen Sie das und schalten Sie «Flex Routing» aus. Eine Verarbeitung nur in der Schweiz ist nicht bestätigt.
- **Cloud-Wechsel:** Die EU hat AWS und Microsoft Azure am 8. Dezember 2026 als «Torwächter» eingestuft ([EU-Kommission](https://digital-strategy.ec.europa.eu/en/news/commission-designates-amazons-and-microsofts-cloud-services-under-digital-markets-act)). Das soll den Wechsel zu anderen Anbietern erleichtern.
- **Anthropic** hat Rechenzentren in Europa in Aussicht gestellt. Bis zum {{ stand }} ist das öffentlich nicht bestätigt.
- **Apertus 2.0** ist für das erste Quartal 2027 geplant.
- **Websuche bei Schweizer Assistenten:** Bei Sunrise ist noch offen, über welchen Dienst die Websuche läuft. AlpineAI nutzt Brave aus den USA, nach Freigabe durch die Administration.
- **Berufsgeheimnis bei Schweizer Hostern:** Ob die Anbieter einen Zusatz nach der VISCHER-Musterklausel unterzeichnen, ist bei den meisten noch offen. AlpineAI hat im November 2026 eine öffentliche Zusatzvereinbarung vorgelegt. Die Antwort auf diese Frage hätte für Kanzleien, Arztpraxen, Treuhänder und Vermögensverwalter den grössten Nutzen.

## Methodik und Grenzen

- **Quellen:** Öffentlich zugängliche Verträge, Anbieterdokumentation, Fachvergleiche und die VISCHER-Tabelle. Bei Widersprüchen gilt: Vertrag vor Anbieterdokumentation vor Fachvergleich vor Presse. Jeder Steckbrief nennt seine Quellen und das Prüfdatum.
- **Ampeln:** Jedes Tool hat eine Ampel für Personendaten und eine für das Berufsgeheimnis. Wo VISCHER bewertet hat, folgen wir dieser Bewertung, sonst ist es eine eigene Einordnung. Wie wir bewerten, steht in den [Grundlagen](seite:grundlagen).
- **Offene Angaben:** {{ anzahl_pruefpunkte }} Angaben sind öffentlich nicht belegt und im Verzeichnis als «noch offen» markiert. Sie sollten vor einem Einsatz beim Anbieter bestätigt werden.
- **Interessenlagen:** Mehrere Vergleichsquellen stammen von Anbietern, die selbst im Markt sind (z.B. innFactory, WZ-IT, Prem AI). Das ist bei den betroffenen Einträgen vermerkt.
- **Keine Rechtsberatung:** Verträge und Einstellungen ändern sich laufend. Massgeblich ist der Vertrag am Tag der Unterzeichnung.

## Quellen (Auswahl)

- **Recht:** VISCHER-Tabelle ([PDF, 8.7.2026](https://rosenthal.ch/downloads/VISCHER_ki-tools-07-26.pdf)) und [Blogbeitrag Teil 31](https://www.vischer.com/de/insights/teil-31-ki-tools-wie-es-um-den-schutz-der-daten-steht-2026), [Bundesamt für Justiz zu KI](https://www.bj.admin.ch/de/kuenstliche-intelligenz)
- **Vergleiche Europa:** [EVY EU-Residency-Vergleich](https://evy.so/compare/eu-ai-data-residency/), [LLM Radar Datensatz](https://huggingface.co/datasets/llmradar/eu-llm-providers), [WZ-IT Plattformvergleich](https://wz-it.com/blog/ki-plattformen-vergleich/), [innFactory Plattformvergleich](https://innfactory.ai/de/leistungen/companygpt/ki-plattformen-vergleich-2026/)
- **Schweiz:** [Keera Modellkatalog mit CHF-Preisen](https://keera.ch/en/models), [Infomaniak AI Services](https://www.infomaniak.com/en/hosting/ai-services), [Swisscom Swiss AI Assistant](https://www.swisscom.ch/de/about/news/2026/02/18-swiss-ai-assistant.html), [Sunrise Sovereign Swiss AI](https://www.sunrise.ch/business/en/technology-innovation/sovereign-swiss-ai), [SRF zu Apertus](https://www.srf.ch/news/schweizer-ki-sprachmodell-warum-hinkt-apertus-der-kommerziellen-konkurrenz-hinterher), [swissinfo zu Apertus](https://www.swissinfo.ch/eng/swiss-ai/one-year-on-has-swiss-ai-model-apertus-lived-up-to-the-hype/91984276)
- **US-Cloud-Anbieter:** [AWS Bedrock Regionen](https://docs.aws.amazon.com/bedrock/latest/userguide/models-region-compatibility.html), [Azure Region Schweiz](https://learn.microsoft.com/en-us/answers/questions/5898946/clarification-needed-future-replacement-for-gpt-4o), [Google Cloud Standorte](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/general/locations), [OpenAI Datenresidenz](https://help.openai.com/en/articles/9903489), [Microsoft 365 Copilot Datenresidenz](https://learn.microsoft.com/en-us/microsoft-365/enterprise/m365-dr-workload-copilot), [GitHub Copilot Datenresidenz](https://github.blog/changelog/2026-04-13-copilot-data-residency-in-us-eu-and-fedramp-compliance-now-available), [Zoom AI Companion Datenresidenz](https://www.zoom.com/en/blog/ai-companion-data-residency-options/)
- **Marktbewegungen:** [Cohere/Aleph Alpha](https://futurumgroup.com/insights/cohere-acquires-aleph-alpha-a-deal-born-of-sovereignty-necessity/), [DeepL und AWS](https://heise.de/-11297583), [AWS European Sovereign Cloud](https://aws.amazon.com/blogs/aws/opening-the-aws-european-sovereign-cloud)

Alle weiteren Quellen sind in den einzelnen Steckbriefen verlinkt.
