(function (global) {
  'use strict';
  const STORE_KEY = 'prota_store_v1';
  const BACKUP_KEY = 'prota_store_v1_backup';
  const VERSION = '1.0.0';

  const POLES = {
    1: { id: 1, name: 'Protagonista 1', typ: 'Geniesser', tugend: 'Unschuld & Vertrauen', farbeName: 'Rot', hex: '#dc2626', gegenpol: 8 },
    2: { id: 2, name: 'Protagonista 2', typ: 'Spezialist', tugend: 'Hingabe & Sorgfalt', farbeName: 'Blau', hex: '#2563eb', gegenpol: 7 },
    3: { id: 3, name: 'Protagonista 3', typ: 'Inszenierer', tugend: 'Tapferkeit & Reflexion', farbeName: 'Magenta', hex: '#db2777', gegenpol: 6 },
    4: { id: 4, name: 'Protagonista 4', typ: 'Bewahrer', tugend: 'Standhaftigkeit & Ehrung', farbeName: 'Schwarz', hex: '#1f2937', gegenpol: 5 },
    5: { id: 5, name: 'Protagonista 5', typ: 'Optimierer', tugend: 'Weisheit & Weitblick', farbeName: 'Weiss', hex: '#f8fafc', gegenpol: 4 },
    6: { id: 6, name: 'Protagonista 6', typ: 'Mitstreiter', tugend: 'Verbundenheit & Resonanz', farbeName: 'Grün', hex: '#16a34a', gegenpol: 3 },
    7: { id: 7, name: 'Protagonista 7', typ: 'Kreativer', tugend: 'Zuversicht & Freiheit', farbeName: 'Yellow', hex: '#eab308', gegenpol: 2 },
    8: { id: 8, name: 'Protagonista 8', typ: 'Leader', tugend: 'Gerechtigkeit & Verantwortung', farbeName: 'Cyan', hex: '#0891b2', gegenpol: 1 },
    9: { id: 9, name: 'Zentrum 9', typ: 'Neutraler Beobachter', tugend: 'Ausgleich & Ganzheit', farbeName: 'Neutralgrau', hex: '#737373', gegenpol: 9 }
  };

  const METHODS = new Array(
    { id: 'wunderfrage', titel: 'Wunderfrage', kategorie: 'Zukunfts-Bild', pole: 5, anleitung: 'Stell dir vor, du schläfst heute Nacht ein und ein Wunder geschieht: Dein Anliegen ist gelöst – doch du weisst es beim Aufwachen noch nicht. Woran würdest du als Erstes merken, dass etwas anders ist? Wer würde es zuerst bemerken?', impuls: 'Notiere drei winzige Zeichen dieses Morgens und setze heute eines davon um.' },
    { id: 'traum-rede', titel: 'Traum-Rede', kategorie: 'Zukunfts-Bild', pole: 3, anleitung: 'Versetze dich ein Jahr in die Zukunft. Du stehst vor wohlwollenden Menschen und erzählst, wie du deine aktuelle Herausforderung gemeistert hast. Welcher Perspektivenwechsel war entscheidend?', impuls: 'Schreibe die ersten drei Sätze deiner Rede so, als wäre alles bereits geschafft.' },
    { id: 'zeitmaschine', titel: 'Problem-Zeitmaschine', kategorie: 'Zukunfts-Bild', pole: 7, anleitung: 'Steige in eine Zeitmaschine, die ausschliesslich innerhalb deines aktuellen Themas bis zur Lösung reist. Halte in 1 Monat, in 3 Monaten und am Zielpunkt an und nimm die Ruhe vom Zielpunkt mit zurück ins Heute.', impuls: 'Welche Entscheidung triffst du heute anders, wenn du diese Ruhe bereits in dir trägst?' },
    { id: 'roter-faden', titel: 'Roter Faden', kategorie: 'Klärung & Fokus', pole: 9, anleitung: 'Wenn viele Probleme gleichzeitig ziehen, verstärkt hektisches Zerren nur die Knoten. Tritt in die ruhige Mitte 9 und frage: Welches eine Grundthema verbindet diese Baustellen?', impuls: 'Benenne das gemeinsame Grundthema in einem einzigen schlichten Satz.' },
    { id: 'zurueck-nach-vorne', titel: 'Zurück nach vorne (Keller aufräumen)', kategorie: 'Klärung & Fokus', pole: 4, anleitung: 'Bevor du den nächsten grossen Schritt gehst, schau kurz in den Keller: Welche unerledigte Aufgabe, welches unausgesprochene Wort oder welcher alte Glaubenssatz hält dich noch zurück?', impuls: 'Wähle eine kleine Altlast und schliesse sie heute bewusst ab.' },
    { id: 'ein-fach', titel: 'Ein-Fach-Prinzip', kategorie: 'Klärung & Fokus', pole: 2, anleitung: 'Sortiere dein Anliegen in getrennte Fächer (z. B. Finanzen, Beziehung, Zeit, Selbstwert). Schliesse alle Fächer bis auf eines und widme dich nur diesem einen.', impuls: 'Welches einzige Fach öffnest du heute für 20 Minuten?' },
    { id: 'problem-ressource', titel: 'Problem-Vorteil- & Ressourcen-Check', kategorie: 'Reframing', pole: 1, anleitung: 'Jedes Problem hat oft eine positive Schutzfunktion erfüllt. Würdige, wovor dich das Problem bisher geschützt hat, bevor du es verabschiedest.', impuls: 'Wofür war dieses Hindernis bisher heimlich nützlich?' }
  );
  METHODS.push(
    { id: 'problem-check-pole', titel: '8-Pole-Check (Zu viel / Zu wenig)', kategorie: 'Reframing', pole: 9, anleitung: 'Prüfe auf den 4 Achsen (1–8, 2–7, 3–6, 4–5): Wo übertreibe ich gerade mit «Mehr davon», und welche ruhige Gegenpol-Qualität bringt Entspannung?', impuls: 'Reduziere heute dein «Mehr davon» um 20 % und lade den Gegenpol ein.' },
    { id: 'wechsel-waage', titel: 'Wechsel-Waage (Was hält / Was zieht)', kategorie: 'Entscheidung', pole: 8, anleitung: 'Stelle Bisheriges und Neues auf den 8 Ebenen gegenüber und gewichte, was dir wirklich wichtig ist. Oft lässt sich das Beste des Neuen ins Bestehende integrieren - und umgekehrt.', impuls: 'Nutze die App «Pro-Waage», um deine Entscheidung zu klären.' },
    { id: 'wirkungs-ebenen', titel: 'Wirkungs-Ebenen (Umwelt, Werte, Ressourcen, Fähigkeiten, Orientierung, Identität, Motivation, Anspruch, Ziel)', kategorie: 'Klärung & Fokus', pole: 5, anleitung: 'Prüfe auf den neun Ebenen (Umfeld, Werte, Ressourcen, Fähigkeiten, Orientierung, Identität, Motivation, Anspruch, Sinn), auf welcher Stufe es klemmt. Eine Veränderung auf einer anderen Ebene löst Knoten oft mühelos.', impuls: 'Auf welcher Ebene kannst du dein Problem bereinigen?' },
    { id: 'lila-elefant', titel: 'Lila Elefant (Positiv-Fokus)', kategorie: 'Reframing', pole: 7, anleitung: 'Unser Gehirn arbeitet additiv: Wer «nicht an einen lila Elefanten» denkt, sieht ihn sofort. Ersetze jedes «Nicht mehr…» durch das, was stattdessen da sein soll.', impuls: 'Formuliere dein aktuelles Ziel in einem positiven Satz ohne Verneinung.' },
    { id: 'muenz-orakel', titel: 'Münz-Orakel', kategorie: 'Entscheidung', pole: 4, anleitung: 'Ordne jeder Seite der Münze eine Wahl zu und wirf sie. Beobachte im Bruchteil einer Sekunde deine Körperreaktion: Erleichterung oder Enttäuschung zeigt dir deine wahre Wahl.', impuls: 'Wirf eine Münze und höre auf deinen ersten Atemzug danach.' },
    { id: 'swipen', titel: 'Gedanken-Swipen', kategorie: 'Alltags-Impuls', pole: 7, anleitung: 'Sobald eine bekannte Grübelschlaufe ansetzt, sag innerlich freundlich «Kenn ich schon» und wische sie wie eine unerwünschte Nachricht nach links weg.', impuls: 'Erwische heute dreimal eine Grübelschlaufe in den ersten 5 Sekunden.' },
    { id: 'ueberschreiben', titel: 'Erinnerung überschreiben', kategorie: 'Reframing', pole: 1, anleitung: 'Ergänze belastende Rückblicke bewusst um die Ressourcen, Stärken und Helfer, die dich damals getragen haben.', impuls: 'Welche Stärke von damals verdankt dir dein heutiges Ich?' },
    { id: 'baron-muenchhausen', titel: 'Baron Münchhausen (Salon der Gelingenden)', kategorie: 'Zukunfts-Bild', pole: 6, anleitung: 'Stell dir ein entspanntes Abendessen vor: Alle Anwesenden – inklusive dir – haben ihre Herausforderungen längst gemeistert und tauschen gelassen ihre Erfolgsrezepte aus.', impuls: 'Welches Erfolgsrezept verrätst du der Runde heute Abend?' },
    { id: 'folge-dem-fluss', titel: 'Folge dem Fluss', kategorie: 'Alltags-Impuls', pole: 2, anleitung: 'Wenn ein Weg schon ganz am Anfang extrem steil und zäh wirkt, halte kurz inne und suche den Seitenarm, der bereits in deine Richtung fliesst.', impuls: 'Wo zeigt sich in deinem Vorhaben gerade Rückenwind?' },
    { id: 'kuesse-frage-1', titel: 'Systemische Frage: Die gute Ausnahme', kategorie: 'Systemische Frage', pole: 6, anleitung: 'Kein Problem ist 24 Stunden am Tag gleich stark. Wann war es zuletzt ein kleines bisschen leiser – und was hast du da anders gemacht?', impuls: 'Wiederhole heute genau das, was in diesem leichteren Moment geholfen hat.' },
    { id: 'kuesse-frage-2', titel: 'Systemische Frage: Was unbedingt bleiben darf', kategorie: 'Systemische Frage', pole: 4, anleitung: 'Bevor du etwas veränderst: Was in deinem Leben oder deiner Beziehung soll genau so bleiben, wie es ist?', impuls: 'Notiere drei Dinge, die unbedingt bleiben dürfen.' },
    { id: 'challenge-gegenpol', titel: 'Tages-Challenge: Kleiner Gegenpol-Ausflug', kategorie: 'Alltags-Impuls', pole: 3, anleitung: 'Erprobe heute 10 Minuten lang bewusst die Energie deines sonst gemiedenen Gegenpols in einer harmlosen Alltagssituation.', impuls: 'Beobachte neugierig, wie dein Umfeld auf diese neue Facette reagiert.' }
  );

  const EMERGENCY_CONTACTS = new Array(
    { land: 'Schweiz (CH)', items: new Array(
      { name: 'Die Dargebotene Hand (24/7)', tel: '143', url: 'www.143.ch' },
      { name: 'Sanität / Notruf', tel: '144', url: 'www.144.ch' },
      { name: 'Pro Juventute (Jugend)', tel: '147', url: 'www.147.ch' }
    )},
    { land: 'Deutschland (DE)', items: new Array(
      { name: 'TelefonSeelsorge (24/7)', tel: '0800 111 0 111', url: 'www.telefonseelsorge.de' },
      { name: 'TelefonSeelsorge 2', tel: '0800 111 0 222', url: 'www.telefonseelsorge.de' },
      { name: 'Notruf / Rettung', tel: '112', url: 'www.112.de' }
    )},
    { land: 'Österreich (AT)', items: new Array(
      { name: 'TelefonSeelsorge AT (24/7)', tel: '142', url: 'www.telefonseelsorge.at' },
      { name: 'Rettung / Notruf', tel: '144', url: 'www.roteskreuz.at' },
      { name: 'Rat auf Draht', tel: '147', url: 'www.rataufdraht.at' }
    )},
    { land: 'Liechtenstein (LI)', items: new Array(
      { name: 'Die Dargebotene Hand', tel: '143', url: 'www.143.ch' },
      { name: 'Sanität / Notruf', tel: '144', url: 'www.llv.li' }
    )}
  );

  const TRAKTE = {
    A: { id: 'A', name: 'Trakt A · Information & Grundlagen', color: '#737373', desc: 'Ankommen, Modell verstehen & Sinne öffnen.' },
    B: { id: 'B', name: 'Trakt B · Diagnostik & Bestandsaufnahme', color: '#0891b2', desc: 'Standort, Bilanzen, Biografie & Ressourcen erheben.' },
    C: { id: 'C', name: 'Trakt C · Therapie-, Klärungs- & Reflexions-Räume', color: '#16a34a', desc: 'Konflikte klären, Perspektiven wechseln & Rollen erproben.' },
    D: { id: 'D', name: 'Trakt D · Projekt-Werkstatt & Umsetzung', color: '#eab308', desc: 'Berufliche & persönliche Vorhaben Schritt für Schritt planen.' },
    L: { id: 'L', name: 'Pausen-Lounge & Spiel-Flügel', color: '#db2777', desc: 'Auflockerung, Humor & spielerische Vertiefung zwischendurch.' }
  };

  const ROOMS = {
    'praesentation.html': { trakt: 'A', titel: 'Protagonistar Einführung', dauer: '5 Min.', zweck: 'Audiovisuelle Übersicht in das gesamte System.', nutzen: 'In 5 Minuten das ganze Universum von Farbe, Klang und Verhalten erleben.' },
    'farbwelt.html': { trakt: 'A', titel: 'Farbwelt (3D-Sternoktaeder)', dauer: '10 Min.', zweck: '18 Level, 8 Farbbereiche & Komplementär-Paare erkunden.', nutzen: '13\'968 Farben im 3D-Stern erkunden und exakte Gegenpol-Paare entdecken.' },
    'raum.html': { trakt: 'A', titel: 'Virtueller Farbraum (360°)', dauer: '10 Min.', zweck: 'Wandfarben & Level-Nachbarn räumlich erleben.', nutzen: 'Wandfarben und harmonische Nachbar-Töne live im 360°-Raum testen.' },
    'foto.html': { trakt: 'A', titel: 'Kamera-Farbabgleich', dauer: '5 Min.', zweck: 'Alltagsfarben kalibrieren und einem Pol zuordnen.', nutzen: 'Alltagsfarben fotografieren, Weissabgleich kalibrieren und den Stern-Pol finden.' },
    'klangraum.html': { trakt: 'A', titel: '3D-Klangraum & Ambient', dauer: '10 Min.', zweck: 'Die 8 Grundtöne & Tritonus-Achsen hörend erfahren.', nutzen: 'Die 8 Pole als Klang-Architektur spielen oder in schwebende Ambient-Loops eintauchen.' },
    'pro-ernaehrung.html': { trakt: 'A', titel: '8-Pol-Ernährung & Mitte 9', dauer: '10 Min.', zweck: 'Geschmackstypen & körperlichen Ausgleich zur Mitte prüfen.', nutzen: 'Einseitige Ess-Impulse erkennen und über kleine Schritte zur ruhenden Mitte 9 ausgleichen.' },
    'pro-gi.html': { trakt: 'A', titel: 'Versenkung Pro Gi (Farb- & Atem-Raum)', dauer: '10–15 Min.', zweck: 'Verbundener Atem im Wechsel zwischen Mitte 9 und allen 8 Pol-Farben & Klängen.', nutzen: 'Im verbundenen Atem durch alle 8 Pole und die Mitte 9 reisen – getragen von pulsierenden Farben, Atem-Klängen und deinen Rucksack-Ankern.' },
    'kompass.html': { trakt: 'B', titel: 'PRO-Kompass', dauer: '10 Min.', zweck: 'Selbst- & Fremdeinschätzung der 8 Pole erheben.', nutzen: 'In 19 Fragen dein persönliches Pol-Profil als Balken- und Netzdiagramm sichtbar machen.' },
    'resilienz-wuerfel.html': { trakt: 'B', titel: 'Resilienz-Würfel (3D)', dauer: '10 Min.', zweck: 'Kern 9 & äussere Belastbarkeit von 1–9 skalieren.', nutzen: 'Äussere Spitzen und inneren Ruhe-Kern (1–9) im 3D-Würfel ausbalancieren.' },
    'pro-bilanzen.html': { trakt: 'B', titel: 'Energie-, Bedürfnis- & Zeit-Bilanz', dauer: '15 Min.', zweck: 'Wachzeit, Bedürfnisse & Wirkungs-Ebenen abgleichen.', nutzen: 'Wachzeit, Grundbedürfnisse und Energie-Achsen sauber aufeinander abstimmen.' },
    'pro-ueberlastung.html': { trakt: 'B', titel: 'Überlastungs-Check', dauer: '10 Min.', zweck: '4-Punkte-Sicherung & Regeneration im Alltag prüfen.', nutzen: 'Deine 4-Punkte-Sicherung im Alltag prüfen und einseitige Dauerlast frühzeitig stoppen.' },
    'pro-vertraege.html': { trakt: 'B', titel: 'Pro-Verträge (Beziehungs-Bilanz)', dauer: '15 Min.', zweck: 'Offene & stillschweigende Vereinbarungen sichtbar machen.', nutzen: 'Unausgesprochene Erwartungen in Beziehung oder Team sichtbar machen und fair neu regeln.' },
    'pro-roter-faden.html': { trakt: 'B', titel: 'Der Rote Faden (Baustellen ordnen)', dauer: '15 Min.', zweck: 'Viele Probleme, Gefühle & Wirkungs-Ebenen zu einem Leit-Thema verdichten.', nutzen: 'Wenn alles gleichzeitig zieht: Baustellen sortieren und das eine Leit-Thema finden.' },
    'pro-line.html': { trakt: 'B', titel: 'Pro-Line (Biografie & Ressourcen)', dauer: '15 Min.', zweck: 'Lebensstationen begehen & Stärken in den Rucksack packen.', nutzen: 'Lebensstationen begehen, gewonnene Stärken bergen und in deinen Ressourcen-Rucksack packen.' },
    'pro-zurueck-nach-vorne.html': { trakt: 'B', titel: 'Zurück-nach-vorne (Kraft-Brücke)', dauer: '15–20 Min.', zweck: 'Vor den Verlust reisen & einen Pol mit Farbe (Level 1–18), Klang, Kraft-Objekt und Power-Begriff ins Heute verankern.', nutzen: 'Reise in einen starken Moment vor alten Zweifeln und nimm deine vier Kraft-Elemente als Rückenwind ins Heute mit.' },
    'pro-faehigkeit.html': { trakt: 'B', titel: 'Fähigkeit & Anforderung', dauer: '15 Min.', zweck: 'Eigene Kompetenzen mit konkreten Anforderungen abgleichen.', nutzen: 'Eigene Stärken und Stellen-Anforderungen im Fächer-Diagramm vergleichen und Überforderung vermeiden.' },
    'pro-topia.html': { trakt: 'C', titel: 'pro-topia (Ethischer Kompass)', dauer: '10 Min.', zweck: 'Gesetz der Mitte, Grenzen & Konsens-Brücken klären.', nutzen: 'Faire Konsens-Brücken zwischen zwei Sichtweisen bauen und schützende Grenzen klären.' },
    'pro-schutzraum.html': { trakt: 'C', titel: 'Schutzraum & Ebenen-Verlagerung', dauer: '15 Min.', zweck: 'Schutz, Beleg-Tresor & Ebenenwechsel bei äusseren Übergriffen.', nutzen: 'Bei Mobbing, Diffamierung oder Übergriffen aus der Schusslinie treten, Belege sichern und die Ebene wechseln.' },
    'pro-gemeinsam.html': { trakt: 'C', titel: 'Pro-Gemeinsam (Mehrpersonen-Raum)', dauer: '25 Min.', zweck: 'Gemeinsame Bilanz, Link-Austausch (#share=) und fairer Entwicklungs-, Projekt- oder Trennungs-Vertrag für 2+ Parteien.', nutzen: 'Zu zweit oder im Team per Link-Austausch (#share=) Erwartungen abgleichen und einen fairen gemeinsamen Vertrag schliessen.' },
    'reflecting-team.html': { trakt: 'C', titel: 'Reflecting Team (ORT)', dauer: '20 Min.', zweck: 'Konstruktive Spiegelung aus allen 8 Blickwinkeln.', nutzen: 'Dein Anliegen aus 8 wohlwollenden Blickwinkeln spiegeln lassen und neue Optionen entdecken.' },
    'aufstellung.html': { trakt: 'C', titel: '3D-Aufstellung & Sparring', dauer: '20 Min.', zweck: 'Inneres Team oder Konflikte auf dem Systembrett stellen.', nutzen: 'Innere Anteile oder Teams auf dem 3D-Systembrett aufstellen und Gespräche sicher erproben.' },
    'pro-waage.html': { trakt: 'C', titel: 'Wechsel-Waage', dauer: '15 Min.', zweck: 'Abwägen, was im Bisherigen hält und was ins Neue zieht.', nutzen: 'Abwägen, was im Alten hält und was ins Neue zieht – inklusive fertigem Verhandlungssatz.' },
    'pro-plus.html': { trakt: 'C', titel: 'PRO-PLUS (Verzicht zu Mehrwert)', dauer: '15 Min.', zweck: 'Vorsätze & Gewohnheiten nach dem Prinzip Lila Elefant in Aufbau-Ziele wandeln.', nutzen: 'Verzichts-Vorsätze nach dem Prinzip Lila Elefant in lustvolle Aufbau-Ziele verwandeln.' },
    'pro-heldenreise.html': { trakt: 'C', titel: 'Kleine Heldenreise', dauer: '10 Min.', zweck: 'Ungewohnte Gegenpol-Erfahrungen planen & im Tagebuch sichern.', nutzen: 'Ungewohnte Gegenpol-Rollen in kleinen Alltags-Mutproben testen und Erfahrungen sichern.' },
    'pro-rampe.html': { trakt: 'D', titel: 'Ziel-Rampe (R-A-M-P-E)', dauer: '15 Min.', zweck: 'Vorhaben positiv auf allen 8 Polen schärfen.', nutzen: 'Deine Projektidee von der Basis bis zur Spitze auf allen 8 Polen glasklar schärfen.' },
    'pro-swot-cram.html': { trakt: 'D', titel: 'SWOT & CRAM Analyse', dauer: '15 Min.', zweck: 'Potenziale, Risiken, Einsatz & Verzicht im Alltag prüfen.', nutzen: 'Chancen, Risiken und den wahren Energie-Einsatz für dein Gesamt-System prüfen.' },
    'pro-step-by-step.html': { trakt: 'D', titel: 'Step by Step', dauer: '15 Min.', zweck: 'Meilensteine & Etappen mit Pol-Energien planen.', nutzen: 'Dein Vorhaben in machbare Etappen mit Stop/Go-Punkten und passenden Pol-Energien teilen.' },
    'pro-business-plan.html': { trakt: 'D', titel: 'Business Plan & Projekt-Check', dauer: '25 Min.', zweck: 'Finanzen, Pitch & Gesamt-Dossier zusammenführen.', nutzen: 'Alle Projektbausteine samt 24-Monats-Liquidität in ein druckfertiges Dossier giessen.' },
    'pro-4-ohren.html': { trakt: 'L', titel: '4-Ohren-Prisma', dauer: '10 Min.', zweck: 'Kommunikations-Missverständnisse humorvoll durch 8 Brillen spiegeln.', nutzen: 'Alltagssätze und berühmte Zitate humorvoll durch die 8 Hör-Brillen von Schulz von Thun filtern.' },
    'https://tausendsassa1000.github.io/oktatonik/SEQ36.38.html?back=prota77': { trakt: 'L', titel: 'Oktatonik SEQ-36', dauer: '10 Min.', zweck: 'Spielerischer Mehrstimm-Sequenzer auf Basis der 8 Pole.', nutzen: 'Spielerisch mehrstimmige Rhythmen und Oktatonik-Muster aus den 8 Polen komponieren.' },
    'protago.html': { trakt: 'L', titel: 'Protago (Drehender Stern)', dauer: '5 Min.', zweck: 'Farb-Spektakel & Verschmelzung ins neutrale Grau.', nutzen: 'Den Stern über alle Achsen wirbeln lassen und das Verschmelzen aller Farben zu Grau erleben.' },
    'puzzle.html': { trakt: 'L', titel: '3D-Stern-Puzzle', dauer: '15 Min.', zweck: '4689 Elementarkörper entspannt Stockwerk für Stockwerk bauen.', nutzen: '4\'689 Bausteine entspannt Stockwerk für Stockwerk zum vollständigen 3D-Stern zusammensetzen.' },
    'https://ka-2.art': { trakt: 'L', titel: 'KA-2 Spiele-Welt', dauer: '10 Min.', zweck: 'Spiele zu Geschicklichkeit, Wissen & Kommunikation.', nutzen: 'Spiele rund um Geschicklichkeit, Wissen und Kommunikation entdecken.' }
  };

  function defaultState() {
    return {
      meta: { version: VERSION, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), kodexAccepted: false },
      session: {
        anliegenTyp: 'balance', tiefe: 'regulaer',
        begleitzettel: null,
        gasStart: { anliegen: '', zielBild: '', plusEins: '', minusEins: '' },
        gasEnde: { score: null, erkenntnis: '', naechsterSchritt: '', pinVorschlag: '' },
        history: new Array()
      },
      poles: { 1: 5, 2: 5, 3: 5, 4: 5, 5: 5, 6: 5, 7: 5, 8: 5, 9: 5, source: 'default' },
      bilanzen: { wachzeit: {}, beduerfnisse: {}, achsen: {}, dilts: {}, ueberlastung: {} },
      rucksack: new Array(),
      projekt: { titel: '', rampe: {}, swotCram: {}, waage: {}, stepByStep: new Array(), businessPlan: {} },
      apps: {}
    };
  }
  let _state = null;
  function loadState() {
    if (_state) return _state;
    const base = defaultState();
    try {
      const raw = global.localStorage.getItem(STORE_KEY) || global.localStorage.getItem(BACKUP_KEY);
      if (raw) { _state = Object.assign(base, JSON.parse(raw)); return _state; }
    } catch (e) {}
    _state = base;
    return _state;
  }
  function saveState(next) {
    _state = next || loadState();
    _state.meta.updatedAt = new Date().toISOString();
    try {
      const s = JSON.stringify(_state);
      global.localStorage.setItem(STORE_KEY, s);
      global.localStorage.setItem(BACKUP_KEY, s);
    } catch (e) {}
    return _state;
  }
  function update(fn) { const st = loadState(); fn(st); return saveState(st); }
  function logVisit(appId, label) {
    update(function (st) {
      st.session.history = st.session.history || new Array();
      st.session.history.push({ appId: appId, label: label || appId, at: new Date().toISOString() });
    });
  }
  function addResource(text, source, pole, meta) {
    if (!text) return;
    update(function (st) {
      st.rucksack = st.rucksack || new Array();
      const item = { text: String(text).trim(), source: source || 'App', pole: pole || 9, at: new Date().toISOString() };
      if (meta && typeof meta === 'object') item.meta = meta;
      st.rucksack.push(item);
    });
  }
  function exportJSON() {
    const blob = new Blob([JSON.stringify(loadState(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'protagonistar-reisepass-' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
  }
  function importJSONFile(file, cb) {
    const r = new FileReader();
    r.onload = function (e) {
      try { const d = JSON.parse(e.target.result); saveState(Object.assign(defaultState(), d)); if (cb) cb(null); }
      catch (err) { if (cb) cb(err); }
    };
    r.readAsText(file);
  }
  function buildFeedbackMailto() {
    const st = loadState(), gs = st.session.gasStart || {}, ge = st.session.gasEnde || {};
    const txt = 'Hallo Stephan,\n\nAnliegen: ' + (gs.anliegen || '-') + '\nZiel (GAS 0): ' + (gs.zielBild || '-') +
      '\nErreichter Stand: ' + (ge.score !== null && ge.score !== '' ? ge.score : '-') + '\nNächster Schritt: ' + (ge.naechsterSchritt || '-') +
      '\nPin-Vorschlag: ' + (ge.pinVorschlag || '-');
    return 'mailto:info@protagonistar.ch?subject=' + encodeURIComponent('Protagonistar Rückmeldung') + '&body=' + encodeURIComponent(txt);
  }
  function injectSharedStyles() {
    if (document.getElementById('prota-core-styles')) return;
    const s = document.createElement('style'); s.id = 'prota-core-styles';
    s.textContent = ':root{--p-bg:#bfbfbf;--p-surface:#d4d4d4;--p-surface-hi:#e2e2e2;--p-border:#8c8c8c;--p-text:#1c1917;--p-muted:#44403c;--p-btn:#525252;--p-btn-hi:#3f3f46;--p-btn-txt:#fafafa;--p-radius:12px}' +
      '.prota-btn{border:1px solid #404040;background:var(--p-btn);color:var(--p-btn-txt);padding:8px 14px;border-radius:9px;font-size:13px;font-weight:600;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}' +
      '.prota-btn:hover{background:var(--p-btn-hi)}.prota-btn-ghost{background:var(--p-surface-hi);color:var(--p-text);border:1px solid var(--p-border)}' +
      '.prota-modal-bg{position:fixed;inset:0;background:rgba(28,25,23,.65);display:none;align-items:center;justify-content:center;padding:14px;z-index:9999}.prota-modal-bg.open{display:flex}' +
      '.prota-modal{background:#dcdcdc;color:var(--p-text);border:1px solid #737373;border-radius:14px;max-width:640px;width:100%;max-height:88dvh;overflow-y:auto;padding:18px}' +
      '.prota-fs-active{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;z-index:9990!important;border-radius:0!important;margin:0!important}';
    document.head.appendChild(s);
  }
  function openEmergencyModal() {
    injectSharedStyles();
    let m = document.getElementById('protaEmergencyModal');
    if (!m) {
      m = document.createElement('div'); m.id = 'protaEmergencyModal'; m.className = 'prota-modal-bg';
      const list = EMERGENCY_CONTACTS.map(function (g) {
        return '<div style="margin-top:10px;padding:10px;background:#e4e4e4;border-radius:9px"><b>' + g.land + '</b><ul style="margin:6px 0 0;padding-left:18px;font-size:13px">' +
          g.items.map(function (i) { return '<li>' + i.name + ': <b>' + i.tel + '</b> (<a href="https://' + i.url + '" target="_blank" rel="noopener">' + i.url + '</a>)</li>'; }).join('') + '</ul></div>';
      }).join('');
      m.innerHTML = '<div class="prota-modal"><div style="display:flex;justify-content:space-between;align-items:center"><b>Sofort-Hilfe & Notfall-Kontakte (CH · DE · AT · LI)</b><button class="prota-btn prota-btn-ghost" onclick="ProtaCore.closeEmergencyModal()">Schliessen</button></div><p style="font-size:13px">Atme 5 Sek. ruhig ein und 5 Sek. weich aus. Du musst jetzt nichts lösen:</p>' + list + '</div>';
      document.body.appendChild(m);
    }
    m.classList.add('open');
  }
  function closeEmergencyModal() { const m = document.getElementById('protaEmergencyModal'); if (m) m.classList.remove('open'); }
  function setBegleitzettel(plan) {
    update(function (st) { st.session.begleitzettel = plan; });
  }
  function completeBegleitStep(href) {
    update(function (st) {
      const bz = st.session.begleitzettel;
      if (!bz || !bz.steps) return;
      bz.steps.forEach(function (s) { if (s.href === href) s.done = true; });
    });
  }
  function addToBasket(href) {
    if (!ROOMS[href]) return false;
    let added = false;
    update(function (st) {
      st.session.korb = st.session.korb || new Array();
      if (st.session.korb.indexOf(href) === -1) { st.session.korb.push(href); added = true; }
    });
    return added;
  }
  function removeFromBasket(href) {
    update(function (st) {
      st.session.korb = (st.session.korb || new Array()).filter(function (x) { return x !== href; });
    });
  }
  function applyBasketToBegleitzettel() {
    update(function (st) {
      const korb = st.session.korb || new Array();
      if (!korb.length) return;
      const steps = korb.map(function (h) {
        const r = ROOMS[h] || { trakt: 'A', titel: h, dauer: '10 Min.', zweck: '' };
        return { href: h, trakt: r.trakt, titel: r.titel, dauer: r.dauer, zweck: r.zweck, done: false };
      });
      st.session.begleitzettel = { titel: 'Eigener Rundgang (Anwendungs-Korb)', desc: 'Deine persönlich vorgemerkten Räume:', cross: '', steps: steps };
    });
  }
  function encodeShareHash(payload) {
    try {
      const bytes = new TextEncoder().encode(JSON.stringify(payload));
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return '#share=' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } catch (e) { return ''; }
  }
  function decodeShareHash(hashStr) {
    try {
      const m = (hashStr || global.location.hash || '').match(/[#&](?:share|state)=([A-Za-z0-9\-_]+)/);
      if (!m) return null;
      let b64 = m[1].replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) { return null; }
  }
  function buildShareUrl(payload) {
    return global.location.href.split('#')[0] + encodeShareHash(payload);
  }
  function renderSessionFooter(id, title) {
    injectSharedStyles(); const el = document.getElementById(id); if (!el) return;
    const st = loadState(), bz = st.session.begleitzettel;
    const curFile = (global.location.pathname.split('/').pop() || '');
    let navHtml = '';
    if (bz && Array.isArray(bz.steps) && bz.steps.length) {
      const idx = bz.steps.findIndex(function (s) { return s.href === curFile; });
      if (idx >= 0) {
        const next = bz.steps[idx + 1];
        const nextBtn = next
          ? '<a class="prota-btn" href="' + next.href + '" onclick="ProtaCore.completeBegleitStep(\'' + curFile + '\')">✓ Erledigt → Station ' + (idx + 2) + ': ' + next.titel + ' →</a>'
          : '<a class="prota-btn" href="index.html#abschluss" onclick="ProtaCore.completeBegleitStep(\'' + curFile + '\')">✓ Rundgang abschliessen → Rezeption →</a>';
        navHtml = '<div style="width:100%;padding:10px 12px;background:#e2e2e2;border:1px solid #737373;border-radius:9px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">' +
          '<span style="font-size:13px"><b>Begleitzettel · Station ' + (idx + 1) + ' von ' + bz.steps.length + ':</b> ' + bz.titel + '</span>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' + nextBtn + '<a class="prota-btn prota-btn-ghost" href="index.html#termin">📅 Termin vereinbaren</a></div></div>';
      }
    }
    el.innerHTML = '<div style="margin-top:20px;padding:14px;background:#d4d4d4;border:1px solid #8c8c8c;border-radius:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' + navHtml +
      '<span><b>' + (title || 'Raum') + '</b> · Stand automatisch gesichert</span>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="prota-btn prota-btn-ghost" onclick="ProtaCore.exportJSON()">↓ Reisepass</button><a class="prota-btn prota-btn-ghost" href="index.html">⌂ Rezeption / Ausgang</a><a class="prota-btn" href="index.html#abschluss">Sitzungs-Abschluss →</a></div></div>';
  }
  function toggleFullscreen(targetEl, btnEl) {
    injectSharedStyles();
    const el = targetEl || document.documentElement;
    const setLbl = function (active) {
      if (!btnEl) return;
      btnEl.textContent = active ? '✕ Vollbild' : '⛶ Vollbild';
      btnEl.classList.toggle('on', active);
    };
    const isCssFs = el.classList.contains('prota-fs-active');
    const isNativeFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    if (isNativeFs) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      el.classList.remove('prota-fs-active');
      setLbl(false);
    } else if (isCssFs) {
      el.classList.remove('prota-fs-active');
      setLbl(false);
    } else if (el.requestFullscreen) {
      el.requestFullscreen().then(function () {
        setLbl(true);
      }).catch(function () {
        el.classList.add('prota-fs-active');
        setLbl(true);
      });
    } else {
      el.classList.add('prota-fs-active');
      setLbl(true);
    }
    if (!el._protaFsBound) {
      el._protaFsBound = true;
      document.addEventListener('fullscreenchange', function () {
        const on = Boolean(document.fullscreenElement) || el.classList.contains('prota-fs-active');
        setLbl(on);
        setTimeout(function () { global.dispatchEvent(new Event('resize')); }, 80);
      });
    }
    setTimeout(function () { global.dispatchEvent(new Event('resize')); }, 80);
  }
  global.ProtaCore = { VERSION: VERSION, POLES: POLES, TRAKTE: TRAKTE, ROOMS: ROOMS, METHODS: METHODS, EMERGENCY_CONTACTS: EMERGENCY_CONTACTS, getState: loadState, saveState: saveState, update: update, logVisit: logVisit, addResource: addResource, setBegleitzettel: setBegleitzettel, completeBegleitStep: completeBegleitStep, addToBasket: addToBasket, removeFromBasket: removeFromBasket, applyBasketToBegleitzettel: applyBasketToBegleitzettel, encodeShareHash: encodeShareHash, decodeShareHash: decodeShareHash, buildShareUrl: buildShareUrl, exportJSON: exportJSON, importJSONFile: importJSONFile, buildFeedbackMailto: buildFeedbackMailto, openEmergencyModal: openEmergencyModal, closeEmergencyModal: closeEmergencyModal, renderSessionFooter: renderSessionFooter, injectSharedStyles: injectSharedStyles, toggleFullscreen: toggleFullscreen };
})(window);
