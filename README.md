# Steckbrief: Google-Bewertungen-Widget für hochzeitsfahrten-bonn.de

Eigenes Bewertungs-Widget als Ersatz für Elfsight und „Free Reviews Widget“.
Ohne Fremdwerbung, ohne Aufruf-Limit, Daten liegen in diesem Repository.

## Auf einen Blick

| | |
|---|---|
| **Live-Adresse (groß)** | https://maverick130491.github.io/Hochzeitsfahrtenbewertungen/ |
| **Live-Adresse (klein)** | https://maverick130491.github.io/Hochzeitsfahrtenbewertungen/badge.html |
| **Hosting** | GitHub Pages, Branch `main`, Ordner `/ (root)` |
| **Eingebunden in** | IONOS-Baukasten, je ein Element „HTML“ mit iframe |
| **Automatisch** | Gesamtnote und Anzahl, täglich ca. 05:17 / 06:17 Uhr |
| **Von Hand** | Bewertungstexte in `reviews.json` |
| **Place ID** | `ChIJ5yhWbtnmvkcRRFwWo28an-s` (öffentlich, nicht geheim) |
| **Eingerichtet** | Dezember 2026 |

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Großes Widget: Gesamtbewertung, Bewertungen zum Blättern, Link zu Google |
| `badge.html` | Kleines Abzeichen: G-Logo, Note, Anzahl |
| `reviews.json` | **Die einzige Datei, die gepflegt wird**: Note, Anzahl, Bewertungstexte |
| `scripts/update-rating.mjs` | Holt Note und Anzahl von Google, ändert nur `rating` und `total` |
| `.github/workflows/update-rating.yml` | Startet das Skript täglich, speichert Änderungen, hält sich selbst aktiv |
| `ionos-einbau.html` | Code für das große Widget in IONOS |
| `ionos-einbau-klein.html` | Code für das kleine Abzeichen in IONOS |

## So funktioniert es

1. Die GitHub Action fragt täglich die **Google Places API (New)** nach Note und Anzahl.
2. Ändert sich etwas, schreibt sie `reviews.json` neu und committet als `github-actions[bot]`.
3. GitHub Pages veröffentlicht die Seite neu, nach etwa 1–10 Minuten ist die Änderung live.
4. Beide Widgets lesen beim Laden `reviews.json`.

## Einstellungen

**Google Cloud**
- Projekt: `HochzeitsfahrtenBewertungen`
- API: **Places API (New)**, nicht die alte „Places API“
- API-Schlüssel: beschränkt auf „Places API (New)“, ohne Website- oder IP-Beschränkung (die Action läuft auf wechselnden GitHub-Servern)
- Abrechnung: „Pay as you go“, **kein** Abo (Starter/Essentials/Pro)
- Budget: 1 €, nur Benachrichtigung bei 50 % und 100 %
- Erwartete Nutzung: ~31 Abrufe pro Monat, im Gratiskontingent

**GitHub (Settings → Secrets and variables → Actions)**
- Secret `GOOGLE_PLACES_API_KEY`: der API-Schlüssel. Er steht **nur** hier, nie in einer Datei, denn das Repository ist öffentlich.
- `PLACE_ID`: als Secret angelegt. Zusätzlich steht sie als Ersatzwert im Workflow.
- Workflow permissions: „Read repository contents“ genügt, weil der Workflow seine Rechte selbst festlegt.

**IONOS**
- Großes Widget: Adresse mit `?titel=0`. Die Überschrift „Das sagen unsere Brautpaare über uns“ ist ein eigenes Textelement darüber (zählt so für Google).
- IONOS legt jedes HTML-Element in einen Rahmen mit fester Höhe. Ein Vergrößern von innen funktioniert dort nicht.
  - Höhe des großen Widgets: Handy ca. 540 px, PC ca. 660 px.
  - Höhe des kleinen Widgets: ca. 115 px.

## Pflege

**Neue Bewertung bei Google**
1. Auf GitHub `reviews.json` öffnen → Stift-Symbol.
2. Neuen Eintrag **ganz oben** in `reviews` einfügen, am besten eine vorhandene Zeile kopieren:
   `{ "name": "Vorname N.", "stars": 5, "date": "JJJJ-MM", "text": "…" },`
3. „Commit changes“. `rating` und `total` **nicht** anfassen, die pflegt die Action.

**Regeln für die Texte**
- Wörtlich übernehmen, auch mit Tippfehlern. Veränderte Bewertungen können als Irreführung gelten (UWG).
- Nachnamen abkürzen („Anja R.“).
- Fotos aus Bewertungen nur mit Zustimmung der Verfasser verwenden.
- Absätze im Text als `\n` schreiben.

**Optionen in `reviews.json`**
- `"showDate": false`: blendet „vor X Jahren“ aus.
- `"autoplayMs": 7000`: Zeit bis zum automatischen Weiterblättern, `0` = aus.

## Fehlerbehebung

| Problem | Ursache / Lösung |
|---|---|
| Widget zeigt „Bewertungen konnten nicht geladen werden“ | Tippfehler in `reviews.json` (meist ein fehlendes oder überzähliges Komma). Letzte Änderung prüfen. |
| Rotes Kreuz unter „Actions“ | Lauf anklicken, Log lesen. „Fehlt: …“ → Secret prüfen. „Google-API-Fehler 403/400“ → Schlüssel, Abrechnung oder API-Freischaltung in Google Cloud prüfen. |
| Workflow läuft nicht mehr | GitHub schaltet zeitgesteuerte Workflows nach 60 Tagen ohne Commit ab. Der Workflow aktiviert sich bei jedem Lauf selbst neu; ob das reicht, ist ungetestet. Notfalls: Actions → Workflow → „Enable workflow“. |
| Unten abgeschnitten | IONOS-Element im Editor höher ziehen. |
| Änderung nicht sichtbar | GitHub Pages speichert bis zu 10 Minuten zwischen. Im Inkognito-Tab prüfen. |

## Bekannte Grenzen

- Die Bewertungstexte werden **nicht** automatisch übernommen (Places API liefert max. 5 und erlaubt keine dauerhafte Speicherung).
- Daten fließen beim Laden an GitHub Pages (IP-Adresse). Das gehört in die Datenschutzerklärung.

## Offene Punkte (Stand Dezember 2026)

- [ ] Datenschutzerklärung: Elfsight entfernen, GitHub Pages ergänzen
- [ ] Elfsight und „Free Reviews Widget“ auf allen Unterseiten entfernt?
- [ ] Ersten automatischen Lauf („Scheduled“) unter Actions prüfen
- [ ] Februar 2027: Prüfen, ob der Workflow nach 60 Tagen noch aktiv ist
