# Änderungsprotokoll

[English](CHANGELOG.md) · **Deutsch**

Alle wichtigen Änderungen am Mist Dashboard, die neueste Version zuerst. Das Skript zeigt dieselben Hinweise einmal nach einem Update und später unter Einstellungen.

## 1.45.0 – 2026-12-31

- Lange drücken kopiert: MAC-Adresse, IP-Adresse, Name, Seriennummer und andere Angaben auf der Seite eines Clients oder Geräts. In Listen und in der Topologie wählst du aus, was kopiert wird

## 1.44.0 – 2026-12-29

- Neu: „SSIDs je Access Point“ in der Liste der Access Points. Eine Tabelle zeigt auf einen Blick, welcher Access Point welche SSID ausstrahlt, dazu die Sendeleistung je Band
- Unter jedem Punkt steht, ob die SSID auf der Site angelegt oder ihr per Org-Template zugewiesen ist
- Die Access Points sind nach Geräteprofil geordnet, wahlweise nach Name. Profile lassen sich über das Dreieck einklappen, dann steht je SSID die Anzahl da. Antippen öffnet den Access Point
- Access Point: Die Liste der SSIDs berücksichtigt jetzt auch Labels und Geräteprofile

## 1.43.0 – 2026-12-29

- Bekannte Themen: Vor dem PDF-Bericht fragt das Dashboard, welche Themen schon bekannt sind. Bekannte Themen bekommen einen Kommentar und ein Review-Datum und stehen bis dahin mit Kommentar in jedem Bericht. Gefragt wird wieder ab dem Review-Datum oder wenn ein Thema größer wird
- Jedes Thema zeigt die Einzelheiten, z. B. Fehlerzahl und Nachbar je Port. Antippen öffnet Port, Gerät oder Alarm. Themen zu Switch-Ports lassen sich für alle Switches zusammen oder je Switch beantworten
- Neues Info-Symbol an Geräten, Ports, Alarmen, Service Levels und Firmware: Antippen zeigt, warum ein Problem noch besteht
- Alarme zeigen, wer sie in Mist bestätigt hat, wann und mit welcher Notiz. Der Filter „In Mist bearbeitet“ sammelt sie, der Bericht hat dafür einen eigenen Abschnitt und zählt bestätigte Alarme nicht mehr als offen
- iPad und iPhone teilen sich die Antworten über iCloud (Scriptable-Ordner „Mist Dashboard“). Ändern und löschen unter Einstellungen > Bekannte Themen
- iPhone: Auswahlfenster erscheinen mittig statt als schmale Sprechblase

## 1.42.0 – 2026-12-27

- Topologie: zeigt jetzt nur noch die von Mist verwalteten Geräte und den Weg ins Internet. Fremde Geräte wie Kameras oder Drucker blendest du mit „Auch fremde“ ein
- Fremde Geräte bleiben sichtbar, wenn der Weg ins Internet oder die Verbindung zwischen verwalteten Geräten über sie läuft
- Firmware: Ein fehlgeschlagener Versuch zählt nur, solange die vorgeschlagene Version noch aussteht. Ist sie installiert, gilt das Gerät als aktuell
- Kartenköpfe auf dem iPad kürzen ihren Text, statt über den Rand zu laufen

## 1.41.1 – 2026-12-27

- Firmware-Überblick auch aus der Geräteliste (Access Points, Switches, Gateways) erreichbar

## 1.41.0 – 2026-12-27

- Firmware-Überblick: Für Access Points, Switches und Gateways stehen installierte und von Mist vorgeschlagene Version nebeneinander, für diese oder alle Sites. Laufende und fehlgeschlagene Updates werden angezeigt. Einstieg über den Chip „Firmware“ in der Karte Access Points
- PDF-Bericht: neues Kapitel „Firmware“, empfohlene und fehlgeschlagene Updates erscheinen auch unter „Was Aufmerksamkeit braucht“

## 1.40.2 – 2026-12-27

- Suche: Antippen der Lupe fährt das Suchfeld direkt auf der Übersicht aus, ohne neue Seite. Die Treffer erscheinen darunter, Tippen daneben schließt die Suche

## 1.40.1 – 2026-12-27

- Suche steckt jetzt hinter der Lupe oben. Das spart Platz in der Kopfzeile, auf dem iPhone entfällt die eigene Suchzeile
- Kopfzeile wie im Central-Dashboard: Der Org-Name steht als kleine Zeile unter dem Site-Namen, bis 1180 px Breite zeigen die Knöpfe nur Symbole

## 1.40.0 – 2026-12-27

- Topologie: neuer Knopf „Topologie“ oben und in der Karte Access Points. Zeigt, wie Gateway, Switches, Access Points und nicht verwaltete Geräte per LLDP zusammenhängen, mit eigenem und entferntem Port an jeder Verbindung und der Geschwindigkeit
- Uplink-Erkennung: Der Weg ins Internet wird über Gateway und WAN-Port erkannt; ein Gerät lässt sich auch selbst als Weg ins Internet festlegen
- Zoom per Knopf oder mit zwei Fingern, Suche in großen Topologien, viele Access Points werden gebündelt
- Client: neue Karte „Verbindungspfad“ in der Übersicht: Client mit SSID, Band, Kanal und Signal → Access Point → Switch-Ports → Gateway → Internet

## 1.39.0 – 2026-12-26

- Suche über alles: Das Feld „Suchen“ oben findet Clients, Access Points, Switches, Gateways und Sites der ganzen Organisation nach Name, MAC, IP, Seriennummer, Modell oder SSID. Liegt der Treffer an einer anderen Site, wechselt das Dashboard dorthin
- Was hat sich geändert: Eine Leiste unter der Kopfzeile zeigt die Unterschiede zu deinem letzten Besuch der Site, etwa Geräte offline oder neu, andere Firmware, Neustarts, Umbenennungen oder ein anderer Uplink eines Access Points
- iPhone: Untertitel der Karten bleiben rechts und brechen nur bei Bedarf um

## 1.38.2 – 2026-12-20

- Client-Verlauf: Signalstärke (RSSI) kommt jetzt zuerst aus Mist Insights, sonst aus den Ereignissen. Fehlt beides, steht dort der aktuelle Wert und warum es keinen Verlauf gibt
- Datenrate: kleine Werte werden in kbit/s angezeigt statt als 0 Mbit/s, die Achse zeigt keine dreifache 0 mehr

## 1.38.1 – 2026-12-20

- Zeitleiste: Liefert Mist die RRM-Ereignisliste nicht, zeigt die Spur „Funk (RRM)“ die RRM-Aktionen aus den Geräte-Events (Kanal- und Leistungswechsel) samt Hinweis. Die RRM-Abfrage probiert dafür mehrere Varianten
- iPhone: Untertitel der Karten werden umgebrochen statt abgeschnitten

## 1.38.0 – 2026-12-20

- Ereignis-Zeitleiste: Meldungen von Marvis-Minis- und Connectivity-Tests sind standardmäßig ausgeblendet. Der Schalter „Tests ausgeblendet (N)“ zeigt, wie viele es sind, und blendet sie wieder ein

## 1.37.0 – 2026-12-20

- Events und Zeitleiste: Antippen klappt die Details auf, der Knopf „Details“ entfällt. Client, Access Point und Gerät sind in den Details verlinkt, bei Alarmen auch die betroffenen Geräte

## 1.36.1 – 2026-12-20

- Fremde WLANs: Antippen klappt die Details direkt in der Liste auf (Hersteller, Kanal, weitere SSIDs des Geräts, gehört von) statt zum AP zu springen
- Access Point: Der Band-Filter gilt nur noch im Reiter „Funk“; „SSIDs & Clients“ zeigt immer alle Clients

## 1.36.0 – 2026-12-20

- Fremde WLANs zeigen den Hersteller (aus dem OUI der BSSID, eingebaute Liste gängiger Hersteller); bei lokal verwalteten MACs wird er von einer anderen BSSID desselben Geräts übernommen, sonst „unbekannt“
- Der SSID/BSSID-Filter der Funkumgebung findet jetzt auch Hersteller

## 1.35.1 – 2026-12-20

- Client-Verlauf: Datenrate wird jetzt über insights/client/{MAC}/stats abgefragt (vorher 404 bei manchen Tenants), mit dem alten Pfad als Rückfall

## 1.35.0 – 2026-12-20

- Client: Das Verbindungsprotokoll steht jetzt unten in der Übersicht (neueste 15 Ereignisse); alle Ereignisse mit Filter „Nur Fehler“ unter „Verlauf“. Der Reiter „Protokoll“ entfällt
- Widget „Sites-Ampel“: Die Anzahl je Ampelfarbe steht direkt hinter „Sites“ statt in einer eigenen Zeile

## 1.34.1 – 2026-12-20

- Switch-Front: alle Uplink-Steckplätze des Modells (z. B. 4 × SFP+ bei EX2300), leere Schächte blass; bei unbekannten Modellen werden Lücken in der Nummerierung ergänzt

## 1.34.0 – 2026-12-20

- Ports als Frontansicht wie am echten Switch: oben gerade, unten ungerade Ports, Blöcke à 12, Uplink-Modul rechts; Link-LED (grün bzw. gelb bei Fehlern), ⚡ für PoE

## 1.33.1 – 2026-12-20

- Start: Zuerst erscheint ein kleiner Startbildschirm, danach die Oberfläche. Hängt der Start, steht dort, an welchem Schritt

## 1.33.0 – 2026-12-20

- Switch-Bereich (Kachel „Switches“): PoE-Budget je Switch, größte PoE-Verbraucher, auffällige Ports mit RX-/TX-Fehlern, Link-Abbrüchen der letzten 24 h und Halbduplex; Port antippen zeigt den Verlauf
- PDF-Bericht zum Weitergeben (Knopf „Bericht“ oben oder Einstellungen → Verwaltung): Kennzahlen, was Aufmerksamkeit braucht, Service Levels, Geräte, Switches, Alarme und Clients; im anonymen Modus anonymisiert
- Favoriten: Stern oben rechts bei Geräten und Clients pinnt sie an; sie stehen als Leiste unter den Kacheln und melden Probleme (offline, starke Auslastung, schwaches Signal, fehlgeschlagene Verbindung) als Mitteilung

## 1.32.0 – 2026-12-20

- WLAN-Clients mit zwei Reitern: „Verbunden“ und „Nicht verbunden“. Der zweite zeigt Geräte, deren Verbindung in den letzten 24 h fehlgeschlagen ist und die jetzt nicht verbunden sind, mit Ursache, Versuchen und Filter
- Events und Übersicht verweisen jetzt dorthin

## 1.31.1 – 2026-12-20

- „Verbindung fehlgeschlagen“ zeigt jetzt nur Geräte, die aktuell nicht verbunden sind (abgeglichen mit der Client-Liste der Site). Inzwischen verbundene lassen sich per Schalter einblenden

## 1.31.0 – 2026-12-20

- Neue Liste „Verbindung fehlgeschlagen“ (Events): eine Zeile je Gerät mit SSID, erkannter Ursache (falsches Passwort/PSK, RADIUS/802.1X, DHCP, DNS, Gateway, Band Steering …), Anzahl der Versuche, letztem Versuch und ob es danach geklappt hat
- Filter nach Ursache und „Nur nicht verbunden“; in der Übersicht führt „betroffene Clients ›“ direkt dorthin

## 1.30.1 – 2026-12-20

- Start abgesichert: Das sofortige Anzeigen des letzten Stands kann den Start nicht mehr blockieren

## 1.30.0 – 2026-12-20

- Offline-Cache: Der letzte Abruf der Übersicht wird als eine Datei gespeichert und bei jedem Abruf überschrieben. Beim Start erscheint sofort der letzte Stand; ohne Netz bleibt er mit dem Hinweis „Offline · Stand …“ sichtbar, auch im Widget
- Filter für Clients: Auswahl nach SSID, Access Point, Betriebssystem und Signal zusätzlich zu Suche und Band, mit „Filter zurücksetzen“
- Filter für Geräte: Suche nach Name, Modell, IP oder Seriennummer, Online/Offline, bei APs zusätzlich Auslastung ≥ 50 % und ≥ 20 Clients; neue Spalte „max. Auslastung“
- Neues Widget „Sites-Ampel“: Widget-Parameter „sites“ eintragen. Zeigt alle Sites mit Ampel (rot/gelb/grün) und dem wichtigsten Problem; Antippen öffnet die Site

## 1.29.0 – 2026-12-20

- Subscriptions: Lizenztyp oder Abonnement antippen zeigt Details mit kurzer Beschreibung, wofür die Subscription ist, Auslastung, freien Lizenzen und allen Abonnements dieses Typs

## 1.28.1 – 2026-12-20

- Org-Angaben aufgeräumt: eine Zeile „Tenant-Info“ unter Info, die Details mit Kopieren erscheinen erst beim Antippen

## 1.28.0 – 2026-12-20

- Einstellungen → Organisation: Org-Name, Org-ID und Instanz/Cluster auf einen Blick, Antippen kopiert den Wert
- „Alle Angaben kopieren“ legt alles als Text in die Zwischenablage, z. B. für den Juniper-SE bei neuen Subscriptions

## 1.27.0 – 2026-12-20

- Subscriptions: neue Übersicht unter Einstellungen → Verwaltung mit Lizenzen je Typ (genutzt / lizenziert), allen Abonnements und ihren Laufzeiten
- Hinweisleiste im Dashboard nur, wenn Lizenzen in 90 Tagen ablaufen oder mehr genutzt als lizenziert werden; Antippen öffnet die Übersicht
- Auch im Demo-Modus mit Beispieldaten

## 1.26.0 – 2026-12-20

- Client-Status wird mit dem Protokoll abgeglichen: „neu verbunden um … nach Trennung um …“, „Getrennt?“ wenn Mist noch verbunden meldet, und „zuletzt gesehen“ bei alten Daten
- Neue Angabe „Letzte Trennung“ mit Uhrzeit und Grund; „Verbunden seit“ zeigt die Uhrzeit, unter einer Minute „< 1 min“
- Deassociation zählt jetzt als Trennung (kein grüner Haken mehr), der 802.11-Reason-Code wird richtig erklärt
- Hinweis im Protokoll, wenn die neueste Anmeldung bei Mist noch fehlt (Ereignisse kommen oft verzögert)

## 1.25.0 – 2026-12-20

- Einstellungen mit schlichten, einfarbigen Symbolen statt Emojis
- Neues, eindeutiges Zahnrad-Symbol im Dashboard

## 1.24.0 – 2026-12-20

- Einstellungen als eigene Seite im Stil der iOS-Einstellungen: Gruppen, Schalter und Auswahlknöpfe direkt sichtbar, Unterpunkte mit ›
- Änderungen wirken sofort, z. B. Hell/Dunkel, Rot-Grün-Schwäche oder Anonymer Modus

## 1.23.0 – 2026-12-20

- Demo-Modus: läuft ohne Mist-Zugang mit einer erfundenen Demo-Organisation (vier Sites, APs, Switch, Clients, Events). Beim ersten Start wählbar oder unter Einstellungen → Demo & Tour; deine echten Zugangsdaten bleiben unberührt
- Geführte Tour: blättert automatisch durch die wichtigsten Ansichten und erklärt sie, mit Pause, Vor/Zurück und Beenden. Antippen des Bildschirms pausiert die Tour
- Badge „DEMO“ im Dashboard und im Widget; Antippen startet die Tour

## 1.22.0 – 2026-12-20

- Funkumgebung: Textfilter für SSIDs (und BSSIDs). Übersicht, Spektrum, fremde WLANs und die Zählung je Band zeigen dann nur passende Netze; eigene Funkmodule bleiben sichtbar

## 1.21.0 – 2026-12-20

- Neue Ansicht „Alle Sites“ (Knopf „Site“ oben): alle Sites der Organisation nebeneinander mit Geräten online, Clients, Wi-Fi SLE, erfolgreichen Verbindungen, Funkauslastung und Alarmen
- Sites mit Problemen stehen vorne und nennen den Grund; sortierbar nach Problemen, Name oder Clients
- Antippen öffnet das Dashboard dieser Site

## 1.20.0 – 2026-12-20

- Benachrichtigungen: Gerät offline bzw. wieder online und neue, bisher unbekannte Clients (gebündelt, höchstens alle 15 Minuten). Einstellungen → Benachrichtigungen, mit Testmeldung
- Geprüft wird bei jeder Aktualisierung: bei offenem Dashboard jede Minute, sonst wenn iOS das Widget aktualisiert
- Switch: neuer Tab „Verlauf“ mit Up/Down je Port und neue Port-Ansicht mit Link-Verlauf, Durchsatz und Fehlern im gemeinsamen Zeitraum (aus dem Ports-Tab über „Port-Verlauf“)

## 1.19.0 – 2026-12-20

- Einstellungen aufgeräumt: Gruppen „Darstellung“ (Hell/Dunkel, Sprache, Rot-Grün-Schwäche), „Datenschutz“ (anonymer Modus, lokalen Verlauf löschen) und „Verwaltung“ (Organisation/Site, API-Token, Mist-Cloud)
- Die Hauptliste zeigt den aktuellen Stand jeder Gruppe; „Abbrechen“ in einer Gruppe führt zurück
- Löschen des Client-Verlaufs fragt jetzt nach

## 1.18.0 – 2026-12-20

- Besser lesbar bei Farbschwäche: Status hat jetzt zusätzlich eine Form (✓ ok, ◆ eingeschränkt, ▲ Warnung, ✕ kritisch), auch im Widget
- Farben, die bei Rot-Grün-Schwäche verschwimmen, ersetzt (Kanalauslastung nach Ursache, AP-Farben in der Zeitleiste, Warnung/Ernst)
- Einstellungen → „Rot-Grün-Schwäche“: ersetzt Grün/Rot durch Blau/Karminrot, auch im Widget

## 1.17.0 – 2026-12-20

- Light Mode: Das Dashboard folgt automatisch der hellen oder dunklen Darstellung von iPad und iPhone
- Einstellungen → Darstellung: Automatisch, Hell oder Dunkel fest wählen
- Widgets passen sich ebenfalls an (bei „Automatisch“ wechseln sie mit dem System)

## 1.16.0 – 2026-12-20

- Übersicht: untere Reihe zeigt jetzt Vorschauen für Funkumgebung (Ø Auslastung je Band, vollste Funkmodule, fremde WLANs je Band) und Applikationen (Top-Applikationen, Kategorien) statt „Alarme“ und „Clients im Verlauf“
- Alles antippbar: Band, Funkmodul, fremde WLANs, Applikation und Kategorie führen direkt in die passende Ansicht; Alarme bleiben über die Kachel erreichbar

## 1.15.0 – 2026-12-20

- Ereignis-Zeitleiste: „Details“-Knopf wie im Protokoll, mit Erklärung, „Danach“ und allen Feldern
- „Umfeld“ heißt jetzt „±15 min um dieses Ereignis zeigen“ und steht in den Details

## 1.14.0 – 2026-12-20

- Client-Ereignisse mit mehr Details: verständliche Erklärung (z. B. Band Steering, falsches Passwort, RADIUS, 802.11-Reason-Codes), was danach mit dem Client passiert ist, und alle weiteren Felder, die Mist liefert
- Kachel und Karte heißen jetzt „Events & Onboarding“, die Karte hat einen direkten Weg zur Ereignis-Zeitleiste

## 1.13.0 – 2026-12-20

- Ereignis-Zeitleiste der Site: Alarme, Funk (RRM, z. B. Kanalwechsel), Geräte- und Client-Ereignisse in einem Verlauf, mit gemeinsamem Zeitraum und Zoom
- Filter nach Art und Access Point (AP-Filter zeigt auch die Client-Ereignisse an diesem AP)
- „Umfeld“ zoomt auf ±15 Minuten um ein Ereignis, um zu sehen, was gleichzeitig passiert ist

## 1.12.0 – 2026-12-20

- Applikationen im gemeinsamen Zeitraum: 24 h, 7 Tage oder Zoom-Ausschnitt gelten auch für die Applikationen, die App-Details und die Apps beim Client
- Zeitverlauf der Top-Applikationen (und einer einzelnen App), per Ziehen zoombar

## 1.11.0 – 2026-12-20

- Funkumgebung in Tabs: Übersicht, Spektrum, Zeitverlauf, Funkmodule, Fremde WLANs
- Spektrum statt dünner Balken: jeder Sender als Fläche über seine Kanalbreite, fremde Netze nach Signalstärke, eigene Funkmodule als Leiste darunter
- Sender antippen zeigt die Details: eigener AP mit Kanälen, Leistung und Auslastung bzw. fremdes Netz mit BSSID, Signal, hörenden APs und weiteren SSIDs desselben Geräts

## 1.10.0 – 2026-12-20

- Kanalansicht in der Funkumgebung: je Band alle Kanäle mit eigenen Funkmodulen (inkl. Kanalbreite) und fremden Access Points, Kanal antippen zeigt die Details
- Auswertung fremder Access Points je Band: Anzahl Netze, geschätzte Geräte, SSIDs, Signalstärke und vollste Kanäle
- Kanäle 149–177 werden korrekt dem 5-GHz-Band zugeordnet

## 1.9.0 – 2026-12-20

- Gemeinsamer Zeitraum: 24 h oder 7 Tage und der Zoom-Ausschnitt gelten für alle Ansichten (Site-Verlauf, Client, Access Point, Funkumgebung)
- Funkumgebung im Zeitverlauf: Kanalwechsel, Störungen und Radar (RRM-Ereignisse) sowie Kapazitätsprobleme nach Ursache
- Access Point im Zeitverlauf: Neustarts, Verbindungsabbrüche mit Offline-Zeiten, Kanalverlauf je Band, Clients, Datenrate und CPU-Last (falls Mist sie liefert)

## 1.8.0 – 2026-12-20

- Tabs auf den Detailseiten: Client (Übersicht, Verlauf, Protokoll, Applikationen), Access Point (Übersicht, Funk, SSIDs & Clients, Events & Tests) und Switch (Übersicht, Ports, Events & Tests)
- Abgeschnittene Felder: Antippen zeigt den ganzen Text

## 1.7.0 – 2026-12-20

- Zoom: im Diagramm waagerecht ziehen wählt einen Zeitraum, darunter erscheinen die Ereignisse und Fehler daraus
- Site-Verlauf: Leiste mit allen Onboarding-Fehlern, beim Zoomen Fehlerarten und Liste mit Sprung zum Client
- Client-Datenrate wird robuster geladen, bei Problemen steht die Meldung von Mist dabei
- Doppelte Betriebssystem-Version beim Client behoben

## 1.6.0 – 2026-12-19

- Verlauf der Client-Anzahl und Datenrate der Site (24 h / 7 Tage, aus Mist Insights)
- Client-Detail: Verlauf von Datenrate, Signal, Verbindungen und AP-Wechseln
- AP-Detail: Clients und Datenrate über 24 h
- Versionsnummer und diese „Was ist neu“-Ansicht

## 1.5.0 – 2026-12-17

- iOS-Widget in allen Größen, „extra groß“ fürs iPad
- Funkumgebung der Site mit Band-Filter, Kanalplan und fremden WLANs
- Band-Filter im AP-Detail, Kachel „Funkumgebung“

## 1.4.0 – 2026-12-16

- Applikationen: Top-Apps, Kategorien, je AP, SSID und Client

## 1.3.0 – 2026-12-16

- Umschaltung Deutsch/Englisch
- Anonymer Modus für Screenshots

## 1.2.0 – 2026-12-16

- iPhone-Layout (hoch und quer)
- Nach rechts wischen = zurück
- Start auf dem iPad behoben

## 1.1.0 – 2026-12-16

- Client-Events springen zum Client
- Marvis Minis mit „Test jetzt ausführen“

## 1.0.0 – 2026-12-16

- Erste Version: Übersicht, Clients, Geräte, SLE, Alarme, Events, AP- und Switch-Details
