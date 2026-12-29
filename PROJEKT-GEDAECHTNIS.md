# PROTAGONISTAR & KA-2 · PROJEKT-GEDÄCHTNIS & SYSTEM-KODEX
Stand: Ende 2026 · Verantwortlich: Stephan Mayenknecht (Verein a-syndicate, St. Gallen)

## 1. IDENTITÄT, WERTE & WELTBILD
- **Kern-These:** Verhalten statt starrem Sein/Charakter. Jeder Mensch kann aus der neutralen Mitte 9 (Grau) situationsgerecht jeden der 8 Pole wählen und Gegensätze vereinen.
- **Radikaler Konstruktivismus & Augenhöhe:** Wir pathologisieren nicht, verwenden keinen Schonungs- oder Mitleidstonfall gegenüber gesunden Menschen und bauen auf Ressourcen statt Defiziten auf.
- **Kategorischer Imperativ & Gesetz der Mitte:** Fairer Ausgleich auf gleicher oder anderer passender Ebene ohne Vergeltung und mit geringstem Schadenspotenzial.
- **Gleichwertigkeit aller Ebenen:** Weiterentwicklung gegenüber klassischen Stufenmodellen – alle Ebenen sind gleichwertig; Vorläufer-Modelle (Dilts, Maslow, 4-Ohren) nur dezent erwähnen.
- **Schwester-Plattform KA-2 (`ka-2.art`):** Spiele-Welt (Geschicklichkeit, Wissen, Kommunikation) mit spielerischem Fokus, aber demselben Werte-Fundament (Fairness, Perspektivenwechsel, Humor). Eigene URL-Parameter (`?back=prota` / `?back=ka2`) verbinden beide Welten nahtlos.

## 2. SPRACHE & KOMMUNIKATIONS-KODEX (STUFE A – ÜBERALL GÜLTIG)
- **Rechtschreibung:** Konsequent Schweizer Hochdeutsch (`ss` statt `ß`).
- **Ansprache:** Wertschätzende Du-Form auf Augenhöhe, **strikt ohne Begrüssungsfloskeln** («Hallo», «Grüezi», «Guten Tag»).
- **Prinzip «Lila Elefant»:** Ziele und Anleitungen immer positiv als erreichbaren Zustand formulieren; Verneinungen («nicht», «kein») im Zielbild vermeiden.
- **Etappen-Kontrakte & Frage-Disziplin:** Übergänge per Vereinbarung gestalten; keine Fragen stellen, die im UI nicht beantwortet werden können; Sätze immer vollständig bis zum Schlusszeichen führen.

## 3. DIE 8 POLE, KOMPLEMENTÄR-LOGIK (SUMME 9) & FARB-/TON-ARCHITEKTUR
- **Pol 1 (Rot `#ff0000`):** Vertrauen & Geborgenheit · Geniesser · Basis 65.41 Hz (Gegenpol 8)
- **Pol 2 (Blau `#0000ff`):** Hingabe & Sorgfalt · Spezialist · Basis 73.42 Hz (Gegenpol 7)
- **Pol 3 (Magenta `#ff00ff`):** Tapferkeit & Würde · Inszenierer · Basis 77.78 Hz (Gegenpol 6)
- **Pol 4 (Schwarz `#000000`):** Standhaftigkeit & Halt · Bewahrer · Basis 87.31 Hz (Gegenpol 5)
- **Pol 5 (Weiss `#ffffff`):** Weisheit & Klarheit · Optimierer · Basis 92.50 Hz (Gegenpol 4)
- **Pol 6 (Grün `#00ff00`):** Verbundenheit & Gemeinschaft · Mitstreiter · Basis 103.83 Hz (Gegenpol 3)
- **Pol 7 (Yellow `#ffff00`):** Zuversicht & Freiheit · Kreativer · Basis 110.00 Hz (Gegenpol 2)
- **Pol 8 (Cyan `#00ffff`):** Gerechtigkeit & Wirksamkeit · Leader · Basis 123.47 Hz (Gegenpol 1)
- **Mitte 9 (Neutralgrau `#737373`):** Neutrales Zentrum · Ausgleich & Ganzheit · Basis 110.00 Hz / 55.00 Hz

## 4. TECHNISCHE ARCHITEKTUR & DESIGN-STANDARD
- **Farb-Neutralität der UI:** Hintergrund `#bfbfbf`, Karten `#d4d4d4`, Hervorhebungen `#e2e2e2`, Schrift `#1c1917` (damit die 8 Polfarben unverfälscht wirken).
- **Zentrale Steuerung (`prota-core.js`):** Hält `POLES`, `TRAKTE`, `ROOMS`, `METHODS`, `EMERGENCY_CONTACTS` (CH/DE/AT/LI), `localStorage` (`prota_store_v1`), `rucksack`, `begleitzettel` und `addResource()`.
- **KI-Endpunkt:** Cloudflare Worker (`prota-ai.stephan-mayenknecht.workers.dev`), liest dynamisch `prota_akademie_log_v1` aus.
- **Hoststar & GitHub Kompatibilität:** Reine Vanilla HTML/CSS/JS-Dateien ohne Build-Step.

## 5. GELERNTE ERKENNTNISSE & VERWORFENE SACKGASSEN (NICHT WIEDERHOLEN!)
- **Keine synthetische Sprachausgabe (TTS):** Browser-TTS klingt selbst mit Phonetik-Filter zu mechanisch für meditative Räume – weglassen, bis echte Studio-Aufnahmen vorliegen.
- **Keine 3D-Gliederpuppen-Animation für Pro Gi:** Stattdessen Farb-Atem-Raum mit ruhigen, tiefen Sinus-Wellen (Mitte 9 als tragende Basis + ±30° Stereo-Pendel + ein-/ausblendende Pol-Klangfarbe).
- **Kein Fachchinesisch im Akut- & Einsteiger-Bereich:** In `pro-schutzraum.html` und im Einsteiger-Modus von `pro-zurueck-nach-vorne.html` Alltagssprache nutzen und nicht ungefragt auf andere Tools verweisen.
- **Zugreise-Metapher in `pro-zurueck-nach-vorne.html`:** Chronologisch VOR den Verlust reisen, Bahnhöfe auf einer einheitlichen Positiv-Skala (0–10) erfassen, Zugführer als Meta-Sicht anbieten und auf der Rückfahrt evaluieren.

## 6. ARBEITSWEISE MIT KI & QUALITÄTSSICHERUNG
- **Vorschlags-Prinzip:** Der QA-Simulator (`pro-qa-simulator.html`) prüft Räume regelmässig auf blinde Flecken, nimmt aber niemals eigenmächtig Änderungen vor, sondern legt priorisierte Vorschläge zur gemeinsamen Entscheidung vor.
- **Single Source of Truth:** Neue Regeln und Daten möglichst zentral in `prota-core.js` pflegen, statt sie in 25 Einzeldateien zu duplizieren.
