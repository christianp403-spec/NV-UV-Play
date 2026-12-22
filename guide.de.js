'use strict';
window.PLAY_GUIDE_DE = {
  "profiles": {
    "purpose": "Ein Profil speichert die GPU-Kurve, das Powerlimit und den VRAM-Offset. Über sechs Slots im Hauptfenster kannst du gespeicherte Profile direkt aufrufen.",
    "benefit": "Ein Profil kann mehreren Slots und Spielen zugeordnet sein. Speichere eine Kopie, wenn du eine Variante testen und das Original behalten möchtest.",
    "how": "Klicke mit der rechten Maustaste auf einen Slot und wähle „Profil bearbeiten“. Über „Profile verwalten“ findest du deine gespeicherten Profile und im Reiter „Stabilizer“ die Korrekturen. Ein Klick auf einen belegten Slot aktiviert dessen Profil global.",
    "limit": "Die Desktop-Vorgaben richten sich nach dem GPU-Modell. Teste sie auf deiner Karte und in deinen Spielen. Auf Notebooks verwendest du eigene Profile oder passende Einträge aus UV Try.",
    "controls": [
      [
        "Profilplätze",
        "Du kannst jeden Slot neu belegen. Wählst du einen belegten Slot im Hauptfenster, wechselt auch ein offener Kurveneditor dorthin. Entwürfe anderer Slots bleiben beim Zurückwechseln erhalten."
      ],
      [
        "Eco",
        "Eco zielt auf einen niedrigen Verbrauch. Play passt das Powerlimit aller Desktop-Vorgaben an den Bereich an, den deine Karte meldet. Liegt die Untergrenze bei 84 %, verwendet Eco zum Beispiel 84 % statt 83 %. Eigene Profile bleiben unverändert."
      ],
      [
        "Balanced",
        "Balanced ist ein guter Ausgangspunkt für den Alltag. Vergleiche im selben Spiel Bildrate und Verbrauch mit Eco und Performance."
      ],
      [
        "Performance",
        "Performance bietet mehr Taktspielraum als Balanced. Prüfe, wie viel zusätzliche Leistung und Verbrauch das in deinem Spiel bedeutet."
      ],
      [
        "Max",
        "Max setzt auf den höchsten Zieltakt der vier Standardvorgaben. Achte beim Testen besonders auf Stabilität und Temperatur."
      ],
      [
        "MFG · Multi Frame Generation",
        "Auf unterstützten RTX-50-Desktopkarten steht MFG in der Standardbelegung nach Eco. Die Vorgabe verwendet 100 % Powerlimit. Auf der RTX 5090 nutzt sie die Eco-Kurve. Multi Frame Generation selbst schaltest du im Spiel ein."
      ],
      [
        "Benutzerdefiniert",
        "Speichere deine eigene Kurve unter einem Namen, den du später wiedererkennst. Jeder der sechs Slots kann ein eigenes Profil aufnehmen."
      ],
      [
        "Standard",
        "Stellt den Standardbetrieb deiner GPU wieder her und schaltet UV Pilot aus. Gespeicherte Profile und Spielzuordnungen bleiben erhalten."
      ],
      [
        "Profile verwalten",
        "Gespeicherte Profile bearbeiten, zuweisen oder in einen Slot übernehmen. Der Tab Stabilizer zeigt gelernte Korrekturen und kann daraus eigene Profilkopien speichern."
      ],
      [
        "Umbenennen",
        "Gibt einem Profil einen verständlichen Namen. Das ändert seine Bezeichnung, nicht automatisch seine Tuning-Werte."
      ],
      [
        "Nur speichern / Als neues Profil speichern",
        "Speichert einen Entwurf beziehungsweise eine neue Kopie. Das ist sinnvoll, wenn du Einstellungen vorbereiten möchtest, ohne das aktive Profil sofort zu wechseln."
      ],
      [
        "Community-Profile über UV Try",
        "Unter „Kurveneditor → UV Try“ kannst du Einträge für dein GPU-Modell vergleichen. Prüfe die Vorschau und bewerte die Werte erst, wenn du sie auf deiner Karte getestet hast."
      ],
      [
        "Profilplatz zurücksetzen oder leeren",
        "Auf Desktopkarten stellen die ersten vier Slots beim Zurücksetzen Eco, Balanced, Performance oder Max wieder her. Slot 5 und 6 lassen sich leeren. Auf Notebooks steht bei allen sechs Plätzen „Slot leeren“. Der Entwurf dieses Slots geht verloren, gespeicherte Profile und Spielzuordnungen bleiben erhalten."
      ],
      [
        "Profil bearbeiten",
        "„Profil bearbeiten“ öffnet die Werte für Spannung, Zieltakt, Powerlimit und VRAM-Offset. Die Änderungen an einem gemeinsam genutzten Profil betreffen alle zugehörigen Slots und Spiele."
      ],
      [
        "Als Startprofil verwenden",
        "Wähle ein gespeichertes Profil per Rechtsklick auf den Slot oder das aktive Profil über das Tray. Die Auswahl für die Windows-Anmeldung ist unabhängig vom Beibehalten beim Beenden."
      ],
      [
        "V-Droop-Komp.",
        "Wähle pro Profil „Aus“ oder eine der fünf Stufen. Stufe 1 verschiebt denselben Zieltakt auf den nächsthöheren Spannungspunkt deiner GPU. Das kann helfen, den Takt unter Last zu halten. Verbrauch und Temperatur können dabei steigen."
      ],
      [
        "Hotkeys und aktives Profil beim Beenden",
        "Strg + linke Alt + 1 ruft standardmäßig Slot 1 auf. Über einen Rechtsklick auf das Play-Symbol im Tray findest du „Aktives Profil beim Beenden beibehalten“. Beendest du Play dort mit diesem gespeicherten Profil, bleiben GPU-Kurve, Powerlimit und VRAM-Offset aktiv."
      ]
    ]
  },
  "pilot": {
    "purpose": "UV Pilot erkennt Spiele anhand der Spielebibliothek und verwendet die zugeordneten Profile automatisch.",
    "benefit": "Du kannst für verschiedene Spiele unterschiedliche Einstellungen nutzen, ohne vor jedem Start selbst umzuschalten.",
    "how": "Öffne in der Spielebibliothek „Spielübersteuerung und Vorgaben“. Wähle das gewünschte Desktop-Profil. Auf einer unterstützten Desktop-GPU kannst du unter „Globales Powerlimit für Spiele“ ein gemeinsames Limit für erkannte Spiele festlegen.",
    "limit": "Ein Klick auf einen globalen Profilslot schaltet UV Pilot aus. Wechselt Play beim Spielstart nicht, prüfe die EXE des laufenden Spiels und die Zuordnung in der Spielebibliothek.",
    "controls": [
      [
        "UV Pilot ein / aus",
        "Ein aktiviert die Spielzuordnungen. Aus verwendet das zuletzt gewählte globale Profil."
      ],
      [
        "Spielerkennung",
        "Die Spielerkennung braucht den passenden Prozess. Ein Launcher kann eine andere EXE verwenden. Auf Notebooks kannst du erkannte Spiele mit eigenen Profilen verknüpfen."
      ],
      [
        "Desktop-Profil",
        "Auf dem Desktop gilt standardmäßig die Werkskurve. In „Spielübersteuerung und Vorgaben“ kannst du ein Desktop-Profil festlegen. Die Spielübersteuerung betrifft nur Spiele."
      ]
    ],
    "scenarioTitle": "Ein Powerlimit für mehrere Spielprofile",
    "scenario": "Spiel A verwendet Eco, Spiel B Balanced. Beide behalten ihre eigene Kurve und können dasselbe Powerlimit nutzen. Soll nur Spiel B abweichen, lege dort ein eigenes Limit fest. Nach Spielende kehrt Play zum Desktop-Profil mit dessen Powerlimit zurück."
  },
  "library": {
    "purpose": "Die Spielebibliothek verknüpft Spiele mit ihren Profilen und verwaltet die Einträge für die Spielerkennung.",
    "benefit": "Ein anspruchsvolles Spiel kann ein anderes Profil erhalten als ein älterer oder leichter Titel. Die Zuordnung wird durch UV Pilot automatisch genutzt.",
    "how": "Suche dein Spiel und wähle ein Profil. Für ein eigenes Powerlimit öffne „Powerlimit für dieses Spiel“. Aktiviere UV Pilot, um die Zuordnung beim Spielstart zu verwenden.",
    "limit": "Auf Notebooks sind die Desktop-Vorgaben nicht verfügbar und das Powerlimit ist schreibgeschützt. Ohne eigene Zuordnung verwendet Play dort den Standardbetrieb.",
    "controls": [
      [
        "Profilzuordnung",
        "Wähle die Kurve für dieses Spiel. Auf unterstützten Desktopkarten hat ein eigenes Powerlimit für dieses Spiel Vorrang vor dem gemeinsamen Limit der vier Spielvorgaben."
      ],
      [
        "Spiel hinzufügen",
        "Fügt ein Spiel über seine ausführbare Datei hinzu. So können auch Titel verwendet werden, die in der gemeinsamen Datenbank noch fehlen."
      ],
      [
        "Spiel vorschlagen",
        "Bei einer Anfrage prüft Play auch bekannte EXE-Namen und alternative Launcher-Zuordnungen. Gib den Spielnamen, die tatsächliche Spiel-EXE und einen Store-Link an."
      ],
      [
        "Spielübersteuerung und Ausnahmen",
        "Eine Spielübersteuerung verwendet ein Profil für alle erkannten Spiele. Ausgenommene Titel behalten ihre Zuordnung. Ohne Übersteuerung gelten wieder die individuellen Spielprofile."
      ],
      [
        "Suche und Filter",
        "Hilft, Einträge in einer großen Bibliothek zu finden, beispielsweise nach Namen oder Profil."
      ],
      [
        "Stabilizer-Anpassungen",
        "Zeigt gelernte Korrekturen für die jeweiligen Spiele und Profile. Damit kannst du nachvollziehen, welche Anpassungen erfolgt sind."
      ],
      [
        "Datenbank-Update",
        "Die mit Play 2.1.17.1 ausgelieferte Datenbank 2.60 enthält 789 Spiele. Ein Datenbank-Update kann die Liste unabhängig von der installierten Play-Version erweitern."
      ],
      [
        "MFG für ein Spiel wählen",
        "Unterstützte RTX-50-Desktopkarten bieten MFG als eigenes Spielprofil an. Die Bildgenerierung aktivierst du im Spiel. UV Pilot wendet beim erkannten Start die zugewiesenen GPU-Werte an."
      ],
      [
        "Desktop-Profil",
        "Die Spielübersteuerung verändert das Desktop-Profil nicht. Wenn du das Spiel schließt, stellt Play auch das Powerlimit des Desktop-Profils wieder her."
      ]
    ]
  },
  "curve": {
    "purpose": "Im Kurveneditor legst du für jeden Spannungspunkt einen GPU-Takt fest. Die Vorschau zeigt sofort, wie sich der gewählte Modus auf die übrigen Punkte auswirkt.",
    "benefit": "Du siehst vor dem Anwenden, welche Punkte deinen Zieltakt erreichen können. Blau markierte Punkte stoßen an die untere Offsetgrenze des Treibers. Der blaue Ring zeigt, wo die Kurve wieder ansteigt.",
    "how": "Wähle einen Slot und klicke auf den gewünschten Spannungspunkt. Ziehe ihn oder gib Zieltakt oder Offset ein. Prüfe unter „Modus“ die Berechnung. „Kurve speichern“ öffnet die Auswahl zum Anwenden und Speichern. Strg+S speichert ohne Anwenden.",
    "limit": "Der Zielpunkt selbst muss im zulässigen Bereich liegen. Nutzt die GPU unter Last einen blauen Punkt, kann sie höher takten als am Ziel. Ein fester Takt ist nicht garantiert. Vergleiche die zurückgelesene Kurve mit den tatsächlichen Messwerten im Spiel und prüfe die Stabilität.",
    "controls": [
      [
        "Profilplätze",
        "Wählt das Profil, dessen Kurve du bearbeiten möchtest. Der Entwurf und das momentan aktive GPU-Profil können verschieden sein."
      ],
      [
        "Punkt bearbeiten",
        "Klicke auf einen Punkt und ziehe ihn oder nutze die Pfeiltasten zur Feinabstimmung. Die Flatline-Vorschau bleibt auch dann sichtbar, wenn alle Punkte rechts vom Ziel den gewünschten Takt erreichen."
      ],
      [
        "Kurve speichern",
        "Mit „Nur anwenden“ probierst du die Kurve aus, ohne ein Profil zu überschreiben. Bei einem belegten Slot ist das vorausgewählt. „Anwenden und speichern“ übernimmt die Kurve und speichert sie. Prüfe vor dem Aktualisieren, welche Spiele und Slots dasselbe Profil nutzen."
      ],
      [
        "Nur speichern · Strg+S",
        "Strg+S speichert die angezeigte Flatline, ohne die GPU umzustellen. In der freien Punktbearbeitung speicherst du deine einzelnen Änderungen."
      ],
      [
        "Als neues Profil speichern",
        "Gib der Kopie einen eigenen Namen. Du kannst einen Slot auswählen und das ursprüngliche Profil für den Vergleich behalten."
      ],
      [
        "Powerlimit und VRAM",
        "Das Powerlimit begrenzt die Leistungsaufnahme. VRAM verändert den Speichertakt. Um Fehler leichter zuzuordnen, teste Änderungen am Speicher getrennt von der GPU-Kurve."
      ],
      [
        "Kurve zurücklesen und vergleichen",
        "„Kurve zurücklesen“ fragt die Kurve beim Treiber ab. Unter „Erweiterte Kurvenoptionen“ kannst du die gelbe Vergleichslinie des Entwurfs, Abweichungen und Erfassungszeit einblenden. Den Betriebspunkt im Spiel erkennst du am laufenden Takt und an der Spannung."
      ],
      [
        "Standardkurve",
        "Lädt die Werkskurve als Entwurf. Die aktive Kurve auf der GPU bleibt dabei unverändert."
      ],
      [
        "Rückgängig / Wiederholen",
        "Strg+Z nimmt eine Bearbeitung zurück, Strg+Y stellt sie wieder her. AltGr+Z und AltGr+Y bleiben für die Texteingabe frei."
      ],
      [
        "UV Try, Auto-UV und Scanner",
        "UV Try bietet Community-Profile. Auto-UV liefert einen NVIDIA-Ausgangspunkt. Der Scanner prüft Kandidaten unter Testlast. Keiner dieser Wege garantiert Stabilität auf jeder GPU."
      ],
      [
        "Erweitertes GPU-Tuning und Vix",
        "Öffne nach Freigabe der experimentellen Funktionen im Kurveneditor „Erweiterte Optionen“. Die Tuning-Werte gehören zum Profil. Im Vix-Bereich findest du auf unterstützten Karten zusätzlich die GPU-Offset-Untergrenze."
      ],
      [
        "Slot leeren / Vorgabe wiederherstellen",
        "„Slot leeren“ löst die Verknüpfung. Bei Desktop-Vorgaben kannst du die Belegung auch zurücksetzen. Gespeicherte Profile und Spielzuordnungen bleiben erhalten. Die laufende GPU-Einstellung ändert sich dadurch nicht."
      ],
      [
        "Spielen zuordnen",
        "Ordnet das Profil einem Spiel zu. UV Pilot kann es dann beim erkannten Spielstart automatisch verwenden."
      ],
      [
        "UV Pilot aktivieren",
        "Schaltet die automatische Verwendung deiner Spielzuordnungen ein. Die Zuordnung und das globale Profil werden im UV-Pilot-Bereich genauer erklärt."
      ],
      [
        "Spannung",
        "Wähle die Zielspannung. Ein noch ungespeichertes Flatline-Ziel folgt deiner Auswahl. Auf Blackwell beginnt die normale Ansicht bei 800 mV. Per Rechtsklick ins Diagramm siehst du die gesamte Kurve."
      ],
      [
        "Zieltakt und Offset (MHz)",
        "Der Offset ist die Differenz zum Werkstakt an genau diesem Punkt. Bei 1657 MHz Werkstakt und einem Zieltakt von 1980 MHz beträgt er +323 MHz. Aktualisiere eines der beiden Felder, um die Vorschau zu sehen."
      ],
      [
        "Powerlimit (%)",
        "Der Treiber meldet den verfügbaren Bereich für deine Karte. Play rundet das Maximum auf ganze Prozent ab. Unterstützt die Karte mehr als 150 %, kannst du auch einen höheren Wert im Slot speichern."
      ],
      [
        "VRAM (MHz)",
        "Ändert den Takt-Offset des Grafikspeichers. Das ist eine separate Einstellung zur GPU-Kurve. Prüfe Speicheränderungen auf Fehler und Stabilität."
      ],
      [
        "Flatline",
        "Die Flatline übernimmt ab dem Zielpunkt den gewählten Takt, soweit jeder Punkt ihn erreichen kann. Nur Punkte, die sich nicht weit genug absenken lassen, bleiben an ihrer Untergrenze. Der Gradient davor bleibt erhalten."
      ],
      [
        "Offsetbereich und blaue Punkte",
        "Der angezeigte Bereich gilt pro Punkt relativ zu dessen Werkstakt. Der blaue Ring zeigt den ersten begrenzten Punkt. Die folgenden blauen Punkte liegen ebenfalls über dem Ziel. Die Grenze kann je nach GPU und Treiber abweichen."
      ],
      [
        "Modus und freie Punktbearbeitung",
        "Öffne „Modus“. „Flatline + Gradient“ berechnet den Anstieg vor dem Ziel, „Ausgewählter Punkt“ behält die unteren Punkte bei. Mit „Freie Punktbearbeitung“ bestimmst du die Punkte selbst, ohne automatisch eine Flatline zu erzeugen."
      ],
      [
        "Anstieg beginnen bei…",
        "Nur bei „Flatline + Gradient“ kannst du den Start des Anstiegs wählen. „Automatisch (Vorgabe)“ ist voreingestellt. Wählst du eine Spannung unterhalb des Ziels, bleiben die Punkte darunter erhalten. Ein im Profil gespeicherter Startpunkt bleibt ausgewählt."
      ],
      [
        "GPU-Familie und Preset-Modus",
        "Ein manueller Anstieg braucht Gradient Lock. Auf RTX 30 muss zusätzlich der optionale Ampere-Gradient aktiv sein. Ohne ihn sowie auf RTX 20 verwendet „Flatline + Vorgabe“ unterhalb des Ziels die Werkskurve. Auf RTX 20 ist kein manueller Anstieg verfügbar."
      ],
      [
        "Ausgewählter Punkt",
        "Alle Punkte unterhalb der gewählten Spannung behalten ihre Werte. Ab dem Ziel versucht Play, den Takt konstant zu halten. Auch auf RTX 20 zeigt die Vorschau, wo die Untergrenze erreicht ist."
      ],
      [
        "Automatisch (Vorgabe)",
        "Das ist der Standard für den Anstieg. Play berechnet die Kurve anhand deiner GPU-Familie und der gewählten Lock-Einstellungen neu. Dabei ersetzt es individuelle Punktänderungen."
      ],
      [
        "Entwurf",
        "Ein Entwurf zeigt deine noch nicht angewendeten Änderungen. Beim Wechsel zwischen Slots bleibt der jeweilige Entwurf erhalten. Vor dem Anwenden kannst du die Vorschau prüfen oder Änderungen rückgängig machen."
      ],
      [
        "Entwurf verwerfen",
        "Lädt den gespeicherten Stand des ausgewählten Profilplatzes wieder in den Editor. Du findest „Entwurf verwerfen“ neben „Rückgängig“ und „Wiederholen“ oder im Rechtsklickmenü des ausgewählten Platzes. Auch ungespeicherte Power-Limit-, VRAM- und Tuning-Einstellungen werden verworfen. Die aktiven GPU-Einstellungen bleiben unverändert."
      ],
      [
        "Standard",
        "„Standard“ ist auch bei leerem Zieltaktfeld verfügbar. Der Wechsel setzt die GPU auf Standardbetrieb zurück und lässt gespeicherte Profile unangetastet."
      ],
      [
        "Fenstergröße und Skalierung",
        "Die Einstellungen neben dem Diagramm lassen sich getrennt scrollen. So kannst du auch in einem kleinen Fenster den Kurvenverlauf beobachten, während du die Werte anpasst."
      ],
      [
        "Freie Punktbearbeitung",
        "Du bestimmst jeden Punkt selbst. Play ergänzt beim Speichern keine automatische Flatline. Prüfe den Verlauf vor dem Anwenden."
      ],
      [
        "875 mV · 1980 MHz",
        "Ab 1110 mV greift die Grenze von −1000 MHz. Bei 1240 mV bleiben 2195 MHz. Die GPU kann unter Last höher takten als am Zielpunkt."
      ],
      [
        "875 mV · 2265 MHz",
        "Bei 2265 MHz reichen am letzten Punkt −930 MHz. Die Vorschau bleibt bis zum Ende flach."
      ],
      [
        "Nur anwenden",
        "Teste die Kurve auf der GPU, ohne dein gespeichertes Profil zu überschreiben."
      ],
      [
        "Profil aktualisieren",
        "Diese Auswahl ersetzt die gespeicherten Werte des angezeigten Profils. Um die bisherige Fassung zu behalten, speichere ein neues Profil."
      ],
      [
        "Kurvenkorrektur",
        "Bei Gradient Lock regelt Play beim Anwenden die einzelnen MHz-Ziele nach. Die Zielspannung, bewusst gesetzte Offsets und die Flatline bleiben erhalten. Bei Voltage Lock korrigiert Play den Lock-Punkt automatisch, wenn es die Kurve erstellt."
      ],
      [
        "Flatline + Vorgabe",
        "Play verwendet die Vorgabe deiner GPU bis zum Zielpunkt und flacht die Kurve ab dort ab. Das ersetzt einzelne Punktänderungen. Bei dieser Vorgabe gibt es keinen wählbaren Startpunkt für den Anstieg."
      ],
      [
        "Flatline vorbereiten mit Strg+Alt+F",
        "Wähle einen unveränderten Punkt und drücke Strg+Alt+F. Prüfe den Entwurf vor dem Anwenden. Du kannst die Änderung rückgängig machen."
      ],
      [
        "Profil teilen",
        "Beim Teilen bleiben die ursprünglichen Ziele und deine Eingabe als MHz-Wert oder Offset erhalten. Die Einstellung und die berechneten Korrekturwerte werden nicht übertragen. Wer das Profil importiert, kann die Korrektur auf der eigenen GPU einschalten."
      ]
    ],
    "scenarioTitle": "Warum steigt die Flatline bei 1980 MHz wieder an?",
    "scenario": "Auf der RTX 5090 im Beispiel braucht der Punkt bei 875 mV für 1980 MHz einen Zuschlag von 323 MHz. Bei 1110 mV liegt der Werkstakt schon bei 2992 MHz. Der Treiber dieser Karte lässt höchstens 1000 MHz Abzug zu. Es bleiben 1992 MHz. Beim höheren Ziel von 2265 MHz reicht der Spielraum auf dieser Karte bis zum Ende der Kurve. Die Werte hängen von deiner GPU ab.",
    "views": {
      "mode": {
        "purpose": "Bei Gradient Lock ist die Kurvenkorrektur in allen drei Bearbeitungsmodi verfügbar. Du findest sie unter „Modus“. Standardmäßig ist sie aus.",
        "scenarioTitle": "2900 MHz eingestellt, 2887 MHz ausgelesen?",
        "scenario": "Im Beispiel erhöht Play den Offset bei 950 mV von +298 auf +311 MHz. Der Treiber meldet danach 2900 MHz zurück. Je nach GPU kann eine kleine Abweichung bleiben.",
        "benefit": "Bei Gradient Lock regelt Play beim Anwenden die einzelnen MHz-Ziele nach. Die Zielspannung, bewusst gesetzte Offsets und die Flatline bleiben erhalten. Bei Voltage Lock korrigiert Play den Lock-Punkt automatisch, wenn es die Kurve erstellt.",
        "how": "Wähle den Bearbeitungsmodus, aktiviere „Kurvenkorrektur“ und wende die Kurve an. Mit „Kurve zurücklesen“ kannst du das Ergebnis prüfen.",
        "limit": "Braucht deine GPU für 2900 MHz mehr Spannung, kannst du im Profil die V-Droop-Kompensation testen. Mehr Spannung kann Verbrauch und Temperatur erhöhen. Prüfe die Stabilität unter Last."
      }
    }
  },
  "scanner": {
    "purpose": "Der Voltage Step Scanner prüft Spannungspunkte und Takt mit konfigurierbarer GPU-Testlast. Ergebnisse und Testverlauf helfen dir, deine eigenen Einstellungen weiter abzustimmen.",
    "benefit": "Du kannst einen gewählten Spannungspunkt prüfen, passende Taktraten suchen oder den Grafikspeicher gesondert testen. So erhältst du Anhaltspunkte für ein Profil, das zu deiner Karte passt.",
    "how": "Öffne den Scanner im Kurveneditor. Wähle Ausgangsprofil, Modus und Testdauer. Speichere offene Arbeit vor dem Start. Vergleiche nach dem Test die gemessenen Taktraten mit deinem Ziel.",
    "limit": "Der Scanner braucht genau eine unterstützte NVIDIA-Desktopkarte und ihre Werkskurve. Schalte DCC aus und schließe eine ausstehende Wiederherstellung ab. Instabile Werte können unter Testlast zum Absturz führen. Ein bestandener Lauf gilt nur für diesen Test.",
    "controls": [
      [
        "Test konfigurieren",
        "Wählt die zu prüfenden Einstellungen und den Testumfang. Ein kurzer Test sagt weniger über längere Spielesitzungen aus als eine passende, breitere Prüfung."
      ],
      [
        "Start / Abbrechen",
        "„Start“ beginnt die Testlast. „Abbrechen“ beendet den laufenden Test. Speichere offene Arbeit vor einem Scan."
      ],
      [
        "Ergebnisse und Verlauf",
        "Im Verlauf kannst du einzelne oder alle angezeigten Einträge löschen. Deine Profile und Slotbelegungen bleiben erhalten. Fehlermeldungen bleiben im Protokoll verfügbar."
      ],
      [
        "NVIDIA Auto-UV",
        "Ermittelt nach der NVIDIA-Methode einen Ausgangspunkt aus der Werkskurve deiner GPU. Diesen kannst du in einem Profilplatz speichern und aktivieren. Auto-UV selbst führt keinen Stabilitätstest durch."
      ],
      [
        "UV Try",
        "Öffnet Community-Profile mit vorausgewähltem GPU-Modell. Du kannst Einträge vergleichen, in einen Profilplatz übernehmen, auf deiner Karte testen und deine Erfahrung bewerten. Dafür musst du keine eigene Kurve von Hand erstellen."
      ],
      [
        "Punkt prüfen",
        "Prüft einen bestimmten Spannungs- und Taktwert. Ein vollständig durchgelaufener Test ohne Fehler kann bestehen, auch wenn der gemessene Takt vom Ziel abweicht. Prüfe die Messwerte gesondert."
      ],
      [
        "Frequenz scannen",
        "Sucht bei gleichbleibender Zielspannung schrittweise nach einem passenden Takt. Prüfe das Ergebnis anschließend im Spiel."
      ],
      [
        "Nur VRAM · Standard-Kerntakt",
        "Prüft den Grafikspeicher mit dem GPU-Kern im Standardzustand. Das hilft, Änderungen am Speicher getrennt von der eigenen Kernkurve zu untersuchen."
      ],
      [
        "Punkt optimieren · Spannungsproben",
        "Prüft ausschließlich niedrigere Spannungspunkte der GPU, höchstens 100 mV unter dem Start und mindestens 700 mV. Bei 875 mV Start liegt die Untergrenze also bei 775 mV. Vergleiche die gemessenen Taktraten und wähle einen Punkt für die erneute Prüfung."
      ],
      [
        "Gespeicherten Lock öffnen",
        "Die grüne Ziellinie bleibt ab dem Lock-Punkt auf dem Zieltakt, soweit die Offsetgrenzen es zulassen. Die ausgelesene GPU-Kurve zeigt separat, was der Treiber übernommen hat."
      ]
    ]
  },
  "dcc": {
    "purpose": "DCC kann den GPU-Takt in erkannten Spielen an die Last anpassen. Im selben Fenster kannst du die globale NVIDIA-Maximalbildrate und VSync unabhängig von DCC einstellen.",
    "benefit": "Bei einem bereits erreichten FPS-Limit kann die GPU oft mit weniger Takt auskommen. Vergleiche Bildrate und Leistungsaufnahme in derselben Szene, um den Unterschied zu sehen.",
    "how": "Wähle in den DCC-Einstellungen den automatischen Algorithmus oder den experimentellen NVIDIA Power Efficiency Mode. Klicke auf „Anwenden“. Aktiviere den NVIDIA-Modus vor dem Spielstart und starte das Spiel nach Änderungen neu.",
    "limit": "DCC lässt sich weder mit dem Stabilizer noch mit Hard Lock gleichzeitig nutzen. Änderungen an den globalen Treiberwerten für FPS und VSync bleiben beim Ausschalten von DCC erhalten.",
    "controls": [
      [
        "DCC-Algorithmus (automatisch)",
        "Play lernt für jedes erkannte Spiel auf der ausgewählten GPU. Nach dem Standby prüft es zuerst, welche Karte aktiv ist und welches Spiel im Vordergrund läuft."
      ],
      [
        "NVIDIA Power Efficiency Mode (experimentell)",
        "Dieser Modus steuert das Leistungsbudget global über den NVIDIA-Treiber. Er setzt eine einzelne unterstützte NVIDIA-GPU voraus. Kommt eine zweite hinzu, pausiert er. Nach einem Windows-Neustart aktiviert Play den gewählten Modus wieder, wenn die GPU eindeutig erkannt wird."
      ],
      [
        "Effizienzziel manuell setzen",
        "AUTO orientiert sich am Hauptmonitor. Bei eingeschaltetem Smart Hz zählt die native Bildwiederholrate für Spiele. Spielst du auf einem anderen Monitor, kannst du das Effizienzziel manuell setzen. Die Bildrate kann davon abweichen."
      ],
      [
        "FPS-Limit und VSync",
        "Das Fenster liest die globalen Einstellungen aus dem NVIDIA-Treiber. „Anwenden“ speichert geänderte Werte auch bei ausgeschaltetem DCC. Prüfe zusätzlich, ob dein Spiel eigene Vorgaben verwendet."
      ],
      [
        "Diagnose und Lernstände",
        "Die Leistungsprotokollierung speichert Messwerte für die Fehlersuche. Auch ohne diese Aufzeichnung liefert die Diagnose Hinweise auf fehlende GPU-Messwerte."
      ],
      [
        "Ausgewähltes gelerntes Profil zurücksetzen",
        "Verwirft nach Übernahme nur den ausgewählten Lernstand. Nützlich, wenn dieses Spiel neu lernen soll."
      ],
      [
        "Änderungen anwenden",
        "„Anwenden“ speichert die Änderungen einschließlich der Sperrliste. „Abbrechen“ verwirft den offenen Entwurf. Eine bereits gespeicherte UV-Profilkopie bleibt erhalten."
      ],
      [
        "DCC und Stabilizer",
        "DCC regelt während des Spiels. Der Stabilizer reagiert auf erkannte Treiberabstürze. Schalte die eine Funktion aus, bevor du die andere aktivierst."
      ],
      [
        "NVIDIA-Maximalbildrate",
        "Das globale NVIDIA-Limit reicht von 20 bis 1000 FPS in Schritten von 1 FPS. „Anwenden“ speichert es auch bei ausgeschaltetem DCC. Das Umschalten von DCC lässt das Limit unverändert. Zum Entfernen deaktiviere die Bildratenbegrenzung selbst und klicke auf „Anwenden“."
      ],
      [
        "Globales NVIDIA-VSync",
        "Änderst du VSync in der NVIDIA-Systemsteuerung, zeigt der offene Dialog den neuen Wert an. Mit „Anwenden“ speicherst du deine Wahl direkt im Treiber, auch bei ausgeschaltetem DCC. Ein Wechsel des DCC-Status ändert VSync nicht."
      ],
      [
        "Leistungsprotokollierung aktivieren",
        "Speichert FPS, GPU-Takt und Leistungsaufnahme lokal. Aktuelle Aufzeichnungen sind in der Vorschau und im Export eines Diagnoseberichts enthalten. Hier kannst du die Aufzeichnung ausschalten."
      ],
      [
        "Verlauf → Gelernte Profile",
        "Im Verlauf findest du den Lernstand jedes Spiels. Per Rechtsklick kannst du eine UV-Kopie erstellen oder den automatischen Algorithmus für das Spiel blockieren. Der Lernstand bleibt beim Blockieren erhalten."
      ],
      [
        "Als UV-Profil speichern",
        "Klicke im Verlauf mit der rechten Maustaste auf einen Lernstand und speichere ihn als UV-Profil in einem Slot. Du erhältst eine feste Kurve mit dem niedrigsten gespeicherten Lerntakt. Die Kopie bleibt zunächst inaktiv."
      ],
      [
        "Verlauf → Blockierte Profile",
        "Füge die Spiel-EXE hinzu oder blockiere einen gelernten Eintrag per Rechtsklick. Mit „Anwenden“ speicherst du die Liste. Du kannst Einträge später wieder freigeben. Die Liste gilt nur für den automatischen Algorithmus."
      ],
      [
        "Warum ist „Als UV-Profil speichern“ ausgegraut?",
        "Für den Export braucht Play vollständige Kurvendaten. Fehlen sie bei einem älteren Eintrag, kannst du den Lernstand weiter nutzen. Für eine neue Aufzeichnung setze den Eintrag zurück, klicke auf „Anwenden“ und spiele erneut mit DCC."
      ],
      [
        "Was wird blockiert?",
        "Der EXE-Dateiname gilt in allen Ordnern. „Anwenden“ beendet eine laufende automatische DCC-Sitzung für dieses Spiel. Der experimentelle NVIDIA Power Efficiency Mode und die globalen Einstellungen für FPS und VSync bleiben davon unberührt."
      ],
      [
        "DCC wiederherstellen",
        "Ist eine Wiederherstellung nötig, wird die Schaltfläche in den DCC-Einstellungen aktiv. Der Hinweis erklärt den Zustand. Nach erfolgreicher manueller Wiederherstellung bleibt DCC ausgeschaltet. Deine Profile bleiben erhalten."
      ],
      [
        "Warte auf Daten bei OpenGL",
        "Auch wenn DCC ein Spiel erkannt hat, braucht die automatische Regelung aktuelle Bildzeiten. Ich prüfe noch, wie sich diese bei OpenGL-Spielen wie Counter-Strike 1.6 zuverlässig erfassen lassen."
      ]
    ],
    "scenarioTitle": "Hoher Takt trotz geringer Auslastung?",
    "scenario": "Das Spiel erreicht dein FPS-Limit, die GPU läuft aber mit hohem Takt bei 40 % Auslastung. Der automatische Algorithmus senkt den maximalen Takt schrittweise und prüft, wie sich Bildrate und Verbrauch ändern. Wenn mehr Leistung nötig ist, hebt er den Takt wieder an."
  },
  "overlay": {
    "purpose": "Das Overlay zeigt Bildrate, Bildzeiten, Leistungsaufnahme und weitere Messwerte auf dem Desktop oder im Spiel.",
    "benefit": "Du kannst während des Spielens sehen, wie sich ein Profil auf Bildrate, Verbrauch und Temperatur auswirkt, ohne ständig zu einem anderen Fenster zu wechseln.",
    "how": "Schalte das Overlay ein und wähle unter „Anzeige“ die Sichtbarkeit. Wähle die Werte unter „Messwerte“ aus. Im Layout kannst du die Kacheln verschieben, ihre Größe ändern und Überschriften hinzufügen.",
    "limit": "Die Play-Ausgabe unterstützt Fenster und randlose Fenster. Für exklusives Vollbild hängt die Unterstützung von Spiel und Ausgabe ab. RTSS benötigt mindestens Version 7.3.7. Die NVIDIA-Integration ist experimentell. HDR, Anti-Cheat und fehlende Sensordaten können die Anzeige beeinflussen.",
    "scenarioTitle": "Woran erkenne ich, dass mein UV-Profil wirkt?",
    "scenario": "Beobachte GPU-Takt, Spannung und Leistungsaufnahme zusammen mit deinen FPS. Vergleiche dieselbe Spielszene mit gleichen Einstellungen und gleichem FPS-Limit, einmal mit Standardeinstellungen und einmal mit UV-Profil. Weniger Spannung bei vergleichbarem Takt zeigt die Wirkung des Undervoltings. Weniger Watt bei ähnlicher Bildrate zeigt den Effizienzgewinn. Ein niedriger Verbrauch allein kann auch an geringerer Last liegen. Alternativ zur Play-Telemetrie kannst du HWiNFO oder GPU-Z nutzen.",
    "controls": [
      [
        "Overlay aktivieren",
        "Schaltet die Anzeige ein oder aus. Das Einstellungsfenster oder seine Vorschau zu öffnen ist nicht dasselbe wie das Overlay zu aktivieren."
      ],
      [
        "Overlay anzeigen",
        "Wähle die Anzeige immer, nur im Spiel oder nur auf dem Desktop. Entscheidend ist das erkannte Spiel im Vordergrund. Für RTSS kannst du die Sichtbarkeit durch Play oder durch RTSS steuern lassen."
      ],
      [
        "Anzeige, Werte, Layout, Farben, Profile",
        "Unter „Anzeige“ wählst du Monitor, Sichtbarkeit und Tastenkürzel. „Messwerte“ bestimmt die Inhalte. „Layout“ regelt Position und Größe, „Farben“ die Darstellung. Unter „Profile“ verwaltest du gespeicherte Layouts."
      ],
      [
        "Gemischte Quellen",
        "Verbinde NVIDIA und RTSS unabhängig voneinander. Für NVIDIA muss das Overlay in der NVIDIA-App aktiv sein. Die native Statistikanzeige kann ausgeblendet bleiben. Play merkt sich die Verbindungswahl und pausiert NVIDIA-Messwerte, wenn die Desktop-Anzeige verborgen ist. Im Spiel oder in der Vorschau werden sie wieder aktualisiert."
      ],
      [
        "Ausgabe",
        "Play, RTSS oder NVIDIA als Ausgabe für dein Layout wählen. Verbundene Quellen liefern unabhängig von der Ausgabe Messwerte. Beim Trennen der aktiven Ausgabe übernimmt Play. Für Messwerte aus verschiedenen Quellen verwendet die NVIDIA-Ausgabe das Play-Layout."
      ],
      [
        "Position und Darstellung",
        "Wähle die Position und passe den horizontalen und vertikalen Abstand an. Schriftgröße und Deckkraft helfen, das Overlay vor hellen und dunklen Spielszenen lesbar zu halten."
      ],
      [
        "Aktuelle Vorschau",
        "Ziehe eine Kachel, um sie zu verschieben. Ein Rechtsklick auf Wert, Statusfeld oder Graph zeigt den ursprünglichen Namen und die Quelle. Die Markierungen der Bearbeitung erscheinen nur in der Vorschau."
      ],
      [
        "Spiel-FPS, Render-/Present-FPS und Bildzeit",
        "„Spiel-FPS (Reflex)“ zählt experimentell die Originalbilder, wenn das Spiel Reflex-Marker liefert. Render-/Present-FPS zählt Bildübergaben zur Anzeige. Mit 3× Frame Generation und einem Ausgabelimit von 120 FPS können beispielsweise 40 Spiel-FPS anliegen. 1% Low und Bildzeit helfen, Ruckler einzuordnen."
      ],
      [
        "GPU-Leistung, Spannung und Takt",
        "Vergleiche bei gleichem FPS-Limit die Werte in derselben Spielszene. Achte auf die Einheit der Spannung. 0,950 V entsprechen 950 mV. Weniger Watt bei ähnlicher Bildrate spricht für eine bessere Effizienz."
      ],
      [
        "Temperatur und Hotspot",
        "GPU-Temperatur und Hotspot sind unterschiedliche Messwerte. Welche Sensoren zur Verfügung stehen, hängt von der Karte ab."
      ],
      [
        "CPU / RAM / VRAM",
        "Die prozentuale VRAM-Belegung findest du unter „Messwerte → GPU“. Im VRAM Taskmanager kannst du zusätzlich nachsehen, wie viel Speicher Windows den einzelnen Anwendungen pro GPU zuordnet."
      ],
      [
        "Tastenkürzel zum Ein- und Ausblenden",
        "Blendet ein eingeschaltetes Overlay ein oder aus. Standard ist Strg + linke Alt-Taste + O, damit AltGr für Texteingaben frei bleibt. Ein kollidierender Play-Shortcut ersetzt die bisherige Aktion nicht."
      ],
      [
        "Sensorunterstützung",
        "Richtet bei Bedarf zusätzliche Sensorunterstützung ein. Das kann Internetzugang, Administratorfreigabe und gegebenenfalls einen Neustart erfordern."
      ],
      [
        "Anzeige",
        "Lege die Sichtbarkeit und den Zielmonitor fest. Die Wahl des Bildschirms ist unabhängig davon, welche GPU die Messwerte liefert."
      ],
      [
        "Messwerte",
        "Bei zwei NVIDIA-GPUs wählst du GPU 1, GPU 2 oder beide. Die Kategorie „iGPU“ unterstützt derzeit integrierte AMD-Grafik. Je nach Sensor sind Takt, Last, Temperatur, Speicher und Leistung verfügbar. Zusätzliche Messwerte aus NVIDIA-App und RTSS haben einen eigenen Bereich."
      ],
      [
        "Layout",
        "Wähle eine Kachel, um Breite und Mindesthöhe einzeln anzupassen. Unter „Layout → Messwerte“ kannst du den Namen ausblenden und eine Überschrift eingeben. Verlasse das Textfeld zum Speichern. „Überschrift verschieben“ bewegt nur die Überschrift innerhalb der Kachel."
      ],
      [
        "Farben",
        "Passt die Farben von Text und Elementen an. So bleibt das Overlay auch vor unterschiedlichen Spielhintergründen lesbar."
      ],
      [
        "Profile",
        "Ein gespeichertes Layout wird bei Auswahl sofort geladen. Die Maße einer Kachel bleiben beim Verschieben am Messwert und werden im Layout sowie im JSON-Export gespeichert. Overlay-Profile sind von UV-Profilen getrennt."
      ],
      [
        "Schriftgröße",
        "Passe die Größe von Namen und Werten getrennt an. Beide lassen sich bis auf 10 % verkleinern. Bei Platzmangel wird der Name gekürzt oder ausgeblendet."
      ],
      [
        "Deckkraft",
        "Verändert die Deckkraft des Overlay-Hintergrunds. Ein kräftigerer Hintergrund verbessert oft die Lesbarkeit."
      ],
      [
        "Verlauf der Bildzeiten",
        "Zeigt den zeitlichen Verlauf der Bildzeiten. Der Graph bewegt sich zwischen Aktualisierungen weiter und behält kurze Spitzen bei. Als Quellen stehen Play ETW und RTSS zur Verfügung."
      ],
      [
        "GPU-Auslastung",
        "Zeigt die gemeldete Auslastung der GPU. Zusammen mit FPS, Takt und Leistungsaufnahme hilft der Wert, die aktuelle Last einzuordnen."
      ],
      [
        "Standard wiederherstellen",
        "Setzt die Overlay-Einstellungen auf ihre Vorgaben zurück. Das betrifft die Anzeige, nicht das Undervolting-Profil. Änderungen am Overlay werden in Play automatisch gespeichert."
      ],
      [
        "Monitor und Spiel-Bildpfad (CASO)",
        "Unter „Anzeige → Monitor“ kannst du das Overlay auf einem zweiten Bildschirm zeigen. Rendert die NVIDIA-GPU für ein Display an der iGPU, zeigt „Spiel-Bildpfad (CASO)“ je nach Windows-Meldung „CASO · 1 Kopie“ oder „2 Kopien“. Die CASO-Unterstützung allein sagt noch nichts über den aktiven Bildpfad aus."
      ],
      [
        "Overlay-Einstellungen exportieren",
        "Speichere die Einstellungen des Overlays als JSON-Datei. Ein Export enthält keine Aufzeichnung deines Spiels."
      ],
      [
        "GPU 1, GPU 2 oder beide",
        "Im Overlay kannst du die Werte einer oder beider GPUs anzeigen. Die Reihenfolge in der gemeinsamen Ansicht entspricht den beiden GPU-Namen. Die Auswahl der Ziel-GPU für Profile bleibt davon unabhängig."
      ],
      [
        "Spiel-FPS (Reflex)",
        "Dieser experimentelle Messwert verwendet Reflex-Marker des Spiels, um Originalbilder zu zählen. Ohne passende Marker kann die Angabe fehlen. Render-/Ausgabe-FPS sind ein eigener Messwert."
      ],
      [
        "FPS bei separaten Launchern",
        "Wähle „Play ETW“ und wechsle ins Spielfenster. Beim Community-Port von GTA VI prüft Play für Vodka, LARP und Darner den Spielprozess, den Pfad und je nach Variante Dateien im Spielordner. Andere Launcher können mit derselben Ordnerstruktur und demselben Spielprozess funktionieren."
      ]
    ]
  },
  "fan": {
    "purpose": "Die Lüftersteuerung nutzt GPU-Automatik, einen festen Lüfterwert oder eine eigene Temperaturkurve pro unterstütztem Kanal.",
    "benefit": "Kühlung und Lautstärke an deinen Alltag anpassen. Mit Zero Fan kannst du im kühlen Bereich 0%-Kurvenpunkte verwenden.",
    "how": "Öffne die Lüftersteuerung und wähle pro Kanal GPU-Automatik, einen festen Wert oder eine Temperaturkurve. „Anwenden & speichern“ übernimmt die Softwareeinstellungen. Für die separate BIOS-Kurve gibt es auf unterstützten Karten den Bereich „BIOS-Kurve“.",
    "limit": "Bei 0 % entscheidet die GPU über einen Lüfterstopp. Eigene Softwarekurven brauchen laufendes Play. Für eine über Vix übernommene BIOS-Kurve verwende die automatische GPU-Lüftersteuerung und prüfe das Ergebnis nach dem Windows-Neustart.",
    "scenarioTitle": "Softwarekurve oder BIOS-Kurve?",
    "scenario": "Play regelt die Lüfter mit deiner Softwarekurve, solange es läuft. Für eine Übertragung über Vix zeigt die Vorschau, wie sich die Kurve auf die verfügbaren BIOS-Punkte abbilden lässt. Je nach BIOS sind Zieldrehzahl oder Prozentwerte verfügbar. Die Übertragung ist auf unterstützte Blackwell-Karten beschränkt.",
    "controls": [
      [
        "GPU-Automatik",
        "Play gibt die eigene Regelung frei. Wenn alle Kanäle auf Auto stehen, kann zum Beispiel FanControl die Lüfter weiter regeln."
      ],
      [
        "Feste Drehzahl",
        "Hält einen gewählten Lüfterwert. Das kann für Vergleichstests nützlich sein, passt sich aber nicht automatisch der Temperatur an."
      ],
      [
        "Eigene Kurve",
        "Ordnet Temperaturen Lüfterwerte zu. So kann der Lüfter bei höherer Temperatur stärker kühlen."
      ],
      [
        "Kanäle und Profile",
        "Unterstützte Lüfterkanäle lassen sich getrennt konfigurieren. Gespeicherte Profile und eine optionale Aktivierung beim Start erleichtern wiederkehrende Einstellungen."
      ],
      [
        "Zero Fan · GPU-Automatik bei 0 %",
        "Aktiviere Zero Fan und setze für niedrige Temperaturen Punkte auf 0 %. In diesem Bereich übernimmt die GPU-Automatik. Oberhalb von 0 % greift wieder deine Kurve innerhalb der Treibergrenzen."
      ],
      [
        "Anwenden & speichern",
        "Übernimmt und speichert die gewählten Lüftereinstellungen. Das bloße Bearbeiten einer Kurve oder Laden eines Profils aktiviert diese Einstellungen noch nicht."
      ],
      [
        "Profil auswählen",
        "Lädt ein gespeichertes Lüfterprofil zum Bearbeiten. Das Laden allein ändert die laufende Lüftersteuerung nicht."
      ],
      [
        "Speichern",
        "Speichert Änderungen im gewählten Lüfterprofil. Die laufende Steuerung bleibt unverändert."
      ],
      [
        "Als neues Profil speichern…",
        "Speichert die aktuellen Einstellungen als eigenes benanntes Lüfterprofil."
      ],
      [
        "Profilaktionen",
        "Öffnet die Aktionen zum Umbenennen oder Löschen des gewählten Lüfterprofils."
      ],
      [
        "Beim Start von Play aktivieren",
        "Aktiviert das gespeicherte Lüfterprofil beim Start von Play. Das GPU-Startprofil bei der Windows-Anmeldung ist davon unabhängig."
      ],
      [
        "Hysterese",
        "Legt fest, um wie viele Grad die Temperatur seit der letzten Drehzahländerung fallen muss, bevor die Lüfter langsamer werden. Das vermeidet häufiges Hin- und Herschalten. Höhere Drehzahlen werden sofort angefordert."
      ],
      [
        "Mindesthaltezeit",
        "Mindestzeit vor dem Absenken der Lüfterdrehzahl. Bei einer Kurve müssen sowohl diese Zeit als auch die eingestellte Temperaturhysterese erfüllt sein."
      ],
      [
        "Kurvenpunkte",
        "Ordnet Temperaturen Lüfterwerte zu. Klicke einen Punkt an, passe °C und Prozent an oder verschiebe ihn. Plus und Minus ergänzen beziehungsweise entfernen Punkte im Entwurf."
      ],
      [
        "GPU-Automatik · alle",
        "Gibt nur die von Play geregelten Lüfter frei. Eine externe Steuerung bleibt bei einem reinen Auto-Profil auch beim Start und bei „Anwenden & speichern“ erhalten. Für Vix gibt es im BIOS-Bereich eine separate Wiederherstellung der Lüftereinstellungen."
      ],
      [
        "Änderungen verwerfen",
        "Verwirft die ungespeicherten Änderungen und lädt das gespeicherte Profil erneut. Die laufende Lüftersteuerung bleibt unverändert."
      ],
      [
        "Drehzahl und aktiver Modus",
        "Zeigt die gemessene Drehzahl und den laufenden Modus. Die darunter ausgewählten Modi können noch ein nicht angewendeter Entwurf sein."
      ],
      [
        "Kurven synchronisieren",
        "Wähle für Lüfter 1 den Modus „Kurve“. Die anderen steuerbaren Lüfter folgen dann seiner Kurve, jeweils innerhalb ihrer eigenen Grenzen."
      ],
      [
        "Kurven zurücksetzen",
        "Lädt die vorgegebenen Kurven, die Hysterese und die Mindesthaltezeit in den Entwurf. Das gespeicherte Profil bleibt erhalten."
      ],
      [
        "FanControl weiterverwenden",
        "Wähle für alle Kanäle „Auto“. Wenn du beim Start von Play ein Lüfterprofil aktivierst, prüfe auch dort alle Kanäle. Mit einer festen Drehzahl oder einer eigenen Kurve übernimmt Play die Regelung."
      ]
    ]
  },
  "hz": {
    "purpose": "Smart Hz wechselt zwischen einer niedrigeren Desktop-Bildwiederholrate und der nativen Rate für Spiele.",
    "benefit": "Wenn eine hohe Bildwiederholrate auf dem Desktop nicht nötig ist, kann eine niedrigere Rate je nach System den Energiebedarf reduzieren. Im Spiel steht wieder die passende hohe Rate zur Verfügung.",
    "how": "Aktiviere Smart Hz und wähle die Bildwiederholrate für den Desktop. Prüfe nach dem Spielstart und nach dem Beenden, ob der Monitor jeweils zur erwarteten Rate wechselt.",
    "limit": "Verwende einen unterstützten Monitormodus. Die Bildwiederholrate in Hz bestimmt, wie oft der Bildschirm aktualisiert wird. Wie viele Bilder das Spiel liefert, siehst du an den FPS.",
    "controls": [
      [
        "Bildwiederholrate im Leerlauf",
        "Die Rate für den Desktop ohne erkanntes Spiel. Wähle einen Modus, den dein Monitor tatsächlich unterstützt."
      ],
      [
        "Spielrate",
        "Im Spiel gilt die native Bildwiederholrate. Auch das automatische Effizienzziel im NVIDIA Power Efficiency Mode orientiert sich bei Smart Hz an dieser Rate. Ein manuell gewähltes Ziel bleibt unverändert."
      ]
    ]
  },
  "stabilizer": {
    "purpose": "Nach einem erkannten Treiberabsturz kann der Stabilizer den GPU-Takt senken, die Zielspannung anheben oder einen positiven VRAM-Offset reduzieren.",
    "benefit": "Du musst nach einem erkannten Treiberabsturz nicht jede Korrektur selbst vornehmen. Play berücksichtigt sowohl Spielprofile als auch das globale Profil und speichert die Anpassungen im passenden Kontext.",
    "how": "Schalte DCC aus und öffne per Rechtsklick die Stabilizer-Einstellungen. Wähle Strategie, Schrittweite und Grenzen. Unter „Meine Profile → Stabilizer“ und in der Spielebibliothek findest du die gespeicherten Korrekturen.",
    "limit": "Bei mehreren erkannten NVIDIA-GPUs pausiert der Stabilizer. Play kann einen Treiberabsturz dann nicht zuverlässig einer Karte zuordnen. Die Einstellung bleibt gespeichert. Auch mit einer GPU erkennt der Stabilizer nicht jeden Absturz.",
    "controls": [
      [
        "Korrekturstrategie",
        "Wähle Taktsenkung, Spannungsanhebung oder beides. „Nur VRAM“ reduziert ausschließlich einen positiven Speicher-Offset in Richtung 0 MHz. Bei null oder einem negativen Offset senkt Play ihn nicht weiter. Das GPU-Ziel bleibt dabei unverändert."
      ],
      [
        "Taktschritt",
        "Bestimmt die Taktsenkung je erkanntem Absturz. Bei reiner Spannungsanhebung zeigt Play 0 MHz. Wechselst du zur Taktsenkung zurück, erscheint wieder die gewählte Schrittweite."
      ],
      [
        "Spannungsschritt",
        "Legt fest, um wie viel der Stabilizer die Zielspannung nach einem erkannten Absturz erhöhen darf. Wenn sich das Ziel im Modus „Ausgewählter Punkt“ von 875 auf 885 mV verschiebt, bleiben deine Änderungen unterhalb von 875 mV erhalten. Eine höhere Spannung kann den Verbrauch erhöhen."
      ],
      [
        "Grenzen",
        "Taktuntergrenze und Spannungsobergrenze begrenzen die automatischen Korrekturen. Auch innerhalb dieser Grenzen musst du die Stabilität prüfen."
      ],
      [
        "Gespeicherte Korrekturen",
        "Die Liste zeigt das Spiel oder globale Profil, die Ausgangswerte, die Korrektur, die Zahl der erkannten Abstürze und den Zeitpunkt."
      ],
      [
        "Speichern und Abbrechen",
        "„Speichern“ übernimmt deine Einstellungen. „Abbrechen“ verwirft den Entwurf. Im erweiterten Stabilizer kannst du Dezimalwerte mit Komma oder Punkt eingeben."
      ],
      [
        "Taktuntergrenze",
        "Legt fest, bis zu welchem Mindesttakt Stabilizer die Frequenz absenken darf. So begrenzt du den Spielraum der automatischen Korrektur."
      ],
      [
        "Spannungsobergrenze",
        "Legt die Obergrenze für automatische Spannungskorrekturen fest. Diese Grenze ist deine Vorgabe, keine von Play garantierte sichere Spannung."
      ],
      [
        "Als UV-Profil speichern",
        "Speichert eine eigenständige Kopie ohne Aktivierung. Das Powerlimit stammt aus dem Quellprofil. Gibt es eine passende VRAM-Korrektur, übernimmt Play den korrigierten Speicher-Offset. Fehlt die Quelle oder hat sie sich geändert, kann der Export entfallen."
      ],
      [
        "Einzelne Korrektur zurücksetzen",
        "Entfernt nur die ausgewählte Korrektur und bricht ihre ausstehende Wiederherstellung ab. Andere Spiele und Profile behalten ihre Korrekturen."
      ],
      [
        "VRAM-Offset ebenfalls reduzieren",
        "Zusätzlich zur GPU-Korrektur kann der Stabilizer den positiven VRAM-Offset schrittweise bis auf 0 MHz senken. Für eine unveränderte GPU-Kurve wähle stattdessen die Strategie „Nur VRAM“."
      ],
      [
        "Stabilizer und Kurvenkorrektur",
        "Nach „Anwenden & Speichern“ behält der Stabilizer die Wahl für das laufende Profil bei. Wenn du das Profil neu aufrufst oder Play neu startest, ist die optionale Korrektur wieder aus."
      ]
    ],
    "scenarioTitle": "Was geschieht nach einem Treiberabsturz?",
    "scenario": "Play speichert die Korrektur für das betroffene Profil und wartet 15 Sekunden, bevor es die korrigierten Werte erneut anwendet. Setzt du die Korrektur in dieser Zeit zurück, entfällt die geplante Wiederherstellung. Prüfe das Profil anschließend im Spiel."
  },
  "expert": {
    "purpose": "Das erweiterte GPU-Tuning ergänzt Profile um experimentelle Takt- und Spannungseinstellungen. Über die optionale Vix-Integration kannst du auf unterstützten Karten zusätzlich GPU-weite Grenzen und Lüfterwerte prüfen und anpassen.",
    "benefit": "Die GPU-Offset-Untergrenze bestimmt, wie weit der Takt an einem Kurvenpunkt sinken kann. Die Obergrenze begrenzt die Anhebung. Unter beiden Feldern siehst du die Angaben von Treiber und ROM. Die Anpassung der Untergrenze ist standardmäßig aus.",
    "how": "Schalte „Einstellungen → Experimentelle Funktionen → Erweitertes GPU-Tuning“ frei. Die Vix-Einrichtung installiert oder aktualisiert die separaten Werkzeuge. Öffne im Kurveneditor „Erweiterte Optionen“. Prüfe nach einem Windows-Neustart, welche Grenzen der Treiber meldet.",
    "limit": "Vix ändert die Einstellungen über den Treiber. Ein Profilwechsel nimmt diese GPU-weiten Werte nicht zurück. Beachte die Hinweise zur Sicherung und Wiederherstellung. Ungeeignete Werte können Abstürze, Datenverlust und dauerhafte Hardwareschäden verursachen. Die verfügbaren Felder hängen von Karte, BIOS und Treiber ab.",
    "controls": [
      [
        "XBAR / SYS",
        "Zusätzliche Takt- und Spannungsanforderungen bestimmter GPU-Bereiche. Die Spannungsanforderung ist keine feste Rail-Spannung."
      ],
      [
        "Video clock / Core / Fabric / Voltage Boost",
        "Weitere hardwareabhängige Tuning-Parameter. Verfügbarkeit und Wirkung unterscheiden sich je nach GPU und Treiber."
      ],
      [
        "Profil anwenden & speichern",
        "Wendet das gesamte ausgewählte Profil mit Kurve, Power limit, VRAM und Tuning-Werten an und speichert es. Die Werte gelten, solange dieses Profil aktiv ist, unabhängig davon, ob es global oder durch UV Pilot gewählt wurde."
      ],
      [
        "Aktuelle Messwerte und Entfernen aus dem Profil",
        "Grüne Werte zeigen aktuelle Messungen. „Aus Profil entfernen“ nimmt die Tuning-Werte aus dem Entwurf. Beim aktiven Profil setzt Play die verwalteten Werte sofort zurück. Die Kurve und die übrigen Profilwerte bleiben erhalten."
      ],
      [
        "Abgrenzung zu DCC",
        "Der experimentelle NVIDIA Power Efficiency Mode regelt über DCC das Leistungsbudget. Das erweiterte GPU-Tuning ändert Takt- und Spannungsparameter des gewählten Profils. Vix-Grenzen gelten für die gesamte Karte."
      ],
      [
        "Profil speichern",
        "Speichert den Entwurf, ohne weitere GPU-Werte anzuwenden. Bereits durch Off zurückgestellte Werte bleiben zurückgestellt."
      ],
      [
        "Profilwechsel",
        "Beim Wechsel gelten die Tuning-Werte des neuen Profils. Ein Profil ohne Tuning-Werte gibt die vorherigen Anpassungen auf die von Play zuvor erfassten Werte zurück. Ein Offset von null ist kein Werksreset."
      ],
      [
        "Mehr…",
        "Bietet unter anderem das erneute Laden des Entwurfs und die Übernahme früherer globaler Werte in dieses Profil. Das Kopieren allein wendet nichts an."
      ],
      [
        "Takt-Offset · XBAR / SYS / Video",
        "Verschiebt den Takt des jeweiligen GPU-Bereichs gegenüber dessen Ausgangswert. Die grüne Anzeige zeigt den aktuell gemessenen Takt, nicht den eingetragenen Offset."
      ],
      [
        "Spannungsanforderung · XBAR / SYS",
        "Verändert die Spannungsanforderung des jeweiligen Bereichs als Offset. Das ist keine Zusage einer festen gemessenen Spannung."
      ],
      [
        "Mindestspannungs-Offset · Core / Fabric",
        "Verschiebt das untere Spannungslimit für Core oder Fabric. Hier geht es um Spannung. Die GPU-Offset-Untergrenze im Vix-Bereich bezieht sich hingegen auf den Takt in MHz."
      ],
      [
        "Zuverlässigkeits-Offset · Core / Fabric",
        "Verschiebt das vom Treiber gemeldete Reliability-Spannungslimit. Die Bezeichnung ist keine Stabilitätsgarantie für deine Einstellung."
      ],
      [
        "Betriebsspannungs-Offset · Core / Fabric",
        "Verschiebt das gemeldete Betriebsspannungslimit. Nicht verfügbare Felder bleiben gesperrt. Die Grenzen können je nach GPU, Treiber und Betriebszustand variieren."
      ],
      [
        "Voltage Boost",
        "Zusätzlicher treiberabhängiger Boost-Parameter in Prozent. Nicht unterstützte Einstellungen bleiben gesperrt."
      ],
      [
        "Aus Profil entfernen",
        "Entfernt Tuning-Werte aus dem Profilentwurf. Beim aktiven Profil setzt Play die verwalteten Werte sofort zurück. „Abbrechen“ aktiviert sie nicht erneut. Die Kurve und andere Profilwerte bleiben erhalten."
      ],
      [
        "Aktuelle Messwerte",
        "Grüne Werte zeigen aktuelle Messungen. Sie ändern sich mit der Last und überschreiben deine Eingabewerte nicht. Die gemeldete GPU-Spannung und einzelne Railsensoren können unterschiedliche Werte zeigen."
      ],
      [
        "Feld aktivieren oder ausschalten",
        "Ein Haken nimmt den Wert in den Entwurf auf. „Profil anwenden & speichern“ übernimmt ihn. Entfernst du den Haken im aktiven Profil, setzt Play nur dieses Feld sofort auf den zuvor erfassten Wert zurück. Auch nach „Abbrechen“ bleibt dieser Wert aktiv."
      ],
      [
        "Im Profilfenster",
        "Nach der Freigabe kannst du Tuning-Werte pro Profil speichern. Das Freischalten allein ändert keine GPU-Werte. Bei Dezimalwerten akzeptiert Play Komma und Punkt."
      ],
      [
        "Kern-/XBAR-Verhältnis",
        "Bestimmt, welchen XBAR-Takt die GPU im Verhältnis zum Kerntakt anfordert. Die GPU kann den tatsächlichen Takt begrenzen. Höhere Werte können zu Instabilität führen."
      ]
    ]
  },
  "settings": {
    "purpose": "In den Einstellungen wählst du die GPU, die Sprache, die Skalierung und deine Tastenkürzel.",
    "benefit": "Play übernimmt zunächst die Windows-Anzeigesprache. Es unterstützt Deutsch, Englisch, Russisch, Spanisch, vereinfachtes Chinesisch und brasilianisches Portugiesisch. Bei einer anderen Windows-Sprache startet es auf Englisch.",
    "how": "Öffne „Einstellungen → Allgemein → Sprache“. Play speichert die Auswahl und startet neu. Windows-Sprache und Tastaturlayout bleiben unverändert.",
    "limit": "Die GPU-Auswahl in Play bestimmt, welche Karte Play steuert. Ein Spiel oder Lossless Scaling kann eine andere Karte verwenden. Prüfe die GPU-Auswahl in der jeweiligen Anwendung.",
    "controls": [
      [
        "NVIDIA GPU auswählen",
        "Wähle die NVIDIA-GPU für Profile, Messwerte und automatisches DCC. Speichere und starte Play nach einem Wechsel neu. Ist die gespeicherte Karte nicht verfügbar, fordert Play dich zu einer neuen Auswahl auf."
      ],
      [
        "Autostart",
        "Autostart öffnet Play bei der Windows-Anmeldung. Nach dem Verschieben des portablen Ordners starte die neue Kopie einmal. Play kann dann einen ungültigen Pfad der aktivierten Aufgabe korrigieren. Deaktivierte Aufgaben bleiben aus."
      ],
      [
        "Oberflächenskalierung",
        "Ändert die Größe von Play-Fenstern und Text. Praktisch für hohe Auflösungen oder größere Schrift."
      ],
      [
        "Erweiterte Kurvenoptionen",
        "Hier wählst du die Methode für einfache Profile. Das Startverhalten findest du unter „Allgemein“, die Tastenkürzel unter „Hotkeys“."
      ],
      [
        "Experimentelle Funktionen",
        "Prüfe die Hinweise, bevor du experimentelle Funktionen freigibst. Das erweiterte GPU-Tuning und die optionalen Vix-Werkzeuge haben eigene Voraussetzungen. Der NVIDIA-Effizienzmodus gehört zu DCC."
      ],
      [
        "Benachrichtigungen",
        "Einstellungen zu Benachrichtigungen. Sie betreffen Hinweise der Anwendung und sind von den Tuning-Werten getrennt."
      ],
      [
        "Versionshinweise und Info",
        "Öffne die Versionshinweise und suche mit Strg+F nach einem Begriff wie „Powerlimit“. Auch frühere Einträge erscheinen in der gewählten Sprache. Die installierte Version findest du unter „Info“."
      ],
      [
        "Fenster und Skalierung",
        "Play merkt sich Größe und Position verstellbarer Fenster. In der Community-Tabelle kannst du bei hoher Skalierung horizontal bis zur Bewertung und Quelle scrollen."
      ],
      [
        "Minimieren und Speicher",
        "Beim Minimieren oder Verbergen im Tray gibt Play Arbeitsspeicher frei, den Windows bei Bedarf erneut laden kann. Der separate VRAM Taskmanager neben den Einstellungen zeigt den Speicherbedarf einzelner Anwendungen pro GPU."
      ],
      [
        "Info zu Blackwell",
        "Unter „Über“ zeigt Play bei Blackwell die ASIC-Qualität in Prozent und die Kernspannungsgrenze in mV an. Play liest die Grenze beim Start. Sie ist kein fester Spannungswert für die Werkskurve."
      ],
      [
        "Sprache",
        "Öffne „Einstellungen → Allgemein → Sprache“. Play speichert die Auswahl und startet neu. Windows-Sprache und Tastaturlayout bleiben unverändert."
      ],
      [
        "Temperatureinheit",
        "Wähle Celsius oder Fahrenheit. Das Overlay kann eine eigene Einheit verwenden."
      ],
      [
        "Datenordner öffnen",
        "Hier öffnest du den Ordner mit den lokalen Play-Daten. Für eine Fehlermeldung kannst du im Hauptfenster gezielt einen Diagnosebericht erstellen."
      ]
    ]
  },
  "updates": {
    "purpose": "Der integrierte Updater findet, lädt und installiert verifizierte Play-Updates.",
    "benefit": "Du kannst Verbesserungen und Fehlerkorrekturen einspielen, ohne für jedes Update einen neuen Arbeitsordner manuell vorzubereiten.",
    "how": "Öffne die Updatesuche und wähle „Jetzt prüfen“. Lade die angebotene Version herunter und bestätige Installation und Neustart. Danach zeigt Play die Versionshinweise zum Update.",
    "limit": "Bei einer Version vor 2.1.9 musst du wegen des gewechselten Signaturschlüssels einmal manuell auf eine aktuelle Version aktualisieren. Die Spiele-Datenbank wird separat aktualisiert.",
    "controls": [
      [
        "Jetzt prüfen",
        "Prüft, ob eine neue Play-Version angeboten wird. Die Netzwerkabfrage greift auf die vorgesehene Updatequelle zu."
      ],
      [
        "Herunterladen",
        "Lädt das angebotene Update. Ein Download allein bedeutet noch nicht, dass die neue Version installiert ist."
      ],
      [
        "Installieren und neu starten",
        "Installiert nach Bestätigung und startet Play neu. Prüfe danach Version und gespeicherte Einstellungen."
      ],
      [
        "Portables ZIP",
        "Lade das portable ZIP aus dem offiziellen Play-Release. Entpacke das gesamte Archiv zusammen. Wenn du den Ordner verschiebst, starte die neue Kopie einmal, damit Play einen veralteten Autostartpfad prüfen kann."
      ],
      [
        "Programmcache",
        "Play entpackt Programmdateien unter LocalAppData und bereinigt alte, ungenutzte Cache-Versionen. Die aktuelle und eine vorherige Version bleiben erhalten. Dateien laufender Instanzen sind geschützt."
      ]
    ]
  },
  "diagnostics": {
    "purpose": "Mit dem Diagnoseexport kannst du einen Fehler dokumentieren und den Bericht vor der Weitergabe prüfen.",
    "benefit": "Bei einer auffälligen Kurve hilft der Vergleich von Ziel, Readback und Werkstakt. Liegt eine passende Referenz vor, zeigt die Diagnose auch die Abweichung vom Werkstakt pro Punkt.",
    "how": "Notiere Uhrzeit, Spiel, Profil, GPU und Treiberversion. Beschreibe, was du eingestellt hast und was du stattdessen beobachtet hast. Bei Kurvenproblemen nenne Modus, Spannung, Takt und den angezeigten Offsetbereich.",
    "limit": "Ein fehlender Messwert lässt keinen Rückschluss auf die Abweichung zu. Prüfe den Inhalt des Berichts und gib Diagnosedaten nur privat weiter.",
    "controls": [
      [
        "Diagnoseexport",
        "Erstellt ein lokales Paket. Je nach verfügbaren Daten enthält es den Kurvenvergleich, CPU- und Speicherauslastung sowie Messungen des VRAM Taskmanagers. Liegt eine passende Referenz vor, zeigt die Diagnose pro Punkt auch die Differenz zwischen zurückgemeldetem Takt und Werkstakt."
      ],
      [
        "Problem melden",
        "Öffne die Vorschau über „Problem melden“. Bei Overlay-Problemen helfen Spiel, Ausgabe, Messwertquelle, Frame Generation und FPS-Limit. Entscheide nach der Prüfung, ob du den Bericht senden möchtest."
      ],
      [
        "Performance-Logging für DCC",
        "Prüfe vor dem Spielstart „Leistungsprotokollierung aktivieren“. Notiere den Zeitpunkt des Problems. Bei VSync-Fragen enthält der Bericht auch die globalen Werte vor und nach dem DCC-Start und die von Play gespeicherten Änderungen."
      ],
      [
        "Fehlendes Spiel",
        "Für eine Bibliotheksmeldung die eigentliche EXE und einen Store-Link angeben. Das ist ein anderer Fall als ein Absturzbericht."
      ],
      [
        "GPU und andere Tuning-Programme",
        "Die Diagnose erfasst GPU-Erkennung, Messwertfehler, Startprofil-Status und Hinweise auf Afterburner. Gefundene Start-Einstellungen belegen keinen tatsächlichen GPU-Schreibzugriff."
      ]
    ]
  },
  "community": {
    "purpose": "UV Try zeigt Community-Profile für dein GPU-Modell. Für RTX-50-, RTX-40- und RTX-30-Notebooks gibt es getrennte Tabellen mit dem GPU-Modell pro Eintrag.",
    "benefit": "Vergleiche Spannung, Takt, Powerlimit und VRAM-Offset. Bei wenig Platz kannst du die Tabelle seitlich bis zur Bewertung und Quelle scrollen.",
    "how": "Öffne „Kurveneditor → UV Try“ und prüfe das vorausgewählte Modell. Lade passende Werte zur Vorschau in den Editor. Über das Kontextmenü kannst du ein Profil auch direkt in einem Slot speichern und aktivieren.",
    "limit": "Vergleiche die Kartenvariante und die Testhinweise. Eine gekennzeichnete Desktop-Referenz ist keine geprüfte Notebook-Vorgabe. Auch gleiche Modellnamen garantieren keine stabilen Einstellungen.",
    "scenarioTitle": "Warum sieht ein geteiltes Profil bei mir anders aus?",
    "scenario": "UV Try teilt die Zielwerte. Play berechnet die Kurve aus der Werkskurve und den Grenzen deiner GPU neu. Bei gleicher Spannung und gleichem Takt kann der blaue Abschnitt deshalb früher, später oder gar nicht erscheinen.",
    "controls": [
      [
        "GPU-Modell",
        "Play wählt das erkannte Modell vor. Prüfe bei einem Notebook zusätzlich die RTX-Serie und das GPU-Modell in der Zeile. Beachte die Angaben zum Gerät und zur Leistungsgrenze."
      ],
      [
        "Profil vergleichen",
        "Vergleiche die Spannung in mV und den GPU-Takt in MHz. PL steht für das Powerlimit, VRAM für den Speichertakt-Offset."
      ],
      [
        "Kartenvariante und Quelle",
        "Die Kartenvariante, vorhandene Notizen und die Quelle helfen, einen Eintrag einzuordnen. Über „Quelle“ kannst du verfügbare Herkunftsinformationen ansehen. So bleibt nachvollziehbar, auf welche Karte oder Erfahrung sich die Angaben beziehen."
      ],
      [
        "Suche",
        "Durchsucht Kartenvarianten, Notizen und Quellen sowie Spannungs- und Taktangaben. Praktisch, wenn du einen bestimmten Hersteller oder einen Eintrag wiederfinden möchtest."
      ],
      [
        "Rechtsklick → Slot 1 bis 6",
        "Die Auswahl im Kontextmenü speichert das Community-Profil im gewählten Slot und aktiviert es. Prüfe vorher, welche Belegung du ersetzen möchtest."
      ],
      [
        "Auf deiner GPU testen",
        "Nutze das Profil in deinen eigenen Spielen und prüfe Bildrate, Verbrauch, Temperatur und Stabilität. Erfahrungen anderer helfen bei der Auswahl, ersetzen aber diesen Schritt auf deiner Karte nicht."
      ],
      [
        "Bewertung",
        "Gib nach dem Test auf deiner GPU eine Bewertung von einem bis fünf Sternen ab. Bewertungen helfen bei der Auswahl. Die Stabilität musst du auf deiner eigenen Karte prüfen. Wenn du bei hoher Skalierung die Bewertung oder Quelle nicht siehst, scrolle unten nach rechts. Das geht auch bei 300 % Oberflächenskalierung."
      ],
      [
        "In den Editor laden",
        "Lädt passende Werte als Entwurf. Prüfe die Vorschau und wähle anschließend „Kurve speichern“. Mit „Nur anwenden“ kannst du die Kurve vor dem Speichern ausprobieren."
      ],
      [
        "Werte teilen",
        "Mit „Senden“ reichst du Zielspannung, Takt, Powerlimit, VRAM-Offset, GPU-Modell, optionale Angaben zur Karte und eine zufällige Community-ID zur Prüfung ein. Die einzelnen Kurvenpunkte bleiben lokal."
      ],
      [
        "Aktualisieren",
        "Aktualisiert Community-Einträge und Bewertungen. So kannst du neue Profile und weitere Rückmeldungen berücksichtigen."
      ]
    ]
  },
  "autouv": {
    "purpose": "NVIDIA Auto-UV berechnet aus der Werkskurve deiner GPU einen Startwert für Spannung und Takt.",
    "benefit": "Wenn du mit einem konservativen Profil für deine Karte beginnen möchtest, gibt dir Auto-UV einen Ausgangspunkt für deine anschließenden Tests. Du musst dafür keine Kurve von Hand erstellen.",
    "how": "Öffne im Kurveneditor „Auto-UV“ und wähle „GPU lesen“. Prüfe den Vorschlag und den Zielslot. „Speichern und aktivieren“ wendet die Werte an.",
    "limit": "Auto-UV führt keinen Stabilitätstest durch. Prüfe das Ergebnis mit deinen Spielen oder dem Voltage Step Scanner. Ein berechneter Ausgangspunkt garantiert keine stabile Einstellung.",
    "scenarioTitle": "Einen Ausgangspunkt mit der Werkskurve vergleichen",
    "scenario": "Miss Bildrate und Leistungsaufnahme zunächst mit den Standardwerten. Aktiviere den Auto-UV-Vorschlag und wiederhole dieselbe Szene mit gleichem FPS-Limit. Im Overlay kannst du Takt und Spannung zusammen mit dem Verbrauch vergleichen.",
    "controls": [
      [
        "GPU lesen",
        "Liest den NVIDIA-Ausgangspunkt und die Daten für den Vorschlag aus. Dieser Lesevorgang ändert die GPU-Einstellung noch nicht."
      ],
      [
        "NVIDIA-Ausgangspunkt",
        "Zeigt den ermittelten Ausgangspunkt aus der GPU-Kurve mit Spannung und Takt. So kannst du nachvollziehen, worauf der Vorschlag basiert."
      ],
      [
        "Auto-UV-Ziel",
        "Zeigt die Zielwerte des Auto-UV-Vorschlags. Prüfe sie, bevor du das Profil aktivierst."
      ],
      [
        "Speichern in",
        "Wählt einen der sechs Profilplätze als Ziel. Achte darauf, ob der Platz schon belegt ist."
      ],
      [
        "Speichern und aktivieren",
        "Speichert den Vorschlag als Profil und aktiviert ihn. Bei einem belegten Profilplatz fragt Play vor dem Ersetzen nach."
      ],
      [
        "Powerlimit und VRAM",
        "Der Vorschlag verwendet ein Powerlimit von 100 % innerhalb der Grenzen deiner GPU und 0 MHz VRAM-Offset. So kannst du zunächst die GPU-Kurve getrennt vom Speichertakt prüfen."
      ],
      [
        "Danach testen",
        "Prüfe dein Profil in deinen tatsächlichen Spielen. Für gezielte Tests einzelner Spannungspunkte kannst du den Voltage Step Scanner nutzen."
      ]
    ]
  },
  "advanced": {
    "purpose": "Die erweiterten Optionen legen fest, wie Play einfache UV-Profile anwendet. Gespeicherte Slots kannst du im Fenster, per Hotkey, über das Tray oder per Kommandozeile wählen.",
    "benefit": "Gradient Lock formt den Anstieg zur Zielspannung. Voltage Lock lässt die niedrigeren Spannungspunkte auf ihren Werkswerten. Bei beiden spielt die Offsetgrenze für den weiteren Verlauf der Kurve eine Rolle.",
    "how": "Öffne „Einstellungen → Erweiterte Kurvenoptionen“. Vergleiche die Berechnung vor dem Zielpunkt und prüfe nach dem Anwenden, welche Kurve der Treiber zurückmeldet.",
    "limit": "Von Hand bearbeitete Kurven behalten ihre eigenen Punkte. Auf RTX 30 ist Gradient Lock experimentell und standardmäßig aus. Die V-Droop-Kompensation gilt pro Profil.",
    "controls": [
      [
        "Autostart ohne Minimieren",
        "Zeigt das Hauptfenster beim Windows-Autostart. Ohne diese Option startet Play im Tray. Manuelle Starts zeigen das Fenster weiterhin."
      ],
      [
        "Gradient Lock",
        "Formt den Anstieg vor dem Ziel und die Flatline dahinter. Unter „Modus“ kannst du die Kurvenkorrektur für einzelne MHz-Ziele einschalten."
      ],
      [
        "Voltage Lock",
        "Unterhalb des Zielpunkts bleiben die Werkstakte erhalten. Rechts davon gelten die Offsetgrenzen der Karte. Die im Spiel gemessene Spannung kann sich mit der Last ändern. Wenn Play die Kurve erstellt, korrigiert es den Lock-Punkt automatisch."
      ],
      [
        "Hard Lock",
        "Fordert denselben minimalen und maximalen GPU-Takt am Preset-Ziel an. Verhindert normales Idle-Heruntertakten und kann den Verbrauch erhöhen. Benötigt passende GPU- und Treiberunterstützung sowie ausgeschaltetes DCC."
      ],
      [
        "V-Droop-Komp. im Profilfenster",
        "Der Zieltakt bleibt gleich. Play verschiebt ihn um bis zu fünf Punkte in Richtung höherer Spannung. Die Schrittweite hängt von der GPU ab. Das kann helfen, den Takt unter Last zu halten. Verbrauch und Temperatur können dabei steigen."
      ],
      [
        "Gradient Lock auf Ampere",
        "Optionale experimentelle Freigabe von Gradient Lock für RTX 30. Ohne sie verwendet Ampere Voltage Lock. Andere GPU-Familien werden dadurch nicht umgestellt."
      ],
      [
        "Speichern und Abbrechen",
        "Beim Speichern können geänderte Vorgaben direkt auf das aktive Profil angewendet werden. „Abbrechen“ schließt das Fenster ohne Speichern."
      ],
      [
        "Hotkeys und Tray",
        "Strg + linke Alt + 0 ruft standardmäßig den GPU-Standard auf, 1 bis 6 den jeweiligen belegten Slot. Über das Tray kannst du ebenfalls wechseln. Für „Vorheriges / nächstes Profil“ kannst du alle gespeicherten Profile einbeziehen."
      ],
      [
        "Standardkürzel und Belegung entfernen",
        "„Keine“ entfernt eine Belegung. Mit den Standardkürzeln stellst du die Vorgaben wieder her. Beim Erfassen ignoriert Play Tottasten und laufende Eingaben über einen Eingabemethoden-Editor."
      ],
      [
        "Algorithmusauswahl im Kurveneditor",
        "Blendet die Auswahl der Methode im Kurveneditor ein. Die Anzeige allein ändert keine Profilkurve."
      ],
      [
        "Rücklesevergleich im Kurveneditor",
        "Der zusätzliche Vergleich ist standardmäßig aus. Bei angewendeten Profilen siehst du weiterhin die tatsächlichen Kurvenpunkte, die der Treiber zurückmeldet."
      ]
    ]
  },
  "startup": {
    "purpose": "Dein gespeichertes GPU-Profil wird bei der Windows-Anmeldung angewendet, ohne dass Play anschließend geöffnet bleiben muss.",
    "benefit": "Einmal auswählen und nach dem nächsten Neustart wieder nutzen. Der normale Play-Autostart darf ausgeschaltet bleiben.",
    "how": "Klicke mit der rechten Maustaste auf das Play-Symbol im Infobereich und wähle „Als Startprofil verwenden“. Das gilt für das aktive gespeicherte Profil. Für ein anderes Profil öffne das Kontextmenü seines Slots.",
    "limit": "Wähle ein getestetes Profil. DCC, Stabilizer, UV Pilot, Overlay, Smart Hz und die laufende Software-Lüfterkurve brauchen weiterhin die geöffnete App.",
    "scenarioTitle": "Beim Beenden behalten oder beim Anmelden starten?",
    "scenario": "Du kannst heute mit aktivem Balanced über das Tray beenden und bei der nächsten Windows-Anmeldung Eco verwenden. Wähle dafür am gespeicherten Eco-Slot „Als Startprofil verwenden“ und bei aktivem Balanced im Tray „Aktives Profil beim Beenden beibehalten“.",
    "controls": [
      [
        "Als Startprofil verwenden",
        "Ein zweiter Klick entfernt den Haken. Ist die Option ausgegraut, prüfe, ob ein gespeichertes Profil aktiv ist. Nach der Anmeldung wartet Play 15 Sekunden und wendet das Profil an."
      ],
      [
        "15 Sekunden nach der Anmeldung",
        "Der Startprozess wartet nach der Windows-Anmeldung 15 Sekunden, wendet das gespeicherte Profil an und beendet sich. Die vollständige App läuft nur bei eigenem Start oder aktiviertem Autostart weiter."
      ],
      [
        "Start mit Umschalttaste überspringen",
        "Halte Shift beim Windows-Anmelden gedrückt. Play überspringt die automatische Anwendung für diese Anmeldung."
      ],
      [
        "Profil nach einem Fehlversuch ändern",
        "Mit gehaltenem Shift anmelden, danach Play manuell öffnen und ein anderes getestetes Startprofil auswählen. Shift setzt eine bereits angewendete Kurve nicht zurück."
      ],
      [
        "Autostart und Startprofil",
        "Autostart öffnet die vollständige App. Das Startprofil wendet nur die gespeicherten GPU-Werte an. Über das Slotmenü kannst du auch „Dieses Profil beim Beenden von Play beibehalten“ wählen. Diese Wahl gilt beim Beenden über das Tray mit aktivem Profil."
      ],
      [
        "Spannungspunkte beim Start",
        "Haben sich die Spannungspunkte verschoben, prüft Play die Zuordnung vor dem Anwenden. Bestätigt sich die Verschiebung, liest Play die Werkskurve neu ein."
      ]
    ]
  },
  "vram": {
    "purpose": "Reicht der Grafikspeicher für ein Spiel oder ein lokales KI-Modell? Der experimentelle VRAM Taskmanager zeigt dir den freien Speicher und die Belegung pro Prozess.",
    "benefit": "Im Beispiel belegt der Modellserver 21.000 MiB auf der RTX. Auf dieser Karte sind noch 7,97 GiB frei. Die 24,50 GiB daneben sind verfügbarer Arbeitsspeicher des PCs.",
    "how": "Öffne den VRAM Taskmanager neben den Einstellungen. Wähle die NVIDIA-Karte, klicke auf den Sortierpfeil unter VRAM und klappe eine App auf, um ihre Unterprozesse zu sehen.",
    "limit": "Speichere deine Arbeit vor dem Beenden oder Neustarten einer App. Wie viel Speicher frei wird, hängt von den laufenden Prozessen ab.",
    "controls": [
      [
        "Grafikkarte",
        "Wähle die Karte, deren freien VRAM du prüfen und optimieren möchtest. Bei mehreren GPUs weist die Tabelle die Speichernutzung getrennt aus."
      ],
      [
        "Freier VRAM",
        "So viel eigener Grafikspeicher ist auf der ausgewählten Karte gerade verfügbar. Vergleiche den Wert vor und nach einer Änderung."
      ],
      [
        "Verfügbarer Arbeitsspeicher",
        "Dieser Wert gilt für den gesamten PC. Du kannst ihn nicht zum freien Grafikspeicher addieren."
      ],
      [
        "Prozesse und PID",
        "Der Pfeil neben der App zeigt ihre Unterprozesse. Die Prozess-ID (PID) unterscheidet gleichnamige Einträge. Per Rechtsklick kannst du unterstützte Apps beenden oder neu starten."
      ],
      [
        "GPU-Vorgabe und iGPU-Nutzung",
        "Bei aktiver integrierter Grafik kannst du für geeignete Apps die iGPU bevorzugen. Play speichert die Windows-Grafikvorgabe und startet unterstützte Apps neu. Manche Apps wählen ihre GPU selbst. Mit „Windows-Standard“ nimmst du die Vorgabe zurück."
      ],
      [
        "VRAM pro Prozess",
        "Windows ordnet jedem Prozess Grafikspeicher auf der jeweiligen GPU zu. Klicke auf den Pfeil, um die größten Verbraucher zuerst zu sehen."
      ],
      [
        "System-RAM pro GPU",
        "Diese Spalte zeigt, wie viel Arbeitsspeicher der Prozess für diese GPU mitbenutzt. Der Gesamtverbrauch der App im Arbeitsspeicher kann höher sein."
      ],
      [
        "VRAM optimieren",
        "Play kann ausgewählte Hintergrund-Apps schließen, die VRAM auf dieser Karte belegen, und prüft bei Bedarf, ob Apps Speicher freigeben können. Anschließend siehst du die gemessene Änderung bei VRAM und RAM."
      ],
      [
        "Pfeil neben „VRAM optimieren“",
        "Hier wählst du die Hintergrund-Apps aus. Für jeden Eintrag kannst du das Schließen und die Autostart-Pause getrennt festlegen."
      ]
    ]
  },
  "background": {
    "purpose": "Über den Pfeil neben „VRAM optimieren“ entscheidest du bei jeder unterstützten App getrennt über das Schließen und den Windows-Autostart.",
    "benefit": "Du kannst zum Beispiel die Wallpaper-App vor dem Spielen schließen lassen und sie bei der nächsten Windows-Anmeldung wieder wie gewohnt starten.",
    "how": "Suche die App, aktiviere nur die gewünschte Option und speichere deine Auswahl. Kehre für die sofortige Optimierung zum VRAM Taskmanager zurück und klicke auf „VRAM optimieren“.",
    "limit": "Speichere offene Dateien vorher. Eine Autostart-Pause bleibt bestehen, bis du sie wieder aufhebst. Du kannst die App weiterhin selbst öffnen.",
    "controls": [
      [
        "Suche und Quelle",
        "Prüfe bei ähnlich benannten Einträgen die Herkunft, bevor du eine App auswählst."
      ],
      [
        "Beim Optimieren schließen",
        "Damit erlaubst du Play, die App bei der Optimierung zu schließen, wenn sie auf der gewählten Karte VRAM belegt."
      ],
      [
        "Windows-Autostart pausieren",
        "Ein unterstützter Eintrag startet bei der nächsten Anmeldung nicht mit Windows. Schalte die Pause hier wieder aus, um den Autostart wiederherzustellen."
      ],
      [
        "Auswahl speichern",
        "Play merkt sich die Auswahl für die nächste Optimierung. Das Speichern allein schließt die laufende App noch nicht."
      ]
    ]
  },
  "power": {
    "purpose": "Mit UV Pilot kannst du auf unterstützten Desktop-GPUs ein gemeinsames Powerlimit für erkannte Spiele setzen. Jedes Spiel behält seine zugewiesene Kurve.",
    "benefit": "Ein Spiel soll mit 95 % laufen? Setze per Rechtsklick auf das Spiel ein eigenes Limit. Es hat Vorrang vor dem gemeinsamen Wert. Nach Spielende gilt wieder das Limit des Desktopprofils.",
    "how": "Öffne in der Spielebibliothek „Spielübersteuerung und Vorgaben“. Aktiviere „Globales Powerlimit für Spiele“ und wähle den gewünschten Wert.",
    "limit": "Ein eigenes Profil ohne Spielausnahme verwendet sein gespeichertes Limit. Der Treiber gibt den verfügbaren Bereich für die Karte vor. Die 110 % im Bild sind ein Beispiel.",
    "controls": [
      [
        "Spielübersteuerung",
        "Hier kannst du ein einziges Profil für alle erkannten Spiele wählen. Lasse die Übersteuerung aus, wenn die einzelnen Profilzuordnungen gelten sollen."
      ],
      [
        "Globales Powerlimit für Spiele",
        "Auf Desktop-GPUs kannst du ein gemeinsames Powerlimit für erkannte Spiele setzen. Ein eigenes Limit für das Spiel hat Vorrang. Ist dem Spiel ein eigenes Profil zugewiesen, gilt dessen Powerlimit vor dem gemeinsamen Wert. Das Desktop-Profil bleibt unverändert."
      ],
      [
        "Regler und Ausnahmen",
        "Wähle einen Wert innerhalb des gemeldeten Bereichs. Eine Einstellung pro Spiel hat Vorrang. Ein Powerlimit legt eine Obergrenze fest, der tatsächliche Verbrauch kann niedriger sein."
      ]
    ]
  },
  "exit": {
    "purpose": "Die GPU kann die Kurve, das Powerlimit und den VRAM-Offset eines aktiven gespeicherten Profils weiterverwenden, wenn du Play über das Tray beendest.",
    "benefit": "So kannst du heute mit Balanced weiterspielen und bei der nächsten Windows-Anmeldung wie gewohnt mit Eco starten.",
    "how": "Klicke mit der rechten Maustaste auf das Play-Symbol im Tray. Aktiviere „Aktives Profil beim Beenden beibehalten“ und wähle „Beenden“. Im Slotmenü kannst du die Option auch für ein anderes gespeichertes Profil vormerken.",
    "limit": "Das ausgewählte Profil muss beim Beenden aktiv sein. Laufende Funktionen wie UV Pilot und DCC brauchen Play weiterhin im Hintergrund.",
    "controls": [
      [
        "Als Startprofil verwenden",
        "Legt das aktive gespeicherte Profil für die nächste Windows-Anmeldung fest. Klicke erneut, um die Auswahl aufzuheben. Die Option zum Beibehalten beim Beenden bleibt unverändert."
      ],
      [
        "Beim Beenden beibehalten",
        "Dieser Haken gilt für das aktive gespeicherte Profil beim Beenden über das Tray. Minimieren allein lässt Play weiterlaufen."
      ]
    ]
  },
  "hotkeys": {
    "purpose": "Unter Einstellungen → Hotkeys kannst du die globalen Profil-Hotkeys gemeinsam ausschalten. Die Belegungen bleiben gespeichert. Den Overlay-Hotkey stellst du separat ein.",
    "benefit": "Mit Strg + linker Alt-Taste + 1 aktivierst du standardmäßig Slot 1 auf der primären GPU. Die 0 stellt den GPU-Standard wieder her. Das funktioniert auch bei minimiertem Hauptfenster.",
    "how": "Klicke auf eine Belegung, drücke die neue Tastenkombination und speichere die Änderung. Für Skripte bietet Play auch eine Profilsteuerung per Kommandozeile.",
    "limit": "Für die CMD-Steuerung muss Play mit aktivierter Profilsteuerung laufen. Starte das aufrufende Programm mit Administratorrechten unter demselben Windows-Benutzer in derselben Sitzung.",
    "controls": [
      [
        "Voriges und nächstes Profil",
        "Strg + linke Alt-Taste + Bild auf oder Bild ab wechselt standardmäßig zwischen belegten Slots."
      ],
      [
        "GPU-Standard wiederherstellen",
        "Mit der Standardbelegung stellt Strg + linke Alt-Taste + 0 den GPU-Standard wieder her. Im Beispiel ist dafür keine Taste belegt."
      ],
      [
        "Slot 1 bis 6",
        "Die Ziffer bezeichnet den Platz. Prüfe vor dem Wechsel, welches Profil dort gespeichert ist."
      ],
      [
        "Overlay ein-/ausschalten",
        "Standardmäßig schaltest du das Overlay mit Strg + linker Alt-Taste + O um. Wähle in dieser Zeile „Keine“ und speichere, um das Kürzel zu entfernen. Die Overlay-Anzeige kannst du weiterhin in Play umschalten."
      ],
      [
        "Alle gespeicherten Profile einschließen",
        "So erreichst du beim Durchschalten auch gespeicherte Profile außerhalb der sechs Slots. Die Zifferntasten bleiben den Slots zugeordnet."
      ],
      [
        "Profil-Hotkeys zurücksetzen und speichern",
        "Bei ausgeschalteten Profil-Hotkeys setzt diese Schaltfläche nur die Profilbelegungen zurück. Der Schalter bleibt aus. Klicke auf „Speichern“, um die Änderungen zu übernehmen."
      ],
      [
        "Tastenkürzel im Fenster",
        "Im Kurveneditor speichert Strg + S den Entwurf ohne Anwendung. In den Versionshinweisen öffnet Strg + F die Suche."
      ],
      [
        "Profilsteuerung per CMD",
        "NV-UV-Play.exe --status --json und --list-slots --json geben Status und Slotliste aus. --profile 1 aktiviert den belegten Slot 1, --restore-default stellt den GPU-Standard wieder her und --auto wechselt zu UV Pilot."
      ],
      [
        "Aktive Eingabe-Hooks",
        "Oben siehst du, ob Play gerade einen Tastatur- oder Maus-Hook nutzt. Unter jeder Aktion steht die Art der Belegung. Ein Standard-Hotkey funktioniert ohne Hook. Änderungen gelten erst nach dem Speichern."
      ],
      [
        "Globale Profil-Hotkeys aktivieren",
        "Schalte die Profil-Hotkeys aus und speichere. Beim erneuten Einschalten stehen deine Belegungen wieder bereit. Um ein einzelnes Kürzel zu löschen, wähle in seiner Zeile „Keine“."
      ]
    ]
  },
  "vix": {
    "purpose": "Im experimentellen Vix-Bereich kannst du auf unterstützten Karten die Grenzen für negative und positive GPU-Offsets getrennt anpassen. Die GPU-Offset-Untergrenze ist standardmäßig ausgeschaltet.",
    "benefit": "Bei 2992 MHz Werkstakt und einer Untergrenze von −1000 MHz bleiben mindestens 1992 MHz für diesen Kurvenpunkt. Eine tiefere Grenze kann die Flatline verlängern, wenn der Treiber sie übernimmt.",
    "how": "Öffne „Einstellungen → Experimentelle Funktionen → Vix-Einrichtung / Wiederherstellung“. Im erweiterten GPU-Tuning siehst du die verfügbaren BIOS-Optionen. Vergleiche die Offsetgrenzen von Treiber und ROM. Prüfe nach einem Windows-Neustart die tatsächlich gemeldete Grenze und die Kurve im Editor.",
    "limit": "Die Änderung gilt für die GPU und erzeugt keine neue Kurve. Sie garantiert keinen festen Takt. Die Beispielwerte sind keine Empfehlung.",
    "controls": [
      [
        "GPU-Offset-Untergrenze",
        "Das linke Feld begrenzt, wie weit der Takt an einem Spannungspunkt gegenüber dem Werkstakt sinken darf. Ohne eigenen Wert gilt die vom Treiber gemeldete Grenze."
      ],
      [
        "GPU-Offset-Obergrenze",
        "Das rechte Feld betrifft die Anhebung über den Werkstakt. Es ändert nicht, wie weit sich der Takt absenken lässt."
      ],
      [
        "Treiber und ROM",
        "Die beiden Angaben können voneinander abweichen. Für die Kurvenberechnung zählt, welchen Bereich der Treiber aktuell zulässt. Bei Dezimalwerten akzeptiert Play Komma und Punkt."
      ],
      [
        "Taktverhalten und Leerlauf",
        "Je nach Karten-BIOS stehen in den erweiterten Optionen weitere Vorgaben bereit. „Original übernehmen“ wählt den ursprünglichen BIOS-Wert. Das tatsächliche Verhalten hängt von GPU und Treiber ab."
      ],
      [
        "Lüftereinstellungen zurücksetzen",
        "Je nach BIOS lassen sich Drehzahl oder Lüfterleistung vorgeben. Du kannst nur die Lüftereinstellungen zurücksetzen und deine Power- und Offsetgrenzen beibehalten."
      ],
      [
        "Lüfterstopp und Wiederanlauf",
        "Das Beispiel zeigt 45 °C für den Stopp und 50 °C für den Wiederanlauf. Prüfe an der gemessenen Drehzahl, ob die Lüfter tatsächlich stehen bleiben. Welche Schwellen sich ändern lassen, hängt vom BIOS ab."
      ],
      [
        "Drehzahlgrenzen",
        "Das Beispiel zeigt den für Lüfter 1 gespeicherten Drehzahlbereich. Eine niedrigere Untergrenze garantiert keine niedrigere gemessene Drehzahl."
      ],
      [
        "BIOS-Lüfterkurve",
        "Die drei Punkte verbinden jeweils eine Temperatur mit einer Drehzahl. Für die Regelung über das BIOS wählst du die GPU-Automatik. Bestätigte BIOS-Änderungen werden nach einem Windows-Neustart wirksam."
      ]
    ],
    "views": {
      "vixfan": {
        "purpose": "Unter „Lüfterkurve → BIOS-Kurve“ siehst du, welche Lüftereinstellungen deine Karte über Vix unterstützt.",
        "benefit": "Die GPU kann die BIOS-Kurve auch dann verwenden, wenn Play geschlossen ist. Im Beispiel siehst du die drei Temperaturpunkte von Lüfter 1 sowie die Schwellen für Stopp und Wiederanlauf.",
        "how": "Prüfe zuerst die Originalwerte und die Einheit. Im Beispiel steht bei 82 °C eine Zieldrehzahl von 1600 U/min. Manche Karten verwenden Prozentwerte. Für die Regelung über das BIOS wählst du die GPU-Automatik.",
        "limit": "Nach bestätigten BIOS-Änderungen ist ein Windows-Neustart nötig. Prüfe danach Temperatur und tatsächliche Drehzahl. Die Werte im Bild sind ein Beispiel."
      },
      "resetfans": {
        "purpose": "Unter „BIOS-Standardwerte wiederherstellen“ kannst du gezielt die ursprünglichen Lüftereinstellungen zurückholen.",
        "benefit": "Wenn du nur „Lüftereinstellungen“ auswählst, bleiben deine Power- und Offsetgrenzen erhalten.",
        "how": "Vergleiche die aufgeführten Änderungen. Im Beispiel ist nur der erste Schalter aktiv. Mit „Weiter“ prüfst du deine Auswahl vor der Bestätigung.",
        "limit": "„Alle VBIOS-Einstellungen und Neustart“ entfernt auch die übrigen VBIOS-Vorgaben von Play."
      },
      "clock": {
        "purpose": "Welche Optionen du unter „Taktverhalten und Leerlauf“ siehst, hängt vom BIOS deiner Karte ab.",
        "benefit": "Du kannst den ursprünglichen BIOS-Wert mit dem gespeicherten Wert vergleichen. Hier liegt die Zielauslastung bei 44 statt bei 40 Prozent.",
        "how": "Markiere nur die Felder, die du ändern möchtest. „Original übernehmen“ trägt den ursprünglichen Wert in den Entwurf ein. Ausgegraute Felder kannst du nur ablesen.",
        "limit": "Bestätigte Änderungen gelten nach dem Windows-Neustart für die gesamte GPU. Das tatsächliche Taktverhalten hängt auch vom Treiber ab."
      }
    }
  },
  "experimental": {
    "purpose": "Unter „Einstellungen → Experimentelle Funktionen“ findest du das erweiterte GPU-Tuning, die Vix-Einrichtung und den erweiterten Stabilizer.",
    "benefit": "Du entscheidest getrennt, ob du zusätzliche Werte in Profilen bearbeiten möchtest und ob der Stabilizer sie nach einem erkannten Treiberabsturz anpassen darf.",
    "how": "Lies die Hinweise zu Risiken und Profilwerten. Wenn du das erweiterte GPU-Tuning nutzen möchtest, bestätige die Risiken und klicke auf „Erweitertes GPU-Tuning aktivieren“. Die beiden Funktionen sind im Beispiel ausgeschaltet.",
    "limit": "Ungeeignete Werte können Abstürze, Datenverlust oder Hardwareschäden verursachen. Wenn du das Laufzeit-Tuning deaktivierst, bleiben dauerhafte VBIOS-Änderungen erhalten. Für diese gibt es eine eigene Wiederherstellung.",
    "controls": [
      [
        "Erweitertes GPU-Tuning",
        "Schaltet zusätzliche Takt- und Spannungseinstellungen in Profilen und im Kurveneditor frei. Welche Felder verfügbar sind, hängt von der GPU ab."
      ],
      [
        "Risiken und Anwendung von Profilwerten",
        "Klappe die Hinweise auf, bevor du dich entscheidest. Die Bestätigung allein aktiviert das Tuning noch nicht."
      ],
      [
        "Vix-Einrichtung und Wiederherstellung",
        "Hier kannst du die Vix-Werkzeuge einrichten oder aktualisieren. Die unterstützten BIOS-Optionen findest du anschließend im erweiterten GPU-Tuning."
      ],
      [
        "Erweiterter Stabilizer",
        "Für automatische Korrekturen müssen das erweiterte GPU-Tuning und der Stabilizer aktiv sein. Die Regeln legst du pro Profil unter „Stabilizer-Einstellungen → Erweitertes GPU-Tuning anzeigen“ fest."
      ],
      [
        "So funktionieren automatische Korrekturen",
        "Du bestimmst die Reihenfolge, die Schritte und die Stoppwerte. Nach einem erkannten Treiberabsturz kann der Stabilizer zusätzlich zur normalen Korrektur die erste noch offene Regel ausführen."
      ]
    ]
  }
};

// Rectangles in percent of the matching unmodified screenshot.
window.PLAY_SCREENS_DE = {
  main: {"file": "play-main-de-v2.1.16.1.png", "width": 566, "height": 1001, "shape": "main", "alt": "Play 2.1.16.1 mit aktivem MFG-Profil und VRAM Taskmanager neben Einstellungen", "caption": "Play 2.1.16.1 · MFG mit simulierten GPU-Daten.",
    "spots": [
      ["profiles", 1, [10.777, 23.776, 12.898, 5.095], "Eco"],
      ["profiles", 5, [25.088, 23.776, 12.898, 5.095], "MFG"],
      ["profiles", 2, [39.399, 23.776, 12.898, 5.095], "Balanced"],
      ["profiles", 3, [53.71, 23.776, 12.898, 5.095], "Performance"],
      ["profiles", 4, [68.021, 23.776, 12.898, 5.095], "Max"],
      ["profiles", 6, [82.332, 23.776, 12.898, 5.095], "Freier Platz"],
      ["profiles", 7, [73.852, 30.37, 21.378, 4.396], "Standard"],
      ["fan", null, [10.777, 35.964, 41.166, 4.396], "Lüfterkurve"],
      ["curve", null, [54.064, 35.964, 41.166, 4.396], "Kurveneditor"],
      ["pilot", null, [10.777, 43.856, 84.452, 5.095], "UV Pilot"],
      ["library", null, [62.898, 48.951, 32.332, 4.396], "Spielebibliothek"],
      ["dcc", null, [10.777, 56.344, 84.452, 5.694], "DCC"],
      ["stabilizer", null, [10.777, 62.038, 84.452, 5.095], "Stabilizer"],
      ["hz", null, [10.777, 67.133, 84.452, 5.095], "Smart Hz"],
      ["overlay", null, [10.777, 72.228, 84.452, 5.095], "Overlay"],
      ["settings", null, [11.307, 85.115, 24.205, 3.696], "Einstellungen"],
      ["vram", null, [36.926, 85.115, 26.502, 3.696], "VRAM Taskmanager"],
      ["updates", null, [64.841, 85.115, 13.958, 3.696], "Updates"],
      ["diagnostics", null, [80.035, 85.115, 15.194, 3.696], "Diagnose"],
      ["settings", 1, [10.777, 79.52, 84.452, 5.095], "Autostart"],
      ["settings", 2, [38.693, 95.504, 19.788, 3.297], "Oberflächenskalierung"]
    ]},
  vix: {"file": "play-vix-de-v2.1.16.1.png", "width": 1004, "height": 204, "shape": "wide", "alt": "Vix mit GPU-Offset-Untergrenze links und Obergrenze rechts", "caption": "Play 2.1.16.1 · Simulierte Werte. Beide Optionen sind aus.",
    "spots": [
      ["vix", 0, [0.996, 5.882, 47.211, 66.176], "GPU-Offset-Untergrenze"],
      ["vix", 1, [50.299, 5.882, 48.506, 66.176], "GPU-Offset-Obergrenze"],
      ["vix", 2, [0.996, 73.039, 98.008, 24.51], "Treiber und ROM"]
    ]},
  curve1980: {"file": "play-curve-1980-de-v2.1.16.1.png", "width": 1954, "height": 806, "shape": "plot", "alt": "RTX 5090 · 875 mV · 1980 MHz", "caption": "Ab 1110 mV greift die Grenze von −1000 MHz. Bei 1240 mV bleiben 2195 MHz. Die GPU kann unter Last höher takten als am Zielpunkt.",
    "spots": [
      ["curve", 21, [14.33, 39.95, 4.811, 16.005], "Anstieg beginnen bei…"],
      ["curve", 30, [19.345, 33.871, 4.299, 10.422], "875 mV · 1980 MHz"],
      ["curve", 18, [23.746, 35.484, 43.398, 7.196], "Flatline"],
      ["curve", 30, [67.298, 31.266, 29.324, 12.779], "Blauer Abschnitt"],
      ["curve", 19, [0.563, 84.491, 98.516, 14.888], "Offsetbereich und blaue Punkte"]
    ]},
  curve2265: {"file": "play-curve-2265-de-v2.1.16.1.png", "width": 1954, "height": 806, "shape": "plot", "alt": "RTX 5090 · 875 mV · 2265 MHz", "caption": "Bei 2265 MHz reichen am letzten Punkt −930 MHz. Die Vorschau bleibt bis zum Ende flach.",
    "spots": [
      ["curve", 21, [14.33, 34.119, 4.811, 21.836], "Anstieg beginnen bei…"],
      ["curve", 31, [19.345, 28.04, 4.299, 10.422], "875 mV · 2265 MHz"],
      ["curve", 18, [23.746, 29.653, 43.398, 7.196], "Flatline"],
      ["curve", 31, [67.298, 25.434, 29.324, 12.779], "Ende der Flatline"],
      ["curve", 24, [0.563, 84.491, 98.516, 14.888], "Automatisch (Vorgabe)"]
    ]},
  stabilizer: {"file": "play-stabilizer-de-v2.1.16.1.png", "width": 780, "height": 1230, "shape": "portrait", "alt": "Stabilizer mit Korrekturstrategie, Grenzen und VRAM-Schritt", "caption": "Beispiel mit kombinierter Korrektur. Die Werte sind keine Empfehlung.",
    "spots": [
      ["stabilizer", 0, [3.59, 15.528, 92.564, 9.593], "Korrekturstrategie"],
      ["stabilizer", 1, [3.59, 26.504, 92.564, 5.528], "Taktschritt"],
      ["stabilizer", 2, [3.59, 32.683, 92.564, 5.935], "Spannungsschritt"],
      ["stabilizer", 6, [3.59, 39.35, 92.564, 6.179], "Taktuntergrenze"],
      ["stabilizer", 7, [3.59, 46.341, 92.564, 6.341], "Spannungsobergrenze"],
      ["stabilizer", 10, [3.59, 53.415, 92.564, 15.528], "VRAM-Offset ebenfalls reduzieren"],
      ["stabilizer", 4, [3.59, 75.203, 92.564, 12.195], "Gespeicherte Korrekturen"],
      ["stabilizer", 5, [60.0, 93.821, 36.154, 4.228], "Speichern und Abbrechen"],
      ["experimental", 3, [3.59, 69.756, 92.564, 4.715], "Erweitertes GPU-Tuning anzeigen"]
    ]},
  settings: {"file": "play-settings-de-v2.1.16.1.png", "width": 705, "height": 1140, "shape": "portrait", "alt": "Einstellungen mit Hotkeys und VRAM Taskmanager", "caption": "Play 2.1.16.1 · Unter „Allgemein“ wählst du die Sprache.",
    "spots": [
      ["settings", 10, [1.986, 5.965, 93.901, 5.263], "Allgemein"],
      ["hotkeys", null, [1.986, 11.754, 93.901, 5.263], "Hotkeys"],
      ["overlay", null, [1.986, 17.544, 93.901, 5.263], "Messwerte & Overlay"],
      ["dcc", null, [1.986, 23.333, 93.901, 5.263], "DCC"],
      ["vram", null, [1.986, 29.123, 93.901, 5.263], "VRAM Taskmanager"],
      ["stabilizer", null, [1.986, 34.912, 93.901, 5.263], "Stabilizer"],
      ["hz", null, [1.986, 40.702, 93.901, 5.263], "Smart Hz"],
      ["advanced", null, [1.986, 46.491, 93.901, 5.263], "Erweiterte Kurvenoptionen"],
      ["experimental", null, [1.986, 52.281, 93.901, 5.263], "Experimentelle Funktionen"],
      ["updates", null, [1.986, 60.351, 93.901, 5.263], "Updates"],
      ["settings", 6, [1.986, 66.14, 93.901, 5.263], "Versionshinweise"],
      ["settings", 12, [1.986, 71.93, 93.901, 5.263], "Datenordner öffnen"],
      ["diagnostics", null, [1.986, 77.719, 93.901, 5.263], "Hilfe"],
      ["diagnostics", 1, [1.986, 83.509, 93.901, 5.263], "Problem melden"],
      ["settings", 9, [1.986, 89.298, 93.901, 4.123], "Über"]
    ]},
  general: {"file": "play-general-de-v2.1.16.1.png", "width": 1200, "height": 1326, "shape": "wide", "alt": "Allgemein mit Sprache, Temperatureinheit und Hotkeys", "caption": "Beende laufende Vorgänge vor dem Sprachwechsel. Play startet automatisch neu.",
    "spots": [
      ["settings", 10, [2.667, 4.676, 92.167, 10.407], "Sprache"],
      ["settings", 11, [2.667, 17.044, 92.167, 8.748], "Temperatureinheit"],
      ["advanced", 0, [2.667, 27.753, 92.167, 8.974], "Autostart ohne Minimieren"],
      ["hotkeys", null, [2.667, 38.839, 92.167, 52.64], "Hotkeys"]
    ]},
  dcc: {"file": "play-dcc-de-v2.1.16.1.png", "width": 1695, "height": 1368, "shape": "dcc", "alt": "DCC mit NVIDIA-Maximalbildrate und VSync", "caption": "Play 2.1.16.1 · Simulierte Treiberwerte. Für DCC ist keine Wiederherstellung nötig.",
    "spots": [
      ["dcc", 0, [3.245, 12.792, 92.094, 6.067], "DCC-Algorithmus (automatisch)"],
      ["dcc", 1, [3.245, 19.956, 92.094, 7.675], "NVIDIA Power Efficiency Mode (experimentell)"],
      ["dcc", 2, [5.192, 28.509, 90.147, 10.088], "Effizienzziel manuell setzen"],
      ["dcc", 8, [3.245, 45.249, 92.094, 15.351], "NVIDIA-Maximalbildrate"],
      ["dcc", 9, [3.245, 61.696, 92.094, 6.506], "Globales NVIDIA-VSync"],
      ["dcc", 10, [3.245, 78.728, 92.094, 4.386], "Leistungsprotokollierung aktivieren"],
      ["dcc", 11, [3.245, 89.108, 10.973, 3.363], "Verlauf → Gelernte Profile"],
      ["dcc", 13, [14.926, 89.108, 11.563, 3.363], "Verlauf → Blockierte Profile"],
      ["dcc", 16, [67.434, 94.079, 13.215, 3.801], "DCC wiederherstellen"],
      ["dcc", 6, [90.088, 94.079, 8.024, 3.801], "Änderungen anwenden"]
    ]},
  dccrecover: {"file": "play-dcc-recovery-de-v2.1.16.1.png", "width": 1695, "height": 1269, "shape": "dcc", "alt": "DCC mit Hinweis zur Wiederherstellung", "caption": "Simulierter Wiederherstellungsfall. Die technische Fehlermeldung im orangefarbenen Bereich erscheint in Play auf Englisch.",
    "spots": [
      ["dcc", 16, [1.888, 9.377, 94.808, 11.426], "DCC wiederherstellen"],
      ["dcc", 0, [3.245, 26.399, 92.094, 6.541], "DCC-Algorithmus (automatisch)"],
      ["dcc", 1, [3.245, 34.121, 92.094, 8.274], "NVIDIA Power Efficiency Mode (experimentell)"],
      ["dcc", 2, [5.192, 43.341, 90.147, 10.875], "Effizienzziel manuell setzen"],
      ["dcc", 8, [3.245, 61.387, 92.094, 16.548], "NVIDIA-Maximalbildrate"],
      ["dcc", 9, [3.245, 79.117, 92.094, 7.013], "Globales NVIDIA-VSync"],
      ["dcc", 16, [67.434, 93.617, 13.215, 4.098], "DCC wiederherstellen"],
      ["dcc", 6, [90.088, 93.617, 8.024, 4.098], "Änderungen anwenden"]
    ]},
  advanced: {"file": "play-advanced-de-v2.1.16.1.png", "width": 1050, "height": 1290, "shape": "wide", "alt": "Erweiterte Kurvenoptionen mit Gradient Lock und Rücklesevergleich", "caption": "Play 2.1.16.1 · Die gelbe Vergleichslinie ist optional.",
    "spots": [
      ["advanced", 1, [3.048, 12.016, 92.476, 8.837], "Gradient Lock"],
      ["advanced", 2, [3.048, 22.093, 92.476, 7.054], "Voltage Lock"],
      ["advanced", 3, [3.048, 30.31, 92.476, 8.76], "Hard Lock"],
      ["advanced", 9, [3.048, 40.698, 92.476, 4.651], "Algorithmusauswahl im Kurveneditor"],
      ["advanced", 5, [3.048, 50.465, 92.476, 4.651], "Gradient Lock auf Ampere"],
      ["advanced", 10, [3.048, 70.31, 92.476, 4.651], "Rücklesevergleich im Kurveneditor"],
      ["advanced", 6, [70.476, 94.109, 26.571, 4.109], "Speichern und Abbrechen"],
      ["curve", 6, [5.048, 79.767, 18.286, 3.798], "Kurve zurücklesen und vergleichen"]
    ]},
  vram: {"file": "play-taskmanager-de-v2.1.16.1.png", "width": 1338, "height": 780, "shape": "wide", "alt": "RTX 5090 mit 21.000 MiB VRAM für den KI-Modellserver und 7,97 GiB freiem VRAM", "caption": "Simuliertes Beispiel. llama-server.exe belegt den meisten VRAM. Play bietet diesen Modellserver nicht zum Schließen unter „Hintergrund-Apps“ an.",
    "spots": [
      ["vram", 0, [2.167, 10.897, 24.664, 2.821], "Grafikkarte"],
      ["vram", 1, [28.401, 10.256, 22.496, 4.103], "Freier VRAM"],
      ["vram", 2, [52.466, 10.256, 30.344, 4.103], "Verfügbarer Arbeitsspeicher"],
      ["vram", 3, [2.317, 16.667, 18.759, 43.205], "Prozesse und PID"],
      ["vram", 4, [21.151, 16.667, 15.321, 43.205], "GPU-Vorgabe und iGPU-Nutzung"],
      ["vram", 3, [36.547, 16.667, 6.353, 43.205], "PID"],
      ["vram", 5, [42.975, 16.667, 15.62, 43.205], "VRAM pro Prozess"],
      ["vram", 6, [58.67, 16.667, 39.013, 43.205], "System-RAM pro GPU"],
      ["vram", 4, [67.638, 90.385, 12.257, 6.667], "iGPU-Nutzung"],
      ["vram", 7, [80.717, 90.769, 13.901, 5.769], "VRAM optimieren"],
      ["vram", 8, [94.768, 90.769, 2.84, 5.769], "Pfeil neben „VRAM optimieren“"]
    ]},
  background: {"file": "play-background-de-v2.1.16.1.png", "width": 1110, "height": 863, "shape": "wide", "alt": "Nur WallpaperApp ist zum Schließen ausgewählt. Der Windows-Autostart bleibt aktiv.", "caption": "Mit dieser Auswahl darf Play beim Optimieren nur WallpaperApp schließen. Bei der nächsten Windows-Anmeldung startet sie wieder.",
    "spots": [
      ["background", 0, [3.423, 17.845, 43.333, 4.519], "Suche"],
      ["background", 0, [3.243, 24.218, 44.505, 50.406], "Suche und Quelle"],
      ["background", 1, [48.559, 24.218, 22.162, 50.406], "Beim Optimieren schließen"],
      ["background", 2, [71.351, 24.218, 24.505, 50.406], "Windows-Autostart pausieren"],
      ["background", 3, [61.622, 90.151, 20.36, 6.141], "Auswahl speichern"]
    ]},
  hotkeys: {"file":"play-hotkeys-de-v2.1.17.1.png","width":1950,"height":2088,"shape":"wide","alt":"Profil-Hotkeys aus, Overlay-Hotkey auf „Keine“ und keine globalen Eingabe-Hooks aktiv","caption":"Beispiel mit eigener Belegung. Strg + Umschalt + F7 bleibt für Slot 1 gespeichert, ist aber inaktiv.",
    "spots": [
      ["hotkeys",8,[3.282,7.759,90.359,4.981],"Aktive Eingabe-Hooks"],
      ["hotkeys",9,[3.333,14.272,90.308,10.153],"Globale Profil-Hotkeys aktivieren"],
      ["hotkeys",0,[3.282,25.814,90.359,9.77],"Voriges und nächstes Profil"],
      ["hotkeys",1,[3.282,36.015,90.359,4.837],"GPU-Standard wiederherstellen"],
      ["hotkeys",2,[3.282,41.188,90.359,31.322],"Slot 1 bis 6"],
      ["hotkeys",3,[3.282,73.132,90.359,5.029],"Overlay ein-/ausschalten"],
      ["hotkeys",4,[4.41,80.364,43.385,4.167],"Alle gespeicherten Profile einschließen"],
      ["hotkeys",5,[3.487,86.877,27.333,3.544],"Profil-Hotkeys zurücksetzen und speichern"],
      ["hotkeys",5,[83.282,93.008,13.436,4.55],"Speichern"]
    ]},
  pilot: {"file": "play-pilot-de-v2.1.16.1.png", "width": 930, "height": 1140, "shape": "portrait", "alt": "UV Pilot mit MFG für Spiele und Eco für den Desktop", "caption": "Play 2.1.16.1 · Im Beispiel nutzt UV Pilot für Spiele MFG und wechselt danach zurück zu Eco. Geschützte Spiele behalten ihre Zuordnung.",
    "spots": [
      ["power", 0, [2.796, 4.912, 77.419, 14.737], "Spielübersteuerung"],
      ["profiles", 8, [81.505, 13.86, 13.548, 4.298], "Profile…"],
      ["power", 1, [2.796, 21.053, 94.409, 7.105], "Globales Powerlimit für Spiele"],
      ["power", 2, [2.796, 28.333, 94.409, 6.579], "Regler und Ausnahmen"],
      ["pilot", 2, [2.796, 36.228, 94.409, 12.456], "Desktop-Profil"],
      ["profiles", 1, [2.796, 50.0, 94.409, 7.281], "Eco"],
      ["profiles", 5, [2.796, 58.333, 94.409, 7.281], "MFG · Multi Frame Generation"],
      ["profiles", 2, [2.796, 66.667, 94.409, 7.281], "Balanced"],
      ["profiles", 3, [2.796, 75.0, 94.409, 7.281], "Performance"],
      ["profiles", 4, [2.796, 83.333, 94.409, 7.281], "Max"]
    ]},
  power: {"file": "play-power-de-v2.1.16.1.png", "width": 930, "height": 1140, "shape": "portrait", "alt": "Globales Powerlimit von 90 % für Spiele ohne Profilübersteuerung", "caption": "Play 2.1.16.1 · Im Beispiel bleiben die Spielzuordnungen erhalten. Das gemeinsame Powerlimit beträgt 90 %. Eigene Spiel-Limits haben Vorrang.",
    "spots": [
      ["power", 0, [2.796, 4.912, 77.419, 14.737], "Spielübersteuerung"],
      ["profiles", 8, [81.505, 13.86, 13.548, 4.298], "Profile…"],
      ["power", 1, [2.796, 21.053, 94.409, 7.105], "Globales Powerlimit für Spiele"],
      ["power", 2, [2.796, 28.333, 94.409, 6.579], "Regler und Ausnahmen"],
      ["pilot", 2, [2.796, 36.228, 94.409, 12.456], "Desktop-Profil"],
      ["profiles", 1, [2.796, 50.0, 94.409, 7.281], "Eco"],
      ["profiles", 5, [2.796, 58.333, 94.409, 7.281], "MFG · Multi Frame Generation"],
      ["profiles", 2, [2.796, 66.667, 94.409, 7.281], "Balanced"],
      ["profiles", 3, [2.796, 75.0, 94.409, 7.281], "Performance"],
      ["profiles", 4, [2.796, 83.333, 94.409, 7.281], "Max"]
    ]},
  fan: {"file": "play-fan-de-v2.1.16.1.png", "width": 1650, "height": 1140, "shape": "wide", "alt": "Lüftersteuerung mit Kurve, fester Drehzahl und GPU-Automatik", "caption": "Play 2.1.16.1 · Die drei Lüfter zeigen unterschiedliche Entwürfe. Oben siehst du, wie die GPU die Lüfter gerade regelt. Alle Messwerte sind simuliert.",
    "spots": [
      ["fan", 6, [1.576, 12.895, 17.212, 3.947], "Profil auswählen"],
      ["fan", 7, [19.515, 12.632, 7.697, 4.386], "Speichern"],
      ["fan", 8, [27.939, 12.632, 16.727, 4.386], "Als neues Profil speichern…"],
      ["fan", 9, [45.394, 12.632, 11.152, 4.386], "Profilaktionen"],
      ["fan", 10, [57.273, 12.632, 17.758, 4.386], "Beim Start von Play aktivieren"],
      ["fan", 17, [30.667, 18.07, 18.242, 3.947], "Kurven synchronisieren"],
      ["fan", 11, [1.576, 18.07, 11.455, 3.947], "Hysterese"],
      ["fan", 12, [14.242, 18.07, 16.242, 3.947], "Mindesthaltezeit"],
      ["fan", 16, [2.727, 23.772, 29.455, 10.965], "Lüfter 1"],
      ["fan", 0, [2.727, 35.088, 9.455, 3.947], "Lüfter 1 · Automatisch"],
      ["fan", 1, [12.545, 35.088, 9.455, 3.947], "Lüfter 1 · Fest"],
      ["fan", 2, [22.364, 35.088, 9.818, 3.947], "Lüfter 1 · Kurve"],
      ["fan", 13, [2.727, 40.351, 29.455, 26.93], "Kurvenpunkte"],
      ["fan", 16, [35.273, 23.772, 29.455, 10.965], "Lüfter 2"],
      ["fan", 0, [35.273, 35.088, 9.455, 3.947], "Lüfter 2 · Automatisch"],
      ["fan", 1, [45.091, 35.088, 9.455, 3.947], "Lüfter 2 · Fest"],
      ["fan", 2, [54.909, 35.088, 9.818, 3.947], "Lüfter 2 · Kurve"],
      ["fan", 1, [35.273, 40.351, 29.455, 26.93], "Feste Drehzahl"],
      ["fan", 16, [67.818, 23.772, 29.455, 10.965], "Lüfter 3"],
      ["fan", 0, [67.818, 35.088, 9.455, 3.947], "Lüfter 3 · Automatisch"],
      ["fan", 1, [77.636, 35.088, 9.455, 3.947], "Lüfter 3 · Fest"],
      ["fan", 2, [87.455, 35.088, 9.818, 3.947], "Lüfter 3 · Kurve"],
      ["fan", 0, [67.818, 40.351, 29.455, 26.93], "GPU-Automatik"],
      ["fan", 13, [2.727, 72.982, 4.909, 3.947], "Temperatur"],
      ["fan", 13, [9.697, 72.982, 4.0, 3.947], "Lüfterziel"],
      ["fan", 13, [15.636, 72.982, 2.364, 3.947], "Punkt hinzufügen"],
      ["fan", 13, [18.364, 72.982, 2.364, 3.947], "Punkt entfernen"],
      ["fan", 13, [25.333, 72.982, 6.848, 3.947], "Rückgängig"],
      ["fan", 4, [2.727, 77.632, 29.455, 3.158], "Zero Fan erlauben"],
      ["fan", 1, [58.788, 70.263, 4.0, 3.947], "Feste Drehzahl"],
      ["fan", 1, [35.273, 75.175, 29.455, 2.632], "Feste Drehzahl"],
      ["fan", 5, [1.576, 93.421, 14.909, 4.298], "Anwenden & speichern"],
      ["fan", 14, [17.212, 93.421, 13.394, 4.298], "GPU-Automatik · alle"],
      ["fan", 15, [31.333, 93.421, 14.485, 4.298], "Änderungen verwerfen"],
      ["fan", 18, [46.545, 93.421, 13.212, 4.298], "Kurven zurücksetzen"]
    ]},
  profiles: {"file": "play-profiles-de-v2.1.16.1.png", "width": 900, "height": 1263, "shape": "portrait", "alt": "Eigenes Profil mit Spannung, Zieltakt und erweitertem GPU-Tuning", "caption": "Play 2.1.16.1 · Im Beispiel ist beim erweiterten GPU-Tuning nur der XBAR-Takt aktiviert. Die simulierten Werte sind keine Empfehlung.",
    "spots": [
      ["profiles", 9, [21.889, 7.047, 74.556, 4.117], "Profilname"],
      ["profiles", 13, [3.556, 12.114, 92.889, 2.85], "Spannung"],
      ["profiles", 13, [3.556, 15.439, 92.889, 2.85], "Zieltakt"],
      ["profiles", 15, [3.556, 18.765, 92.889, 2.85], "V-Droop-Komp."],
      ["profiles", 13, [3.556, 22.09, 92.889, 2.85], "Power Limit"],
      ["profiles", 13, [3.556, 25.416, 92.889, 2.85], "VRAM-Offset"],
      ["expert", 17, [3.556, 30.166, 78.444, 2.85], "Erweitertes GPU-Tuning"],
      ["expert", 14, [82.667, 30.166, 13.778, 2.85], "Alle entfernen"],
      ["expert", 8, [3.556, 33.729, 92.889, 3.088], "XBAR · Takt-Offset"],
      ["expert", 9, [3.556, 37.292, 92.889, 3.088], "XBAR · Spannungsanforderung"],
      ["expert", 18, [3.556, 40.855, 92.889, 3.088], "Kern-/XBAR-Verhältnis"],
      ["expert", 8, [3.556, 44.418, 92.889, 3.088], "SYS · Takt-Offset"],
      ["expert", 9, [3.556, 47.981, 92.889, 3.088], "SYS · Spannungsanforderung"],
      ["expert", 8, [3.556, 51.544, 92.889, 3.088], "Video · Takt-Offset"],
      ["expert", 10, [3.556, 59.541, 92.889, 3.088], "NVVDD · Mindestspannungs-Offset"],
      ["expert", 11, [3.556, 63.104, 92.889, 3.088], "NVVDD · Zuverlässigkeits-Offset"],
      ["expert", 12, [3.556, 66.667, 92.889, 3.088], "NVVDD · Betriebsspannungs-Offset"],
      ["expert", 10, [3.556, 70.23, 92.889, 3.088], "MSVDD · Mindestspannungs-Offset"],
      ["expert", 11, [3.556, 73.793, 92.889, 3.088], "MSVDD · Zuverlässigkeits-Offset"],
      ["expert", 12, [3.556, 77.356, 92.889, 3.088], "MSVDD · Betriebsspannungs-Offset"],
      ["expert", 13, [3.556, 80.918, 92.889, 3.088], "Voltage Boost"],
      ["profiles", 10, [82.0, 94.062, 14.444, 3.88], "Speichern"]
    ]},
  expert: {"file": "play-expert-de-v2.1.16.1.png", "width": 1965, "height": 1365, "shape": "wide", "alt": "Takt- und Spannungstuning in den erweiterten Optionen des Kurveneditors", "caption": "Play 2.1.16.1 · Die grünen Messwerte zeigen den simulierten Betrieb. Die Felder enthalten die Tuning-Werte des Profils. Diese Werte sind keine Empfehlung.",
    "spots": [
      ["community", null, [1.323, 5.861, 6.718, 3.516], "UV Try"],
      ["autouv", null, [8.651, 5.861, 6.616, 3.516], "Auto-UV"],
      ["scanner", null, [15.878, 5.861, 6.31, 3.516], "Scanner"],
      ["vix", null, [1.323, 15.165, 8.55, 3.37], "Vix-Einrichtung…"],
      ["profiles", 9, [19.746, 10.696, 5.598, 3.37], "Umbenennen"],
      ["expert", 17, [10.331, 15.165, 9.822, 3.37], "Erweiterte Optionen"],
      ["expert", 6, [2.494, 24.762, 13.995, 2.125], "Profil"],
      ["expert", 15, [3.511, 29.231, 28.804, 2.637], "Aktuelle Messwerte"],
      ["expert", 15, [35.115, 29.231, 28.804, 2.637], "Aktuelle Messwerte"],
      ["expert", 15, [66.718, 29.231, 28.804, 2.637], "Aktuelle Messwerte"],
      ["expert", 15, [3.511, 64.176, 28.804, 2.637], "Aktuelle Messwerte"],
      ["expert", 15, [35.115, 64.176, 28.804, 2.637], "Aktuelle Messwerte"],
      ["expert", 1, [66.718, 64.176, 28.804, 2.637], "GPU Boost"],
      ["expert", 8, [3.511, 33.114, 28.804, 2.857], "XBAR · Takt-Offset"],
      ["expert", 9, [3.511, 38.462, 28.804, 2.857], "XBAR · Spannungsanforderung"],
      ["expert", 18, [3.511, 43.81, 28.804, 2.857], "Kern-/XBAR-Verhältnis"],
      ["expert", 8, [3.511, 68.059, 28.804, 2.857], "SYS · Takt-Offset"],
      ["expert", 9, [3.511, 73.407, 28.804, 2.857], "SYS · Spannungsanforderung"],
      ["expert", 8, [35.115, 68.059, 28.804, 2.857], "Video · Takt-Offset"],
      ["expert", 10, [35.115, 37.216, 28.804, 2.857], "NVVDD · Mindestspannungs-Offset"],
      ["expert", 11, [35.115, 44.176, 28.804, 2.857], "NVVDD · Zuverlässigkeits-Offset"],
      ["expert", 12, [35.115, 51.136, 28.804, 2.857], "NVVDD · Betriebsspannungs-Offset"],
      ["expert", 10, [66.718, 37.216, 28.804, 2.857], "MSVDD · Mindestspannungs-Offset"],
      ["expert", 11, [66.718, 44.176, 28.804, 2.857], "MSVDD · Zuverlässigkeits-Offset"],
      ["expert", 12, [66.718, 51.136, 28.804, 2.857], "MSVDD · Betriebsspannungs-Offset"],
      ["expert", 13, [66.718, 68.059, 28.804, 2.857], "Voltage Boost"],
      ["expert", 2, [2.494, 89.451, 13.791, 3.15], "Profil anwenden & speichern"],
      ["expert", 5, [16.743, 89.451, 8.142, 3.15], "Profil speichern"],
      ["expert", 14, [25.344, 89.451, 9.873, 3.15], "Aus Profil entfernen"],
      ["expert", 7, [35.674, 89.451, 4.885, 3.15], "Mehr…"]
    ]},
  curve: {"file": "play-curve-editor-de-v2.1.16.1.png", "width": 1965, "height": 1320, "shape": "wide", "alt": "Kurveneditor mit aktivem Profil „Leise“ und Vorschau bei 950 mV und 2805 MHz", "caption": "Die gestrichelte Vorschau zeigt, wie die Automatik den Anstieg und die Flatline berechnet. Das Profil in Slot 6 bleibt aktiv, bis du die Änderung anwendest.",
    "spots": [
      ["curve", 0, [6.616, 6.364, 36.132, 5.0], "Profilplätze"],
      ["curve", 27, [43.206, 6.364, 6.361, 5.0], "Standard"],
      ["community", null, [52.265, 7.045, 6.718, 3.636], "UV Try"],
      ["autouv", null, [59.593, 7.045, 6.616, 3.636], "Auto-UV"],
      ["scanner", null, [66.819, 7.045, 6.31, 3.636], "Scanner"],
      ["profiles", 9, [16.845, 13.106, 7.888, 3.485], "Umbenennen"],
      ["curve", 11, [25.191, 13.106, 6.056, 3.485], "Slot leeren / Vorgabe wiederherstellen"],
      ["profiles", 8, [1.323, 17.727, 7.074, 3.712], "Profile verwalten"],
      ["curve", 12, [8.855, 17.727, 9.466, 3.712], "Spielen zuordnen"],
      ["curve", 13, [18.779, 17.727, 9.313, 3.712], "UV Pilot aktivieren"],
      ["curve", 25, [38.422, 26.667, 3.511, 1.591], "Entwurf"],
      ["curve", 1, [1.73, 29.167, 76.845, 54.773], "Punkt bearbeiten"],
      ["curve", 14, [80.967, 37.803, 16.387, 8.106], "Spannung"],
      ["curve", 15, [80.967, 46.818, 16.387, 8.333], "Zieltakt und Offset (MHz)"],
      ["curve", 19, [80.967, 55.606, 16.387, 3.333], "Offsetbereich und blaue Punkte"],
      ["curve", 20, [80.967, 60.076, 6.361, 3.939], "Modus und freie Punktbearbeitung"],
      ["curve", 2, [87.786, 60.076, 9.618, 3.939], "Kurve speichern"],
      ["curve", 16, [80.967, 66.439, 16.387, 5.758], "Powerlimit (%)"],
      ["curve", 17, [80.967, 73.333, 16.387, 5.758], "VRAM (MHz)"],
      ["curve", 7, [1.323, 88.636, 7.532, 3.485], "Standardkurve"],
      ["curve", 8, [9.313, 88.636, 13.893, 3.485], "Rückgängig / Wiederholen"],
      ["curve", 26, [23.664, 88.636, 9.059, 3.485], "Entwurf verwerfen"]
    ]},
  mode: {"file": "play-correction-de-v2.1.17.png", "width": 381, "height": 342, "shape": "compact", "alt": "Modus mit „Flatline + Vorgabe“ und aktiver Kurvenkorrektur", "caption": "Hier ist die Kurvenkorrektur eingeschaltet. „Anstieg beginnen bei…“ siehst du nur bei „Flatline + Gradient“.",
    "spots": [
      ["curve", 35, [2.1, 2.339, 95.801, 22.515], "Flatline + Vorgabe"],
      ["curve", 23, [2.1, 25.439, 95.801, 21.93], "Ausgewählter Punkt"],
      ["curve", 29, [2.1, 48.246, 95.801, 22.807], "Freie Punktbearbeitung"],
      ["curve", 34, [2.1, 74.854, 95.801, 22.807], "Kurvenkorrektur"]
    ]},
  save: {"file": "play-slot-de-v2.1.16.1.png", "width": 765, "height": 503, "shape": "compact", "alt": "Kurve vorübergehend anwenden, als neues Profil speichern oder „Leise“ aktualisieren", "caption": "„Nur anwenden“ lässt das Profil in Slot 6 unverändert. Mit Strg+S im Editor speicherst du ohne Anwenden.",
    "spots": [
      ["curve", 32, [4.967, 28.032, 88.627, 10.338], "Nur anwenden"],
      ["curve", 4, [4.967, 40.755, 88.627, 10.338], "Als neues Profil speichern"],
      ["curve", 33, [4.967, 53.479, 88.627, 10.338], "„Leise“ aktualisieren"]
    ]},
  newprofile: {"file": "play-curve-profile-de-v2.1.16.1.png", "width": 795, "height": 573, "shape": "compact", "alt": "Neues Profil mit Namen und optionalem Profilplatz", "caption": "Im Beispiel erhält die Kopie Slot 2. Die bisherige MFG-Vorgabe bleibt verfügbar und das Original in Slot 6 bleibt erhalten.",
    "spots": [
      ["curve", 4, [4.78, 23.909, 90.566, 8.901], "Profilname"],
      ["profiles", 0, [4.78, 42.408, 90.566, 3.839], "Profilslot"],
      ["curve", 2, [4.78, 85.515, 36.352, 9.075], "Anwenden und speichern"]
    ]},
  community: {"file": "play-uv-try-rtx50-de-v2.1.16.1.png", "width": 1815, "height": 1322, "shape": "wide", "alt": "UV Try mit 20 Einträgen für RTX-50-Notebooks und ausgewählter RTX 5060 Laptop GPU", "caption": "Beispiel aus der mitgelieferten Datenbank. Vergleiche GPU, Notebook-Modell und Leistungsmodus. Die als Desktop-Referenz markierten Werte wurden nicht auf dem Notebook getestet.",
    "spots": [
      ["community", 0, [3.802, 11.12, 14.05, 3.707], "GPU-Modell"],
      ["community", 3, [18.678, 11.12, 71.846, 3.707], "Suche"],
      ["community", 9, [91.35, 11.12, 7.603, 3.707], "Aktualisieren"],
      ["community", 1, [1.157, 15.809, 37.521, 72.39], "Profil vergleichen"],
      ["community", 2, [38.678, 15.809, 38.182, 72.39], "Notebook-Modell"],
      ["community", 6, [76.86, 15.809, 12.893, 72.39], "Bewertung"],
      ["community", 2, [89.752, 15.809, 9.091, 72.39], "Quelle"],
      ["community", 8, [1.102, 95.159, 7.989, 3.328], "Werte teilen"],
      ["community", 7, [81.818, 95.159, 10.303, 3.328], "In den Editor laden"]
    ]},
  overlay: {"file": "play-overlay-display-de-v2.1.16.1.png", "width": 1740, "height": 1290, "shape": "wide", "alt": "Overlay-Vorschau mit 120 Ausgabe-FPS, 40 Spiel-FPS und Messwerten der RTX 5090", "caption": "Simuliertes Beispiel mit 3× Frame Generation. 40 Spiel-FPS stehen 120 Ausgabe-FPS gegenüber. Die Kachelrahmen gehören zur Bearbeitung.",
    "spots": [
      ["overlay", 0, [1.667, 3.876, 14.31, 3.721], "Overlay aktivieren"],
      ["overlay", 13, [1.667, 10.543, 5.805, 3.798], "Anzeige"],
      ["overlay", 15, [7.989, 10.543, 5.172, 3.798], "Layout"],
      ["overlay", 14, [13.678, 10.543, 7.011, 3.798], "Messwerte"],
      ["overlay", 16, [21.207, 10.543, 5.23, 3.798], "Farben"],
      ["overlay", 17, [26.954, 10.543, 5.057, 3.798], "Profile"],
      ["overlay", 4, [32.529, 10.543, 9.77, 3.798], "RTSS-Integration"],
      ["overlay", 4, [42.816, 10.543, 11.264, 3.798], "NV-APP-Integration"],
      ["overlay", 3, [54.598, 10.543, 10.747, 3.798], "Gemischte Quellen"],
      ["overlay", 1, [2.989, 17.984, 23.851, 6.589], "Overlay anzeigen"],
      ["overlay", 23, [2.989, 33.566, 23.851, 6.977], "Monitor und Spiel-Bildpfad (CASO)"],
      ["overlay", 11, [2.989, 45.039, 23.851, 7.287], "Tastenkürzel zum Ein- und Ausblenden"],
      ["overlay", 24, [3.161, 52.868, 18.276, 3.798], "Overlay-Einstellungen exportieren"],
      ["overlay", 12, [2.989, 58.14, 23.851, 8.837], "Sensorunterstützung"],
      ["overlay", 4, [2.989, 67.597, 23.851, 21.938], "Ausgabe"],
      ["overlay", 6, [31.724, 17.364, 65.287, 14.961], "Aktuelle Vorschau"],
      ["overlay", 6, [44.828, 42.403, 39.138, 9.612], "Aktuelle Vorschau"],
      ["overlay", 7, [45.862, 52.093, 18.563, 3.023], "Render- / Ausgabe-FPS"],
      ["overlay", 26, [64.425, 52.093, 18.506, 3.023], "Spiel-FPS (Reflex)"],
      ["overlay", 7, [45.862, 55.116, 18.563, 3.101], "1%-Low"],
      ["overlay", 8, [64.425, 55.116, 18.506, 3.101], "GPU-Leistung, Spannung und Takt"],
      ["overlay", 21, [45.862, 58.217, 18.563, 3.101], "GPU-Auslastung"],
      ["overlay", 8, [64.425, 58.217, 18.506, 3.101], "GPU-Leistung, Spannung und Takt"],
      ["overlay", 9, [45.862, 61.318, 18.563, 3.101], "Temperatur und Hotspot"],
      ["overlay", 8, [64.425, 61.318, 18.506, 3.101], "GPU-Leistung, Spannung und Takt"],
      ["overlay", 10, [45.862, 64.419, 18.563, 3.101], "CPU / RAM / VRAM"],
      ["overlay", 6, [64.425, 64.419, 18.506, 3.101], "GPU-Lüfterdrehzahl"],
      ["overlay", 10, [45.862, 67.519, 18.563, 3.101], "CPU / RAM / VRAM"],
      ["overlay", 10, [64.425, 67.519, 18.506, 3.101], "CPU / RAM / VRAM"],
      ["overlay", 22, [66.839, 94.651, 14.655, 3.798], "Standard wiederherstellen"]
    ]},
  dual: {"file": "play-dual-gpu-de-v2.1.16.1.png", "width": 1106, "height": 401, "shape": "wide", "alt": "RTX 5090 und RTX 4080 einzeln und gemeinsam im Overlay", "caption": "Simulierte Werte. Rechts stehen die Werte der RTX 5090 vor denen der RTX 4080. Die Bildrate des Spiels erscheint einmal.",
    "spots": [
      ["overlay", 25, [0.723, 1.995, 31.917, 88.778], "GPU 1"],
      ["overlay", 25, [33.996, 1.995, 32.007, 88.778], "GPU 2"],
      ["overlay", 25, [67.36, 1.995, 31.917, 96.01], "Beide GPUs"]
    ]},
  reflex: {"file": "play-reflex-fps-de-v2.1.16.1.png", "width": 399, "height": 702, "shape": "portrait", "alt": "Aktivierte Play-Messwerte für Render-/Present-FPS, 1%-Low und Spiel-FPS (Reflex)", "caption": "Unter „Messwerte“ findest du die drei FPS-Werte in „Allgemein“. Für Spiel-FPS (Reflex) muss das Spiel passende Marker liefern.",
    "spots": [
      ["overlay", 7, [4.261, 56.553, 91.479, 8.832], "Render-/Present-FPS"],
      ["overlay", 7, [4.261, 65.385, 91.479, 8.832], "Render-/Present-FPS · 1%-Low"],
      ["overlay", 26, [4.261, 79.06, 91.479, 8.832], "Spiel-FPS (Reflex) · Experimentell"]
    ]},
  experimental: {"file": "play-experimental-de-v2.1.16.1.png", "width": 885, "height": 1183, "shape": "portrait", "alt": "Experimentelle Funktionen mit Vix-Einrichtung und erweitertem Stabilizer", "caption": "Beide Funktionen sind aus. Die Vix-Einrichtung ist separat erreichbar.",
    "spots": [
      ["experimental", 0, [4.52, 9.298, 89.831, 10.82], "Erweitertes GPU-Tuning"],
      ["experimental", 1, [4.52, 20.71, 89.831, 13.863], "Risiken und Anwendung von Profilwerten"],
      ["experimental", 0, [5.424, 35.587, 37.514, 4.649], "Tuning aktivieren"],
      ["experimental", 2, [4.52, 40.828, 89.831, 14.201], "Vix-Einrichtung und Wiederherstellung"],
      ["experimental", 3, [4.52, 59.003, 89.831, 24.345], "Erweiterter Stabilizer"],
      ["experimental", 4, [4.52, 83.855, 89.831, 3.635], "So funktionieren automatische Korrekturen"]
    ]},
  vixfan: {"file": "play-vix-fan-control-de-v2.1.16.1.png", "width": 1005, "height": 1527, "shape": "portrait", "alt": "Zero RPM, Drehzahlgrenzen und drei Punkte der BIOS-Lüfterkurve", "caption": "Simuliertes BIOS für einen Lüfter. Für die Regelung über das BIOS muss die GPU-Automatik aktiv sein.",
    "spots": [
      ["vix", 5, [3.184, 2.62, 92.04, 13.36], "Lüfterstopp"],
      ["vix", 5, [3.184, 16.437, 92.04, 10.936], "Temperaturschwellen"],
      ["vix", 6, [4.478, 37.983, 88.856, 9.889], "Drehzahlgrenzen"],
      ["vix", 7, [4.478, 48.33, 88.856, 23.641], "BIOS-Lüfterkurve"],
      ["vix", 7, [4.478, 72.233, 88.856, 13.556], "Temperatur und Drehzahl"]
    ]},
  clock: {"file": "play-vix-clock-de-v2.1.16.1.png", "width": 1155, "height": 497, "shape": "wide", "alt": "Vix-Einstellungen für Takt und Leerlauf", "caption": "Das Beispiel zeigt 40 % im ursprünglichen BIOS und 44 % als gespeicherten Wert.",
    "spots": [
      ["vix", 3, [2.944, 36.419, 46.84, 27.565], "Taktverhalten und Leerlauf"]
    ]},
  resetfans: {"file": "play-vix-fans-de-v2.1.16.1.png", "width": 780, "height": 840, "shape": "compact", "alt": "Nur die Lüftereinstellungen in Vix zurücksetzen", "caption": "Nur die Lüftereinstellungen sind ausgewählt. Die übrigen Grenzen bleiben erhalten.",
    "spots": [
      ["vix", 4, [5.256, 13.929, 84.744, 7.143], "Lüftereinstellungen zurücksetzen"]
    ]},
  exit: {"file": "play-exit-de-v2.1.16.1.png", "width": 527, "height": 248, "shape": "compact", "alt": "Kontextmenü eines Profilplatzes mit zwei unabhängigen Haken", "caption": "Hier ist nur das Beibehalten beim Beenden ausgewählt.",
    "spots": [
      ["exit", 0, [0.759, 41.532, 98.292, 12.903], "Als Startprofil verwenden"],
      ["exit", 1, [0.759, 55.242, 98.292, 13.306], "Beim Beenden beibehalten"]
    ]},
  tray: {"file": "play-tray-de-v2.1.17.png", "width": 403, "height": 170, "shape": "tray", "alt": "Tray-Menü mit den Optionen für das Startprofil und das Beenden", "caption": "Hier bleibt das aktive Profil beim Beenden erhalten. Für die nächste Anmeldung ist es nicht ausgewählt.",
    "spots": [
      ["exit", 0, [0.496, 41.765, 99.007, 18.824], "Als Startprofil verwenden"],
      ["exit", 1, [0.496, 60.588, 99.007, 18.824], "Aktives Profil beim Beenden beibehalten"]
    ]},
};
