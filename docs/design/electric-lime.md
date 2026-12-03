# Maschi – Electric Lime

Umsetzung und Prüfung am 3. Dezember 2026. Dieser Bericht beschreibt die aktuelle Palette. Die [Botanical-Atelier-Dokumentation](color-system.md) hält den früheren Entwurf und die lokale Pixelanalyse fest.

## Gestaltung

Warm Canvas zieht sich durch Navigation, Hero, redaktionelle Abschnitte und FAQ. Eine durchgehende Salbeifläche verbindet die beiden Galerieansichten. Die Anwendungsbeispiele greifen sie wieder auf. Deep Forest schließt die Produktseite ab und rahmt die Kontaktaktionen auf den Unterseiten. Electric Lime markiert den Sprung zur Produktvorschau und die beiden bestehenden E-Mail-Aktionen je Sprache. Der App-Store-Status bleibt Text, solange es dort keinen Download gibt.

Die Farbverteilung folgt dem 60–30–10-Richtwert mit einem bewusst kleineren Akzent. Unter den exakten Pixelwerten der drei Markenfarben und Deep Forest entfallen in der deutschen Desktop-Gesamtansicht rund 64 % auf Canvas, 25 % auf Salbei, 11 % auf Deep Forest und 0,1 % auf Lime. Mobil sind es rund 56 %, 36 %, 8 % und 0,4 %. Das ist eine Stichprobe zweier Renderings. Bildpixel mit zufällig identischem RGB-Wert können in die Stichprobe eingehen.

## Bildsprache und Schutz der Produktdarstellung

- Die beiden Hero-Dateien `stitch-studio.webp` und `stitch-studio-540.webp` zeigen gedämpftes Salbei um `#BCC0AA` neben warmen Woll- und Taupetönen. Das unveränderte Foto bildet den Materialkontrast zum hellen Textbereich.
- Beim transparenten `watch-graphite.webp` lagen die dominanten Hardwarecluster bei `#585C46`, `#454934` und `#343823` neben dem schwarzen Display. Die bestehende CSS-Umfärbung und Aufhellung wurden entfernt. Die Hardware erscheint in den Originalfarben.
- Die Referenzaufnahmen `counter-dual.png` und `counter-single.png` kombinieren Schwarz mit hellen Salbeitönen um `#B6D1C0` und `#DDEECF`. Die bestehende HTML-Rekonstruktion des App-Displays behält ihre Farben, Positionen und Animation.
- Das App-Icon besteht überwiegend aus warmem Weiß um `#F5F2EA` und dunklem Grün um `#151B14`. Die ungenutzten `wool-studio`-Varianten kombinieren Waldgrün um `#232E1F` mit Wollbeige. Sie bleiben Reserve.

Die acht Mediendateien stimmen bytegenau mit dem Ausgangsstand überein. Das Layout der Watch-Mockups und die Produktabbildungen im HTML blieben erhalten.

## CSS und Kontrast

Die semantischen Tokens stehen in `style.css` auf `.maschi-page`. `maschi/product.css` nutzt sie für die Produktseite. Das Repository liefert statisches HTML, CSS und Vanilla JavaScript aus. Für die Maschi-Seiten gibt es weder Tailwind noch ein separates Dark Theme. Die CSS-Links aller sechs Seiten erhielten denselben Cache-Schlüssel. Die Palette des übrigen Portfolios bleibt separat.

| Rolle | Wert | Verwendung |
|---|---|---|
| Background | `#F5F3EB` | Seitenfläche, Navigation und Hero |
| Secondary background | `#DCE4D5` | Galerie und Anwendungsbeispiele |
| Surface | `#FFFFFF` | Supportkarten und Hinweisflächen |
| Primary text | `#202B23` | Überschriften, Text auf Salbei und Lime, Fokus auf hellen Flächen |
| Secondary text | `#5D695E` | Begleittext auf Canvas und Weiß |
| Border | `#D0D8CA` | Dekorative Trennlinien |
| Accent | `#D4FF00` | Primäre Aktionen |
| Accent hover / active | `#BDE600` / `#AACE00` | Interaktionszustände |
| Inverse surface | `#18231B` | Kontaktflächen, Verfügbarkeit und Footer |
| Inverse text / secondary | Canvas / Sage | Text und Fokus auf dunklen Flächen |

| Gemessenes Paar | Kontrast |
|---|---:|
| Forest Ink / Warm Canvas | 13,21:1 |
| Forest Ink / Natural Sage | 11,25:1 |
| Muted Forest / Warm Canvas | 5,18:1 |
| Forest Ink / Lime | 12,65:1 |
| Forest Ink / Lime Hover | 10,12:1 |
| Forest Ink / Lime Active | 8,06:1 |
| Warm Canvas / Deep Forest | 14,60:1 |
| Natural Sage / Deep Forest | 12,43:1 |

Muted Forest erreicht auf Salbei 4,41:1. Auf den beiden Salbeiflächen gilt deshalb Forest Ink auch für Begleittexte. Die dunkle CTA-Kontur hebt sich mit 13,21:1 von der hellen Hero-Fläche ab. Fokuslinien verwenden Forest Ink auf hellen und Canvas auf dunklen Flächen. Form, Unterstreichung und Textlabel vermitteln die Interaktionsrollen zusätzlich. Die Berechnung verwendet die sRGB-Relativluminanz nach WCAG. [Textkontrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Nicht-Text-Kontrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

## Prüfung

- Chrome prüfte beide Produkt-, Support- und Datenschutzseiten in 375, 390, 768, 1024, 1440 und 1920 CSS-Pixeln ohne horizontales Scrollen. Die berechneten Seiten- und CTA-Farben entsprachen den Tokens. Die Watch-Bilder hatten den berechneten Filterwert `none`.
- Per Tab war der Hero-CTA mit einer 3 px starken Forest-Ink-Fokuslinie erreichbar. Enter führte zur Galerie bei `#screenshots`.
- Mobiles Lighthouse-Audit der drei deutschen Seitentypen: jeweils 100 Punkte für Barrierefreiheit. Eine umfassende manuelle WCAG-Konformitätsprüfung wurde nicht durchgeführt.
- `npm test`: 34 von 34 Tests bestanden. `git diff --check`: bestanden. Separate Build- und Lint-Skripte sind im Projekt nicht vorhanden.
- Kein Deployment.

| Breite | Vorher | Nachher |
|---:|---|---|
| 375 px | [Hero](screenshots/electric-lime/before/maschi-375.png) | [Hero](screenshots/electric-lime/after/maschi-375.png) |
| 390 px | [Hero](screenshots/electric-lime/before/maschi-390.png) · [Gesamtseite](screenshots/electric-lime/before/maschi-390-full.png) | [Hero](screenshots/electric-lime/after/maschi-390.png) · [Gesamtseite](screenshots/electric-lime/after/maschi-390-full.png) |
| 768 px | [Hero](screenshots/electric-lime/before/maschi-768.png) | [Hero](screenshots/electric-lime/after/maschi-768.png) |
| 1024 px | [Hero](screenshots/electric-lime/before/maschi-1024.png) | [Hero](screenshots/electric-lime/after/maschi-1024.png) |
| 1440 px | [Hero](screenshots/electric-lime/before/maschi-1440.png) · [Gesamtseite](screenshots/electric-lime/before/maschi-1440-full.png) | [Hero](screenshots/electric-lime/after/maschi-1440.png) · [Gesamtseite](screenshots/electric-lime/after/maschi-1440-full.png) |
| 1920 px | [Hero](screenshots/electric-lime/before/maschi-1920.png) | [Hero](screenshots/electric-lime/after/maschi-1920.png) |
