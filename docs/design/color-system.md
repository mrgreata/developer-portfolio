# Maschi Color System — Botanical Atelier

Recherche und Entwurf am 2. Dezember 2026, Abschlussprüfung am 3. Dezember 2026.

## 1. Ausgangslage und Audit

Maschi ist eine statische, zweisprachige Produktwebsite innerhalb des größeren `developer-portfolio`-Repositories. Der Stack besteht aus HTML, globalem CSS und wenig Vanilla JavaScript; es gibt kein Komponentenframework, kein Tailwind und keinen Build-Schritt. Für Maschi existieren sechs relevante Routen: Produkt, Support und Datenschutz jeweils auf Deutsch und Englisch.

Die Marke positioniert sich als ruhiges, privates und direkt auf der Apple Watch nutzbares Werkzeug für Strick- und Häkelprojekte. Primäre Ziele sind Produktverständnis und Vertrauen; solange die App noch nicht verfügbar ist, führt der primäre Hero-Link zur Produktdarstellung und der sekundäre Link zum Verfügbarkeitsstatus.

Vor der Überarbeitung waren die Grundidee und Typografie bereits hochwertig. Die wesentlichen Farbprobleme waren:

- Ein bläulich-kühles Hero-Ink (`#192b30`) stand neben einer klar oliv-, woll- und waldgrün geprägten Fotografie.
- Produkt-, Support- und Datenschutzseiten verwendeten ähnliche, aber nicht identische Rohwerte ohne gemeinsames semantisches System.
- Hintergrund-, Surface-, Fokus- und Interaktionsfarben waren teilweise direkt in Komponenten hinterlegt.
- Der rostrote CTA funktionierte als Akzent, war aber nicht als bewusst begrenzte semantische Rolle dokumentiert.
- Die Mobile-Hierarchie legte primäre und sekundäre Hero-Aktion optisch zu dicht zusammen.

Unverändert blieben Inhalte, Business-Logik, URLs, SEO-Metadaten, Tracking, Bilder, Produktdarstellung und Datenschutzfunktionen.

## 2. Recherche und Referenzen

Die Recherche erfolgte am 2. Dezember 2026 über öffentlich erreichbare Originalseiten und offizielle Dokumentation. Externe Seiten wurden direkt aufgerufen; exakte Fremdpaletten wurden nicht aus Screenshots behauptet oder nachgebaut. Suchen bei Awwwards, SiteInspire und Land-book lieferten für diese enge Kombination aus Faserhandwerk, Apple Watch und Reihen-Zähler keine belastbaren direkten Treffer. Diese Lücke wurde nicht mit erfundenen Beispielen gefüllt.

### Vergleichbare Produkt- und Craft-Websites

| Referenz | Tatsächlich untersuchter Aspekt | Schluss für Maschi |
|---|---|---|
| [Knittle](https://knittle.app/) | Ruhige Produktnarration, Lifestyle-Fotografie, Watch-Demo, „no account“-Vertrauen | Nähe zu Maschis ruhigem, privaten Nutzen; Fotografie vor UI-Dekoration |
| [Rowpip](https://rowpip.com/) | Große Zahl im Hero, Vorschau für Uhr und Telefon, ausgeschriebener Vorabstatus | Watch-Demo und Verfügbarkeit visuell trennen |
| [Loopsy](https://loopsy.com/) | Produktansichten für mehrere Aufgaben, Download als primäre Aktion | Jede Produktansicht braucht eine konkrete Aufgabe |
| [YarnBuddy](https://www.yarnbuddy.app/) | Kompakte Gliederung nach Projekt, Zähler und Garnvorrat | Funktionen nach Anwendungsfällen gruppieren |
| [knitCompanion](https://www.knitcompanion.com/) | Funktionsreiche Demonstration mit Grafiken, Mustern und Tutorials | Die Maschi-Galerie auf den primären und zweiten Zähler konzentrieren |
| [PetiteKnit](https://www.petiteknit.com/en) | Redaktionelle Bildflächen und kurze Kategorie-Einstiege | Textur und Produktbilder als eigenständige visuelle Ebene behandeln |
| [StitchTally](https://apps.apple.com/us/app/stitchtally-row-counter/id6738016114?platform=watch) | Apple-Watch-Präsenz, großer Zähler, spielerische Positionierung | Große Bedienflächen übernehmen, Emoji-/Fun-Ästhetik nicht übernehmen |
| [My Row Counter](https://apps.apple.com/us/app/my-row-counter-knit-crochet/id1342608792?platform=watch) | Feature-Dichte, Watch-Integration, Musterbezug | Maschi bewusst fokussierter und ruhiger positionieren |
| [Rows & Stitches](https://apps.apple.com/us/app/rows-stitches-row-counter/id6778170499) | Accessibility, hoher Kontrast, große Zählinteraktion | Kontrast und klare Primäraktion als Produktmerkmal behandeln |
| [Rowbee](https://apps.apple.com/gb/app/rowbee-knitting-row-counter/id6836511780) | Vertrauenssprache, „no AI/no ads/no account“, ein großer Button | Datenschutz und Einfachheit visuell nicht mit Marketingfarben überladen |
| [Cocoknits](https://cocoknits.com/) | Reduzierte, materialorientierte Produktredaktion | Natürliche Materialien und viel ruhige Fläche statt Deko-Effekte |
| [Wool and the Gang](https://www.woolandthegang.com/) | Ausdrucksstarke Craft-Marke, starke Commerce-CTAs | Energie selektiv nutzen; Promo-Dichte passt nicht zu Maschi |
| [We Are Knitters](https://weareknitters.com/) | Community, Social Proof, eCommerce-Hierarchie | Maschi benötigt weniger Signalfarben und weniger konkurrierende Aktionen |
| [Hobbii](https://hobbii.com/) | Breites, farbintensives Sortiment und Navigationsdichte | Produktfarben nicht in die reduzierte Maschi-UI ziehen |
| [The Fibre Co.](https://thefibreco.com/) | Naturfaser-Editorial, handwerkliche Langlebigkeit | Botanische, zurückhaltende Töne unterstützen Premium und Craft |
| [Purl Soho](https://www.purlsoho.com/) | Hochwertige Materialfotografie und redaktionelles Storytelling | Wollweiß und texturbezogene Neutrals sind geeigneter als Reinweiß |

### Standards und Trendquellen

- [Figma: Web Design Trends 2026](https://www.figma.com/resource-library/web-design-trends/) nennt kräftige Farbe, Bold Type und Maximalismus, betont aber auch Accessibility und nachhaltige, schlanke Systeme. Für Maschi wird davon nur die starke Typografie übernommen; Maximalismus und Neon würden mit der Produktidee konkurrieren.
- [Webflow: Web Design Trends 2026](https://webflow.com/blog/web-design-trends-2026) beschreibt handwerkliche, wiedererkennbare visuelle Systeme als Gegenpol zu algorithmischer Gleichförmigkeit. Das stützt die bildbasierte, materialnahe Palette.
- [Apple HIG: Color](https://developer.apple.com/design/human-interface-guidelines/color) empfiehlt konsistente semantische Rollen, sparsamen Akzentgebrauch und farbige Hintergründe vor allem für primäre Aktionen.
- [Material Design 3: Color roles](https://m3.material.io/styles/color/roles) wurde als offizielles Rollenmodell geprüft; die Seite benötigt für Detailinhalte JavaScript. Verwendet wurde das Prinzip semantischer Rollen, nicht die Material-Palette.
- [Adobe Color](https://color.adobe.com/create/color-wheel) diente als Gegenprüfung für harmonische, nicht als Quelle automatischer Fremdfarben.
- [Nielsen Norman Group: Visual Design Principles](https://media.nngroup.com/media/articles/attachments/Principles_Visual_Design-A4.pdf) stützt klare Hierarchie, bewusste Größenunterschiede und Kontrastprüfung.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) ist die normative Grundlage für Textkontrast, Reflow, Farbe als Informationsträger und Nicht-Text-Kontrast.

Die 70–25–5-Verteilung wird als visuelle Richtlinie verwendet: große ruhige Wollflächen, sekundäre botanische Flächen und ein sehr begrenzter Terrakotta-Akzent. Sie ist keine pixelgenaue Messung.

## 3. Tatsächliche Bildanalyse

Alle acht Dateien in `maschi/media` wurden technisch und visuell geprüft. Die Pixelanalyse erfolgte lokal mit Pillow und NumPy. Die Dateien wurden auf Analysegröße reduziert, transparente Pixel entfernt und mit einem deterministischen K-Means-Verfahren geclustert. Für gestalterisch relevante Farben wurden reine Weiß-/Schwarzextreme ausgeschlossen, Randbereiche geringer gewichtet und Sättigung moderat stärker berücksichtigt. Dadurch dominieren weder transparente Uhrenränder noch schwarze Displays oder helle Hintergründe die Markenentscheidung.

| Asset | Nutzung | Gewichtete dominante Farben | Gestalterisch relevante Farben / Befund |
|---|---|---|---|
| `app-icon.webp` | Favicon und Wordmark | `#f5f2ea` 56.8%, `#f7f3eb` 20.3%, `#151b14` 16.4% | Wollweiß + nahezu schwarzes Grün; klare Markenbasis |
| `stitch-studio.webp` | Hero-Fotografie | `#bcc0aa` 57.5%, `#b7baa4` 19.1%, `#aca188` 5.3%, `#95876d` 5.1% | Salbei, oliviertes Beige, warmes Taupe; weich und ruhig |
| `stitch-studio-540.webp` | Responsive Hero-Variante | `#bcc0aa` 57.6%, `#b7baa4` 18.6%, `#ada38a` 5.3% | Inhaltlich und farblich konsistent mit dem Original |
| `watch-graphite.webp` | Hero und Produktgalerie | Schwarz 48.5%, `#585c46` 10.4%, `#454934` 10.3%, `#343823` 9.8% | Graphit mit olivem Unterton; Schwarz ist Produktmaterial, nicht Seitenbasis |
| `counter-dual.png` | Open-Graph-Bild und Referenz für die rekonstruierte UI | Schwarz 69.4%, `#b6d0bf` 8.7%, `#ddedd0` 8.0%, `#232625` 8.8% | Zwei helle Salbeitöne sind wiederkehrende Interfacefarben |
| `counter-single.png` | Reserve-/Referenzasset | Schwarz 75.4%, `#ddecd0` 15.7%, `#2b302d` 5.0% | Bestätigt die helle Salbei-/Tiefgrün-Kombination |
| `wool-studio.webp` | Derzeit nicht eingebunden | `#232e1f` 45.7%, `#182216` 18.2%, `#988565` 6.8%, `#b09e80` 6.5% | Starkes Waldgrün, Wollbeige und Taupe; wichtig als Markenreserve |
| `wool-studio-720.webp` | Derzeit nicht eingebundene Responsive-Variante | `#1f2b1c` 62.2%, `#39432f` 8.6%, `#a79577` 5.8% | Bestätigt botanisches Tiefgrün als Ankerfarbe |

Aggregiert ergeben sich vier stabile Familien:

1. Wollweiß/Creme: etwa `#f5f2ea` bis `#d1c6b2`.
2. Botanisches Dunkelgrün: etwa `#182216` bis `#39432f`.
3. Helles Salbei: etwa `#b6d1c0` bis `#ddedd0`.
4. Warme Naturtöne: etwa `#83725a` bis `#ab997b`.

Terrakotta kommt nicht als statistisch dominante Bildfarbe vor. Es wird deshalb nicht als Fläche, sondern nur als funktionaler, warmer Gegenpol für primäre Aktionen eingesetzt.

## 4. Drei Farbkonzepte

Die Bewertung ist eine gestalterische Entscheidungshilfe, keine empirische Nutzerstudie. Einzelwerte werden mit den vorgegebenen Gewichten verrechnet.

| Konzept | Bildharmonie 25% | Marke/Zielgruppe 20% | Premium/Identität 20% | Accessibility 15% | CTA-Hierarchie 10% | Skalierbarkeit 10% | Gesamt |
|---|---:|---:|---:|---:|---:|---:|---:|
| A — Botanical Atelier | 96 | 94 | 94 | 96 | 92 | 96 | **94.8** |
| B — Warm Wool Editorial | 94 | 92 | 95 | 93 | 84 | 92 | **92.5** |
| C — Graphite Signal | 84 | 88 | 91 | 97 | 96 | 94 | **90.4** |

### A — Botanical Atelier

Wollweiß, Waldgrün, Salbei und ein einziger Terrakotta-Akzent. Es verbindet die helle Hero-Fotografie mit dem tiefgrünen Reservebild, bleibt handwerklich und lässt die Watch im Mittelpunkt. Der Akzent ist klar genug für den CTA, ohne App-Store-Blau oder generisches Tech-Violett einzuführen.

### B — Warm Wool Editorial

Stärker beige-, taupe- und braunorientiert, mit dunklem Oliv für Text. Sehr hochwertig und materialnah, aber der primäre CTA wäre schwächer differenziert und die Apple-Watch-Anmutung weniger präzise.

### C — Graphite Signal

Graphit/Schwarz als große Basis, sehr helles Salbei und ein kräftigerer warmer CTA. Maximale Kontrast- und Produktschärfe, aber weniger harmonisch mit der hellen Hero-Fotografie und emotional kühler für die Craft-Zielgruppe.

Gewählt wurde **A — Botanical Atelier**.

## 5. Finale Palette und Verteilung

Geschätzte visuelle Verteilung:

- ca. 70% Wollweiß und sehr helle, getönte Flächen;
- ca. 25% Waldgrün, Salbei und naturwarme Sekundärflächen;
- ca. 5% Terrakotta als primäre Interaktion und Fokusfarbe.

| Rolle | HEX | OKLCH | Verwendung |
|---|---|---|---|
| Background | `#f6f3eb` | `oklch(96.4% 0.011 89.7)` | Seitenbasis, ruhige Abschnitte |
| Background secondary | `#ede4d6` | `oklch(92.2% 0.021 79.1)` | warme Galeriefläche |
| Surface | `#e7ebe1` | `oklch(93.4% 0.014 124.6)` | sekundäre Sektionen |
| Sage surface | `#dbe3d3` | `oklch(90.5% 0.023 128.7)` | Produkt- und Button-Surface |
| Elevated surface | `#fffaf3` | `oklch(98.7% 0.011 76.6)` | Karten und Hinweise |
| Inverse surface | `#1b2b20` | `oklch(27.1% 0.030 154.0)` | Hero und Release-Band |
| Text primary | `#172119` | `oklch(23.5% 0.021 150.6)` | Überschriften und Fließtext |
| Text secondary | `#46574c` | `oklch(43.9% 0.028 156.7)` | Begleittext |
| Text muted | `#5c695f` | `oklch(50.7% 0.022 152.4)` | Meta-Information |
| Border | `#c8d0c4` | `oklch(84.8% 0.019 134.9)` | ruhige Trennlinien |
| Primary | `#234b36` | `oklch(37.7% 0.059 158.9)` | Brand, inverse Kontaktfläche |
| Primary hover | `#183a28` | `oklch(31.7% 0.052 158.3)` | Hover |
| Accent | `#9d4028` | `oklch(49.3% 0.130 35.5)` | primärer Hero-CTA und Fokus |
| Accent hover | `#7f301f` | `oklch(41.9% 0.114 33.8)` | CTA-Hover |
| Accent active | `#682519` | `oklch(36.2% 0.099 32.2)` | CTA-Active |
| Accent soft | `#f0ddd5` | `oklch(91.1% 0.024 44.3)` | reservierte Akzent-Surface |

Funktionale Farben sind separat als `success`, `warning`, `error` und `info` definiert. Sie werden nicht als dekorative Markenfarben verwendet.

## 6. Semantische Tokens

Die gemeinsamen Tokens liegen auf `.maschi-page` in `style.css` und gelten damit für alle sechs Maschi-Routen:

```css
--color-background
--color-background-secondary
--color-surface
--color-surface-sage
--color-surface-elevated
--color-surface-inverse
--color-text-primary
--color-text-secondary
--color-text-muted
--color-text-inverse
--color-text-inverse-secondary
--color-border
--color-border-strong
--color-primary
--color-primary-hover
--color-primary-active
--color-accent
--color-accent-hover
--color-accent-active
--color-accent-edge
--color-accent-soft
--color-on-accent
--color-focus
--color-focus-inverse
--color-success
--color-warning
--color-error
--color-info
```

Bestehende globale Variablennamen (`--bg`, `--text`, `--muted`, `--brand`, `--line`, `--surface`, `--dark`) sind als Kompatibilitätsaliases erhalten. Produktinterne Schwarz-, Weiß- und Salbeitöne der Watch-Darstellung bleiben bewusst unverändert, weil sie die tatsächliche App- und Produktdarstellung repräsentieren.

## 7. Gemessene Kontraste

Berechnung nach WCAG-Relativluminanz, ohne Anti-Aliasing:

| Paar | Verhältnis | Ergebnis |
|---|---:|---|
| Primärtext / Background | 14.94:1 | AA/AAA |
| Sekundärtext / Background | 6.94:1 | AA |
| Muted Text / Background | 5.20:1 | AA |
| Hero-Headline / Inverse | 13.40:1 | AA/AAA |
| Hero-Fließtext / Inverse | 10.90:1 | AA/AAA |
| CTA-Text / Accent | 6.32:1 | AA |
| CTA-Text / Accent Hover | 8.62:1 | AA/AAA |
| CTA-Text / Accent Active | 10.83:1 | AA/AAA |
| CTA-Kontur / Hero-Hintergrund | 3.57:1 | über 3:1 |
| Heller Fokusindikator / Hero-Hintergrund | 13.40:1 | über 3:1 |
| Sekundärtext / Salbei-Galerie | 5.84:1 | AA |
| Sekundärtext / warme Galerie | 6.11:1 | AA |
| Brand / Background | 8.89:1 | AA/AAA |
| Kontakttext / Primary | 8.89:1 | AA/AAA |
| Kontakt-Fließtext / Primary | 7.48:1 | AA/AAA |
| Button-Text / Sage | 12.57:1 | AA/AAA |
| Text / warme Surface | 13.15:1 | AA/AAA |
| Fokusindikator / Background | 5.92:1 | über 3:1 |

Hero-Links und Kontaktlinks verwenden den hellen Fokus-Token `--color-focus-inverse`. Unterstreichung, Fokuslinie, Textlabel und Form machen Links und Zustände auch unabhängig vom Farbton erkennbar. Die hellen Trennlinien sind dekorativ.

## 8. Implementierung und Qualitätssicherung

Geänderte Dateien:

- `style.css`: primitive und semantische Maschi-Tokens, konsistente Support-/Privacy-Surfaces und Fokuszustände.
- `maschi/product.css`: Hero, Galerie, Release-Sektion und responsive CTA-Hierarchie auf Tokens umgestellt.
- `maschi/index.html`, `en/maschi/index.html`: versionierte Stylesheet-URLs.
- `maschi/support/index.html`, `maschi/privacy/index.html`, `en/maschi/support/index.html`, `en/maschi/privacy/index.html`: gemeinsamer Stylesheet-Versionsschlüssel.
- `docs/design/color-system.md`: diese Dokumentation.
- `docs/design/screenshots/before/*` und `docs/design/screenshots/after/*`: Vergleichsansichten.

Technische Prüfungen:

- `npm test`: **34/34 Tests bestanden**.
- Routen-, Fragment-, Asset-, Canonical-, Social-Metadata-, JSON-LD-, Sitemap- und Sprachalternativen-Tests bestanden.
- Beide Produktseiten, Support und Datenschutz wurden in beiden Sprachen bei 320 und 390 CSS-Pixeln auf Reflow geprüft. In allen zwölf Kombinationen entsprach `scrollWidth` der Viewportbreite.
- Per Tastatur wurden der helle Fokus des sekundären Hero-Links, der Sprung zur Galerie und das Öffnen des ersten FAQ-Eintrags geprüft.
- Viewports geprüft: 390, 768, 1280, 1440 und 1920 px.
- Kein Build- oder Lint-Script im Projekt vorhanden; die Website wird direkt statisch ausgeliefert.
- Das mobile Lighthouse-Audit ergab auf den drei deutschen Maschi-Seitentypen jeweils 100 Punkte für Barrierefreiheit. Die automatisierte Prüfung deckt einen Teil von WCAG 2.2 ab. Auf der Produktseite blockierte die vorhandene CSP zusätzliche Anfragen des Auditors für SEO und Agentic Browsing. Es wurden keine Felddaten zu Core Web Vitals erhoben.

## 9. Vorher/Nachher

| Viewport | Vorher | Nachher |
|---:|---|---|
| 390 px | [Screenshot](screenshots/before/maschi-390.png) | [Screenshot](screenshots/after/maschi-390.png) |
| 768 px | [Screenshot](screenshots/before/maschi-768.png) | [Screenshot](screenshots/after/maschi-768.png) |
| 1280 px | [Screenshot](screenshots/before/maschi-1280.png) | [Screenshot](screenshots/after/maschi-1280.png) |
| 1440 px | [Screenshot](screenshots/before/maschi-1440.png) | [Screenshot](screenshots/after/maschi-1440.png) |
| 1920 px | [Screenshot](screenshots/before/maschi-1920.png) | [Screenshot](screenshots/after/maschi-1920.png) |

Die 390-px-Aufnahmen wurden mit einem expliziten 390-CSS-Pixel-Viewport erstellt. Die größeren Aufnahmen wurden mit Chrome Headless aufgenommen. Geprüft wurden Hero-Harmonie, CTA-Priorität, Bild-/UI-Verbindung, Textkontrast, Abschnittskonsistenz und responsive Darstellung.

## 10. Offene Einschränkungen

- Eine echte Conversion-Wirkung kann ohne Nutzungsdaten oder A/B-Test nicht behauptet werden; verbessert wurden Sichtbarkeit und Hierarchie.
- Die externe Referenzrecherche war bei kuratierten Galerien für diese enge Nische begrenzt. Es wurden nur tatsächlich erreichbare Quellen dokumentiert.
- Die nicht eingebundenen `wool-studio`- und `counter-single`-Assets wurden als Markenreserve analysiert, aber nicht in die Seite eingefügt.
- Es existiert bewusst kein Dark Mode. Ein ungeprüfter automatischer Dark Mode wäre für die bildbasierte Art Direction schlechter als das konsistente, kontrastgeprüfte Light Theme.
- Kein Deployment wurde durchgeführt.
