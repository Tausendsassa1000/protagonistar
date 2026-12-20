  function injectSharedStyles() {
    if (document.getElementById('prota-core-styles')) return;
    const s = document.createElement('style'); s.id = 'prota-core-styles';
    s.textContent = ':root{--p-bg:#bfbfbf;--p-surface:#d4d4d4;--p-surface-hi:#e2e2e2;--p-border:#8c8c8c;--p-text:#1c1917;--p-muted:#44403c;--p-btn:#525252;--p-btn-hi:#3f3f46;--p-btn-txt:#fafafa;--p-radius:12px}' +
      '.prota-btn{border:1px solid #404040;background:var(--p-btn);color:var(--p-btn-txt);padding:8px 14px;border-radius:9px;font-size:13px;font-weight:600;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}' +
      '.prota-btn:hover{background:var(--p-btn-hi)}.prota-btn-ghost{background:var(--p-surface-hi);color:var(--p-text);border:1px solid var(--p-border)}' +
      '.prota-modal-bg{position:fixed;inset:0;background:rgba(28,25,23,.65);display:none;align-items:center;justify-content:center;padding:14px;z-index:9999}.prota-modal-bg.open{display:flex}' +
      '.prota-modal{background:#dcdcdc;color:var(--p-text);border:1px solid #737373;border-radius:14px;max-width:640px;width:100%;max-height:88dvh;overflow-y:auto;padding:18px}';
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
  function renderSessionFooter(id, title) {
    injectSharedStyles(); const el = document.getElementById(id); if (!el) return;
    el.innerHTML = '<div style="margin-top:20px;padding:14px;background:#d4d4d4;border:1px solid #8c8c8c;border-radius:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px"><span><b>' + (title || 'Raum') + '</b> · Stand automatisch gesichert</span><div style="display:flex;gap:8px"><button class="prota-btn prota-btn-ghost" onclick="ProtaCore.exportJSON()">↓ Reisepass</button><a class="prota-btn" href="index.html#abschluss">Zurück zur Rezeption →</a></div></div>';
  }
  global.ProtaCore = { VERSION: VERSION, POLES: POLES, METHODS: METHODS, EMERGENCY_CONTACTS: EMERGENCY_CONTACTS, getState: loadState, saveState: saveState, update: update, logVisit: logVisit, addResource: addResource, exportJSON: exportJSON, importJSONFile: importJSONFile, buildFeedbackMailto: buildFeedbackMailto, openEmergencyModal: openEmergencyModal, closeEmergencyModal: closeEmergencyModal, renderSessionFooter: renderSessionFooter, injectSharedStyles: injectSharedStyles };
})(window);
function update(fn) { const st = loadState(); fn(st); return saveState(st); }
  function logVisit(appId, label) {
    update(function (st) {
      st.session.history = st.session.history ||;
      st.session.history.push({ appId: appId, label: label || appId, at: new Date().toISOString() });
    });
  }
  function addResource(text, source, pole) {
    if (!text) return;
    update(function (st) {
      st.rucksack = st.rucksack ||;
      st.rucksack.push({ text: String(text).trim(), source: source || 'App', pole: pole || 9, at: new Date().toISOString() });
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
      '\nErreichter Stand: ' + (ge.score !== null ? ge.score : '-') + '\nErkenntnis: ' + (ge.erkenntnis || '-') +
      '\nNächster Schritt: ' + (ge.naechsterSchritt || '-') + '\nPin-Vorschlag: ' + (ge.pinVorschlag || '-');
    return 'mailto:info@protagonistar.ch?subject=' + encodeURIComponent('Protagonistar Rückmeldung') + '&body=' + encodeURIComponent(txt);
  }
function defaultState() {
    return {
      meta: { version: VERSION, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), kodexAccepted: false },
      session: {
        anliegenTyp: 'balance', tiefe: 'kompakt',
        gasStart: { anliegen: '', zielBild: '', plusEins: '', minusEins: '' },
        gasEnde: { score: null, erkenntnis: '', naechsterSchritt: '', pinVorschlag: '' },
        history:
      },
      poles: { 1: 5, 2: 5, 3: 5, 4: 5, 5: 5, 6: 5, 7: 5, 8: 5, 9: 5, source: 'default' },
      bilanzen: { wachzeit: {}, beduerfnisse: {}, achsen: {}, dilts: {}, ueberlastung: {} },
      rucksack:,
      projekt: { titel: '', rampe: {}, swotCram: {}, waage: {}, stepByStep:, businessPlan: {} },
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
const EMERGENCY_CONTACTS = [
    {
      land: 'Schweiz (CH)',
      items: [
        { name: 'Die Dargebotene Hand (24/7)', tel: '143', url: '143.ch' },
        { name: 'Sanität / Notruf', tel: '144', url: '144.ch' },
        { name: 'Pro Juventute (Jugend)', tel: '147', url: '147.ch' }
      ]
    },
    {
      land: 'Deutschland (DE)',
      items: [
        { name: 'TelefonSeelsorge (24/7)', tel: '0800 111 0 111', url: 'telefonseelsorge.de' },
        { name: 'TelefonSeelsorge 2', tel: '0800 111 0 222', url: 'telefonseelsorge.de' },
        { name: 'Notruf / Rettung', tel: '112', url: '112.de' }
      ]
    },
    {
      land: 'Österreich (AT)',
      items: [
        { name: 'TelefonSeelsorge AT (24/7)', tel: '142', url: 'telefonseelsorge.at' },
        { name: 'Rettung / Notruf', tel: '144', url: 'roteskreuz.at' },
        { name: 'Rat auf Draht', tel: '147', url: 'rataufdraht.at' }
      ]
    },
    {
      land: 'Liechtenstein (LI)',
      items: [
        { name: 'Die Dargebotene Hand', tel: '143', url: '143.ch' },
        { name: 'Sanität / Notruf', tel: '144', url: 'llv.li' }
      ]
    }
  ];
{
      id: 'baron-muenchhausen',
      titel: 'Baron Münchhausen (Salon der Gelingenden)',
      kategorie: 'Zukunfts-Bild',
      pole:,
      kurz: 'Triff dich gedanklich in einer illustren Runde von Menschen, die das Unmögliche gemeistert haben.',
      anleitung: 'Stell dir ein entspanntes Abendessen vor: Alle Anwesenden – inklusive dir – haben ihre grossen Herausforderungen längst gemeistert. Niemand muss aufschneiden; ihr tauscht gelassen eure besten Erfolgsrezepte aus.',
      impuls: 'Welches eine Rezept verrätst du der Runde heute Abend als dein Erfolgsgeheimnis?'
    },
    {
      id: 'folge-dem-fluss',
      titel: 'Folge dem Fluss (Fibonacci statt Brechstange)',
      kategorie: 'Alltags-Impuls',
      pole:,
      kurz: 'Prüfe, wo bereits unterstützende Strömung wirkt, statt gegen steile Mauern anzurennen.',
      anleitung: 'In der Natur verläuft alles in Kurven und Spiralen, nur der Mensch erzwingt oft die gerade Linie. Wenn ein Weg schon ganz am Anfang extrem steil und zäh wirkt, halte kurz inne und suche den Seitenarm, der bereits in deine Richtung fliesst.',
      impuls: 'Wo zeigt sich in deinem Vorhaben gerade Rückenwind – und wie kannst du ihn nutzen?'
    },
    {
      id: 'kuesse-frage-1',
      titel: 'Systemische Frage: Die gute Ausnahme',
      kategorie: 'Systemische Frage',
      pole:,
      kurz: 'Wann war das Problem zuletzt ein kleines bisschen leiser – und was war da anders?',
      anleitung: 'Kein Problem ist 24 Stunden am Tag gleich stark. Suche nach den Momenten, in denen es dir bereits jetzt etwas leichter fällt. Genau dort liegt dein eigener Schlüssel zur Lösung.',
      impuls: 'Was hast du in diesem leichteren Moment getan, gedacht oder gelassen?'
    },
    {
      id: 'kuesse-frage-2',
      titel: 'Systemische Frage: Was unbedingt bleiben darf',
      kategorie: 'Systemische Frage',
      pole:,
      kurz: 'Bevor du etwas veränderst: Was in deinem Leben soll genau so bleiben, wie es ist?',
      anleitung: 'Nach Steve de Shazer gibt der Blick auf das Bewahrenswerte sofort Halt und Sicherheit. Wenn du weisst, was stabil bleibt, fällt der Mut zur Veränderung im Rest viel leichter.',
      impuls: 'Notiere drei Dinge in deinem Alltag oder deiner Beziehung, die unbedingt bleiben dürfen.'
    }
  ];
{
      id: 'lila-elefant',
      titel: 'Lila Elefant (Positiv-Fokus)',
      kategorie: 'Reframing',
      pole:,
      kurz: 'Formuliere Ziele ohne «Nicht» oder «Weniger», damit dein Gehirn dem Zielbild folgt.',
      anleitung: 'Unser Gehirn arbeitet additiv: Wer «nicht an einen lila Elefanten» denkt, sieht ihn sofort. Ersetze jedes «Ich will nicht mehr…» durch ein konkretes, anziehendes Bild dessen, was stattdessen da sein soll.',
      impuls: 'Formuliere dein aktuelles Ziel in einem positiven Satz ohne jedes Verneinungswort.'
    },
    {
      id: 'muenz-orakel',
      titel: 'Münz-Orakel',
      kategorie: 'Entscheidung',
      pole:,
      kurz: 'Nicht die Münze entscheidet, sondern dein spontanes Gefühl im Moment des Hinsehens.',
      anleitung: 'Wenn zwei Optionen nach gründlichem Abwägen gleich stark bleiben, ordne jeder Seite der Münze eine Wahl zu und wirf sie. Beobachte im Bruchteil einer Sekunde deine Körperreaktion: Erleichterung oder Enttäuschung zeigt dir deine wahre Wahl.',
      impuls: 'Wirf eine Münze und höre ausschliesslich auf deinen ersten Atemzug danach.'
    },
    {
      id: 'swipen',
      titel: 'Gedanken-Swipen',
      kategorie: 'Alltags-Impuls',
      pole:,
      kurz: 'Wische wiederkehrende Grübelschlaufen am Anfang konsequent nach links weg.',
      anleitung: 'Grübelschleifen liefern beim 20. Durchgang keine neue Erkenntnis, sondern stapeln nur Schwere. Sobald der bekannte Gedanke ansetzt, sag innerlich freundlich «Kenn ich schon» und wische ihn wie eine unerwünschte Nachricht weg.',
      impuls: 'Erwische heute dreimal eine Grübelschlaufe in den ersten 5 Sekunden und swipe sie weg.'
    },
    {
      id: 'ueberschreiben',
      titel: 'Erinnerung überschreiben',
      kategorie: 'Reframing',
      pole:,
      kurz: 'Ergänze belastende Rückblicke um deine damaligen Stärken und Überlebenskräfte.',
      anleitung: 'In schweren Erinnerungen speichern wir oft nur den Schmerz und vergessen die Kraft, mit der wir die Situation überstanden haben. Ergänze das innere Bild bewusst um die Ressourcen und Helfer, die dich damals getragen haben.',
      impuls: 'Welche Stärke von damals verdankt dir dein heutiges Ich?'
    },
{
      id: 'problem-check-pole',
      titel: '8-Pole-Check (Zu viel / Zu wenig)',
      kategorie: 'Reframing',
      pole:,
      kurz: 'Prüfe, ob ein Verhalten überdehnt wurde und welcher Gegenpol Ausgleich bringt.',
      anleitung: 'Wenn eine bewährte Strategie nicht mehr wirkt, neigen wir zu «Mehr davon» – bis das Gummiband reisst. Prüfe auf den 4 Achsen (1–8, 2–7, 3–6, 4–5): Wo übertreibe ich gerade, und welche ruhige Gegenpol-Qualität bringt sofort Entspannung?',
      impuls: 'Reduziere heute dein «Mehr davon» um 20 % und lade den Gegenpol ein.'
    },
    {
      id: 'wechsel-waage',
      titel: 'Wechsel-Waage (Was hält / Was zieht)',
      kategorie: 'Entscheidung',
      pole:,
      kurz: 'Gewichte nüchtern, was dich im Bisherigen hält und was dich ins Neue zieht.',
      anleitung: 'Stelle Bisheriges und Neues auf den 8 Ebenen gegenüber und gewichte, was dir wirklich wichtig ist. Oft lässt sich das Beste des Neuen ins Bestehende integrieren – oder ein fairer Verhandlungssatz für den Übergang finden.',
      impuls: 'Nutze die App «Pro-Waage», um deine Entscheidung in Zahlen und Gefühl zu klären.'
    },
    {
      id: 'dilts-ebenen',
      titel: 'Dilts-Ebenen (Ort, Verhalten, Werte, Sinn)',
      kategorie: 'Klärung & Fokus',
      pole:,
      kurz: 'Löse ein Problem eine Stufe höher als dort, wo es entstanden ist.',
      anleitung: 'Prüfe auf den sechs Ebenen (Umfeld -> Verhalten -> Fähigkeiten -> Werte/Glaubenssätze -> Identität -> Sinn/Zugehörigkeit), auf welcher Stufe es klemmt. Eine Veränderung bei Werten oder Zugehörigkeit löst Verhaltens-Knoten oft mühelos.',
      impuls: 'Auf welcher höheren Ebene betrachtet wirkt dein aktuelles Problem plötzlich klein?'
    },
* ============================================================================
   PROTAGONISTAR & KA-2 KOMPETENZZENTRUM – ZENTRALES FUNDAMENT (prota-core.js)
   Version 1.0 · Neutral-25-Theme (#bfbfbf) · Schweizer Rechtschreibung (ss)
   100 % lokal im Browser (localStorage: prota_store_v1) · iframe-kompatibel
   ============================================================================ */

(function (global) {
  'use strict';

  const STORE_KEY = 'prota_store_v1';
  const BACKUP_KEY = 'prota_store_v1_backup';
  const VERSION = '1.0.0';

  /* --------------------------------------------------------------------------
     1. DIE 8 POLE + ZENTRUM 9 (EXAKTE PROTAGONISTAR-SYSTEMATIK)
     -------------------------------------------------------------------------- */
  const POLES = {
    1: {
      id: 1, name: 'Protagonista 1', typ: 'Geniesser', tugend: 'Unschuld & Vertrauen',
      farbeName: 'Rot', hex: '#dc2626', bgSoft: 'rgba(220,38,38,0.13)', textDark: '#7f1d1d',
      gegenpol: 8, partner:, ladung: 'Yin / passiv', element: 'Erde (Kühle)',
      frage: 'Wodurch und durch wen entsteht Sicherheit?',
      impuls: 'Achte auf Ressourcen, Sicherheit und Wohlbefinden – und erkenne, wo dein Einfluss endet und Vertrauen beginnt.'
    },
    2: {
      id: 2, name: 'Protagonista 2', typ: 'Spezialist', tugend: 'Hingabe & Sorgfalt',
      farbeName: 'Blau', hex: '#2563eb', bgSoft: 'rgba(37,99,235,0.13)', textDark: '#1e3a8a',
      gegenpol: 7, partner:, ladung: 'Yin / passiv', element: 'Wasser (Tiefe)',
      frage: 'Weswegen und mit wem gehe ich in die Tiefe?',
      impuls: 'Versenke dich in die Stille, vertiefe deine Fähigkeiten mit Sorgfalt, ohne dich im Leid zu verlieren.'
    },
    3: {
      id: 3, name: 'Protagonista 3', typ: 'Inszenierer', tugend: 'Tapferkeit & Reflexion',
      farbeName: 'Magenta', hex: '#db2777', bgSoft: 'rgba(219,39,119,0.13)', textDark: '#831843',
      gegenpol: 6, partner:, ladung: 'Yang / aktiv', element: 'Wasser (Oberfläche)',
      frage: 'Wer bin ich darin und wozu stehe ich ein?',
      impuls: 'Sei wachsam, prüfe Konventionen und geh tapfer deinen individuellen Weg.'
    },
    4: {
      id: 4, name: 'Protagonista 4', typ: 'Bewahrer', tugend: 'Standhaftigkeit & Ehrung',
      farbeName: 'Schwarz', hex: '#1f2937', bgSoft: 'rgba(31,41,55,0.14)', textDark: '#111827',
      gegenpol: 5, partner:, ladung: 'Yang / aktiv', element: 'Erde (Dunkelheit)',
      frage: 'Warum ist das so gewachsen und woher kommt es?',
      impuls: 'Bewahre und achte bewährte Werte, schaffe verlässliche Strukturen und vermittle sie weiter.'
    },
    5: {
      id: 5, name: 'Protagonista 5', typ: 'Optimierer', tugend: 'Weisheit & Weitblick',
      farbeName: 'Weiss', hex: '#f8fafc', bgSoft: 'rgba(248,250,252,0.55)', textDark: '#0f172a',
      gegenpol: 4, partner:, ladung: 'Yin / passiv', element: 'Feuer (Licht)',
      frage: 'Wofür ist das gut und wohin führt die Entwicklung?',
      impuls: 'Betrachte das Ganze mit Weitblick und forme die Welt durch kluge Erkenntnis zu einem besseren Ort.'
    },
    6: {
      id: 6, name: 'Protagonista 6', typ: 'Mitstreiter', tugend: 'Verbundenheit & Resonanz',
      farbeName: 'Grün', hex: '#16a34a', bgSoft: 'rgba(22,163,74,0.13)', textDark: '#14532d',
      gegenpol: 3, partner:, ladung: 'Yin / passiv', element: 'Luft (Resonanz)',
      frage: 'Für wen wirkt es und woran erkennen wir das Gemeinsame?',
      impuls: 'Sei ein wohlwollender Teil der Gemeinschaft und unterstütze andere beim gemeinsamen Gelingen.'
    },
    7: {
      id: 7, name: 'Protagonista 7', typ: 'Kreativer', tugend: 'Zuversicht & Freiheit',
      farbeName: 'Yellow', hex: '#eab308', bgSoft: 'rgba(234,179,8,0.18)', textDark: '#713f12',
      gegenpol: 2, partner:, ladung: 'Yang / aktiv', element: 'Luft (Austausch)',
      frage: 'Wieso nicht anders und wie viel Spielraum besteht?',
      impuls: 'Vermittle spielerisch zwischen Welten, öffne neue Perspektiven und sorge für Freude und Optimismus.'
    },
    8: {
      id: 8, name: 'Protagonista 8', typ: 'Leader', tugend: 'Gerechtigkeit & Verantwortung',
      farbeName: 'Cyan', hex: '#0891b2', bgSoft: 'rgba(8,145,178,0.14)', textDark: '#164e63',
      gegenpol: 1, partner:, ladung: 'Yang / aktiv', element: 'Feuer (Wärme)',
      frage: 'Wie packen wir es an und wieweit geht unsere Verantwortung?',
      impuls: 'Nutze deine Stärke als faires Vorbild, übernimm Verantwortung und sorge für Schutz und Befähigung.'
    },
    9: {
      id: 9, name: 'Zentrum 9 (Oktaeder)', typ: 'Neutraler Beobachter', tugend: 'Ausgleich & Ganzheit',
      farbeName: 'Neutralgrau', hex: '#737373', bgSoft: 'rgba(115,115,115,0.15)', textDark: '#1e293b',
      gegenpol: 9, partner:, ladung: 'Mitte / Ruhezustand', element: 'Äther / Raum',
      frage: 'Was zeigt sich, wenn ich einen Schritt in die ruhige Mitte zurücktrete?',
      impuls: 'Sei allem gegenüber offen, behandle jeden Anteil gleichwertig und integriere Gegensätze zu einem Ganzen.'
    }
  };

  /* --------------------------------------------------------------------------
     2. METHODEN-, METAPHERN- & SYSTEMISCHES FRAGEN-ARCHIV
        (Einfach editierbar – auch für tägliche Social-Media-Impulse nutzbar)
     -------------------------------------------------------------------------- */
  const METHODS = [
    {
      id: 'wunderfrage',
      titel: 'Wunderfrage',
      kategorie: 'Zukunfts-Bild',
      pole:,
      kurz: 'Versetzt dich in eine Morgenstunde, in der dein Problem über Nacht gelöst wurde.',
      anleitung: 'Stell dir vor, du schläfst heute Nacht ein und ein Wunder geschieht: Dein Anliegen ist gelöst – doch du weisst es beim Aufwachen noch nicht. Woran genau würdest du als Erstes merken, dass etwas anders ist? Wer in deinem Umfeld würde es zuerst bemerken und wie würde diese Person reagieren?',
      impuls: 'Notiere drei winzige Zeichen dieses Morgens und setze heute eines davon probehalber um.'
    },
    {
      id: 'traum-rede',
      titel: 'Traum-Rede',
      kategorie: 'Zukunfts-Bild',
      pole:,
      kurz: 'Halte aus der gelösten Zukunft heraus eine kurze Ansprache darüber, wie es gelungen ist.',
      anleitung: 'Versetze dich ein Jahr in die Zukunft. Du stehst vor wohlwollenden Menschen und erzählst, wie du deine aktuelle Herausforderung gemeistert hast. Welcher Perspektivenwechsel war entscheidend? Welches alte Muster hast du verabschiedet und wer oder was hat dich gestärkt?',
      impuls: 'Schreibe die ersten drei Sätze deiner Rede so, als wäre alles bereits geschafft.'
    },
    {
      id: 'zeitmaschine',
      titel: 'Problem-Zeitmaschine',
      kategorie: 'Zukunfts-Bild',
      pole:,
      kurz: 'Reise entlang deines Lösungswegs vor und zurück und nimm die Energie der Lösung mit.',
      anleitung: 'Steige in eine Zeitmaschine, die ausschliesslich innerhalb deines aktuellen Themas bis zur Lösung reist. Halte in 1 Monat, in 3 Monaten und am Zielpunkt an. Spüre in jedem Halt, wie sich die Erleichterung anfühlt, und nimm diese Ruhe als Geschenk mit zurück ins Heute.',
      impuls: 'Welche Entscheidung triffst du heute anders, wenn du die Ruhe vom Zielpunkt bereits in dir trägst?'
    },
    {
      id: 'roter-faden',
      titel: 'Roter Faden',
      kategorie: 'Klärung & Fokus',
      pole:,
      kurz: 'Suche im verworrenen Knäuel den einen Leitfaden, an dem alles hängt.',
      anleitung: 'Wenn viele Probleme gleichzeitig ziehen, verstärkt hektisches Zerren an allen Enden nur die Knoten. Tritt in die ruhige Mitte 9 und frage: Welches eine Grundthema verbindet diese Baustellen? Oft ist es genau der Faden, den man zuerst ausgeschlossen hat.',
      impuls: 'Benenne das gemeinsame Grundthema in einem einzigen schlichten Satz.'
    },
    {
      id: 'zurueck-nach-vorne',
      titel: 'Zurück nach vorne (Keller aufräumen)',
      kategorie: 'Klärung & Fokus',
      pole:,
      kurz: 'Räume offene Altlasten und hinderliche Glaubenssätze auf, bevor du gross startest.',
      anleitung: 'Entwicklung verläuft nicht geradeaus, sondern in Kreisbahnen. Bevor du den nächsten grossen Schritt gehst, schau kurz in den Keller: Welche unerledigte Aufgabe, welches unausgesprochene Wort oder welcher alte Glaubenssatz hält dich noch wie ein Strick zurück?',
      impuls: 'Wähle eine kleine Altlast und schliesse sie heute bewusst ab.'
    },
    {
      id: 'ein-fach',
      titel: 'Ein-Fach-Prinzip',
      kategorie: 'Klärung & Fokus',
      pole:,
      kurz: 'Trenne vermischte Themen in saubere Einzelfächer und öffne immer nur eines.',
      anleitung: 'Ist eine Situation scheinbar unlösbar, sind meist mehrere Themen ineinander verhakt. Sortiere dein Anliegen in getrennte Fächer (z. B. Finanzen, Beziehung, Zeit, Selbstwert). Schliesse alle Fächer bis auf eines und widme dich nur diesem einen.',
      impuls: 'Welches einzige Fach öffnest du heute für 20 Minuten?'
    },
    {
      id: 'problem-ressource',
      titel: 'Problem-Vorteil- & Ressourcen-Check',
      kategorie: 'Reframing',
      pole:,
      kurz: 'Entdecke den verborgenen Schutz und die Kraftquelle hinter dem scheinbaren Hindernis.',
      anleitung: 'Jedes Problem trägt seine eigene Gegenkraft in sich und hat oft eine positive Schutzfunktion erfüllt (z. B. vor Überforderung bewahrt). Würdige, wovor dich das Problem bisher geschützt hat, bevor du es verabschiedest.',
      impuls: 'Wofür war dieses Hindernis bisher heimlich nützlich – und wie kannst du diesen Schutz ab heute gesünder gewährleisten?'
    },
    {
     
