'use strict';
(() => {
  const english = document.documentElement.lang === 'en';
  const copy = english ? window.PLAY_GUIDE_EN : window.PLAY_GUIDE_DE;
  const t = value => english ? (window.PLAY_UI_EN[value] || value) : value;
  const explainLabel = label => english ? 'Explain ' + label : label + ' erklären';
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const features = {
    profiles:['Profile & Slots','▤','Mit einem vorausgewählten Profil anfangen. Eigene Einstellungen für später speichern.'],
    community:['Community-Profile · UV Try','☆','Dein GPU-Modell ist vorausgewählt. Profile aussuchen, testen und bewerten, ohne eine eigene Kurve zu bauen.'],
    pilot:['UV Pilot','▷','Das passende Profil automatisch verwenden, sobald Play dein Spiel erkennt.'],
    library:[english ? 'Game Library' : 'Spielebibliothek','⊞','Spiele und Profile zuordnen. Für jedes Spiel die passende Einstellung finden.'],
    dcc:['DCC','◇','Den GPU-Takt an die tatsächliche Last im Spiel anpassen und unnötigen Verbrauch reduzieren.'],
    stabilizer:['Stabilizer','♢','Nach erkannten Treiberabstürzen automatisch nachjustieren. Für Spielprofile und globale Profile.'],
    startup:['Startprofil','↥','Gespeicherte GPU-Einstellungen bei der Windows-Anmeldung anwenden. Danach beendet sich der Startprozess.'],
    hz:['Smart Hz','↻','Auf dem Desktop eine niedrigere Bildwiederholrate, beim Spielen wieder die native Rate.'],
    curve:[english ? "Curve editor" : "Kurveneditor","⌁",english ? "Preview the curve as you drag and see where an offset limit makes the line rise again." : "Sieh beim Ziehen, wo die Flatline hält und wo eine Offsetgrenze die Kurve wieder ansteigen lässt."],
    scanner:['Voltage Step Scanner','⌕','Spannungspunkte und Takt unter Testlast prüfen. Ergebnisse für die eigene Optimierung nutzen.'],
    autouv:['NVIDIA Auto-UV','↘','Einen Ausgangspunkt aus der Werkskurve deiner GPU ermitteln und als Profil übernehmen.'],
    fan:[english ? 'Fan curve' : 'Lüfterkurve','✣','Lüfterkurven abstimmen. Bei 0% die automatische Kühlung der GPU nutzen.'],
    advanced:[english ? 'Advanced curve options' : 'Erweiterte Kurvenoptionen','⚒',english?'Choose how Play applies presets and compare the draft with the curve reported by the driver.':'Wähle die Methode für Vorgaben und vergleiche den Entwurf mit der zurückgelesenen Kurve.'],
    expert:[english ? 'Advanced GPU Tuning' : 'Erweitertes GPU-Tuning','±','Zusätzliche experimentelle Takt- und Spannungsparameter für erfahrene Nutzer.'],
    overlay:[english ? 'Telemetry & Overlay' : 'Messwerte & Overlay','▥','Bildrate, Verbrauch und Temperaturen im Blick behalten. Veränderungen beim Spielen sehen.'],
    settings:[english ? 'Settings & GPU' : 'Einstellungen & GPU','⚙','Die gewünschte GPU wählen und allgemeine Einstellungen zentral finden.'],
    updates:['Updates','↓','Neue Play-Versionen prüfen, herunterladen und nach Bestätigung installieren.'],
    diagnostics:[english ? 'Diagnostics & help' : 'Diagnose & Hilfe','≡','Ein Problem nachvollziehbar beschreiben und passende Diagnosedaten zusammenstellen.'],
    vram:[english ? "VRAM Task Manager" : "VRAM Taskmanager","▦",english ? "See how much graphics memory each app uses on your card." : "Sieh nach, wie viel Grafikspeicher jede App auf deiner Karte belegt."],
    background:[english ? "Background apps" : "Hintergrund-Apps","☷",english ? "Choose which apps Play may close and which should skip Windows startup." : "Lege fest, welche Apps Play schließen darf und welche beim nächsten Anmelden pausieren."],
    power:[english ? "Game power limit" : "Powerlimit für Spiele","ϟ",english ? "Set a shared power limit for games and make exceptions for individual titles." : "Lege ein gemeinsames Powerlimit für Spiele fest und passe es bei Bedarf für einzelne Titel an."],
    exit:[english ? "Keep profile on exit" : "Profil beim Beenden behalten","↗",english ? "Close Play and keep using the active curve." : "Play schließen und mit der aktiven Kurve weiterspielen."],
    hotkeys:[english ? "Hotkeys and CMD" : "Hotkeys und CMD","⌨",english ? "Switch slots, restore GPU defaults or toggle the overlay while Play is in the tray." : "Rufe Profilplätze, GPU-Standard und Overlay auf, während Play im Tray läuft."],
    vix:[english ? "Vix and VBIOS limits" : "Vix und VBIOS-Grenzen","±",english ? "Compare driver and ROM offset limits and see which options your GPU supports." : "Vergleiche die Offsetgrenzen von Treiber und ROM und prüfe, welche Optionen deine GPU unterstützt."],
    experimental:[english ? "Experimental features" : "Experimentelle Funktionen","⚙",english ? "Find Vix setup and learn how to enable Advanced GPU Tuning and custom Stabilizer rules." : "Finde die Vix-Einrichtung und erfahre, wie du erweitertes GPU-Tuning und eigene Stabilizer-Regeln freischaltest."]
  };
  const categories = {
    entry:{name:'Einstieg',description:'Mit Profilen anfangen, Erfahrungen aus der Community nutzen und Spiele zuordnen.',items:['profiles','community','pilot','library']},
    automatic:{name:english?'Automation & efficiency':'Automatik & Effizienz',description:english?'Choose what happens at sign-in, in games and when you exit Play.':'Lege fest, was bei der Anmeldung, im Spiel und beim Beenden von Play passiert.',items:['startup','exit','power','dcc','stabilizer','hz']},
    tuning:{name:'Feintuning',description:'Eigene Kurven und Tests oder ein Ausgangspunkt mit Auto-UV. Dazu Lüfter und Advanced GPU Tuning.',items:['curve','autouv','scanner','fan','expert','advanced']},
    tools:{name:english?'Memory & monitoring':'Speicher & Messwerte',description:english?'Check memory use, monitor your GPU and understand its limits.':'Prüfe die Speicherbelegung, beobachte Messwerte und lerne die Grenzen deiner GPU kennen.',items:['vram','background','overlay','vix']},
    overview:{name:english?'Settings & help':'Einstellungen & Hilfe',description:english?'Select a GPU and language, set shortcuts, check for updates or investigate a problem.':'Wähle GPU und Sprache, richte Tastenkürzel ein, suche Updates oder grenze ein Problem ein.',items:['settings','experimental','hotkeys','updates','diagnostics']}
  };
  // Hotspots use percentages of the unchanged product capture, never reconstructed UI.
  const s = (feature, control, rect, label) => ({feature,control,rect,label});
  const screens = {
  };
  Object.values(features).forEach(feature=>{feature[0]=t(feature[0]);feature[2]=t(feature[2]);});
  // Public guide text is also searchable without duplicating these descriptions.
  window.PLAY_SEARCH_FEATURES = Object.entries(features).map(([id, feature]) => ({
    title: feature[0],
    keywords: ({
      experimental:'Experimentelle Funktionen Experimental features Enhanced Stabilizer Erweiterter Stabilizer',
      vram:'VRAM Taskmanager VRAM Task Manager GPU preference iGPU VRAM optimieren Optimize VRAM',
      background:'Hintergrund-Apps Background apps Autostart pausieren Pause startup',
      vix:'Vix GPU-Offset-Untergrenze GPU offset floor GPU offset ceiling VBIOS',
      startup:'Tray Startprofil Windows Anmeldung startup profile sign-in',fan:'FanControl GPU Auto',
      curve:'Flatline Kurveneditor Curve editor Kurvenvorschau Live-Vorschau Live preview 875 mV Gradient Readback',
      settings:'Sprache Language Einstellungen Settings',overlay:'CASO Reflex Multi-GPU',hotkeys:'CMD Tastenkürzel Hotkeys',
      power:'Powerlimit Spiele Game power limit',exit:'Tray Profil behalten Keep profile'
    })[id] || '',
    text: [feature[2], ...Object.values(copy[id]).flat(Infinity)].filter(value => typeof value === 'string').join(' '),
    url: (english ? 'features.html' : 'funktionen.html') + '#feature-' + id
  }));
  Object.values(categories).forEach(category=>{category.name=t(category.name);category.description=t(category.description);});
  Object.values(screens).forEach(screen=>{screen.alt=t(screen.alt);screen.caption=t(screen.caption);screen.spots.forEach(spot=>spot.label=t(spot.label));});
  const localizedScreens = english ? window.PLAY_SCREENS_EN : window.PLAY_SCREENS_DE;
  for (const [key, screen] of Object.entries(localizedScreens)) {
    screens[key] = {...screen, spots:screen.spots.map(values=>s(...values))};
  }
  const languageLink = document.querySelector('[data-language-switch]');
  const languagePage = languageLink?.getAttribute('href').split('#')[0];
  function syncLanguageLink() {
    if (languageLink) languageLink.href = languagePage + location.hash;
  }
  syncLanguageLink();
  window.addEventListener('hashchange',syncLanguageLink);
  const featureScreens = {
    startup:'tray',profiles:'profiles',community:'community',pilot:'pilot',library:'main',dcc:'dcc',stabilizer:'stabilizer',hz:'main',
    curve:'curve',autouv:'curve',scanner:'curve',fan:'fan',overlay:'overlay',settings:'settings',updates:'settings',
    diagnostics:'settings',experimental:'experimental',expert:'expert',advanced:'advanced',vram:'vram',background:'background',vix:'vix',power:'power',exit:'exit',hotkeys:'hotkeys'
  };
  const related = {
    startup:['exit','profiles','settings'], profiles:['community','curve','pilot','startup','exit','hotkeys'], community:['profiles','curve','scanner'],
    pilot:['library','power','profiles'], library:['pilot','power','stabilizer'], dcc:['stabilizer','overlay'], stabilizer:['dcc','library','curve'],
    hz:['settings'], curve:['vix','profiles','community','autouv','scanner','expert','advanced'], autouv:['profiles','curve','scanner'],
    advanced:['curve','expert','vix','settings','hotkeys'], scanner:['autouv','community','curve'], fan:['vix','settings'], expert:['experimental','curve','vix','stabilizer'],
    overlay:['vram','hotkeys','settings'], experimental:['expert','vix','stabilizer','settings'], settings:['experimental','vram','hotkeys','startup','exit','updates','diagnostics'], updates:['settings','diagnostics'], diagnostics:['settings'],
    vram:['background','overlay','settings'], background:['vram','settings'], vix:['experimental','curve','fan','expert'], power:['library','pilot','profiles'],
    exit:['startup','hotkeys','profiles'], hotkeys:['profiles','overlay','exit']
  };
  const articles = {
    curve:'21161',vix:'21161',stabilizer:'2113',settings:'2116',exit:'2116',power:'2115',
    startup:'2117',fan:'2117',dcc:'2117',
    vram:'2114',background:'2114',hotkeys:'21171',overlay:'2112',community:'2112'
  };
  const dialog = $('#feature-dialog');
  const tooltip = $('#control-tooltip');
  let currentFeature = null;
  let trail = [];
  let originalFocus = null;
  let tooltipAnchor = null;
  let tooltipFeature = null;
  let showAreas = false;
  const examples = {
    settings:[['settings',english?'Settings':'Einstellungen'],['general',english?'General & language':'Allgemein & Sprache']],
    curve:[['curve','Editor'],['mode',english?'Mode & correction':'Modus & Korrektur'],['curve1980','1980 MHz'],['curve2265','2265 MHz'],['save',english?'Apply & save':'Anwenden & speichern']],
    startup:[['tray',english?'Tray menu':'Tray-Menü'],['exit',english?'Profile slot':'Profilplatz']],
    profiles:[['profiles',english?'Profile editor':'Profileditor'],['newprofile',english?'Assign a slot':'Slot belegen'],['exit',english?'Keep on exit':'Beim Beenden behalten'],['tray',english?'Tray menu':'Tray-Menü']],
    pilot:[['pilot',english?'Desktop profile':'Desktopprofil'],['power',english?'Game power limit':'Powerlimit für Spiele']],
    dcc:[['dcc',t('Keine Wiederherstellung nötig')],['dccrecover',t('Wiederherstellung erforderlich')]],
    vram:[['vram',english?'Memory by app':'Speicher pro App'],['background',features.background[0]]],
    exit:[['exit',english?'Profile slot':'Profilplatz'],['tray',english?'Tray menu':'Tray-Menü']],
    vix:[['vix',english?'Offset limits':'Offsetgrenzen'],['clock',english?'Clock & idle':'Takt & Leerlauf'],['vixfan',english?'Fan curve':'Lüfterkurve'],['resetfans',english?'Reset fans':'Lüfter zurücksetzen']],
    overlay:[['overlay',english?'Display':'Anzeige'],['dual',english?'Two GPUs':'Zwei GPUs'],['reflex','Reflex FPS']]
  };
  let view, sourceHash;
  function examplesMarkup(id) {
    if (!examples[id]) return '';
    return `<div class="curve-examples" role="group" aria-label="${english?'Examples':'Beispiele'}">${examples[id].map(([key,label])=>
      `<button type="button" class="quiet" data-example="${key}" aria-pressed="${key===view}">${esc(label)}</button>`).join('')}</div>`;
  }
  function articleLink(id) {
    if (!articles[id]) return '';
    const article = ['mode','tray'].includes(view) ? '2117' : id === 'vix' && view !== 'vix' ? '2113' : articles[id];
    const url = (english?'news.html':'neuigkeiten.html') + '#updates-' + article;
    return `<a class="text-link guide-article" href="${url}">${english?'Read the illustrated guide':'Zum Beitrag mit Beispielen'} ↗</a>`;
  }
  function hotspotMarkup(spot, index, screenKey, highlighted) {
    const [x,y,w,h] = spot.rect;
    const label = spot.label || features[spot.feature][0];
    return `<button type="button" class="image-hotspot${highlighted === spot.feature ? ' feature-highlight' : ''}" data-screen="${screenKey}" data-feature="${spot.feature}" data-spot="${index}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-label="${esc(explainLabel(label))}" aria-haspopup="dialog" aria-expanded="false" aria-controls="control-tooltip"></button>`;
  }
  function screenMarkup(key, highlighted) {
    const screen = screens[key];
    return `<img src="assets/${screen.file}?v=20261220-guide-2117" alt="${esc(screen.alt)}" width="${screen.width}" height="${screen.height}">${screen.spots.map((spot,index)=>hotspotMarkup(spot,index,key,highlighted)).join('')}`;
  }
  function setCategory(key, focus=false) {
    if (!Object.hasOwn(categories,key)) return false;
    const category = categories[key];
    document.querySelectorAll('[data-category]').forEach(button=>{
      const selected = button.dataset.category === key;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    });
    $('#feature-panel').setAttribute('aria-labelledby','category-'+key);
    $('#category-description').textContent = category.description;
    const grid = $('#feature-grid');
    grid.classList.toggle('four',category.items.length === 4);
    grid.innerHTML = category.items.map(id=>`<button class="feature-card" data-open="${id}"><span class="card-icon" aria-hidden="true">${features[id][1]}</span><h3>${esc(features[id][0])}<span aria-hidden="true">↗</span></h3><p>${esc(features[id][2])}</p></button>`).join('');
    return true;
  }
  function closeTooltip(restoreFocus=false) {
    if (tooltip.matches(':popover-open')) tooltip.hidePopover();
    if (tooltipAnchor) {
      tooltipAnchor.setAttribute('aria-expanded','false');
      if (restoreFocus && tooltipAnchor.isConnected) tooltipAnchor.focus({preventScroll:true});
    }
    tooltipAnchor = null;
    tooltipFeature = null;
  }
  function positionTooltip() {
    if (!tooltipAnchor || !tooltip.matches(':popover-open')) return;
    const anchor = tooltipAnchor.getBoundingClientRect();
    const box = tooltip.getBoundingClientRect();
    const gap = 12;
    const maxLeft = Math.max(gap, window.innerWidth - box.width - gap);
    let left = anchor.right + gap;
    if (left > maxLeft) left = anchor.left - box.width - gap;
    let top = anchor.top + anchor.height/2 - box.height/2;
    if (left < gap) {
      left = Math.min(Math.max(anchor.left,gap),maxLeft);
      top = anchor.bottom + gap;
      if (top + box.height > window.innerHeight - gap) top = anchor.top - box.height - gap;
    }
    tooltip.style.left = Math.min(Math.max(gap,left),maxLeft)+'px';
    tooltip.style.top = Math.max(gap, Math.min(top,window.innerHeight-box.height-gap))+'px';
  }
  function showTooltip(anchor, toggle=true) {
    if (toggle && tooltipAnchor === anchor && tooltip.matches(':popover-open')) {closeTooltip();return;}
    const screen = screens[anchor.dataset.screen];
    const spot = screen?.spots[Number(anchor.dataset.spot)];
    if (!spot || !Object.hasOwn(copy,spot.feature)) return;
    closeTooltip();
    const topic = copy[spot.feature];
    const container = dialog.open ? dialog : document.body;
    if (tooltip.parentElement !== container) container.append(tooltip);
    const control = Number.isInteger(spot.control) ? topic.controls[spot.control] : null;
    $('#tooltip-title').textContent = spot.label || (control ? control[0] : features[spot.feature][0]);
    $('#tooltip-copy').textContent = control ? control[1] : `${topic.purpose} ${topic.benefit}`;
    tooltipAnchor = anchor;
    tooltipFeature = spot.feature;
    anchor.setAttribute('aria-expanded','true');
    const more = $('#tooltip-more');
    more.hidden = currentFeature === spot.feature;
    more.textContent = featureScreens[spot.feature] && featureScreens[spot.feature] !== 'main' ? t('Fenster & alle Erklärungen öffnen ↗') : t('Mehr zu dieser Funktion ↗');
    tooltip.showPopover();
    positionTooltip();
    // Focus makes the click-open explanation reachable with keyboard and screen readers.
    $('#close-tooltip').focus({preventScroll:true});
  }
  function renderFeature(id, preserveScroll=false) {
    const topic = {...copy[id], ...copy[id].views?.[view]};
    const key = view;
    const screen = key ? screens[key] : null;
    const ownWindow = key === id || Boolean(examples[id]);
    const contextLabel = ownWindow ? t('Im Originalfenster') : key === 'main' ? t('Im Hauptfenster') : key === 'curve' ? t('Im Kurveneditor') : t('In den Einstellungen');
    const visual = `<div>${examplesMarkup(id)}<div class="image-instruction"><span>${contextLabel}: ${t("Optionen anklicken")}</span><button class="quiet" data-areas aria-pressed="${showAreas}">${t(showAreas?'Klickbereiche ausblenden':'Klickbereiche zeigen')}</button></div><figure class="original-screen ${screen.shape}"${['mode','tray'].includes(key) ? ` style="max-width:${screen.width}px"` : ''}>${['wide','dcc'].includes(screen.shape)?`<p class="scroll-hint">${t("Fenster seitlich wischen oder mit den Pfeiltasten bewegen →")}</p>`:''}<div class="image-scroll"${['wide','dcc'].includes(screen.shape)?` tabindex="0" role="region" aria-label="${t("Originalfenster, auf kleinen Bildschirmen horizontal scrollbar")}"`:''}><div class="hotspot-image ${screen.shape}">${screenMarkup(key,ownWindow?null:id)}</div></div><figcaption>${esc(screen.caption)} <a href="assets/${esc(screen.file)}" rel="noopener" target="_blank">${english?"Full size":"Originalgröße"} ↗</a></figcaption></figure>${!ownWindow && (key !== 'main' || id === 'fan') ? `<p class="screen-note">${t("Die Aufnahme zeigt den Zugang zu")} ${esc(features[id][0])}. ${t("Die Optionen der Funktion findest du unten erklärt.")}</p>`:''}</div>`;
    $('#dialog-title').textContent = features[id][0];
    dialog.dataset.feature = id;
    $('#back-dialog').hidden = trail.length === 0;
    $('#dialog-body').innerHTML = `<header class="feature-intro"><p class="eyebrow">${Object.values(categories).find(category=>category.items.includes(id)).name.toUpperCase()}</p><p>${esc(topic.purpose)}</p></header>${topic.scenario ? `<aside class="scenario-inline"><h3>${esc(topic.scenarioTitle)}</h3><p>${esc(topic.scenario)}</p></aside>`:''}<div class="feature-layout">${visual}<aside class="feature-summary"><h3>${t("Was bringt dir das?")}</h3><p>${esc(topic.benefit)}</p><h3>${t("So nutzt du es in Play")}</h3><p>${esc(topic.how)}</p><p class="notice">${esc(topic.limit)}</p><div class="related-features" aria-label="${t("Passende Funktionen")}">${related[id].map(next=>`<button data-open="${next}">${esc(features[next][0])} ↗</button>`).join('')}</div>${articleLink(id)}</aside></div><section class="function-reference"><h3>${t("Die Optionen, einzeln erklärt.")}</h3><div class="control-explanations">${topic.controls.map(([title,text])=>`<details><summary>${esc(title)}</summary><p>${esc(text)}</p></details>`).join('')}</div></section>`;
    if (!preserveScroll) dialog.scrollTop = 0;
  }
  function syncFeatureLink() {
    const hash = currentFeature === 'curve' && view === 'mode' ? '#feature-curve-mode' : '#feature-' + currentFeature;
    if (location.hash !== hash) history.replaceState(history.state, '', hash);
    syncLanguageLink();
  }
  function openFeature(id, navigatingBack=false, initialView=null) {
    if (!Object.hasOwn(features,id)) return false;
    closeTooltip();
    if (!dialog.open) {
      originalFocus = document.activeElement;
      sourceHash = location.hash.startsWith('#feature-') ? '' : location.hash;
      trail = [];
    } else if (!navigatingBack && currentFeature && currentFeature !== id) {
      trail.push(currentFeature);
    }
    currentFeature = id;
    view = examples[id]?.some(([key])=>key===initialView) ? initialView : featureScreens[id];
    syncFeatureLink();
    renderFeature(id);
    if (!dialog.open) {dialog.showModal();document.body.classList.add('modal-open');}
    $('#close-dialog').focus({preventScroll:true});
    return true;
  }
  function setAreas() {
    showAreas = !showAreas;
    document.body.classList.toggle('show-hotspots',showAreas);
    document.querySelectorAll('#show-hotspots,[data-areas]').forEach(button=>{
      button.setAttribute('aria-pressed',String(showAreas));
      button.textContent = t(showAreas ? 'Klickbereiche ausblenden' : 'Klickbereiche zeigen');
    });
  }
  if ($('#main-screen')) $('#main-screen').innerHTML = screenMarkup('main');
  if ($('#category-tabs')) {
    $('#category-tabs').innerHTML = Object.entries(categories).map(([key,category])=>`<button id="category-${key}" role="tab" data-category="${key}" aria-controls="feature-panel" aria-selected="false" tabindex="-1">${category.name}</button>`).join('');
    setCategory('entry');
  }
  document.addEventListener('click',event=>{
    const button = event.target.closest('button');
    if (button?.dataset.example && examples[currentFeature]?.some(([key])=>key===button.dataset.example)) {
      closeTooltip();
      view = button.dataset.example;
      syncFeatureLink();
      renderFeature(currentFeature,true);
      dialog.querySelector('[data-example="'+view+'"]').focus({preventScroll:true});
      return;
    }
    if (button?.hasAttribute('data-spot')) {showTooltip(button);return;}
    if (button?.dataset.open) {openFeature(button.dataset.open,false,button.dataset.view);return;}
    if (button?.dataset.category) {closeTooltip();setCategory(button.dataset.category);return;}
    if (button?.id === 'close-tooltip') {closeTooltip(true);return;}
    if (button?.id === 'tooltip-more') {const id=tooltipFeature;closeTooltip(true);openFeature(id);return;}
    if (button?.id === 'show-hotspots' || button?.hasAttribute('data-areas')) {closeTooltip();setAreas();return;}
    if (button?.id === 'close-dialog') {dialog.close();return;}
    if (button?.id === 'back-dialog' && trail.length) {openFeature(trail.pop(),true);return;}
    if (tooltipAnchor && !tooltip.contains(event.target)) closeTooltip();
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  $('#category-tabs')?.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    const keys = Object.keys(categories);
    const index = keys.indexOf(event.target.dataset.category);
    if (index < 0) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? keys.length-1 : (index+(event.key==='ArrowRight'?1:-1)+keys.length)%keys.length;
    setCategory(keys[next],true);
  });
  document.addEventListener('keydown',event=>{
    if (event.key === 'Escape' && tooltip.matches(':popover-open')) {
      event.preventDefault();event.stopPropagation();closeTooltip(true);
    }
  },true);
  document.addEventListener('focusin',event=>{
    if (tooltipAnchor && !tooltip.contains(event.target) && event.target !== tooltipAnchor) closeTooltip();
  });
  dialog.addEventListener('close',()=>{
    closeTooltip();currentFeature=null;trail=[];document.body.classList.remove('modal-open');
    if (location.hash.startsWith('#feature-')) {
      history.replaceState(history.state,'',location.pathname + location.search + (sourceHash || ''));
      syncLanguageLink();
    }
    if (originalFocus?.isConnected) originalFocus.focus({preventScroll:true});
  });
  function openLinkedFeature() {
    const id = location.hash.startsWith('#feature-') ? location.hash.slice(9) : null;
    if (id === 'curve-mode') openFeature('curve',false,'mode');
    else if (id && Object.hasOwn(features,id)) openFeature(id);
    else if (dialog.open) dialog.close();
  }
  openLinkedFeature();
  window.addEventListener('hashchange',openLinkedFeature);
  window.addEventListener('resize',positionTooltip);
  document.addEventListener('scroll',event=>{if (event.target !== tooltip) positionTooltip();},true);
  // Optional page-scoped tools call the same guide actions as the visible buttons.
  // They cannot apply profiles, access hardware or perform network requests.
  if (document.modelContext?.registerTool) {
    const lifecycle = new AbortController();
    const register = tool => {try {Promise.resolve(document.modelContext.registerTool(tool,{signal:lifecycle.signal})).catch(()=>{});} catch {}};
    register({name:'open_play_guide',title:t('Play-Funktion erklären'),description:t('Öffnet eine Funktion mit Originalaufnahme und Erklärungen in dieser Webseite. Keine Hardwarewirkung.'),inputSchema:{type:'object',properties:{feature:{type:'string',enum:Object.keys(features)}},required:['feature'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute(input){
      if (!input || Object.keys(input).length !== 1 || !Object.hasOwn(features,input.feature)) throw new Error(t('Unbekannte Play-Funktion.'));
      openFeature(input.feature);return {feature:input.feature,title:features[input.feature][0],hardwareAccess:false};
    }});
    register({name:'explain_play_control',title:t('Option im Play-Originalfenster erklären'),description:t('Öffnet die anklickbare Erklärung einer sichtbaren Option im Originalfenster. Zuerst eine Funktion mit open_play_guide öffnen. Keine Hardwarewirkung.'),inputSchema:{type:'object',properties:{label:{type:'string',description:t('Exakte sichtbare Beschriftung der Option, z. B. Correction strategy oder NVIDIA Max Frame Rate.')}},required:['label'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute(input){
      if (!input || Object.keys(input).length !== 1 || typeof input.label !== 'string' || input.label.length > 120) throw new Error(t('Eine gültige Beschriftung ist erforderlich.'));
      const scope = dialog.open ? dialog : $('#main-screen');
      const button = Array.from(scope?.querySelectorAll('[data-spot]') || []).find(element=>element.getAttribute('aria-label') === explainLabel(input.label));
      if (!button) throw new Error(t('Diese Option ist im aktuellen Fenster nicht vorhanden.'));
      showTooltip(button,false);return {title:$('#tooltip-title').textContent,explanation:$('#tooltip-copy').textContent,hardwareAccess:false};
    }});
    window.addEventListener('pagehide',()=>lifecycle.abort(),{once:true});
  }
})();
