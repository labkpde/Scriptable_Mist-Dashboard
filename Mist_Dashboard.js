// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-blue; icon-glyph: sf:gauge.with.dots.needle.67percent;

/* =====================================================================
   Mist Dashboard – Monitoring einer Juniper-Mist-Site über die Mist API
   Optimiert für iPad Pro im Querformat · läuft komplett auf dem Gerät (Scriptable)
   ---------------------------------------------------------------------
   Erster Start: Mist-Cloud wählen → API-Token eingeben (iOS-Keychain)
   → Organisation und Site wählen.

   Übersicht: Geräte online, Clients, Alarme, Wi-Fi-SLE, Onboarding-Fehler,
   Client-Verlauf. Alles ist antippbar und führt tiefer:
     Clients  → Liste (Filter: SSID, Band, AP, Signal, Suche) → Client
                (Gerätetyp/OS, Onboarding-SLE, Verbindungsprotokoll)
     Geräte   → Liste je Typ → Tabelle SSIDs je Access Point, Access Point
                (Funkumgebung, SSIDs je Band, Clients, Nachbarn, Events) bzw. Switch (Ports, PoE, LLDP-
                Nachbarn, Port-Konfiguration, Events)
     SLE      → Kennzahlen mit Verlauf → Ursachen (Classifier) und
                betroffene Clients
     Alarme   → Liste mit Details · Events → Onboarding-Fehler, Client-
                und Geräte-Events
   Monitoring nur lesend (GET) – dafür genügt ein Observer-Token.
   Einzige Ausnahme: „Test jetzt ausführen“ (Marvis Minis) startet per POST
   einen Test. Dafür braucht der Token Schreibrechte auf die Site
   (Org- oder Site-Rolle „Network Admin“ bzw. „Super User“). Mit einem
   Observer-Token funktioniert alles andere, nur dieser Knopf meldet 403.
   ===================================================================== */

// ------------------------- VERSION -----------------------------------
const VERSION = "1.45.0";
// Was ist neu – die neueste Version zuerst. Erscheint einmal nach einem Update, später unter Einstellungen.
const RELEASE_NOTES = [
  { v: "1.45.0", date: "2026-12-31", de: ["Lange drücken kopiert: MAC-Adresse, IP-Adresse, Name, Seriennummer und andere Angaben auf der Seite eines Clients oder Geräts. In Listen und in der Topologie wählst du aus, was kopiert wird"],
    en: ["Touch and hold to copy: MAC address, IP address, name, serial number and other details on a client or device page. In lists and in the topology you choose what to copy"] },
  { v: "1.44.0", date: "2026-12-29", de: ["Neu: „SSIDs je Access Point“ in der Liste der Access Points. Eine Tabelle zeigt auf einen Blick, welcher Access Point welche SSID ausstrahlt, dazu die Sendeleistung je Band", "Unter jedem Punkt steht, ob die SSID auf der Site angelegt oder ihr per Org-Template zugewiesen ist", "Die Access Points sind nach Geräteprofil geordnet, wahlweise nach Name. Profile lassen sich über das Dreieck einklappen, dann steht je SSID die Anzahl da. Antippen öffnet den Access Point", "Access Point: Die Liste der SSIDs berücksichtigt jetzt auch Labels und Geräteprofile"],
    en: ["New: “SSIDs per access point” in the access point list. One table shows which access point broadcasts which SSID, plus the transmit power per band", "Below each dot you see whether the SSID was created on the site or assigned to it through an org template", "Access points are arranged by device profile, or by name if you prefer. Profiles can be collapsed with the triangle and then show the count per SSID. Tap an access point to open it", "Access point: the SSID list now also takes labels and device profiles into account"] },
  { v: "1.43.0", date: "2026-12-29", de: ["Bekannte Themen: Vor dem PDF-Bericht fragt das Dashboard, welche Themen schon bekannt sind. Bekannte Themen bekommen einen Kommentar und ein Review-Datum und stehen bis dahin mit Kommentar in jedem Bericht. Gefragt wird wieder ab dem Review-Datum oder wenn ein Thema größer wird", "Jedes Thema zeigt die Einzelheiten, z. B. Fehlerzahl und Nachbar je Port. Antippen öffnet Port, Gerät oder Alarm. Themen zu Switch-Ports lassen sich für alle Switches zusammen oder je Switch beantworten", "Neues Info-Symbol an Geräten, Ports, Alarmen, Service Levels und Firmware: Antippen zeigt, warum ein Problem noch besteht", "Alarme zeigen, wer sie in Mist bestätigt hat, wann und mit welcher Notiz. Der Filter „In Mist bearbeitet“ sammelt sie, der Bericht hat dafür einen eigenen Abschnitt und zählt bestätigte Alarme nicht mehr als offen", "iPad und iPhone teilen sich die Antworten über iCloud (Scriptable-Ordner „Mist Dashboard“). Ändern und löschen unter Einstellungen > Bekannte Themen", "iPhone: Auswahlfenster erscheinen mittig statt als schmale Sprechblase"], en: ["Known topics: before the PDF report the dashboard asks which topics are already known. Known topics get a comment and a review date and appear with the comment in every report until then. You are asked again from the review date on or when a topic grows", "Each topic shows its details, e.g. error count and neighbor per port. Tap to open the port, device or alarm. Switch port topics can be answered for all switches together or per switch", "New info icon on devices, ports, alarms, service levels and firmware: tap it to see why a problem still exists", "Alarms show who acknowledged them in Mist, when and with which note. The filter “Handled in Mist” collects them, and the report has its own section and no longer counts acknowledged alarms as open", "iPad and iPhone share the answers via iCloud (Scriptable folder “Mist Dashboard”). Change or delete them under Settings > Known topics", "iPhone: selection dialogs appear centered instead of as a narrow bubble"] },
  { v: "1.42.0", date: "2026-12-27", de: ["Topologie: zeigt jetzt nur noch die von Mist verwalteten Geräte und den Weg ins Internet. Fremde Geräte wie Kameras oder Drucker blendest du mit „Auch fremde“ ein", "Fremde Geräte bleiben sichtbar, wenn der Weg ins Internet oder die Verbindung zwischen verwalteten Geräten über sie läuft", "Firmware: Ein fehlgeschlagener Versuch zählt nur, solange die vorgeschlagene Version noch aussteht. Ist sie installiert, gilt das Gerät als aktuell", "Kartenköpfe auf dem iPad kürzen ihren Text, statt über den Rand zu laufen"], en: ["Topology: now shows only the devices managed by Mist and the path to the internet. Tap “Third-party too” to show other devices such as cameras or printers", "Third-party devices stay visible if the path to the internet or the connection between managed devices runs through them", "Firmware: a failed attempt only counts while the suggested version is still pending. Once it is installed, the device counts as up to date", "Card headers on iPad shorten their text instead of running over the edge"] },
  { v: "1.41.1", date: "2026-12-27", de: ["Firmware-Überblick auch aus der Geräteliste (Access Points, Switches, Gateways) erreichbar"], en: ["Firmware overview can also be opened from the device list (access points, switches, gateways)"] },
  { v: "1.41.0", date: "2026-12-27", de: ["Firmware-Überblick: Für Access Points, Switches und Gateways stehen installierte und von Mist vorgeschlagene Version nebeneinander, für diese oder alle Sites. Laufende und fehlgeschlagene Updates werden angezeigt. Einstieg über den Chip „Firmware“ in der Karte Access Points", "PDF-Bericht: neues Kapitel „Firmware“, empfohlene und fehlgeschlagene Updates erscheinen auch unter „Was Aufmerksamkeit braucht“"], en: ["Firmware overview: installed and Mist-suggested version side by side for access points, switches and gateways, for this or all sites. Running and failed updates are shown. Open it via the “Firmware” chip in the Access Points card", "PDF report: new “Firmware” chapter, recommended and failed updates also appear under “What needs attention”"] },
  { v: "1.40.2", date: "2026-12-27", de: ["Suche: Antippen der Lupe fährt das Suchfeld direkt auf der Übersicht aus, ohne neue Seite. Die Treffer erscheinen darunter, Tippen daneben schließt die Suche"], en: ["Search: tapping the magnifying glass slides out the search field right on the overview, without a new page. The results appear below it, tapping outside closes the search"] },
  { v: "1.40.1", date: "2026-12-27", de: ["Suche steckt jetzt hinter der Lupe oben. Das spart Platz in der Kopfzeile, auf dem iPhone entfällt die eigene Suchzeile", "Kopfzeile wie im Central-Dashboard: Der Org-Name steht als kleine Zeile unter dem Site-Namen, bis 1180 px Breite zeigen die Knöpfe nur Symbole"], en: ["Search now sits behind the magnifier at the top. This saves space in the header, on iPhone the separate search row is gone", "Header like in the Central dashboard: the org name is a small line below the site name, up to 1180 px width the buttons show icons only"] },
  { v: "1.40.0", date: "2026-12-27", de: ["Topologie: neuer Knopf „Topologie“ oben und in der Karte Access Points. Zeigt, wie Gateway, Switches, Access Points und nicht verwaltete Geräte per LLDP zusammenhängen, mit eigenem und entferntem Port an jeder Verbindung und der Geschwindigkeit", "Uplink-Erkennung: Der Weg ins Internet wird über Gateway und WAN-Port erkannt; ein Gerät lässt sich auch selbst als Weg ins Internet festlegen", "Zoom per Knopf oder mit zwei Fingern, Suche in großen Topologien, viele Access Points werden gebündelt", "Client: neue Karte „Verbindungspfad“ in der Übersicht: Client mit SSID, Band, Kanal und Signal → Access Point → Switch-Ports → Gateway → Internet"], en: ["Topology: new “Topology” button at the top and in the Access Points card. Shows how gateway, switches, access points and unmanaged devices are connected via LLDP, with own and remote port and speed on every link", "Uplink detection: the path to the internet is detected via gateway and WAN port; you can also set a device as the path to the internet yourself", "Zoom with buttons or pinch, search in large topologies, many access points are grouped", "Client: new “Connection path” card in the overview: client with SSID, band, channel and signal → access point → switch ports → gateway → internet"] },
  { v: "1.39.0", date: "2026-12-26", de: ["Suche über alles: Das Feld „Suchen“ oben findet Clients, Access Points, Switches, Gateways und Sites der ganzen Organisation nach Name, MAC, IP, Seriennummer, Modell oder SSID. Liegt der Treffer an einer anderen Site, wechselt das Dashboard dorthin", "Was hat sich geändert: Eine Leiste unter der Kopfzeile zeigt die Unterschiede zu deinem letzten Besuch der Site, etwa Geräte offline oder neu, andere Firmware, Neustarts, Umbenennungen oder ein anderer Uplink eines Access Points", "iPhone: Untertitel der Karten bleiben rechts und brechen nur bei Bedarf um"], en: ["Search everything: the “Search” field at the top finds clients, access points, switches, gateways and sites of the whole organization by name, MAC, IP, serial number, model or SSID. If the result is at another site, the dashboard switches there", "What has changed: a bar below the header shows the differences since your last visit to the site, such as devices offline or new, different firmware, restarts, renames or a different uplink of an access point", "iPhone: card subtitles stay on the right and only wrap when needed"] },
  { v: "1.38.2", date: "2026-12-20", de: ["Client-Verlauf: Signalstärke (RSSI) kommt jetzt zuerst aus Mist Insights, sonst aus den Ereignissen. Fehlt beides, steht dort der aktuelle Wert und warum es keinen Verlauf gibt", "Datenrate: kleine Werte werden in kbit/s angezeigt statt als 0 Mbit/s, die Achse zeigt keine dreifache 0 mehr"], en: ["Client history: signal strength (RSSI) now comes from Mist Insights first, otherwise from the events. If neither exists, the current value is shown with the reason", "Data rate: small values are shown in kbit/s instead of 0 Mbit/s, the axis no longer shows 0 three times"] },
  { v: "1.38.1", date: "2026-12-20", de: ["Zeitleiste: Liefert Mist die RRM-Ereignisliste nicht, zeigt die Spur „Funk (RRM)“ die RRM-Aktionen aus den Geräte-Events (Kanal- und Leistungswechsel) samt Hinweis. Die RRM-Abfrage probiert dafür mehrere Varianten", "iPhone: Untertitel der Karten werden umgebrochen statt abgeschnitten"], en: ["Timeline: if Mist does not return the RRM event list, the “RF (RRM)” lane shows the RRM actions from the device events (channel and power changes) with a note. The RRM query now tries several variants", "iPhone: card subtitles wrap instead of being cut off"] },
  { v: "1.38.0", date: "2026-12-20", de: ["Ereignis-Zeitleiste: Meldungen von Marvis-Minis- und Connectivity-Tests sind standardmäßig ausgeblendet. Der Schalter „Tests ausgeblendet (N)“ zeigt, wie viele es sind, und blendet sie wieder ein"], en: ["Event timeline: Marvis Minis and connectivity test messages are hidden by default. The “Tests hidden (N)” toggle shows how many there are and brings them back"] },
  { v: "1.37.0", date: "2026-12-20", de: ["Events und Zeitleiste: Antippen klappt die Details auf, der Knopf „Details“ entfällt. Client, Access Point und Gerät sind in den Details verlinkt, bei Alarmen auch die betroffenen Geräte"], en: ["Events and timeline: tapping expands the details, the “Details” button is gone. Client, access point and device are linked in the details, for alarms the affected devices too"] },
  { v: "1.36.1", date: "2026-12-20", de: ["Fremde WLANs: Antippen klappt die Details direkt in der Liste auf (Hersteller, Kanal, weitere SSIDs des Geräts, gehört von) statt zum AP zu springen", "Access Point: Der Band-Filter gilt nur noch im Reiter „Funk“; „SSIDs & Clients“ zeigt immer alle Clients"], en: ["Other WLANs: tapping expands the details right in the list (vendor, channel, further SSIDs of the device, heard by) instead of jumping to the AP", "Access point: the band filter now only applies to the “Radio” tab; “SSIDs & clients” always shows all clients"] },
  { v: "1.36.0", date: "2026-12-20", de: ["Fremde WLANs zeigen den Hersteller (aus dem OUI der BSSID, eingebaute Liste gängiger Hersteller); bei lokal verwalteten MACs wird er von einer anderen BSSID desselben Geräts übernommen, sonst „unbekannt“", "Der SSID/BSSID-Filter der Funkumgebung findet jetzt auch Hersteller"], en: ["Other WLANs show the vendor (from the BSSID's OUI, built-in list of common vendors); for locally administered MACs it is taken from another BSSID of the same device, otherwise “unknown”", "The RF SSID/BSSID filter now also matches vendors"] },
  { v: "1.35.1", date: "2026-12-20", de: ["Client-Verlauf: Datenrate wird jetzt über insights/client/{MAC}/stats abgefragt (vorher 404 bei manchen Tenants), mit dem alten Pfad als Rückfall"], en: ["Client history: data rate is now queried via insights/client/{MAC}/stats (previously 404 on some tenants), with the old path as fallback"] },
  { v: "1.35.0", date: "2026-12-20", de: ["Client: Das Verbindungsprotokoll steht jetzt unten in der Übersicht (neueste 15 Ereignisse); alle Ereignisse mit Filter „Nur Fehler“ unter „Verlauf“. Der Reiter „Protokoll“ entfällt", "Widget „Sites-Ampel“: Die Anzahl je Ampelfarbe steht direkt hinter „Sites“ statt in einer eigenen Zeile"], en: ["Client: the connection log now sits at the bottom of the overview (latest 15 events); all events with the “Errors only” filter under “History”. The “Log” tab is gone", "“Sites traffic light” widget: the count per color now follows “Sites” instead of taking its own line"] },
  { v: "1.34.1", date: "2026-12-20", de: ["Switch-Front: alle Uplink-Steckplätze des Modells (z. B. 4 × SFP+ bei EX2300), leere Schächte blass; bei unbekannten Modellen werden Lücken in der Nummerierung ergänzt"], en: ["Switch front: all uplink slots of the model (e.g. 4 × SFP+ on EX2300), empty cages dimmed; for unknown models gaps in the numbering are filled"] },
  { v: "1.34.0", date: "2026-12-20", de: ["Ports als Frontansicht wie am echten Switch: oben gerade, unten ungerade Ports, Blöcke à 12, Uplink-Modul rechts; Link-LED (grün bzw. gelb bei Fehlern), ⚡ für PoE"], en: ["Ports shown as a front panel like a real switch: even ports on top, odd ports below, blocks of 12, uplink module on the right; link LED (green, or yellow with errors), ⚡ for PoE"] },
  { v: "1.33.1", date: "2026-12-20", de: ["Start: Zuerst erscheint ein kleiner Startbildschirm, danach die Oberfläche. Hängt der Start, steht dort, an welchem Schritt"], en: ["Startup: a small start screen appears first, then the interface. If startup hangs, it shows at which step"] },
  { v: "1.33.0", date: "2026-12-20", de: ["Switch-Bereich (Kachel „Switches“): PoE-Budget je Switch, größte PoE-Verbraucher, auffällige Ports mit RX-/TX-Fehlern, Link-Abbrüchen der letzten 24 h und Halbduplex; Port antippen zeigt den Verlauf", "PDF-Bericht zum Weitergeben (Knopf „Bericht“ oben oder Einstellungen → Verwaltung): Kennzahlen, was Aufmerksamkeit braucht, Service Levels, Geräte, Switches, Alarme und Clients; im anonymen Modus anonymisiert", "Favoriten: Stern oben rechts bei Geräten und Clients pinnt sie an; sie stehen als Leiste unter den Kacheln und melden Probleme (offline, starke Auslastung, schwaches Signal, fehlgeschlagene Verbindung) als Mitteilung"], en: ["Switch section (“Switches” tile): PoE budget per switch, top PoE consumers, conspicuous ports with RX/TX errors, link drops in the last 24 h and half duplex; tap a port for its history", "PDF report to pass on (“Report” button at the top or Settings → Administration): key figures, what needs attention, service levels, devices, switches, alarms and clients; anonymized in anonymous mode", "Favorites: the star at the top right of devices and clients pins them; they appear as a strip below the tiles and report problems (offline, high utilization, weak signal, failed connection) as notifications"] },
  { v: "1.32.0", date: "2026-12-20", de: ["WLAN-Clients mit zwei Reitern: „Verbunden“ und „Nicht verbunden“. Der zweite zeigt Geräte, deren Verbindung in den letzten 24 h fehlgeschlagen ist und die jetzt nicht verbunden sind, mit Ursache, Versuchen und Filter", "Events und Übersicht verweisen jetzt dorthin"],
    en: ["Wi-Fi clients with two tabs: “Connected” and “Not connected”. The second shows devices whose connection failed in the last 24 h and that are not connected now, with cause, attempts and filters", "Events and overview now link there"] },
  { v: "1.31.1", date: "2026-12-20", de: ["„Verbindung fehlgeschlagen“ zeigt jetzt nur Geräte, die aktuell nicht verbunden sind (abgeglichen mit der Client-Liste der Site). Inzwischen verbundene lassen sich per Schalter einblenden"],
    en: ["“Failed to connect” now only shows devices that are not connected right now (checked against the site's client list). Devices connected meanwhile can be shown with a toggle"] },
  { v: "1.31.0", date: "2026-12-20", de: ["Neue Liste „Verbindung fehlgeschlagen“ (Events): eine Zeile je Gerät mit SSID, erkannter Ursache (falsches Passwort/PSK, RADIUS/802.1X, DHCP, DNS, Gateway, Band Steering …), Anzahl der Versuche, letztem Versuch und ob es danach geklappt hat", "Filter nach Ursache und „Nur nicht verbunden“; in der Übersicht führt „betroffene Clients ›“ direkt dorthin"],
    en: ["New “Failed to connect” list (events): one row per device with SSID, detected cause (wrong password/PSK, RADIUS/802.1X, DHCP, DNS, gateway, band steering …), number of attempts, last attempt and whether it worked afterwards", "Filter by cause and “Not connected only”; in the overview “affected clients ›” leads straight there"] },
  { v: "1.30.1", date: "2026-12-20", de: ["Start abgesichert: Das sofortige Anzeigen des letzten Stands kann den Start nicht mehr blockieren"],
    en: ["Safer launch: showing the last state right away can no longer block startup"] },
  { v: "1.30.0", date: "2026-12-20", de: ["Offline-Cache: Der letzte Abruf der Übersicht wird als eine Datei gespeichert und bei jedem Abruf überschrieben. Beim Start erscheint sofort der letzte Stand; ohne Netz bleibt er mit dem Hinweis „Offline · Stand …“ sichtbar, auch im Widget", "Filter für Clients: Auswahl nach SSID, Access Point, Betriebssystem und Signal zusätzlich zu Suche und Band, mit „Filter zurücksetzen“", "Filter für Geräte: Suche nach Name, Modell, IP oder Seriennummer, Online/Offline, bei APs zusätzlich Auslastung ≥ 50 % und ≥ 20 Clients; neue Spalte „max. Auslastung“", "Neues Widget „Sites-Ampel“: Widget-Parameter „sites“ eintragen. Zeigt alle Sites mit Ampel (rot/gelb/grün) und dem wichtigsten Problem; Antippen öffnet die Site"],
    en: ["Offline cache: the last overview fetch is saved as one file and overwritten on every fetch. On launch the last state appears right away; without a network it stays visible with “Offline · as of …”, in the widget too", "Client filters: pick SSID, access point, operating system and signal in addition to search and band, with “Reset filters”", "Device filters: search by name, model, IP or serial, online/offline, for APs also utilization ≥ 50 % and ≥ 20 clients; new column “max. utilization”", "New “Sites traffic light” widget: set the widget parameter to “sites”. Shows all sites with a traffic light (red/yellow/green) and the main issue; tap opens the site"] },
  { v: "1.29.0", date: "2026-12-20", de: ["Subscriptions: Lizenztyp oder Abonnement antippen zeigt Details mit kurzer Beschreibung, wofür die Subscription ist, Auslastung, freien Lizenzen und allen Abonnements dieses Typs"],
    en: ["Subscriptions: tap a license type or subscription for details with a short description of what it is for, utilization, free licenses and all subscriptions of that type"] },
  { v: "1.28.1", date: "2026-12-20", de: ["Org-Angaben aufgeräumt: eine Zeile „Tenant-Info“ unter Info, die Details mit Kopieren erscheinen erst beim Antippen"],
    en: ["Org details tidied up: one “Tenant info” row under Info, details with copy appear when tapped"] },
  { v: "1.28.0", date: "2026-12-20", de: ["Einstellungen → Organisation: Org-Name, Org-ID und Instanz/Cluster auf einen Blick, Antippen kopiert den Wert", "„Alle Angaben kopieren“ legt alles als Text in die Zwischenablage, z. B. für den Juniper-SE bei neuen Subscriptions"],
    en: ["Settings → Organization: org name, org ID and instance/cluster at a glance, tap to copy the value", "“Copy all details” puts everything on the clipboard as text, e.g. for your Juniper SE when requesting subscriptions"] },
  { v: "1.27.0", date: "2026-12-20", de: ["Subscriptions: neue Übersicht unter Einstellungen → Verwaltung mit Lizenzen je Typ (genutzt / lizenziert), allen Abonnements und ihren Laufzeiten", "Hinweisleiste im Dashboard nur, wenn Lizenzen in 90 Tagen ablaufen oder mehr genutzt als lizenziert werden; Antippen öffnet die Übersicht", "Auch im Demo-Modus mit Beispieldaten"],
    en: ["Subscriptions: new overview under Settings → Administration with licenses by type (used / licensed), all subscriptions and their terms", "Notice bar in the dashboard only when licenses expire within 90 days or more are used than licensed; tap to open the overview", "Also available in demo mode with sample data"] },
  { v: "1.26.0", date: "2026-12-20", de: ["Client-Status wird mit dem Protokoll abgeglichen: „neu verbunden um … nach Trennung um …“, „Getrennt?“ wenn Mist noch verbunden meldet, und „zuletzt gesehen“ bei alten Daten", "Neue Angabe „Letzte Trennung“ mit Uhrzeit und Grund; „Verbunden seit“ zeigt die Uhrzeit, unter einer Minute „< 1 min“", "Deassociation zählt jetzt als Trennung (kein grüner Haken mehr), der 802.11-Reason-Code wird richtig erklärt", "Hinweis im Protokoll, wenn die neueste Anmeldung bei Mist noch fehlt (Ereignisse kommen oft verzögert)"],
    en: ["Client status is checked against the log: “reconnected at … after disconnect at …”, “Disconnected?” when Mist still reports connected, and “last seen” for stale data", "New “Last disconnect” with time and reason; “Connected for” shows the time, under a minute “< 1 min”", "Deassociation now counts as a disconnect (no green check), the 802.11 reason code is explained correctly", "Note in the log when Mist does not have the latest connection yet (events often arrive late)"] },
  { v: "1.25.0", date: "2026-12-20", de: ["Einstellungen mit schlichten, einfarbigen Symbolen statt Emojis", "Neues, eindeutiges Zahnrad-Symbol im Dashboard"],
    en: ["Settings with clean, single-color icons instead of emojis", "New, clearer gear icon in the dashboard"] },
  { v: "1.24.0", date: "2026-12-20", de: ["Einstellungen als eigene Seite im Stil der iOS-Einstellungen: Gruppen, Schalter und Auswahlknöpfe direkt sichtbar, Unterpunkte mit ›", "Änderungen wirken sofort, z. B. Hell/Dunkel, Rot-Grün-Schwäche oder Anonymer Modus"],
    en: ["Settings as a page of their own in the style of iOS Settings: groups, switches and segmented controls visible at once, sub-items with ›", "Changes apply immediately, e.g. light/dark, red-green deficiency or anonymous mode"] },
  { v: "1.23.0", date: "2026-12-20", de: ["Demo-Modus: läuft ohne Mist-Zugang mit einer erfundenen Demo-Organisation (vier Sites, APs, Switch, Clients, Events). Beim ersten Start wählbar oder unter Einstellungen → Demo & Tour; deine echten Zugangsdaten bleiben unberührt", "Geführte Tour: blättert automatisch durch die wichtigsten Ansichten und erklärt sie, mit Pause, Vor/Zurück und Beenden. Antippen des Bildschirms pausiert die Tour", "Badge „DEMO“ im Dashboard und im Widget; Antippen startet die Tour"],
    en: ["Demo mode: runs without Mist access using a made-up demo organization (four sites, APs, switch, clients, events). Choose it on first launch or under Settings → Demo & tour; your real credentials stay untouched", "Guided tour: steps through the main views automatically and explains them, with pause, back/next and end. Tapping the screen pauses the tour", "“DEMO” badge in the dashboard and widget; tap it to start the tour"] },
  { v: "1.22.0", date: "2026-12-20", de: ["Funkumgebung: Textfilter für SSIDs (und BSSIDs). Übersicht, Spektrum, fremde WLANs und die Zählung je Band zeigen dann nur passende Netze; eigene Funkmodule bleiben sichtbar"],
    en: ["RF environment: text filter for SSIDs (and BSSIDs). Overview, spectrum, other WLANs and the per-band counts then show only matching networks; your own radios stay visible"] },
  { v: "1.21.0", date: "2026-12-20", de: ["Neue Ansicht „Alle Sites“ (Knopf „Site“ oben): alle Sites der Organisation nebeneinander mit Geräten online, Clients, Wi-Fi SLE, erfolgreichen Verbindungen, Funkauslastung und Alarmen", "Sites mit Problemen stehen vorne und nennen den Grund; sortierbar nach Problemen, Name oder Clients", "Antippen öffnet das Dashboard dieser Site"],
    en: ["New “All sites” view (“Site” button at the top): all sites of the organization side by side with devices online, clients, Wi-Fi SLE, successful connects, RF utilization and alarms", "Sites with problems come first and name the reason; sortable by problems, name or clients", "Tap to open that site's dashboard"] },
  { v: "1.20.0", date: "2026-12-20", de: ["Benachrichtigungen: Gerät offline bzw. wieder online und neue, bisher unbekannte Clients (gebündelt, höchstens alle 15 Minuten). Einstellungen → Benachrichtigungen, mit Testmeldung", "Geprüft wird bei jeder Aktualisierung: bei offenem Dashboard jede Minute, sonst wenn iOS das Widget aktualisiert", "Switch: neuer Tab „Verlauf“ mit Up/Down je Port und neue Port-Ansicht mit Link-Verlauf, Durchsatz und Fehlern im gemeinsamen Zeitraum (aus dem Ports-Tab über „Port-Verlauf“)"],
    en: ["Notifications: device offline or back online and new, previously unknown clients (bundled, at most every 15 minutes). Settings → Notifications, with a test message", "Checked on every refresh: every minute while the dashboard is open, otherwise whenever iOS refreshes the widget", "Switch: new “History” tab with up/down per port and a new port view with link history, throughput and errors in the shared time range (from the Ports tab via “Port history”)"] },
  { v: "1.19.0", date: "2026-12-20", de: ["Einstellungen aufgeräumt: Gruppen „Darstellung“ (Hell/Dunkel, Sprache, Rot-Grün-Schwäche), „Datenschutz“ (anonymer Modus, lokalen Verlauf löschen) und „Verwaltung“ (Organisation/Site, API-Token, Mist-Cloud)", "Die Hauptliste zeigt den aktuellen Stand jeder Gruppe; „Abbrechen“ in einer Gruppe führt zurück", "Löschen des Client-Verlaufs fragt jetzt nach"],
    en: ["Settings tidied up: groups “Appearance” (light/dark, language, red-green deficiency), “Privacy” (anonymous mode, delete local history) and “Administration” (organization/site, API token, Mist cloud)", "The main list shows the current state of each group; “Cancel” inside a group goes back", "Deleting the client history now asks for confirmation"] },
  { v: "1.18.0", date: "2026-12-20", de: ["Besser lesbar bei Farbschwäche: Status hat jetzt zusätzlich eine Form (✓ ok, ◆ eingeschränkt, ▲ Warnung, ✕ kritisch), auch im Widget", "Farben, die bei Rot-Grün-Schwäche verschwimmen, ersetzt (Kanalauslastung nach Ursache, AP-Farben in der Zeitleiste, Warnung/Ernst)", "Einstellungen → „Rot-Grün-Schwäche“: ersetzt Grün/Rot durch Blau/Karminrot, auch im Widget"],
    en: ["Easier to read with colour vision deficiency: status now also has a shape (✓ ok, ◆ degraded, ▲ warning, ✕ critical), widgets included", "Colours that blur with red-green deficiency replaced (utilization by cause, AP colours in the timeline, warning/serious)", "Settings → “Red-green deficiency”: replaces green/red with blue/crimson, widgets included"] },
  { v: "1.17.0", date: "2026-12-20", de: ["Light Mode: Das Dashboard folgt automatisch der hellen oder dunklen Darstellung von iPad und iPhone", "Einstellungen → Darstellung: Automatisch, Hell oder Dunkel fest wählen", "Widgets passen sich ebenfalls an (bei „Automatisch“ wechseln sie mit dem System)"],
    en: ["Light mode: the dashboard automatically follows the light or dark appearance of iPad and iPhone", "Settings → Appearance: choose Automatic, Light or Dark", "Widgets adapt as well (with “Automatic” they switch with the system)"] },
  { v: "1.16.0", date: "2026-12-20", de: ["Übersicht: untere Reihe zeigt jetzt Vorschauen für Funkumgebung (Ø Auslastung je Band, vollste Funkmodule, fremde WLANs je Band) und Applikationen (Top-Applikationen, Kategorien) statt „Alarme“ und „Clients im Verlauf“", "Alles antippbar: Band, Funkmodul, fremde WLANs, Applikation und Kategorie führen direkt in die passende Ansicht; Alarme bleiben über die Kachel erreichbar"],
    en: ["Overview: the bottom row now shows previews of the RF environment (avg. utilization per band, busiest radios, other WLANs per band) and applications (top applications, categories) instead of “Alarms” and “Clients over time”", "Everything is tappable: band, radio, other WLANs, application and category open the matching view; alarms stay reachable via the tile"] },
  { v: "1.15.0", date: "2026-12-20", de: ["Ereignis-Zeitleiste: „Details“-Knopf wie im Protokoll, mit Erklärung, „Danach“ und allen Feldern", "„Umfeld“ heißt jetzt „±15 min um dieses Ereignis zeigen“ und steht in den Details"],
    en: ["Event timeline: “Details” button as in the log, with explanation, “afterwards” and all fields", "“Context” is now “Show ±15 min around this event” inside the details"] },
  { v: "1.14.0", date: "2026-12-20", de: ["Client-Ereignisse mit mehr Details: verständliche Erklärung (z. B. Band Steering, falsches Passwort, RADIUS, 802.11-Reason-Codes), was danach mit dem Client passiert ist, und alle weiteren Felder, die Mist liefert", "Kachel und Karte heißen jetzt „Events & Onboarding“, die Karte hat einen direkten Weg zur Ereignis-Zeitleiste"],
    en: ["Client events with more detail: plain-language explanation (e.g. band steering, wrong password, RADIUS, 802.11 reason codes), what happened to the client afterwards, and all further fields Mist provides", "Tile and card are now called “Events & Onboarding”; the card links directly to the event timeline"] },
  { v: "1.13.0", date: "2026-12-20", de: ["Ereignis-Zeitleiste der Site: Alarme, Funk (RRM, z. B. Kanalwechsel), Geräte- und Client-Ereignisse in einem Verlauf, mit gemeinsamem Zeitraum und Zoom", "Filter nach Art und Access Point (AP-Filter zeigt auch die Client-Ereignisse an diesem AP)", "„Umfeld“ zoomt auf ±15 Minuten um ein Ereignis, um zu sehen, was gleichzeitig passiert ist"],
    en: ["Site event timeline: alarms, radio (RRM, e.g. channel changes), device and client events in one history, with shared time range and zoom", "Filter by type and access point (the AP filter also shows client events at that AP)", "“Context” zooms to ±15 minutes around an event to see what happened at the same time"] },
  { v: "1.12.0", date: "2026-12-20", de: ["Applikationen im gemeinsamen Zeitraum: 24 h, 7 Tage oder Zoom-Ausschnitt gelten auch für die Applikationen, die App-Details und die Apps beim Client", "Zeitverlauf der Top-Applikationen (und einer einzelnen App), per Ziehen zoombar"],
    en: ["Applications in the shared time range: 24 h, 7 days or the zoom selection also apply to applications, app details and a client's apps", "History of the top applications (and of a single app), zoomable by dragging"] },
  { v: "1.11.0", date: "2026-12-20", de: ["Funkumgebung in Tabs: Übersicht, Spektrum, Zeitverlauf, Funkmodule, Fremde WLANs", "Spektrum statt dünner Balken: jeder Sender als Fläche über seine Kanalbreite, fremde Netze nach Signalstärke, eigene Funkmodule als Leiste darunter", "Sender antippen zeigt die Details: eigener AP mit Kanälen, Leistung und Auslastung bzw. fremdes Netz mit BSSID, Signal, hörenden APs und weiteren SSIDs desselben Geräts"],
    en: ["RF environment in tabs: overview, spectrum, history, radios, other WLANs", "Spectrum instead of thin bars: every transmitter as an area across its channel width, other networks by signal strength, own radios as a lane below", "Tap a transmitter for details: own AP with channels, power and utilization, or other network with BSSID, signal, hearing APs and further SSIDs of the same device"] },
  { v: "1.10.0", date: "2026-12-20", de: ["Kanalansicht in der Funkumgebung: je Band alle Kanäle mit eigenen Funkmodulen (inkl. Kanalbreite) und fremden Access Points, Kanal antippen zeigt die Details", "Auswertung fremder Access Points je Band: Anzahl Netze, geschätzte Geräte, SSIDs, Signalstärke und vollste Kanäle", "Kanäle 149–177 werden korrekt dem 5-GHz-Band zugeordnet"],
    en: ["Channel view in the RF environment: all channels per band with own radios (incl. channel width) and other access points; tap a channel for details", "Other access points per band: number of networks, estimated devices, SSIDs, signal strength and busiest channels", "Channels 149–177 are now correctly assigned to the 5 GHz band"] },
  { v: "1.9.0", date: "2026-12-20", de: ["Gemeinsamer Zeitraum: 24 h oder 7 Tage und der Zoom-Ausschnitt gelten für alle Ansichten (Site-Verlauf, Client, Access Point, Funkumgebung)", "Funkumgebung im Zeitverlauf: Kanalwechsel, Störungen und Radar (RRM-Ereignisse) sowie Kapazitätsprobleme nach Ursache", "Access Point im Zeitverlauf: Neustarts, Verbindungsabbrüche mit Offline-Zeiten, Kanalverlauf je Band, Clients, Datenrate und CPU-Last (falls Mist sie liefert)"],
    en: ["Shared time range: 24 h or 7 days and the zoom selection apply to all views (site history, client, access point, RF environment)", "RF environment over time: channel changes, interference and radar (RRM events) plus capacity issues by cause", "Access point over time: restarts, disconnects with offline periods, channel history per band, clients, data rate and CPU load (if Mist provides it)"] },
  { v: "1.8.0", date: "2026-12-20", de: ["Tabs auf den Detailseiten: Client (Übersicht, Verlauf, Protokoll, Applikationen), Access Point (Übersicht, Funk, SSIDs & Clients, Events & Tests) und Switch (Übersicht, Ports, Events & Tests)", "Abgeschnittene Felder: Antippen zeigt den ganzen Text"],
    en: ["Tabs on detail pages: client (overview, history, log, applications), access point (overview, radio, SSIDs & clients, events & tests) and switch (overview, ports, events & tests)", "Truncated fields: tap to show the full text"] },
  { v: "1.7.0", date: "2026-12-20", de: ["Zoom: im Diagramm waagerecht ziehen wählt einen Zeitraum, darunter erscheinen die Ereignisse und Fehler daraus", "Site-Verlauf: Leiste mit allen Onboarding-Fehlern, beim Zoomen Fehlerarten und Liste mit Sprung zum Client", "Client-Datenrate wird robuster geladen, bei Problemen steht die Meldung von Mist dabei", "Doppelte Betriebssystem-Version beim Client behoben"],
    en: ["Zoom: drag horizontally in a chart to pick a time range; its events and errors appear below", "Site history: strip with all onboarding errors; when zoomed, error types and a list that jumps to the client", "Client data rate loads more robustly; on problems the Mist message is shown", "Fixed duplicated OS version for clients"] },
  { v: "1.6.0", date: "2026-12-19", de: ["Verlauf der Client-Anzahl und Datenrate der Site (24 h / 7 Tage, aus Mist Insights)", "Client-Detail: Verlauf von Datenrate, Signal, Verbindungen und AP-Wechseln", "AP-Detail: Clients und Datenrate über 24 h", "Versionsnummer und diese „Was ist neu“-Ansicht"],
    en: ["Site history of client count and data rate (24 h / 7 days, from Mist Insights)", "Client detail: history of data rate, signal, connections and AP changes", "AP detail: clients and data rate over 24 h", "Version number and this “What's new” view"] },
  { v: "1.5.0", date: "2026-12-17", de: ["iOS-Widget in allen Größen, „extra groß“ fürs iPad", "Funkumgebung der Site mit Band-Filter, Kanalplan und fremden WLANs", "Band-Filter im AP-Detail, Kachel „Funkumgebung“"],
    en: ["iOS widget in all sizes, “extra large” for iPad", "Site RF environment with band filter, channel plan and other WLANs", "Band filter in AP detail, “RF environment” tile"] },
  { v: "1.4.0", date: "2026-12-16", de: ["Applikationen: Top-Apps, Kategorien, je AP, SSID und Client"], en: ["Applications: top apps, categories, per AP, SSID and client"] },
  { v: "1.3.0", date: "2026-12-16", de: ["Umschaltung Deutsch/Englisch", "Anonymer Modus für Screenshots"], en: ["German/English switch", "Anonymous mode for screenshots"] },
  { v: "1.2.0", date: "2026-12-16", de: ["iPhone-Layout (hoch und quer)", "Nach rechts wischen = zurück", "Start auf dem iPad behoben"], en: ["iPhone layout (portrait and landscape)", "Swipe right to go back", "Fixed startup on iPad"] },
  { v: "1.1.0", date: "2026-12-16", de: ["Client-Events springen zum Client", "Marvis Minis mit „Test jetzt ausführen“"], en: ["Client events jump to the client", "Marvis Minis with “Run test now”"] },
  { v: "1.0.0", date: "2026-12-16", de: ["Erste Version: Übersicht, Clients, Geräte, SLE, Alarme, Events, AP- und Switch-Details"], en: ["First version: overview, clients, devices, SLE, alarms, events, AP and switch details"] },
];

// ------------------------- KONFIGURATION -----------------------------
const CONFIG = {
  TITLE: "Mist Dashboard",
  STORE_PREFIX: "mistdash",   // Präfix für Keychain und Dateien (eigene Zugangsdaten, unabhängig von anderen Scripts)
  API_HOST: "",               // leer = beim ersten Start wählen, z. B. "https://api.eu.mist.com" (EMEA 01)
  ORG_ID: "",                 // leer = beim ersten Start wählen
  SITE_ID: "",                // leer = beim ersten Start wählen (später oben im Dashboard umschaltbar)
  REFRESH_SEC: 60,            // automatische Aktualisierung der Übersicht (Sekunden). Mist erlaubt 5000 Aufrufe/Stunde je Token.
  HISTORY_HOURS: 24,          // so lange wird der Client-Verlauf lokal gespeichert
  RESET: false,               // true = beim nächsten Start Token, Cloud, Org und Site neu abfragen (danach wieder false)
  DEBUG: false,               // true = Feldnamen der API-Antworten ins Scriptable-Log schreiben
  WIDGET_PREVIEW: "",         // "small" | "medium" | "large" | "extraLarge" = Widget-Vorschau beim Start, "" = normales Dashboard
  WIDGET_PREVIEW_PARAM: "",   // z. B. "sites" für die Vorschau des Sites-Ampel-Widgets
  ANON_WORDS: [],             // Anonymer Modus: zusätzliche Begriffe, die durch „Demo“ ersetzt werden, z. B. ["Firmenname", "Stadt"]
};
// ---------------------------------------------------------------------

const KCP = CONFIG.STORE_PREFIX;
const KC = { token: `${KCP}_token`, host: `${KCP}_host`, org: `${KCP}_org`, site: `${KCP}_site` };
if (CONFIG.RESET) Object.values(KC).forEach((k) => Keychain.contains(k) && Keychain.remove(k));
if (!CONFIG.API_HOST && Keychain.contains(KC.host)) CONFIG.API_HOST = Keychain.get(KC.host);
if (!CONFIG.ORG_ID && Keychain.contains(KC.org)) CONFIG.ORG_ID = Keychain.get(KC.org);
if (Keychain.contains(KC.site)) CONFIG.SITE_ID = Keychain.get(KC.site);

// ------------------------- Demo-Modus --------------------------------
// Testdaten ohne Mist-Zugang (erfundene Demo-Organisation). Wird alle 5 Minuten neu erzeugt, damit die Zeitstempel aktuell bleiben.
const KC_DEMO = `${KCP}_demo`;
let DEMO = Keychain.contains(KC_DEMO) && Keychain.get(KC_DEMO) === "1";
if (DEMO) { CONFIG.ORG_ID = "org1"; CONFIG.SITE_ID = "site1"; }
function demoUse() { CONFIG.ORG_ID = "org1"; CONFIG.SITE_ID = "site1"; siteInfo.id = null; cache.devs = []; cache.clients = []; }
function demoLeave() { CONFIG.API_HOST = Keychain.contains(KC.host) ? Keychain.get(KC.host) : ""; CONFIG.ORG_ID = Keychain.contains(KC.org) ? Keychain.get(KC.org) : ""; CONFIG.SITE_ID = Keychain.contains(KC.site) ? Keychain.get(KC.site) : ""; siteInfo.id = null; cache.devs = []; cache.clients = []; }
let demoFx = null, demoAt = 0;
async function demoMist(path, method) {
  await sleep(120);
  if (method === "POST") return { id: "demo", status: "queued", message: "Demo" };
  if (/\/devices\/[^/]+\/synthetic_test$/.test(path)) return { type: "dhcp", status: "done", failed: false, latency: 12 };
  if (!demoFx || Date.now() - demoAt > 300e3) { demoFx = demoFactory(); demoAt = Date.now(); }
  return JSON.parse(JSON.stringify(demoFx(path)));
}
function demoFactory() {
  const qs = (p) => { const o = {}; (p.split("?")[1] || "").split("&").forEach((kv) => { const i = kv.indexOf("="); if (i > 0) o[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1)); else if (kv) o[decodeURIComponent(kv)] = ""; }); return { get: (k) => (k in o ? o[k] : null) }; };
const now=Math.floor(Date.now()/1000);
const S='site1';
const mac=(i)=>'5c5b35'+String(i).padStart(6,'0');
const devs=[];
for(let i=1;i<=8;i++) devs.push({id:'ap'+i,mac:mac(i),name:'AP-Etage'+Math.ceil(i/3)+'-'+i,type:'ap',deviceprofile_id:i<4?'dp1':i<8?'dp2':undefined,model:'AP45',status:i==7?'disconnected':'connected',ip:'10.0.0.'+i,version:'0.14.29',serial:'A0'+i,num_clients:i*3,uptime:86400*i,last_seen:now-(i==7?3600:5),
  radio_stat:{band_24:{channel:[1,6,11][i%3],bandwidth:20,power:8,noise_floor:-92,num_clients:i,num_wlans:3,util_all:20+i*5,util_tx:5,util_rx_in_bss:6,util_rx_other_bss:8+i,util_non_wifi:2,util_unknown_wifi:1},band_5:{channel:36+i*4,bandwidth:40,power:14,noise_floor:-95,num_clients:i*2,num_wlans:3,util_all:10+i*3,util_tx:4,util_rx_in_bss:5,util_rx_other_bss:3,util_non_wifi:1},band_6:{channel:37,bandwidth:80,power:12,noise_floor:-97,num_clients:1,util_all:4,util_tx:2,util_rx_in_bss:2}},
  lldp_stat:{system_name:'SW-Core',port_id:'ge-0/0/'+(i-1),power_draw:12500},port_stat:{eth0:{up:true,speed:2500,full_duplex:true}},cpu_util:12,mem_used_kb:300,mem_total_kb:1000,power_src:'PoE 802.3at'});
devs.push({id:'sw1',mac:'aabbcc000001',name:'SW-Core',type:'switch',model:'EX4100-48MP',status:'connected',ip:'10.0.0.2',version:'22.4R3',uptime:900000,module_stat:[{fpc_idx:0,poe:{max_power:740,power_draw:112.4,status:'AT_MODE'}}]});
devs.push({id:'sw2',mac:'aabbcc000003',name:'SW-Halle',type:'switch',model:'EX2300-24P',status:'connected',ip:'10.0.0.3',version:'22.4R3',uptime:400000,module_stat:[{fpc_idx:0,poe:{max_power:370,power_draw:318.6,status:'AT_MODE'}}]});
devs.push({id:'gw1',mac:'aabbcc000002',name:'SRX-Edge',type:'gateway',model:'SRX320',status:'connected',ip:'10.0.0.1',version:'23.4',uptime:900000});
const oss=['iOS','Android','Windows','macOS'],mfr=['Apple','Samsung','Intel','Apple'];
const clients=[];for(let i=0;i<60;i++){clients.push({mac:'aa00000000'+String(i).padStart(2,'0'),hostname:i%5?('Geraet-'+i):'',manufacture:mfr[i%4],os:oss[i%4],os_version:'17',family:'Phone',model:'X',ip:'10.1.0.'+i,ssid:['Corp','Guest','IoT'][i%3],band:['24','5','5','6'][i%4],channel:36,rssi:-50-(i%40),snr:30,ap_mac:mac(1+(i%8)),vlan_id:10,uptime:1000*i,username:i%3==0?'user'+i+'@firma.de':'',key_mgmt:'WPA3-SAE',proto:'ax',tx_rate:600,rx_rate:400,tx_bytes:1e8,rx_bytes:5e8});}
const types=['CLIENT_AUTH_ASSOCIATION','CLIENT_DHCP_ACK','MARVIS_EVENT_CLIENT_AUTH_FAILURE','MARVIS_EVENT_CLIENT_DHCP_FAILURE','CLIENT_DEAUTHENTICATION','CLIENT_ROAMING','MARVIS_EVENT_CLIENT_DNS_FAILURE'];
const cev=[];for(let i=0;i<300;i++){cev.push({mac:clients[i%60].mac,type:types[i%7],timestamp:now-i*200,ap:mac(1+i%8),ssid:'Corp',band:'5',channel:36,text:i%7==2?'PSK mismatch':'',type_code:i%7==4?8:undefined,key_mgmt:'WPA2-PSK',proto:'ax',rssi:-48-(i*7)%35});}
cev.unshift({mac:'aa0000000002',type:'MARVIS_EVENT_CLIENT_AUTH_DENIED',timestamp:now-150,ap:mac(3),ssid:'Corp',band:'24',channel:1,text:'Denied 10 time(s) due to BandSteer on channel 1',type_code:35,wlan_id:'w-123',bssid:'5c5b35000310',proto:'n',key_mgmt:'WPA2-PSK',rssi:-61,client_ip:'10.1.0.2',org_id:'o',site_id:'s'});cev.unshift({mac:'aa0000000002',type:'CLIENT_AUTH_ASSOCIATION',timestamp:now-120,ap:mac(3),ssid:'Corp',band:'5',channel:44,rssi:-58});
const sleTrend=(v)=>({start:now-86400,end:now,sle:{interval:3600,samples:{total:Array(24).fill(100),degraded:Array.from({length:24},(_,i)=>Math.round((1-v)*100*(0.5+Math.random())))}},classifiers:[{name:'signal-strength',samples:{degraded:[30,10]}},{name:'dhcp-nack',samples:{degraded:[5]}},{name:'auth-psk-failure',samples:{degraded:[12,4]}}]});
const sleTrend2=(p,v)=>{const q=qs(p);const st=+q.get('start')||now-86400,en=+q.get('end')||now;const n=Math.round((en-st)/3600);const cap=p.includes('/capacity/');
  const tot=Array(n).fill(100),deg=Array.from({length:n},(_,i)=>Math.round((1-v)*100*(0.5+Math.random())+(cap&&i%19==7?25:0)));
  return{start:st,end:en,sle:{interval:3600,samples:{total:tot,degraded:deg}},classifiers:cap?[{name:'wifi-interference',samples:{degraded:deg.map(x=>Math.round(x*0.5))}},{name:'non-wifi-interference',samples:{degraded:deg.map((x,i)=>i%19==7?20:Math.round(x*0.1))}},{name:'client-usage',samples:{degraded:deg.map(x=>Math.round(x*0.3))}}]:[{name:'signal-strength',samples:{degraded:[30,10]}},{name:'dhcp-nack',samples:{degraded:[5]}},{name:'auth-psk-failure',samples:{degraded:[12,4]}}]};};
const rrmEv=()=>{const E=['scheduled-site_rrm','interference-ap-co-channel','interference-ap-non-wifi','radar-detected','scheduled-site_rrm','neighbor-ap-down'];const r=[];for(let i=0;i<40;i++){const b=['24','5','5','6'][i%4];const ev=E[i%6];const ch=b==='24'?[1,6,11][i%3]:b==='5'?[36,44,52,100][i%4]:[37,53][i%2];r.push({ap:mac(1+i%8),band:b,bandwidth:b==='24'?20:40,channel:ch,pre_channel:ev==='neighbor-ap-down'?0:(b==='24'?[6,11,1][i%3]:b==='5'?[44,52,100,36][i%4]:[53,37][i%2]),power:12,pre_power:i%3?12:9,pre_bandwidth:b==='24'?20:40,event:ev,timestamp:now-i*13000-600,usage:b,pre_usage:b});}return r;};
function fixture(p){
  if(p.endsWith('/orgs/org1/licenses'))return{entitled:{'SUB-MAN':30,'SUB-VNA':30,'SUB-EX24':2,'SUB-ENG':10},summary:{'SUB-MAN':19,'SUB-VNA':19,'SUB-EX24':3,'SUB-ENG':4},fully_loaded:{'SUB-MAN':19,'SUB-VNA':19,'SUB-EX24':3,'SUB-ENG':19},usages:{},licenses:[{subscription_id:'MAN-0001A2',type:'SUB-MAN',quantity:20,remaining_quantity:1,order_id:'40012345',start_time:now-342*86400,end_time:now+23*86400},{subscription_id:'MAN-0001B7',type:'SUB-MAN',quantity:10,remaining_quantity:10,order_id:'40016789',start_time:now-30*86400,end_time:now+700*86400},{subscription_id:'VNA-0001A3',type:'SUB-VNA',quantity:30,remaining_quantity:11,order_id:'40012345',start_time:now-342*86400,end_time:now+23*86400},{subscription_id:'EX24-00007C',type:'SUB-EX24',quantity:2,remaining_quantity:0,order_id:'40013311',start_time:now-65*86400,end_time:now+300*86400},{subscription_id:'ENG-000044',type:'SUB-ENG',quantity:10,remaining_quantity:6,order_id:'40014400',start_time:now-245*86400,end_time:now+120*86400},{subscription_id:'MAN-00000F',type:'SUB-MAN',quantity:10,remaining_quantity:0,order_id:'40009999',start_time:now-1300*86400,end_time:now-200*86400}]};
  if(p.endsWith('/const/license_types'))return[{name:'SUB-MAN',description:'Wi-Fi Management and Assurance'},{name:'SUB-VNA',description:'Marvis Virtual Network Assistant'},{name:'SUB-EX24',description:'Wired Assurance 24'},{name:'SUB-ENG',description:'User Engagement'}];
  if(p.includes('/orgs/org1/stats/sites'))return [{id:S,name:'Hauptstandort',address:'Musterstraße 1, 48143 Münster',num_ap:8,num_ap_connected:7,num_switch:2,num_switch_connected:2,num_gateway:1,num_gateway_connected:1,num_clients:60},{id:'site2',name:'Lager Nord',address:'Hafenweg 5, 20457 Hamburg',num_ap:4,num_ap_connected:4,num_switch:1,num_switch_connected:1,num_gateway:0,num_gateway_connected:0,num_clients:12},{id:'site3',name:'Filiale Köln',address:'Domplatz 2, 50667 Köln',num_ap:6,num_ap_connected:3,num_switch:2,num_switch_connected:1,num_gateway:1,num_gateway_connected:1,num_clients:31},{id:'site4',name:'Homeoffice',address:'',country_code:'DE',num_ap:1,num_ap_connected:1,num_switch:0,num_switch_connected:0,num_gateway:0,num_gateway_connected:0,num_clients:3}];
  if(p.includes('/devices/versions')){const t=(p.match(/type=(\w+)/)||[])[1]||'ap';return({ap:[{model:'AP45',version:'0.14.29',tag:''},{model:'AP45',version:'0.14.29338',tag:'suggested'},{model:'AP45',version:'0.15.1',tag:'alpha'}],switch:[{model:'EX4100-48MP',version:'22.4R3',tag:''},{model:'EX4100-48MP',version:'22.4R3-S2',tag:'suggested'},{model:'EX2300-24P',version:'22.4R3',tag:'suggested'}],gateway:[{model:'SRX320',version:'23.4R2-S3',tag:'suggested'}]})[t]||[];}
  if(p.includes('/orgs/org1/clients/search'))return{results:clients.map(c=>({mac:c.mac,last_hostname:c.hostname,hostname:c.hostname?[c.hostname]:[],last_ip:c.ip,last_ssid:c.ssid,last_ap:c.ap_mac,mfg:c.manufacture,last_os:c.os,site_id:S,timestamp:now-60})).concat([{mac:'aa0000009901',last_hostname:'Kasse-1',last_ip:'10.2.0.11',last_ssid:'Kasse',mfg:'Zebra',last_os:'Android',site_id:'site2',timestamp:now-900},{mac:'aa0000009902',last_hostname:'Scanner-Lager',last_ip:'10.2.0.12',last_ssid:'Lager',mfg:'Honeywell',site_id:'site2',timestamp:now-4000},{mac:'aa0000009903',last_hostname:'Laptop-Gast',last_ip:'10.1.0.200',last_ssid:'Gast',mfg:'Dell',last_os:'Windows',site_id:S,timestamp:now-20000}]),total:63};
  if(p.includes('/orgs/org1/stats/devices'))return devs.filter(d=>d.type==='ap').map(d=>Object.assign({},d,{site_id:S})).concat([{id:'x1',mac:'5c5b35100001',name:'Lager-AP1',type:'ap',site_id:'site2',status:'connected',radio_stat:{band_24:{channel:1,util_all:30},band_5:{channel:36,util_all:12}}},{id:'x2',mac:'5c5b35100002',name:'Koeln-AP1',type:'ap',site_id:'site3',status:'connected',radio_stat:{band_24:{channel:6,util_all:82},band_5:{channel:44,util_all:55}}}]);
  if(p.includes('/orgs/org1/alarms/search'))return{results:[{site_id:S,severity:'critical',acked:false},{site_id:S,severity:'warn',acked:false},{site_id:'site3',severity:'critical',acked:false},{site_id:'site3',severity:'warn',acked:false},{site_id:'site2',severity:'info',acked:true}]};
  if(p.includes('/insights/sites-sle')&&p.includes('limit=1000'))return{results:[{site_id:S,'time-to-connect':0.97,'successful-connect':0.88,coverage:0.93,roaming:0.99,throughput:0.72,capacity:0.95,'ap-health':0.999,'ap-availability':1},{site_id:'site2','time-to-connect':0.99,'successful-connect':0.98,coverage:0.97,capacity:0.99},{site_id:'site3','time-to-connect':0.9,'successful-connect':0.68,coverage:0.85,capacity:0.7},{site_id:'site4','successful-connect':1,coverage:0.99}]};
  if(p.includes('/rrm/events')){const q=qs(p);const lim=q.get('duration')==='7d'?7*86400:86400;return{start:now-lim,end:now,limit:1000,results:rrmEv().filter(e=>e.timestamp>now-lim)};}
  if(p.includes('/devices/events/search')&&p.includes('mac=5c5b35000001')){const q=qs(p);const lim=q.get('duration')==='7d'?7*86400:86400;return{results:[{type:'AP_CONFIGURED',mac:mac(1),timestamp:now-500},{type:'AP_DISCONNECTED',mac:mac(1),timestamp:now-30000,text:'heartbeat missed'},{type:'AP_CONNECTED',mac:mac(1),timestamp:now-27000},{type:'AP_RESTARTED',mac:mac(1),timestamp:now-26900,text:'Reboot after upgrade'},{type:'AP_DISCONNECTED',mac:mac(1),timestamp:now-300000},{type:'AP_CONNECTED',mac:mac(1),timestamp:now-290000},{type:'AP_RESTART_BY_USER',mac:mac(1),timestamp:now-60000}].filter(e=>e.timestamp>now-lim)};}
  if(p.includes('/self'))return{privileges:[{org_id:'org1',org_name:'Demo-Organisation'}]};
  if(/\/orgs\/org1$/.test(p))return{name:'Demo-Organisation'};
  if(/\/sites\/site\d$/.test(p))return{name:({site1:'Hauptstandort',site2:'Lager Nord',site3:'Filiale Köln',site4:'Homeoffice'})[p.slice(-5)]||'Demo-Site'};
  if(p.includes('/const/client_events'))return[{key:'MARVIS_EVENT_CLIENT_AUTH_FAILURE',display:'Authorization Failure'},{key:'CLIENT_DHCP_ACK',display:'DHCP ACK'}];
  if(p.includes('/const/device_events'))return[];
  if(p.includes('/stats/devices/'))return devs.find(d=>p.includes('/stats/devices/'+d.id+'?')||p.endsWith('/stats/devices/'+d.id));
  if(p.includes('/stats/devices'))return devs;
  if(p.includes('/stats/clients/')){const m=p.split('/stats/clients/')[1];return clients.find(c=>c.mac===m)||null;}
  if(p.includes('/stats/clients'))return clients;
  if(p.includes('/wired_clients/search'))return{results:[{mac:'x',port_id:'ge-0/0/3'}],total:14};
  if(p.includes('/alarms/search'))return{results:[{id:'al1',type:'device_down',severity:'critical',aps:[mac(7)],count:1,timestamp:now-3600,last_seen:now-3600,group:'infrastructure'},{id:'al2',type:'rogue_ap',severity:'warn',hostnames:['AP-Etage1-1'],count:4,timestamp:now-7200,last_seen:now-600,ssids:['FreeWifi'],group:'security'},{id:'al3',type:'dhcp_failure',severity:'info',count:2,acked:true,ack_admin_name:'Demo Admin',acked_time:now-8000,note:'DHCP-Bereich wird erweitert',timestamp:now-9000,last_seen:now-9000,reasons:['no offer']}]};
  if(p.includes('/insights/sites-sle'))return{results:[{site_id:S,'time-to-connect':0.97,'successful-connect':0.88,coverage:0.93,roaming:0.99,throughput:0.72,capacity:0.95,'ap-health':0.999,'ap-availability':1}]};
  if(p.includes('/clients/events/search'))return{results:cev,total:2400};
  if(/\/clients\/[0-9a-f]+\/events/.test(p)){const m=p.match(/\/clients\/([0-9a-f]+)\/events/)[1];return cev.filter(e=>e.mac===m);}
  if(p.includes('/devices/events/search')&&p.includes('type=SW_PORT_DOWN'))return{results:[3,3,3,3,3,17,17,5].map((x,k)=>({type:'SW_PORT_DOWN',mac:x==5?'aabbcc000001':'aabbcc000003',port_id:'ge-0/0/'+x,timestamp:now-600-k*4000,device_type:'switch'}))};
  if(p.includes('/devices/events/search'))return{results:[{type:'AP_CONFIGURED',mac:mac(1),timestamp:now-500,device_type:'ap'},{type:'AP_RRM_ACTION',mac:mac(2),channel:44,pre_channel:36,power:14,pre_power:11,timestamp:now-900},{type:'SW_PORT_DOWN',mac:'aabbcc000001',port_id:'ge-0/0/5',timestamp:now-1500},{type:'SW_PORT_UP',mac:'aabbcc000001',port_id:'ge-0/0/5',timestamp:now-1200},{type:'SW_PORT_DOWN',mac:'aabbcc000001',port_id:'ge-0/0/5',timestamp:now-40000},{type:'SW_PORT_UP',mac:'aabbcc000001',port_id:'ge-0/0/5',timestamp:now-38000},{type:'SW_PORT_DOWN',mac:'aabbcc000001',port_id:'ge-0/0/12',timestamp:now-20000},{type:'SW_PORT_UP',mac:'aabbcc000001',port_id:'ge-0/0/12',timestamp:now-19500}],total:3};
  if(p.includes('/impacted-users'))return{users:clients.slice(0,8).map(c=>({mac:c.mac,name:c.hostname||c.mac,device_type:'iPhone',device_os:'iOS',ap_name:'AP-Etage1-1',ssid:'Corp',degraded:20,total:100}))};
  if(p.includes('/summary-trend'))return sleTrend2(p,0.85+Math.random()*0.14);
  if(p.includes('/wlans/derived'))return[{ssid:'Corp',enabled:true,template_id:'t1',for_site:false,apply_to:'site',bands:['24','5','6'],auth:{type:'eap'},vlan_enabled:true,vlan_id:10},{ssid:'Guest',enabled:true,for_site:true,apply_to:'site',bands:['5'],auth:{type:'psk'}},{ssid:'IoT',enabled:true,for_site:true,apply_to:'wxtags',wxtag_ids:['wt1'],bands:['24'],auth:{type:'psk'},hide_ssid:true},{ssid:'Scanner',enabled:true,template_id:'t2',for_site:false,apply_to:'site',bands:['5'],auth:{type:'psk'}},{ssid:'Event',enabled:true,for_site:true,apply_to:'aps',ap_ids:['ap1','ap2'],bands:['5','6'],auth:{type:'open'}}];
  if(p.includes('/templates'))return[{id:'t1',name:'Standard',applies:{org_id:'org1'}},{id:'t2',name:'Lager',applies:{org_id:'org1'},filter_by_deviceprofile:true,deviceprofile_ids:['dp2']}];
  if(p.includes('/wxtags'))return[{id:'wt1',name:'IoT-APs',type:'match',match:'ap_id',op:'in',values:devs.filter(d=>d.type==='ap').map(d=>d.id)}];
  if(p.includes('/deviceprofiles'))return[{id:'dp1',name:'Büro',type:'ap'},{id:'dp2',name:'Halle',type:'ap'}];
  if(p.includes('/insights/rogues')){const r=[{ap_mac:mac(1),ssid:'Nachbar-WLAN',bssid:'001122334455',channel:'6',avg_rssi:-71,num_aps:3},{ap_mac:mac(1),ssid:'',bssid:'001122334466',channel:'44',avg_rssi:-80,num_aps:1}];
  const C24=[1,6,11,1,6,11,3,9,13],C5=[36,40,44,52,100,149,157,36,60,116,165],C6=[37,53,101,5];const S=['FRITZ!Box 7590','Telekom','Vodafone-WLAN','Praxis','DIRECT-HP','','Gast-Nachbar','o2-WLAN'];
  for(let i=0;i<70;i++){const b=i%10<5?'24':i%10<9?'5':'6';const L=b==='24'?C24:b==='5'?C5:C6;const dev=Math.floor(i/3);for(let k=0;k<1+(i%3==0?1:0);k++)r.push({ap_mac:mac(1+i%8),ssid:S[(i+k)%8],bssid:(k||dev%7==6?'a2':['00','00','00','00','00','00'][dev%6])+(dev%7==6?'b4c6':['040e','0aeb','1882','156d','01e6','0e59'][dev%6])+String(dev).padStart(4,'0')+String(i%10)+String(k),channel:String(L[i%L.length]),avg_rssi:-55-(i*7)%40,num_aps:1+i%4,times_heard:30});}
  return{results:r};}
  if(p.includes('/rrm/neighbors'))return{results:[{mac:mac(1),neighbors:[{mac:mac(2),rssi:-62},{mac:mac(3),rssi:-77}]}]};
  if(p.includes('/stats/ports/search')){const swp=(m)=>{const r=[];if(m==='aabbcc000003'){for(let i=0;i<24;i++)r.push({mac:m,port_id:'ge-0/0/'+i,up:i<22,speed:i<22?1000:0,full_duplex:i!=17,poe_on:i<22,power_draw:i<22?[29.8,15.4,6.2,12.9][i%4]:0,port_usage:i<12?'kamera':'ap',stp_state:'forwarding',neighbor_system_name:i<12?'Kamera-'+(i+1):'',mac_count:i<22?1:0,rx_errors:i==3?18420:i==17?2310:i==9?41:0,tx_errors:i==17?950:0,rx_bps:2e6,tx_bps:1e5});r.push({mac:m,port_id:'xe-0/1/0',up:true,speed:10000,uplink:true,rx_errors:7,neighbor_mac:'aabbcc000001',neighbor_system_name:'SW-Core',neighbor_port_desc:'xe-0/2/1'});r.push({mac:m,port_id:'xe-0/1/1',up:false,speed:0});return r;}for(let i=0;i<48;i++)r.push({mac:m,port_id:'ge-0/0/'+i,up:i<20,speed:i<20?1000:0,full_duplex:true,poe_on:i<8,power_draw:i<8?12.5:0,port_usage:i<8?'ap':'default',stp_state:'forwarding',stp_role:'designated',neighbor_system_name:i<8?'AP-Etage'+Math.ceil((i+1)/3)+'-'+(i+1):'',neighbor_port_desc:i<8?'eth0':'',mac_count:i<20?3:0,rx_errors:i==5?12:0,rx_bps:1e6*i,tx_bps:5e5*i});r.push({mac:m,port_id:'xe-0/2/0',up:true,speed:10000,uplink:true,neighbor_mac:'aabbcc000002',neighbor_system_name:'SRX-Edge',neighbor_port_desc:'ge-0/0/1'});r.push({mac:m,port_id:'xe-0/2/1',up:true,speed:10000,neighbor_mac:'aabbcc000003',neighbor_system_name:'SW-Halle',neighbor_port_desc:'xe-0/1/0'});return r;};const mm=(p.match(/[?&]mac=([0-9a-f]+)/)||[])[1];const gwp=p.includes('device_type=switch')?[]:[{mac:'aabbcc000002',port_id:'ge-0/0/0',up:true,speed:1000,port_usage:'wan',neighbor_system_name:'Provider-Router',neighbor_mac:'3c3786000001',neighbor_port_desc:'LAN1'},{mac:'aabbcc000002',port_id:'ge-0/0/1',up:true,speed:10000,neighbor_mac:'aabbcc000001',neighbor_system_name:'SW-Core',neighbor_port_desc:'xe-0/2/0'}];return{results:mm?swp(mm):swp('aabbcc000001').concat(swp('aabbcc000003'),gwp)};}
  if(/\/devices\/sw1$/.test(p))return{port_config:{'ge-0/0/10-11':{usage:'kamera',description:'Kameras Halle'}}};
  if(p.includes('/synthetic_test/search')){const T=['dns','dhcp','arp','curl','speedtest'];const r=[];for(let i=0;i<80;i++){const t=T[i%5];r.push({type:t,mac:mac(1+i%3),device_type:'ap',vlan_id:[10,20,30][i%3],failed:(t==='dhcp'&&i%3==2)||(t==='curl'&&i%7==0),reason:(t==='dhcp'&&i%3==2)?'no DHCP offer':'',latency:t==='speedtest'?null:5+i%20,rx_mbps:t==='speedtest'?850:undefined,tx_mbps:t==='speedtest'?420:undefined,timestamp:now-i*3000,by:'marvis',status:'done'});}return{results:p.includes('mac=')?r.filter(x=>p.includes(x.mac)):r};}
  if(/\/sites\/site\d\/setting$/.test(p))return{synthetic_test:{disabled:false,aggressiveness:'auto',vlans:[{vlan_ids:['10','20','30'],custom_test_urls:['https://intranet.firma.de']}],wan_speedtest:{time_of_day:'03:00'}}};
  if(p.includes('/insights/client/')&&p.includes('interval='))throw Object.assign(new Error('400 bad interval'),{st:400});
  if(p.includes('/insights/')&&!p.includes('rogues')){const q=qs(p);const st=+q.get('start'),en=+q.get('end'),iv=q.get('interval')==='1h'?3600:600;const n=Math.round((en-st)/iv);const swm=p.match(/\/insights\/switch\/[0-9a-f]+\/(\w+)/);const ms=swm?[swm[1]]:(q.get('metrics')||'').split(',');const sw=!!swm;const wired=q.get('wired')==='true';const ap=p.includes('/insights/ap/'),cl=p.includes('/insights/client/');
    const day=(i)=>{const h=((st+i*iv)/3600+1)%24;return Math.max(0,Math.sin((h-6)/24*2*Math.PI));};const o={start:st,end:en,interval:iv,rt:[]};
    for(let i=0;i<n;i++)o.rt.push(new Date((st+i*iv)*1000).toISOString());
    ms.forEach(m=>{o[m]=Array.from({length:n},(_,i)=>{const d=day(i);if(i%37===5)return null;if(m==='num_clients')return Math.round((wired?14:ap?3+d*18:8+d*70)+Math.random()*(ap?2:4));if(m==='cpu_util')return Math.round(10+d*35+Math.random()*8);if(m==='rx_bytes'||m==='tx_bytes')return Math.round((m==='rx_bytes'?4e9:1.5e9)*d*(iv/600)*(0.6+Math.random()*0.8));if(m==='rx_errors')return i%29===3?Math.round(Math.random()*40):0;if(m==='tx_errors')return null;if(m==='bytes')return Math.round((cl?2e6+d*9e7*Math.random():ap?2e8*d+1e7:1.5e9*d+5e7)*(iv/600)*(0.7+Math.random()*0.6));return 0;});});
    if(ms.length===1&&(ap||cl||sw)){o.results=o[ms[0]];}
    return o;}
  if(p.includes('/stats/apps/count')){const q=qs(p);const dist=q.get('distinct');const st0=+q.get('start'),en0=+q.get('end');const F=st0?Math.max(0.02,(en0-st0)/86400*(0.3+1.4*Math.max(0,Math.sin((((st0+en0)/2/3600+1)%24-6)/24*2*Math.PI)))):1;const sc=(x)=>Math.max(0,Math.round(x*F*(st0?0.7+0.6*((st0/3600|0)%7)/7:1)));const A=['unknown','ms-teams','youtube','office365','whatsapp','netflix','zoom','dropbox','icloud','spotify','instagram','webex','salesforce'];
    if(dist==='app')return{distinct:'app',results:A.map((a,i)=>({app:a,count:sc(q.get('device_mac')?(12-i)*3:(400-i*30))})).slice(0,q.get('device_mac')?5:12),total:12};
    if(dist==='category')return{distinct:'category',results:[{mac:'f0d018f4250c',count:1045}]};
    if(dist==='ssid')return{distinct:'ssid',results:[{ssid:'Corp',count:1200},{ssid:'Guest',count:600},{ssid:'IoT',count:40}]};
    if(dist==='ap')return{distinct:'ap',results:[1,2,3,4,5,6].map(i=>({ap:mac(i),count:400-i*40}))};
    if(dist==='device_mac')return{distinct:'device_mac',results:[2,3,4,5,6,7,8].map(i=>({device_mac:'aa'+String(i).padStart(10,'0'),count:90-i*8}))};
    return{results:[]};}
  if(/\/sites\/site\d\/apps$/.test(p))return[{key:'ms-teams',name:'Microsoft Teams',group:'Collaboration'},{key:'youtube',name:'YouTube',group:'Streaming'},{key:'office365',name:'Microsoft 365',group:'Productivity'}];
  if(p.endsWith('/const/applications'))return[{key:'whatsapp',name:'WhatsApp',group:'Messaging'},{key:'netflix',name:'Netflix',group:'Streaming'},{key:'zoom',name:'Zoom',group:'Collaboration'},{key:'dropbox',name:'Dropbox',group:'File Sharing'}];
  throw new Error('Demo: 404 '+p.split('?')[0]);
}

  return fixture;
}

// ------------------------- Sprache -----------------------------------
const KC_LANG = `${KCP}_lang`, KC_ANON = `${KCP}_anon`, KC_VER = `${KCP}_version`;
let LANG = Keychain.contains(KC_LANG) ? Keychain.get(KC_LANG) : "de";
let ANON = Keychain.contains(KC_ANON) && Keychain.get(KC_ANON) === "1";
// Darstellung: auto (folgt iOS), light, dark
const KC_THEME = `${KCP}_theme`;
let THEME = Keychain.contains(KC_THEME) ? Keychain.get(KC_THEME) : "auto";
if (!["auto", "light", "dark"].includes(THEME)) THEME = "auto";
// Rot-Grün-Schwäche: Grün/Rot → Blau/Karminrot
const KC_CVD = `${KCP}_cvd`;
let CVD = Keychain.contains(KC_CVD) && Keychain.get(KC_CVD) === "1";
// Benachrichtigungen: "dev" = Gerät offline/online, "cli" = neue Clients
const KC_NOTIFY = `${KCP}_notify`;
let NOTIFY = Keychain.contains(KC_NOTIFY) ? Keychain.get(KC_NOTIFY).split(",").filter(Boolean) : ["dev", "cli"];
// I18N (Deutsch → Englisch) steht am Ende der Datei
function trSeg(t, D, RX) {
  const k = String(t).trim(); if (!k) return t;
  if (D[k] != null) return String(t).replace(k, D[k]);
  for (const [re, rep] of RX) { re.lastIndex = 0; if (re.test(k)) { re.lastIndex = 0; return String(t).replace(k, k.replace(re, rep).replace(/§([^§]*)§/g, (m, x) => (D[x] != null ? D[x] : x))); } }
  return t;
}
function trText(t, D, RX) {
  if (!t || !/[A-Za-zÄÖÜäöüß]/.test(t)) return t;
  const w = trSeg(t, D, RX); if (w !== t) return w;
  return t.indexOf(" · ") >= 0 ? t.split(" · ").map((x) => trSeg(x, D, RX)).join(" · ") : t;
}
let RXC = null;
function tr(t) { if (LANG !== "en") return t; if (!RXC) RXC = I18N.rx.map(([a, f, b]) => [new RegExp(a, f), b]); return trText(t, I18N.dict, RXC); }

// ------------------------- Anonymer Modus ----------------------------
// Alles, was an die Oberfläche geht, wird pseudonymisiert (Namen, MACs, IPs, Seriennummern, Benutzer, SSIDs, URLs).
// IDs, die von der Oberfläche zurückkommen (z. B. Client-MAC beim Antippen), werden wieder zurückübersetzt.
const anon = { fwd: new Map(), rev: new Map(), cnt: {}, rx: null, rxSize: -1 };
function aPseudo(kind, orig) {
  orig = String(orig);
  if (anon.fwd.has(orig)) return anon.fwd.get(orig);
  if (anon.rev.has(orig)) return orig;
  const n = (anon.cnt[kind] = (anon.cnt[kind] || 0) + 1), nn = String(n).padStart(2, "0"), h = n.toString(16).padStart(6, "0");
  const gen = {
    mac: () => "02005e" + h,
    ip: () => "198.51.100." + ((n % 250) + 1),
    sn: () => "DEMO" + String(n).padStart(6, "0"),
    mail: () => "user" + nn + "@example.com",
    user: () => "user-" + nn,
    client: () => "Client-" + nn,
    "infra:ap": () => "AP-" + nn, "infra:switch": () => "Switch-" + nn, "infra:gateway": () => "Gateway-" + nn, infra: () => "Device-" + nn,
    ssid: () => "WLAN-" + String.fromCharCode(64 + Math.min(26, n)),
    site: () => "Demo Site" + (n > 1 ? " " + n : ""), org: () => "Demo Org" + (n > 1 ? " " + n : ""), word: () => "Demo",
    url: () => "https://example.com/" + (n > 1 ? n : ""),
    desc: () => "Text-" + nn,
  };
  const p = (gen[kind] || (() => kind + "-" + nn))();
  anon.fwd.set(orig, p); anon.rev.set(p, orig);
  return p;
}
function aLearn() {
  if (siteInfo.name) aPseudo("site", siteInfo.name);
  if (siteInfo.org) aPseudo("org", siteInfo.org);
  cache.devs.forEach((d) => { if (d.name) aPseudo("infra:" + (["ap", "switch", "gateway"].includes(d.type) ? d.type : "x"), d.name); });
  cache.clients.forEach((c) => {
    if (c.hostname) aPseudo("client", c.hostname);
    const n = cliName(c); if (n && !anon.fwd.has(n)) aPseudo("client", n);
    if (c.username) aPseudo(/@/.test(c.username) ? "mail" : "user", c.username);
    if (c.ssid) aPseudo("ssid", c.ssid);
  });
  (CONFIG.ANON_WORDS || []).forEach((w) => w && aPseudo("word", w));
}
const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function aText(str) {
  let s = String(str);
  // gelernte Namen (längste zuerst, nur als ganzes Wort)
  const keys = [...anon.fwd.keys()].filter((k) => k.length >= 2 && !/^[0-9a-f]{12}$/.test(k) && !/^\d+\.\d+\.\d+\.\d+$/.test(k));
  if (anon.rxSize !== keys.length) { anon.rxSize = keys.length; keys.sort((a, b) => b.length - a.length); anon.rx = keys.length ? new RegExp("(?<![\\w-])(" + keys.map(escRe).join("|") + ")(?![\\w-])", "g") : null; }
  if (anon.rx) s = s.replace(anon.rx, (m) => anon.fwd.get(m) || m);
  s = s.replace(/https?:\/\/[^\s"'<>]+/gi, (m) => (anon.rev.has(m) ? m : aPseudo("url", m)));
  s = s.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, (m) => (anon.rev.has(m) ? m : aPseudo("mail", m)));
  s = s.replace(/\b([0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi, (m) => { const r = aPseudo("mac", rawMac(m)); return fmtMac(r); });
  s = s.replace(/(?<![0-9a-f-])[0-9a-f]{12}(?![0-9a-f-])/gi, (m) => (anon.rev.has(m.toLowerCase()) ? m : aPseudo("mac", m.toLowerCase())));
  s = s.replace(/\b(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\b/g, (m) => (anon.rev.has(m) || /^198\.51\.100\./.test(m) ? m : aPseudo("ip", m)));
  return s;
}
function aWalk(v, key) {
  if (typeof v === "string") {
    if (!v) return v;
    if (key === "type" && /^(ap|switch|gateway)$/.test(v)) return v;   // Geräteart, auch wenn ein Nachbar genauso heißt
    if (key === "serial") return aPseudo("sn", v);
    if (key === "ssid" && !/^\(/.test(v)) return anon.rev.has(v) ? v : aPseudo("ssid", v);   // auch fremde WLANs
    if (key === "desc" || key === "note" || key === "sg") return anon.rev.has(v) ? v : aPseudo("desc", v);  // Port-Beschreibungen, Notizen
    if ((key === "nb" || key === "nbName" || key === "sw") && !anon.rev.has(v)) { const t = aText(v); return t !== v ? t : aPseudo("infra", v); }   // LLDP-Nachbarn (auch fremde Geräte)
    if ((key === "cname" || key === "user") && !anon.rev.has(v) && !/^[0-9a-f:]{12,17}$/i.test(v)) { const t = aText(v); return t !== v ? t : aPseudo(/@/.test(v) ? "mail" : key === "user" ? "user" : "client", v); }
    return aText(v);
  }
  if (Array.isArray(v)) return v.map((x) => aWalk(x, key));
  if (v && typeof v === "object") { const o = {}; Object.keys(v).forEach((k) => (o[k] = aWalk(v[k], k))); return o; }
  return v;
}
function toUI(data) { if (!ANON) return data; aLearn(); return aWalk(data, ""); }
function fromUI(id) { return id != null && anon.rev.has(String(id)) ? anon.rev.get(String(id)) : id; }

const M_CLOUDS = [
  ["Global 01", "api.mist.com"], ["Global 02", "api.gc1.mist.com"], ["Global 03", "api.ac2.mist.com"], ["Global 04", "api.gc2.mist.com"], ["Global 05", "api.gc4.mist.com"],
  ["EMEA 01", "api.eu.mist.com"], ["EMEA 02", "api.gc3.mist.com"], ["EMEA 03", "api.ac6.mist.com"], ["EMEA 04", "api.gc6.mist.com"],
  ["APAC 01", "api.ac5.mist.com"], ["APAC 02", "api.gc5.mist.com"], ["APAC 03", "api.gc7.mist.com"],
].map(([n, h]) => ({ name: n, url: "https://" + h }));

function sleep(ms) { return new Promise((r) => Timer.schedule(ms, false, r)); }

// ------------------------- Einrichtung -------------------------------
// Auswahl immer als normales Alert, nie als Action-Sheet: Auf dem iPad erscheint das je nach Startart nicht (kein Anker) und das Script wartet unsichtbar.
// Auf dem iPhone zeigt iOS 26 es als schmale, durchscheinende Sprechblase, die lange Texte und Schaltflächen abschneidet.
const T0 = Date.now();
function step(msg) { console.log(`[Start +${((Date.now() - T0) / 1000).toFixed(1)} s] ${msg}`); }
async function pickSheet(title, msg, items, curIdx, extra) {
  const a = new Alert(); a.title = tr(title); if (msg) a.message = tr(msg);
  items.forEach((x, i) => a.addAction((i === curIdx ? "✓ " : "") + tr(x.label)));
  if (extra) a.addAction(tr(extra));
  a.addCancelAction(tr("Abbrechen"));
  return a.present();
}
async function info(title, msg) { const a = new Alert(); a.title = tr(title); a.message = tr(msg); a.addAction("OK"); await a.present(); }

async function pickCloud(force) {
  if (CONFIG.API_HOST && !force) return;
  const i = await pickSheet("Mist-Cloud wählen", "Steht in der Adresszeile des Mist-Portals (manage.… → api.…).",
    M_CLOUDS.map((c) => ({ label: `${c.name} (${c.url.replace("https://", "")})` })), M_CLOUDS.findIndex((c) => c.url === CONFIG.API_HOST));
  if (i < 0) { if (!CONFIG.API_HOST) throw new Error("Keine Cloud gewählt"); return; }
  CONFIG.API_HOST = M_CLOUDS[i].url; Keychain.set(KC.host, CONFIG.API_HOST);
}
async function getToken(force) {
  if (!force && Keychain.contains(KC.token)) return Keychain.get(KC.token);
  const a = new Alert();
  a.title = "Mist API-Token";
  a.message = tr("Token eines API-Users. Lesen genügt fürs Dashboard (z. B. Observer). Marvis-Minis-Tests starten braucht Schreibrechte (Network Admin). Er wird in der iOS-Keychain gespeichert.");
  a.addSecureTextField("Token", "");
  a.addAction(tr("Speichern")); a.addCancelAction(tr("Abbrechen"));
  if ((await a.present()) === -1) { if (Keychain.contains(KC.token)) return Keychain.get(KC.token); throw new Error("Kein Token eingegeben"); }
  const t = a.textFieldValue(0).trim();
  if (!t) throw new Error("Leerer Token");
  Keychain.set(KC.token, t);
  return t;
}
async function pickOrg(tok, force) {
  if (CONFIG.ORG_ID && !force) return;
  const self = await mist(tok, `/api/v1/self`);
  const orgs = [];
  ((self && self.privileges) || []).forEach((p) => { if (p.org_id && !orgs.find((o) => o.id === p.org_id)) orgs.push({ id: p.org_id, label: p.org_name || p.name || p.org_id }); });
  if (!orgs.length) throw new Error("Der Token hat keinen Zugriff auf eine Organisation");
  const i = orgs.length === 1 ? 0 : await pickSheet("Organisation wählen", "", orgs, orgs.findIndex((o) => o.id === CONFIG.ORG_ID));
  if (i < 0) { if (!CONFIG.ORG_ID) throw new Error("Keine Organisation gewählt"); return; }
  if (orgs[i].id !== CONFIG.ORG_ID) { CONFIG.SITE_ID = ""; if (Keychain.contains(KC.site)) Keychain.remove(KC.site); }
  CONFIG.ORG_ID = orgs[i].id; Keychain.set(KC.org, CONFIG.ORG_ID);
}
async function pickSite(tok, force) {
  if (CONFIG.SITE_ID && !force) return;
  const sites = ((await mist(tok, `/api/v1/orgs/${CONFIG.ORG_ID}/sites?limit=1000`)) || [])
    .map((x) => ({ id: x.id, label: x.name || x.id })).sort((a, b) => a.label.localeCompare(b.label));
  if (!sites.length) throw new Error("Keine Sites in dieser Organisation");
  const i = sites.length === 1 ? 0 : await pickSheet("Site wählen", "", sites, sites.findIndex((x) => x.id === CONFIG.SITE_ID));
  if (i < 0) { if (!CONFIG.SITE_ID) throw new Error("Keine Site gewählt"); return; }
  CONFIG.SITE_ID = sites[i].id; Keychain.set(KC.site, CONFIG.SITE_ID);
}

// ------------------------- Mist-API ----------------------------------
let apiCalls = 0;
const dbgSeen = {};
async function mist(tok, path, method, body) {
  if (DEMO) { apiCalls++; return demoMist(path, method); }
  const req = new Request(CONFIG.API_HOST + path);
  req.method = method || "GET";
  req.headers = { Authorization: "Token " + tok, Accept: "application/json", "Content-Type": "application/json" };
  if (body !== undefined) req.body = JSON.stringify(body);
  req.timeoutInterval = 25;
  let data = null;
  try { data = await req.loadJSON(); } catch (e) { data = null; }
  apiCalls++;
  const st = req.response ? req.response.statusCode : 0;
  if (st < 200 || st >= 300) {
    const d = data && (data.detail || data.message) ? ` – ${data.detail || data.message}` : "";
    const hint = st === 401 ? " (Token ungültig?)" : st === 403 ? (req.method !== "GET" ? " – der Token hat keine Schreibrechte. Für Marvis-Minis-Tests braucht der API-User die Rolle „Network Admin“ (oder „Super User“) auf Org oder Site." : " (keine Rechte auf diese Org/Site?)") : st === 429 ? " (zu viele Aufrufe – Intervall erhöhen)" : st === 0 ? " (keine Verbindung)" : "";
    throw new Error(`Mist-API ${st}${d}${hint}`);
  }
  if (CONFIG.DEBUG) {
    const k = path.split("?")[0].replace(/[0-9a-f-]{36}|[0-9a-f]{12}/g, "…");
    if (!dbgSeen[k]) { dbgSeen[k] = 1; const s = Array.isArray(data) ? data[0] : data && data.results ? data.results[0] : data; console.log(`[API] ${k}: ${s && typeof s === "object" ? Object.keys(s).join(", ") : typeof s}`); }
  }
  return data;
}
const rows = (r) => (Array.isArray(r) ? r : (r && (r.results || r.users || r.clients)) || []);
const now = () => Math.floor(Date.now() / 1000);
const site = () => `/api/v1/sites/${CONFIG.SITE_ID}`;

// ------------------------- Hilfen ------------------------------------
function fmtMac(m) { return (String(m || "").toLowerCase().replace(/[^0-9a-f]/g, "").match(/.{2}/g) || []).join(":"); }
function rawMac(m) { return String(m || "").toLowerCase().replace(/[^0-9a-f]/g, ""); }
function pretty(t) { return String(t || "Ereignis").replace(/^MARVIS_EVENT_/, "").replace(/^CLIENT_/, "").toLowerCase().replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()); }
function sumArr(a) { return Array.isArray(a) ? a.reduce((x, y) => x + (Number(y) || 0), 0) : 0; }
const BAD_EVENT = /FAIL|DENIED|DENY|REJECT|TIMEOUT|TIMED_OUT|_BAD|BAD_|INVALID|MISMATCH|NO_RESPONSE|UNREACH|ERROR|ABORT|BLOCKED|DECLINED|DISCONNECTED_LONG|_DOWN$|OFFLINE/i;
const GOOD_EVENT = /SUCCESS|AUTHENTICATED|ASSOCIATED|ASSOCIATION$|_ASSOCIATION_|AUTHORIZED|DHCP_ACK|IP_ASSIGNED|CONNECTED$|_UP$|DNS_OK|GATEWAY_ARP_OK|ROAM/i;
const DISC_EVENT = /DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i;   // Trennungen: weder Erfolg noch Fehler
function evTone(type) { return BAD_EVENT.test(type) ? "bad" : DISC_EVENT.test(type) ? "neutral" : GOOD_EVENT.test(type) ? "good" : "neutral"; }

const SLE_META = {
  "time-to-connect": ["Time to Connect", "Verbindungen, die schnell genug online waren"],
  "successful-connect": ["Erfolgreiche Verbindungen", "Ohne Fehler bei Association, Auth, DHCP, DNS"],
  "coverage": ["Abdeckung", "Zeit mit ausreichend starkem Signal"],
  "roaming": ["Roaming", "Schnelle, erfolgreiche Wechsel zwischen APs"],
  "throughput": ["Durchsatz", "Zeit mit ausreichend Bandbreite"],
  "capacity": ["Kapazität", "Genug freie Funkkapazität auf dem Kanal"],
  "ap-health": ["AP-Zustand", "APs ohne Neustarts und Verbindungsprobleme"],
  "ap-availability": ["AP-Verfügbarkeit", "Zeit, in der die APs erreichbar waren"],
};
const SLE_ORDER = Object.keys(SLE_META);
const CLIENT_SLE = ["time-to-connect", "successful-connect", "coverage", "roaming", "throughput", "capacity"];
const AP_SLE = ["time-to-connect", "successful-connect", "coverage", "capacity", "ap-health"];
const ALARM_NAMES = {
  device_down: "AP offline", ap_disconnected: "AP getrennt", device_restarted: "Gerät neu gestartet", ap_restarted: "AP neu gestartet",
  switch_down: "Switch offline", gateway_down: "Gateway offline", rogue_ap: "Rogue-AP erkannt", honeypot_ssid: "Honeypot-SSID erkannt",
  rogue_client: "Rogue-Client erkannt", adhoc_network: "Ad-hoc-Netz erkannt", ap_bad_cable: "Defektes Kabel am AP", missing_vlan: "Fehlendes VLAN",
  bad_cable: "Defektes Kabel", health_check_failed: "Health-Check fehlgeschlagen", dhcp_failure: "DHCP-Fehler", dns_failure: "DNS-Fehler",
  arp_failure: "ARP-Fehler", authentication_failure: "Authentifizierungsfehler", infra_dhcp_failure: "DHCP-Fehler", infra_dns_failure: "DNS-Fehler",
  infra_arp_failure: "ARP-Fehler", non_compliant: "Nicht konforme Firmware", switch_restarted: "Switch neu gestartet", gateway_restarted: "Gateway neu gestartet",
};

// Marvis Minis (synthetische Tests der APs/Switches/Gateways)
const MINI_T = { dns: "DNS", dhcp: "DHCP", dhcp6: "DHCPv6", arp: "ARP (Gateway)", curl: "Anwendungen (HTTP)", radius: "RADIUS", lan_connectivity: "LAN-Konnektivität", speedtest: "Speedtest" };
function miniN(x) {
  const d = devByMac(x.mac);
  const st = String(x.status || "").toLowerCase();
  return {
    t: (x.timestamp || x.start_time || 0) * 1000, type: x.type || "?", label: MINI_T[x.type] || pretty(x.type), failed: !!x.failed || /fail|error|timeout/.test(st),
    status: x.status || "", reason: x.reason || "", latency: x.latency != null ? x.latency : null, rx: x.rx_mbps, tx: x.tx_mbps,
    vlan: x.vlan_id != null ? String(x.vlan_id) : "", port: x.port_id || "", by: x.by || "",
    dev: d ? d.name || fmtMac(d.mac) : fmtMac(x.mac), devId: d ? d.id : null, dtype: x.device_type || (d && d.type) || "",
  };
}
function minisSummary(list) {
  const fails = list.filter((m) => m.failed);
  return { total: list.length, failed: fails.length, last: list.reduce((a, m) => Math.max(a, m.t), 0), types: [...new Set(list.map((m) => m.type))].length, failTypes: [...new Set(fails.map((m) => m.label))] };
}

// Zwischenspeicher der letzten Übersicht (für Namen und Zuordnungen in den Detailansichten)
const cache = { devs: [], clients: [], t: 0, al: { s: "", l: [] } };   // al = Alarme der Site (24 h, nach Öffnen der Alarme 7 Tage)
const consts = { cev: null, dev: null };
async function loadConsts(tok) {
  if (consts.cev) return;
  const [a, b] = await Promise.all([mist(tok, `/api/v1/const/client_events`).catch(() => []), mist(tok, `/api/v1/const/device_events`).catch(() => [])]);
  consts.cev = {}; consts.dev = {};
  (Array.isArray(a) ? a : []).forEach((x) => { if (x.key) consts.cev[x.key] = x.display || ""; });
  (Array.isArray(b) ? b : []).forEach((x) => { if (x.key) consts.dev[x.key] = x.display || ""; });
}
const evLabel = (t, dev) => ((dev ? consts.dev : consts.cev) || {})[t] || pretty(t);
function devByMac(mac) { const m = rawMac(mac); return cache.devs.find((d) => rawMac(d.mac) === m); }
function apName(mac) { const d = devByMac(mac); return d ? d.name || fmtMac(d.mac) : mac ? fmtMac(mac) : ""; }
function cliByMac(mac) { const m = rawMac(mac); return cache.clients.find((c) => rawMac(c.mac) === m); }
function cliName(c) { return c.hostname || c.username || (c.manufacture && c.manufacture !== "Unknown" ? `${c.manufacture} ${fmtMac(c.mac).slice(-8)}` : fmtMac(c.mac)); }

function cliN(c) {
  const ap = devByMac(c.ap_mac);
  return {
    mac: rawMac(c.mac), name: cliName(c), ip: c.ip || "", ssid: c.ssid || "", band: String(c.band || ""), ch: c.channel || null,
    rssi: c.rssi != null ? Math.round(c.rssi) : null, snr: c.snr != null ? Math.round(c.snr) : null,
    ap: ap ? ap.name || fmtMac(ap.mac) : fmtMac(c.ap_mac), apId: ap ? ap.id : null, apMac: rawMac(c.ap_mac),
    mfr: c.manufacture && c.manufacture !== "Unknown" ? c.manufacture : "", os: c.os_version && !String(c.os || "").includes(c.os_version) ? [c.os, c.os_version].filter(Boolean).join(" ") : c.os || "",
    family: c.family || "", model: c.model || "", user: c.username || "", vlan: c.vlan_id || "", proto: c.proto || "",
    up: c.uptime || 0, guest: !!(c.is_guest || c.guest), key: c.key_mgmt || "",
  };
}
function devN(d) {
  return {
    id: d.id, mac: rawMac(d.mac), name: d.name || fmtMac(d.mac), type: d.type, model: d.model || "", on: d.status === "connected",
    status: d.status || "", ip: d.ip || (d.ip_stat && d.ip_stat.ip) || "", ver: d.version || "", serial: d.serial || "",
    clients: d.num_clients != null ? d.num_clients : null, up: d.uptime || 0, seen: d.last_seen ? d.last_seen * 1000 : 0,
    umax: d.type === "ap" ? Math.max(-1, ...["band_24", "band_5", "band_6"].map((k) => { const r = (d.radio_stat || {})[k]; return r && !r.disabled && r.util_all != null ? Math.round(r.util_all) : -1; })) : -1,
  };
}
function cliEvN(e, mac) {
  const t = e.type || e.key || "";
  const m = rawMac(e.mac || e.client_mac || mac);
  const c = m ? cliByMac(m) : null;
  return {
    t: (e.timestamp || 0) * 1000, type: t, label: evLabel(t), tone: evTone(t), text: e.text || e.reason || "",
    ap: e.ap ? apName(e.ap) : "", apId: e.ap && devByMac(e.ap) ? devByMac(e.ap).id : null, ssid: e.ssid || "", band: e.band || "", ch: e.channel || "",
    code: e.type_code != null ? e.type_code : "", proto: e.proto || "", key: e.key_mgmt || "", mac: m, cname: c ? cliName(c) : m ? fmtMac(m) : "",
    rssi: e.rssi != null && Number(e.rssi) < 0 ? Math.round(Number(e.rssi)) : null,
    rc: e.reason_code != null && e.reason_code !== "" ? +e.reason_code : (/reason code (\d+)/i.exec(e.text || "") || [])[1] != null ? +(/reason code (\d+)/i.exec(e.text || "")[1]) : null,
    raw: evRaw(e),
  };
}
// Weitere Felder eines Client-Ereignisses, die nicht schon oben stehen (für die Detailansicht)
const EV_SHOWN = new Set(["timestamp", "type", "key", "mac", "client_mac", "ap", "ssid", "band", "channel", "proto", "key_mgmt", "rssi", "type_code", "text", "reason", "org_id", "site_id", "for_site", "random_mac"]);
function evRaw(e) {
  const o = {};
  Object.keys(e || {}).forEach((k) => {
    if (EV_SHOWN.has(k)) return; let v = e[k];
    if (v == null || v === "" || (Array.isArray(v) && !v.length)) return;
    if (typeof v === "object") v = JSON.stringify(v);
    v = String(v); if (/^[0-9a-f]{12}$/i.test(v)) v = fmtMac(v);
    o[k] = v.length > 200 ? v.slice(0, 199) + "…" : v;
  });
  return Object.keys(o).length ? o : null;
}
function devEvN(e) {
  const t = e.type || "";
  const d = devByMac(e.mac || e.ap);
  return {
    t: (e.timestamp || 0) * 1000, type: t, label: evLabel(t, true), tone: evTone(t), text: e.text || e.reason || "",
    dev: e.device_name || e.ap_name || (d && d.name) || fmtMac(e.mac || e.ap), devId: d ? d.id : null, dtype: e.device_type || (d && d.type) || "",
    port: e.port_id || "", ch: e.channel != null ? (e.pre_channel != null && e.pre_channel !== e.channel ? `${e.pre_channel} → ${e.channel}` : e.channel) : "",
    power: e.power != null ? (e.pre_power != null && e.pre_power !== e.power ? `${e.pre_power} → ${e.power} dBm` : `${e.power} dBm`) : "",
    ver: e.version || e.apfw || "",
  };
}

// SLE: Score + Verlauf + Ursachen aus summary-trend
function sleFrom(r) {
  if (!r) return null;
  const s = r.sle || r, sm = (s && s.samples) || {};
  const tot = sm.total || [], deg = sm.degraded || [];
  const T = sumArr(tot), Dg = sumArr(deg);
  if (!(T > 0)) return null;
  const series = tot.map((v, i) => (Number(v) > 0 ? Math.max(0, 1 - (Number(deg[i]) || 0) / Number(v)) : null));
  const cls = (r.classifiers || []).map((c) => ({ name: String(c.name || "").replace(/-/g, " "), key: c.name, deg: sumArr(c.samples && c.samples.degraded),
    series: tot.map((v, i) => (Number(v) > 0 && c.samples && Array.isArray(c.samples.degraded) ? Math.min(1, (Number(c.samples.degraded[i]) || 0) / Number(v)) : null)) }))
    .filter((c) => c.deg > 0).sort((a, b) => b.deg - a.deg);
  const clsTot = cls.reduce((a, c) => a + c.deg, 0) || 1;
  cls.forEach((c) => (c.share = c.deg / clsTot));
  return { value: Math.max(0, Math.min(1, 1 - Dg / T)), series, cls, interval: s.interval || 3600, start: r.start, end: r.end };
}
const spanH = (span) => (span === "7d" ? 168 : 24);
const spanD = (span) => (span === "7d" ? "7d" : "1d");
async function sleTrend(tok, scope, id, metric, hours) {
  const e = now(), s = e - (hours || 24) * 3600;
  const r = await mist(tok, `${site()}/sle/${scope}/${id}/metric/${metric}/summary-trend?start=${s}&end=${e}`).catch(() => null);
  return sleFrom(r);
}

// RRM-Ereignisse: Kanal-/Leistungswechsel, Störungen, Radar (DFS)
// Mist lehnt manche Varianten ab (z. B. lange Zeiträume oder große limit-Werte) → mehrere Varianten probieren
let rrmErr = "";
async function rrmEvents(tok, span, apMac) {
  const D = spanD(span), now = Math.floor(Date.now() / 1000), sec = /7d/.test(D) ? 7 * 86400 : 86400, base = `${site()}/rrm/events?`;
  const tries = [() => mist(tok, base + `duration=${D}&limit=1000`), () => mist(tok, base + `start=${now - sec}&end=${now}&limit=1000`), () => mist(tok, base + `duration=${D}`),
    () => Promise.all(["24", "5", "6"].map((b) => mist(tok, base + `band=${b}&duration=${D}&limit=1000`).catch(() => null))).then((a) => { if (!a.some(Boolean)) throw new Error("band"); return { results: a.flatMap((x) => rows(x)) }; })];
  let r = null, err = null;
  for (const f of tries) { try { r = await f(); break; } catch (e) { err = err || e; } }
  if (!r) { rrmErr = String((err && err.message) || err || "").replace(/^Error: /, ""); console.log("RRM-Ereignisse nicht abrufbar: " + rrmErr); throw err || new Error("rrm"); }
  rrmErr = "";
  return rows(r).filter((e) => !apMac || rawMac(e.ap) === apMac).map((e) => {
    const d = devByMac(e.ap);
    return {
      t: (e.timestamp || 0) * 1000, ev: e.event || "", ap: d ? d.name || fmtMac(d.mac) : fmtMac(e.ap), apId: d ? d.id : null, band: String(e.band || "").replace(/-.*/, ""),
      ch: e.channel, pre: e.pre_channel || null, width: e.bandwidth, preW: e.pre_bandwidth || null, power: e.power, prePower: e.pre_power || null,
    };
  }).sort((a, b) => b.t - a.t);
}

// Ersatz, wenn rrm/events nicht geht: RRM-Aktionen aus den Geräte-Events (AP_RRM_ACTION)
function rrmFromDev(list) {
  return list.filter((e) => e.type === "AP_RRM_ACTION").map((e) => {
    const d = devByMac(e.mac || e.ap), ev = String(e.text || e.reason || "rrm").replace(/-rrm$/, "_rrm");
    return { t: (e.timestamp || 0) * 1000, ev, ap: e.device_name || e.ap_name || (d ? d.name || fmtMac(d.mac) : fmtMac(e.mac)), apId: d ? d.id : null, band: String(e.band || chBand(e.channel) || "").replace(/-.*/, ""),
      ch: e.channel, pre: e.pre_channel || null, width: e.bandwidth, preW: e.pre_bandwidth || null, power: e.power, prePower: e.pre_power || null, fromDev: 1 };
  }).sort((a, b) => b.t - a.t);
}

// Client-Verlauf: wird bei jeder Aktualisierung lokal gespeichert (je Site)
const fm = FileManager.local();
const histPath = () => fm.joinPath(fm.documentsDirectory(), `${KCP}_history_${CONFIG.SITE_ID}.json`);
// Offline-Cache: der letzte erfolgreiche Abruf der Übersicht als eine Datei, wird jedes Mal überschrieben
const lastPath = () => fm.joinPath(fm.documentsDirectory(), `${KCP}_last.json`);
function lastSave(d) { if (DEMO) return; try { fm.writeString(lastPath(), JSON.stringify({ v: 1, org: CONFIG.ORG_ID, site: CONFIG.SITE_ID, t: d.t || Date.now(), d })); } catch (e) {} }
function lastLoad() {
  if (DEMO) return null;
  try { if (!fm.fileExists(lastPath())) return null; const o = JSON.parse(fm.readString(lastPath())); return o && o.d && o.site === CONFIG.SITE_ID && o.org === CONFIG.ORG_ID ? o : null; } catch (e) { return null; }
}
function historyAdd(wifi, wired) {
  let h = [];
  try { if (fm.fileExists(histPath())) h = JSON.parse(fm.readString(histPath())) || []; } catch (e) { h = []; }
  const t = Date.now(), cut = t - CONFIG.HISTORY_HOURS * 3600e3;
  const last = h[h.length - 1];
  if (!last || t - last.t > 60e3) h.push({ t, w: wifi, l: wired }); else Object.assign(last, { t, w: wifi, l: wired });
  h = h.filter((p) => p.t >= cut);
  try { fm.writeString(histPath(), JSON.stringify(h)); } catch (e) {}
  return h;
}

// ------------------------- Übersicht ---------------------------------
let siteInfo = { id: null, name: "", org: "" };
// ---------- Benachrichtigungen ----------
// Geprüft wird bei jeder Aktualisierung: bei offenem Dashboard jede Minute, sonst wenn iOS das Widget aktualisiert.
// ------------------------- Favoriten --------------------------------
// Angepinnte Geräte und Clients je Site: Datei mistdash_fav.json { "<site>": [{ k: "d"|"c", id, name }] } (Demo getrennt)
const favPath = () => fm.joinPath(fm.documentsDirectory(), `${KCP}_fav.json`);
const favSite = () => (DEMO ? "demo_" : "") + CONFIG.SITE_ID;
function favAll() { try { if (fm.fileExists(favPath())) return JSON.parse(fm.readString(favPath())) || {}; } catch (e) {} return {}; }
function favList() { return (favAll()[favSite()] || []).filter((f) => f && f.k && f.id); }
function favSet(k, id, name, on) {
  const all = favAll(), l = (all[favSite()] || []).filter((f) => !(f.k === k && f.id === id));
  if (on) l.push({ k, id, name: name || "" });
  all[favSite()] = l.slice(-30);
  try { fm.writeString(favPath(), JSON.stringify(all)); } catch (e) {}
  return l;
}
// Zustand je Favorit: tone g/w/c/n, prob = Problem-Schlüssel für Benachrichtigungen ("" = alles gut)
function favStatus(evs) {
  const lastEv = {}, lastBad = {};
  (evs || []).forEach((e) => { if (!e.mac) return; if (!lastEv[e.mac] || e.t > lastEv[e.mac].t) lastEv[e.mac] = e; if (e.tone === "bad" && (!lastBad[e.mac] || e.t > lastBad[e.mac].t)) lastBad[e.mac] = e; });
  return favList().map((f) => {
    if (f.k === "d") {
      const raw = cache.devs.find((x) => x.id === f.id);
      if (!raw) return { k: "d", id: f.id, name: f.name || f.id, type: "", tone: "n", sub: "nicht gefunden", prob: "" };
      const x = devN(raw), util = x.type === "ap" && x.on && x.umax >= 80;
      return { k: "d", id: f.id, name: x.name, type: x.type, on: x.on, seen: x.seen, clients: x.clients, umax: x.umax,
        tone: !x.on ? "c" : util ? "w" : "g", prob: !x.on ? "off" : util ? "util" : "" };
    }
    const raw = cache.clients.find((c) => rawMac(c.mac) === f.id), le = lastEv[f.id], lb = lastBad[f.id];
    if (raw) { const c = cliN(raw), weak = c.rssi != null && c.rssi < -80; return { k: "c", id: f.id, name: c.name, on: true, ap: c.ap, ssid: c.ssid, rssi: c.rssi, band: c.band, tone: weak ? "w" : "g", prob: weak ? "weak" : "" }; }
    const failed = lb && (!le || lb.t >= le.t - 60e3);
    return { k: "c", id: f.id, name: f.name || fmtMac(f.id), on: false, last: le ? le.t : 0, fail: failed ? lb.label : "", tone: failed ? "c" : "n", prob: failed ? "fail" : "off" };
  });
}
const notifPath = () => fm.joinPath(fm.documentsDirectory(), `${KCP}_notify_${CONFIG.SITE_ID}.json`);
async function sendNote(title, body, link) {
  try { const n = new Notification(); n.title = title; n.body = body; n.threadIdentifier = `${KCP}_${CONFIG.SITE_ID}`; if (link) n.openURL = link; await n.schedule(); }
  catch (e) { if (CONFIG.DEBUG) console.log("Notification: " + e.message); }
}
async function notifyCheck(dl, cls, favs) {
  if (!CONFIG.SITE_ID || DEMO) return;
  let st = null; try { if (fm.fileExists(notifPath())) st = JSON.parse(fm.readString(notifPath())); } catch (e) { st = null; }
  const first = !st || !st.on; st = Object.assign({ on: {}, known: [], pend: [], lastCli: 0 }, st || {});
  const en = LANG === "en", sn = ANON ? "" : siteInfo.name || "";
  const TY = { ap: ["Access Point", "Access point"], switch: ["Switch", "Switch"], gateway: ["Gateway", "Gateway"] };
  const ty = (x) => (TY[x.type] || ["Gerät", "Device"])[en ? 1 : 0];
  const nm = (x) => (ANON ? ty(x) : x.name);
  const hm = (t) => new Date(t || Date.now()).toLocaleTimeString(en ? "en-GB" : "de-DE", { hour: "2-digit", minute: "2-digit" });
  const at = sn ? (en ? " at " : " an ") + sn : "";
  if (NOTIFY.includes("dev") && !first) {
    const down = dl.filter((x) => !x.on && st.on[x.id] === true), up = dl.filter((x) => x.on && st.on[x.id] === false);
    if (down.length === 1) await sendNote("⚠️ " + nm(down[0]) + " offline", en ? `${ty(down[0])}${at} unreachable since ${hm(down[0].seen)}.` : `${ty(down[0])}${at} ist seit ${hm(down[0].seen)} nicht erreichbar.`, wLink("device", nm(down[0]), null, down[0].id));
    else if (down.length) await sendNote(en ? `⚠️ ${down.length} devices offline` : `⚠️ ${down.length} Geräte offline`, (ANON ? "" : down.map((x) => x.name).slice(0, 5).join(", ") + (down.length > 5 ? " …" : "")) + (sn ? " · " + sn : ""), URLScheme.forRunningScript());
    if (up.length === 1) await sendNote("✅ " + nm(up[0]) + (en ? " back online" : " wieder online"), en ? `${ty(up[0])}${at} is reachable again.` : `${ty(up[0])}${at} ist wieder erreichbar.`, wLink("device", nm(up[0]), null, up[0].id));
    else if (up.length) await sendNote(en ? `✅ ${up.length} devices back online` : `✅ ${up.length} Geräte wieder online`, (ANON ? "" : up.map((x) => x.name).slice(0, 5).join(", ")) + (sn ? " · " + sn : ""), URLScheme.forRunningScript());
  }
  // Favoriten: nur Wechsel melden (gut → Problem, Problem → gut); Offline-Geräte meldet schon „Gerät offline“, falls aktiv
  const fs0 = st.fav || null; st.fav = {};
  (favs || []).forEach((f) => { st.fav[f.k + ":" + f.id] = f.prob; });
  if (!NOTIFY.includes("nofav") && fs0) for (const f of favs || []) {
    const was = fs0[f.k + ":" + f.id]; if (was == null || was === f.prob) continue;
    const nm = ANON ? (f.k === "d" ? ty(f) : "Client") : f.name, link = f.k === "d" ? wLink("device", nm, null, f.id) : wLink("client", nm, null, f.id);
    if (f.prob === "off" && f.k === "d" && NOTIFY.includes("dev")) continue;
    const P = {
      off: f.k === "d" ? [en ? "is offline" : "ist offline", en ? `Unreachable since ${hm(f.seen)}${at}.` : `Seit ${hm(f.seen)} nicht erreichbar${at}.`] : [en ? "disconnected" : "nicht mehr verbunden", en ? `No longer in the client list${at}.` : `Nicht mehr in der Client-Liste${at}.`],
      util: [en ? "heavily utilized" : "stark ausgelastet", (en ? "Channel utilization up to " : "Kanalauslastung bis ") + f.umax + " %" + at + "."],
      weak: [en ? "weak signal" : "schwaches Signal", f.rssi + " dBm" + (ANON ? "" : " · " + f.ap) + at],
      fail: [en ? "connection failed" : "Verbindung fehlgeschlagen", (f.fail || "") + at],
    };
    if (f.prob) await sendNote("⭐ " + nm + " " + P[f.prob][0], P[f.prob][1], link);
    else await sendNote("⭐ " + nm + (en ? " OK again" : " wieder in Ordnung"), f.k === "d" ? (en ? "Online again" : "Wieder online") + at + "." : (en ? "Connected again" : "Wieder verbunden") + (ANON || !f.ap ? "" : " · " + f.ap) + at + ".", link);
  }
  st.on = {}; dl.forEach((x) => { st.on[x.id] = x.on; });
  // neue, bisher nicht gesehene Clients (gebündelt, höchstens alle 15 Minuten)
  const known = new Set(st.known), fresh = cls.filter((c) => c.mac && !known.has(c.mac));
  fresh.forEach((c) => known.add(c.mac));
  if (NOTIFY.includes("cli")) {
    if (!first && st.known.length) st.pend = st.pend.concat(fresh).slice(-50);
    if (st.pend.length && Date.now() - st.lastCli >= 15 * 60e3) {
      const l = st.pend;
      if (l.length === 1) await sendNote(en ? "🆕 New client" + (ANON ? "" : ": " + l[0].name) : "🆕 Neuer Client" + (ANON ? "" : ": " + l[0].name), (ANON ? "" : l[0].info) + (sn ? (ANON ? "" : " · ") + sn : ""), wLink("client", ANON ? "Client" : l[0].name, null, l[0].mac));
      else await sendNote(en ? `🆕 ${l.length} new clients` : `🆕 ${l.length} neue Clients`, (ANON ? (en ? "Previously unknown devices on the network." : "Bisher unbekannte Geräte im Netz.") : l.map((c) => c.name).slice(0, 4).join(", ") + (l.length > 4 ? " …" : "") + (sn ? " · " + sn : "")), wLink("clients", "WLAN-Clients"));
      st.pend = []; st.lastCli = Date.now();
    }
  } else st.pend = [];
  st.known = [...known].slice(-20000);
  try { fm.writeString(notifPath(), JSON.stringify(st)); } catch (e) {}
}
async function loadOverview(tok) {
  const S = CONFIG.SITE_ID;
  if (siteInfo.id !== S) {
    const [si, org] = await Promise.all([mist(tok, site()).catch(() => null), mist(tok, `/api/v1/orgs/${CONFIG.ORG_ID}`).catch(() => null)]);
    siteInfo = { id: S, name: (si && si.name) || S, org: (org && org.name) || "" };
  }
  await loadConsts(tok);
  const warn = [];
  const soft = (p, label) => p.catch((e) => { warn.push(`${label}: ${e.message}`); return null; });
  const e = now();
  const [devs, clients, wired, alarms, sleRow, cev, minis, appl, rog] = await Promise.all([
    mist(tok, `${site()}/stats/devices?type=all&limit=1000`),   // Pflicht – ohne Geräte kein Dashboard
    soft(mist(tok, `${site()}/stats/clients?limit=1000`), "WLAN-Clients"),
    soft(mist(tok, `${site()}/wired_clients/search?limit=1000&duration=1h`), "LAN-Clients"),
    soft(mist(tok, `${site()}/alarms/search?duration=1d&limit=200`), "Alarme"),
    soft(mist(tok, `/api/v1/orgs/${CONFIG.ORG_ID}/insights/sites-sle?sle=wifi&start=${e - 86400}&end=${e}`), "SLE"),
    soft(mist(tok, `${site()}/clients/events/search?duration=1d&limit=1000`), "Client-Events"),
    mist(tok, `${site()}/synthetic_test/search?duration=1d&limit=1000`).catch(() => null),   // Marvis Minis (optional, ohne Warnung)
    loadAppCat(tok).then(() => appsCount(tok, "app")).catch(() => null),                     // Applikationen (optional, ohne Warnung)
    mist(tok, `${site()}/insights/rogues?type=others&duration=1d&limit=1000`).catch(() => null),   // fremde WLANs für die Funk-Vorschau (optional)
  ]);
  cache.devs = Array.isArray(devs) ? devs : [];
  if (clients) cache.clients = Array.isArray(clients) ? clients : [];
  cache.t = Date.now();

  // Geräte
  const dl = cache.devs.map(devN);
  const cnt = (t) => { const l = dl.filter((d) => d.type === t); return { on: l.filter((d) => d.on).length, total: l.length }; };
  const offline = dl.filter((d) => !d.on).sort((a, b) => b.seen - a.seen);
  const bandKeys = [["band_24", "24"], ["band_5", "5"], ["band_6", "6"]];
  const aps = cache.devs.filter((d) => d.type === "ap").map((a) => {
    const rs = a.radio_stat || {}, util = {};
    bandKeys.forEach(([k, b]) => { const r = rs[k]; if (r && !r.disabled && r.util_all != null) util[b] = Math.round(r.util_all); });
    const n = devN(a);
    return { id: n.id, name: n.name, on: n.on, seen: n.seen, clients: n.clients || 0, util, umax: Math.max(-1, ...Object.values(util)) };
  }).sort((x, y) => (y.on - x.on) || (y.clients - x.clients) || x.name.localeCompare(y.name));

  // WLAN-Clients
  const cl = cache.clients;
  const bands = { "24": 0, "5": 0, "6": 0 }, ssidMap = {}, sig = { good: 0, fair: 0, poor: 0 }, osMap = {};
  cl.forEach((c) => {
    const b = String(c.band || ""); if (bands[b] != null) bands[b]++;
    const s = c.ssid || "(unbekannt)"; ssidMap[s] = (ssidMap[s] || 0) + 1;
    const r = Number(c.rssi); if (!isNaN(r) && r < 0) { if (r >= -67) sig.good++; else if (r >= -75) sig.fair++; else sig.poor++; }
    const o = c.os || c.family || "Unbekannt"; osMap[o] = (osMap[o] || 0) + 1;
  });
  const ssids = Object.entries(ssidMap).map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n);
  const oses = Object.entries(osMap).map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n);
  const wiredN = wired ? (wired.total != null ? wired.total : rows(wired).length) : null;

  // Alarme
  const al = alarmsN(alarms), all = knownAll(); if (alarms) alKeep(al);
  const open = al.filter((a) => !a.acked);

  // SLE (Org-Übersicht, Fallback je Kennzahl)
  let sle = [];
  const row = rows(sleRow).find((r) => r.site_id === S);
  if (row) SLE_ORDER.forEach((k) => { if (typeof row[k] === "number") sle.push({ key: k, value: row[k] > 1 ? row[k] / 100 : row[k] }); });
  if (!sle.length) {
    const r = await Promise.all(SLE_ORDER.map(async (k) => ({ key: k, s: await sleTrend(tok, "site", S, k) })));
    sle = r.filter((x) => x.s).map((x) => ({ key: x.key, value: x.s.value, top: x.s.value < 0.995 && x.s.cls[0] ? x.s.cls[0].name : "" }));
  }
  sle = sle.map((m) => ({ ...m, label: SLE_META[m.key][0], kn: sleKn(all, m.key, m.value) }));
  const sleAvg = sle.length ? sle.reduce((s, m) => s + m.value, 0) / sle.length : null;

  // Onboarding: Client-Events der letzten 24 h
  const evs = rows(cev).map((x) => cliEvN(x));
  const fails = evs.filter((x) => x.tone === "bad");
  const ftypes = {}; fails.forEach((f) => { ftypes[f.type] = ftypes[f.type] || { type: f.type, label: f.label, n: 0, macs: new Set() }; ftypes[f.type].n++; if (f.mac) ftypes[f.type].macs.add(f.mac); });
  const onboarding = {
    total: cev ? (cev.total != null ? cev.total : evs.length) : null, sample: evs.length, fails: fails.length,
    clients: new Set(fails.map((f) => f.mac).filter(Boolean)).size,
    top: Object.values(ftypes).sort((a, b) => b.n - a.n).slice(0, 6).map((x) => ({ type: x.type, label: x.label, n: x.n, c: x.macs.size })),
    latest: fails.sort((a, b) => b.t - a.t).slice(0, 6),
  };

  const favs = favStatus(evs);
  const hist = historyAdd(cl.length, wiredN);
  try {
    const cls = cl.map((c) => ({ mac: rawMac(c.mac), name: cliName(c), info: [c.manufacture && c.manufacture !== "Unknown" ? c.manufacture : "", c.ssid].filter(Boolean).join(" · ") }))
      .concat(rows(wired).map((c) => ({ mac: rawMac(c.mac), name: c.hostname || (c.manufacture ? c.manufacture + " " + fmtMac(c.mac).slice(-8) : fmtMac(c.mac)), info: "LAN" + (c.manufacture ? " · " + c.manufacture : "") })));
    await notifyCheck(dl, cls, favs);
  } catch (e) { if (CONFIG.DEBUG) console.log("notifyCheck: " + e.message); }
  // Vorschau Funkumgebung
  const rAct = radioRows(cache.devs).filter((r) => !r.off && r.util.all != null);
  const fbs = {}; rows(rog).forEach((r) => { const k = r.bssid || r.ssid; if (k && !fbs[k]) fbs[k] = r; });
  const fl = Object.values(fbs);
  const rfp = {
    bands: ["24", "5", "6"].map((b) => { const l = rAct.filter((r) => r.band === b); return l.length ? { band: b, n: l.length, avg: Math.round(l.reduce((s, r) => s + r.util.all, 0) / l.length), max: Math.round(Math.max(...l.map((r) => r.util.all))) } : null; }).filter(Boolean),
    top: rAct.slice().sort((a, b) => b.util.all - a.util.all).slice(0, 5).map((r) => ({ apId: r.apId, ap: r.ap, band: r.band, ch: r.ch, width: r.width, clients: r.clients, util: Math.round(r.util.all) })),
    foreign: rog ? ["24", "5", "6"].map((b) => { const l = fl.filter((r) => chBand(r.channel) === b); return { band: b, n: l.length, dev: new Set(l.map((r) => bssGrp(r.bssid))).size }; }).filter((x) => x.n) : null,
  };
  // Vorschau Applikationen
  let appp = null;
  if (appl) {
    const al = appRows(appl), m = {};
    al.forEach((a) => { const g = isUnknownApp(a) ? "Nicht erkannt" : a.group || "Ohne Kategorie"; m[g] = (m[g] || 0) + a.n; });
    appp = { n: al.length, top: al.filter((a) => !isUnknownApp(a)).slice(0, 6), cats: Object.entries(m).map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n).slice(0, 4) };
  }
  const lic = await loadLic(tok).catch(() => null);   // höchstens alle 6 h, ohne Rechte einfach nichts
  const fw = await fwSum(tok).catch(() => null);   // Versionen höchstens alle 30 min
  { const by = new Map(cache.devs.map((d) => [d.id, d])); aps.forEach((x) => (x.kn = devKn(all, x, 0, by.get(x.id)))); }
  // Fehlgeschlagene Marvis-Minis-Tests je Testart und Gerät
  const mf = new Map(); (minis ? rows(minis).map(miniN) : []).filter((m) => m.failed).forEach((m) => { const k = m.type + "|" + (m.devId || m.dev), x = mf.get(k); if (x) { x.n++; x.reason = x.reason || m.reason; } else mf.set(k, { type: m.type, label: m.label, dev: m.dev, devId: m.devId, reason: m.reason, vlan: m.vlan, n: 1 }); });
  return {
    site: siteInfo.name, org: siteInfo.org, t: Date.now(), refresh: CONFIG.REFRESH_SEC, calls: apiCalls, lic: lic ? { issues: lic.issues } : null, fw,
    favs, favKeys: favList().map((f) => f.k + ":" + f.id),
    kpi: {
      ap: cnt("ap"), sw: Object.assign(cnt("switch"), { poe: poeSum(cache.devs) }), gw: cnt("gateway"),
      wifi: clients ? cl.length : null, wired: wiredN,
      alarms: alarms ? open.length : null, crit: open.filter((a) => a.sev === "critical").length,
      sle: sleAvg, fails: onboarding.fails, minis: minis ? minisSummary(rows(minis).map(miniN)) : null,
      apps: appl ? { n: appl.length, top: appTop(appl) } : null,
      rf: rfSummary(radioRows(cache.devs)),
    },
    sle, bands, ssids, sig, oses, aps, offline, alarms: al.slice(0, 20), alH: al.filter((a) => a.acked && alHand(a)).slice(0, 20), minisF: [...mf.values()].sort((a, b) => b.n - a.n), onboarding, hist, warn, rfp, appp,
  };
}
function alarmsN(alarms) {
  return rows(alarms).map((a) => {
    const macs = [].concat(a.aps || [], a.switches || [], a.gateways || []).filter(Boolean);
    const devs = macs.map((m) => { const d = devByMac(m); return d ? { id: d.id, name: d.name || fmtMac(d.mac) } : { id: null, name: fmtMac(m) }; });
    (a.hostnames || []).forEach((h) => { if (!devs.find((d) => d.name === h)) { const d = cache.devs.find((x) => x.name === h); devs.push({ id: d ? d.id : null, name: h }); } });
    return {
      id: a.id, type: a.type, title: ALARM_NAMES[a.type] || pretty(a.type), group: a.group || "",
      sev: a.severity === "critical" ? "critical" : /warn/.test(a.severity || "") ? "warn" : "info",
      count: a.count || 1, acked: !!a.acked, t: (a.last_seen || a.timestamp || 0) * 1000, first: (a.timestamp || 0) * 1000,
      devs, reasons: [].concat(a.reasons || []).join(", "), ssids: [].concat(a.ssids || []).join(", "), bssids: [].concat(a.bssids || []).slice(0, 5).join(", "),
      note: a.note || "", user: a.ack_admin_name || a.acked_admin_name || "", ackT: (a.acked_time || 0) * 1000,
    };
  }).sort((x, y) => (x.acked - y.acked) || (y.t - x.t));
}

// ------------------------- Detailansichten ---------------------------
// ------------------------- Subscriptions (Lizenzen der Organisation) -------------------------
const LIC_NAMES = { "SUB-MAN": "Wi-Fi Management and Assurance", "SUB-VNA": "Marvis Virtual Network Assistant", "SUB-ENG": "User Engagement", "SUB-AST": "Asset Visibility", "SUB-EX12": "Wired Assurance 12", "SUB-EX24": "Wired Assurance 24", "SUB-EX48": "Wired Assurance 48", "SUB-SRX": "WAN Assurance", "SUB-WVNA": "Marvis for Wired" };
let licCache = { t: 0, d: null, key: "" };
async function loadLic(tok, force) {
  const key = CONFIG.ORG_ID + (DEMO ? ":demo" : "");
  if (!force && licCache.d && licCache.key === key && Date.now() - licCache.t < 6 * 3600e3) return licCache.d;
  const [l, ty] = await Promise.all([mist(tok, `/api/v1/orgs/${CONFIG.ORG_ID}/licenses`), mist(tok, "/api/v1/const/license_types").catch(() => null)]);
  licCache = { t: Date.now(), d: licSum(l || {}, ty), key };
  return licCache.d;
}
function licSum(l, ty) {
  const now = Date.now(), day = 864e5, names = Object.assign({}, LIC_NAMES);
  const rawDesc = {};
  (Array.isArray(ty) ? ty : []).forEach((t) => { if (t && t.name && t.description) { names[t.name] = t.description; rawDesc[t.name] = t.description; } });
  const subs = (l.licenses || []).map((x) => ({ id: x.subscription_id || x.id || "", type: x.type || "", q: x.quantity || 0, rem: x.remaining_quantity, order: x.order_id || "", t0: (x.start_time || 0) * 1000, t1: (x.end_time || 0) * 1000 }))
    .map((x) => Object.assign(x, { days: Math.ceil((x.t1 - now) / day), exp: x.t1 <= now })).sort((a, b) => a.t1 - b.t1);
  const ent = l.entitled || {}, used = l.summary || {}, full = l.fully_loaded || {};
  const keys = [...new Set(Object.keys(ent).concat(Object.keys(used), subs.filter((x) => !x.exp).map((x) => x.type)))].filter(Boolean).sort();
  const issues = [];
  const types = keys.map((k) => {
    const act = subs.filter((x) => x.type === k && !x.exp), next = act.length ? act[0] : null;
    const o = { key: k, name: names[k] || k, ent: ent[k] || 0, used: used[k] || 0, full: full[k] != null ? full[k] : null, n: act.length, next: next ? next.t1 : 0, days: next ? next.days : null, nextQ: next ? next.q : 0 };
    o.tone = o.used > o.ent ? "c" : o.days != null && o.days <= 30 ? "c" : o.days != null && o.days <= 90 ? "w" : "g";
    if (o.used > o.ent) issues.push({ tone: "c", type: k, k: "over", over: o.used - o.ent, text: k + ": " + o.used + " genutzt, aber nur " + o.ent + " lizenziert" });
    if (o.days != null && o.days <= 90) issues.push({ tone: o.days <= 30 ? "c" : "w", type: k, k: "exp", t1: o.next, text: k + ": " + o.nextQ + " Lizenzen laufen in " + o.days + " Tagen ab" });
    return o;
  });
  issues.sort((a, b) => (a.tone === b.tone ? 0 : a.tone === "c" ? -1 : 1));
  return { types, subs, issues, now, rawDesc };
}
const LIC_DESC = {"SUB-MAN": ["Das Basis-Abo für Mist-Access-Points: Verwaltung aus der Cloud, Konfiguration, Firmware-Updates, Monitoring, Service Levels (SLE) und Ereignisse. Jeder AP braucht eine Lizenz.", "The base subscription for Mist access points: cloud management, configuration, firmware updates, monitoring, service levels (SLE) and events. Every AP needs one license.", "je Access Point", "per access point"], "SUB-VNA": ["Marvis, der KI-Assistent für das WLAN: Marvis Actions (erkannte Probleme mit Ursache), Fragen in Klartext, Ursachenanalyse und Marvis Minis. Setzt Wi-Fi Management and Assurance voraus.", "Marvis, the AI assistant for Wi-Fi: Marvis Actions (detected issues with root cause), natural-language questions, root cause analysis and Marvis Minis. Requires Wi-Fi Management and Assurance.", "je Access Point", "per access point"], "SUB-ENG": ["Standortdienste über virtuelles Bluetooth (vBLE): Indoor-Navigation, standortbezogene Nachrichten in Apps und Standorte von Nutzern über das Mist-SDK.", "Location services via virtual Bluetooth (vBLE): indoor wayfinding, location-based messages in apps and user locations via the Mist SDK.", "je Access Point", "per access point"], "SUB-AST": ["Ortung von Bluetooth-Tags und anderen BLE-Geräten (z. B. Geräte, Paletten, Personen-Badges) auf dem Grundriss.", "Locating Bluetooth tags and other BLE devices (e.g. equipment, pallets, badges) on the floor plan.", "je Access Point", "per access point"], "SUB-EX12": ["Wired Assurance für Juniper-EX-Switches bis 12 Ports: Verwaltung aus der Cloud, Port-Status, Service Levels für das kabelgebundene Netz und Ereignisse.", "Wired Assurance for Juniper EX switches up to 12 ports: cloud management, port status, wired service levels and events.", "je Switch", "per switch"], "SUB-EX24": ["Wired Assurance für Juniper-EX-Switches mit 24 Ports: Verwaltung aus der Cloud, Port-Status, Service Levels für das kabelgebundene Netz und Ereignisse.", "Wired Assurance for Juniper EX switches with 24 ports: cloud management, port status, wired service levels and events.", "je Switch", "per switch"], "SUB-EX48": ["Wired Assurance für Juniper-EX-Switches mit 48 Ports: Verwaltung aus der Cloud, Port-Status, Service Levels für das kabelgebundene Netz und Ereignisse.", "Wired Assurance for Juniper EX switches with 48 ports: cloud management, port status, wired service levels and events.", "je Switch", "per switch"], "SUB-WVNA": ["Marvis für das kabelgebundene Netz: Marvis Actions und Ursachenanalyse auch für Switches. Setzt Wired Assurance voraus.", "Marvis for the wired network: Marvis Actions and root cause analysis for switches too. Requires Wired Assurance.", "je Switch", "per switch"], "SUB-SRX": ["WAN Assurance für Gateways (SRX/SSR): Verwaltung aus der Cloud, WAN-Service-Levels, Anwendungs- und Verbindungsqualität.", "WAN Assurance for gateways (SRX/SSR): cloud management, WAN service levels, application and link quality.", "je Gateway", "per gateway"], "SUB-PMA": ["Premium Analytics: erweiterte Auswertungen und Berichte über längere Zeiträume, auch über mehrere Standorte hinweg.", "Premium Analytics: extended analytics and reports over longer periods, also across sites.", "je Gerät", "per device"]};
async function viewLicType(tok, key) {
  const L = await loadLic(tok);
  const t = L.types.find((x) => x.key === key) || { key, name: LIC_NAMES[key] || key, ent: 0, used: 0, full: null, n: 0, days: null, tone: "n" };
  const ds = LIC_DESC[key], en = LANG === "en";
  return { t, kn: licKn(knownAll(), L.issues.filter((i) => i.type === key)), subs: L.subs.filter((x) => x.type === key).sort((a, b) => (a.exp - b.exp) || (a.exp ? b.t1 - a.t1 : a.t1 - b.t1)), issues: L.issues.filter((i) => i.type === key), now: L.now,
    desc: ds ? ds[en ? 1 : 0] : "", unit: ds ? ds[en ? 3 : 2] : "", raw: (L.rawDesc || {})[key] || "" };
}
async function viewSubs(tok) { return await loadLic(tok, true); }

async function viewClients(tok) {
  await loadConsts(tok);
  const [c, d, ev] = await Promise.all([mist(tok, `${site()}/stats/clients?limit=1000`), mist(tok, `${site()}/stats/devices?type=all&limit=1000`).catch(() => null),
    mist(tok, `${site()}/clients/events/search?duration=1d&limit=1000`).catch(() => null)]);
  if (d) cache.devs = d;
  cache.clients = Array.isArray(c) ? c : [];
  return { list: cache.clients.map(cliN), fails: ev ? rows(ev).map((x) => cliEvN(x)).filter((e) => e.tone === "bad") : null };
}
async function viewClient(tok, mac, span) {
  await loadConsts(tok);
  const m = rawMac(mac);
  // Mist dokumentiert insights/client/{mac}, viele Tenants antworten aber nur unter …/{mac}/stats (wie bei AP und Site) – beide Wege probieren
  const histP = insight(tok, `client/${m}/stats`, "bytes", span).catch((e) => (/\b404\b/.test(e.message) ? insight(tok, `client/${m}`, "bytes", span) : Promise.reject(e)))
    .then((r) => toMbps(r.bytes, r._step)).catch((e) => ({ _err: e.message }));
  // Signalverlauf aus Mist Insights (Metrik rssi, am Tenant unbestätigt) – sonst RSSI aus den Ereignissen
  const rssiP = insight(tok, `client/${m}/stats`, "rssi", span).catch((e) => (/\b404\b/.test(e.message) ? insight(tok, `client/${m}`, "rssi", span) : Promise.reject(e)))
    .then((r) => { const l = (r.rssi || []).filter((q) => q[1] != null && q[1] < 0 && q[1] > -120); return l.length >= 2 ? l : null; }).catch(() => null);
  const appsP = loadAppCat(tok).then(() => appsCount(tok, "app", "&device_mac=" + m, appRange(span))).then(appRows).catch(() => null);
  const topoP = topoGet(tok).catch(() => null);
  const [st, ev, ...sl] = await Promise.all([
    mist(tok, `${site()}/stats/clients/${m}`).catch(() => null),
    mist(tok, `${site()}/clients/${m}/events?duration=${spanD(span)}&limit=1000`).catch((e) => ({ _err: e.message })),
    ...CLIENT_SLE.map((k) => sleTrend(tok, "client", m, k, spanH(span))),
  ]);
  const c = st && st.mac ? st : cliByMac(m);
  const n = c ? cliN(c) : { mac: m, name: fmtMac(m) };
  const extra = c ? {
    txRate: c.tx_rate, rxRate: c.rx_rate, tx: c.tx_bytes, rx: c.rx_bytes, idle: c.idle_time, retries: (c.tx_retries || 0) + (c.rx_retries || 0),
    hw: c.hardware || "", fw: c.firmware || "", assoc: c.assoc_time ? c.assoc_time * 1000 : 0, lastSeen: c.last_seen ? c.last_seen * 1000 : 0, now: Date.now(), dual: c.dual_band, psave: c.power_saving,
  } : null;
  const events = ev && ev._err ? null : rows(ev).map((x) => cliEvN(x, m)).sort((a, b) => b.t - a.t);
  return {
    span, c: n, connected: !!(st && st.mac) || !!cliByMac(m), extra, events, evErr: ev && ev._err, apps: await appsP, rate: await histP.then((x) => (x && x._err ? null : x)), rateErr: await histP.then((x) => (x && x._err) || null), rssiHist: await rssiP, path: await topoP.then((t) => { const ci = st && st.mac ? st : cliByMac(m), ap = ci && devByMac(ci.ap_mac); return t && ap ? topoPath(t, ap.id) : null; }),
    sle: CLIENT_SLE.map((k, i) => (sl[i] ? { key: k, label: SLE_META[k][0], ...sl[i] } : null)).filter(Boolean),
  };
}
async function viewDevices(tok) {
  const d = await mist(tok, `${site()}/stats/devices?type=all&limit=1000`);
  cache.devs = Array.isArray(d) ? d : [];
  const all = knownAll(); return { list: cache.devs.map((d) => { const n = devN(d); n.kn = devKn(all, n, d.type === "switch" ? poeQ(poeOf(d)) : 0, d); return n; }) };
}
// ---------- Switch-Bereich: PoE-Budget und Port-Fehler aller Switches der Site ----------
// PoE-Budget je Switch aus stats/devices → module_stat[].poe (max_power / power_draw in Watt).
function poeOf(d) {
  const ms = (d && d.module_stat) || [];
  let max = 0, draw = 0, has = false;
  ms.forEach((m) => { if (m && m.poe && m.poe.max_power != null) { has = true; max += +m.poe.max_power || 0; draw += +m.poe.power_draw || 0; } });
  return has ? { max: Math.round(max * 10) / 10, draw: Math.round(draw * 10) / 10 } : null;
}
function poeSum(devs) {
  const l = (devs || []).filter((d) => d.type === "switch" && d.status === "connected").map(poeOf).filter(Boolean);
  if (!l.length) return null;
  const max = l.reduce((s, x) => s + x.max, 0), draw = l.reduce((s, x) => s + x.draw, 0);
  return { max: Math.round(max), draw: Math.round(draw), pct: max ? Math.round((draw / max) * 100) : null };
}
async function viewSwitches(tok) {
  const [devs, ports, flaps] = await Promise.all([
    mist(tok, `${site()}/stats/devices?type=switch&limit=1000`),
    mist(tok, `${site()}/stats/ports/search?device_type=switch&limit=1000`).catch(() => null),
    mist(tok, `${site()}/devices/events/search?type=SW_PORT_DOWN&duration=1d&limit=1000`).catch(() => null),
  ]);
  const sl = (Array.isArray(devs) ? devs : []).filter((d) => d.type === "switch");
  sl.forEach((d) => { if (!cache.devs.find((x) => x.id === d.id)) cache.devs.push(d); });
  const byMac = {}; sl.forEach((d) => { byMac[rawMac(d.mac)] = d; });
  const flapN = {}, flapT = {}; rows(flaps).forEach((e) => { const k = rawMac(e.mac) + "|" + (e.port_id || ""); flapN[k] = (flapN[k] || 0) + 1; flapT[k] = Math.max(flapT[k] || 0, (e.timestamp || 0) * 1000); });
  const pr = rows(ports).filter((p) => byMac[rawMac(p.mac)]).map((p) => {
    const d = byMac[rawMac(p.mac)], m = rawMac(p.mac);
    return {
      sw: d.name || fmtMac(d.mac), swId: d.id, id: p.port_id || "", up: !!p.up, disabled: !!p.disabled, uplink: !!p.uplink, speed: p.speed || null, duplex: p.full_duplex,
      poe: p.poe_on ? (p.power_draw != null ? Math.round(p.power_draw * 10) / 10 : 0) : null, poeOff: !!p.poe_disabled, usage: p.port_usage || "",
      nb: p.neighbor_system_name || "", nbPort: p.neighbor_port_desc || "", rxErr: p.rx_errors || 0, txErr: p.tx_errors || 0, flaps: flapN[m + "|" + p.port_id] || 0, flapT: flapT[m + "|" + p.port_id] || 0,
      flapped: p.last_flapped ? p.last_flapped * 1000 : 0,
    };
  });
  const list = sl.map((d) => {
    const n = devN(d), mine = pr.filter((p) => p.swId === d.id), poe = poeOf(d);
    const portDraw = mine.reduce((s, p) => s + (p.poe || 0), 0);
    return {
      id: d.id, name: n.name, model: n.model, on: n.on, ip: n.ip, ver: n.ver, seen: n.seen, up: n.up,
      poe: poe || (portDraw ? { max: null, draw: Math.round(portDraw * 10) / 10 } : null), poePorts: mine.filter((p) => p.poe != null && p.poe > 0).length,
      ports: mine.length, portsUp: mine.filter((p) => p.up).length, errPorts: mine.filter((p) => p.rxErr + p.txErr > 0).length,
      flaps: mine.reduce((s, p) => s + p.flaps, 0), hd: mine.filter((p) => p.up && p.duplex === false).length,
    };
  }).sort((a, b) => (a.on - b.on) || a.name.localeCompare(b.name));
  { const all = knownAll(); list.forEach((x) => (x.kn = devKn(all, x, x.on ? poeQ(x.poe) : 0, sl.find((d) => d.id === x.id)))); pr.forEach((p) => (p.kn = portKn(all, p, p.flaps))); }
  return { list, ports: pr, portErr: !ports, flapErr: !flaps, truncated: rows(ports).length >= 1000 };
}
async function viewDevice(tok, id, span) {
  await loadConsts(tok);
  const d = await mist(tok, `${site()}/stats/devices/${id}`);
  const n = devN(d);
  const base = {
    d: n, cpu: d.cpu_util != null ? Math.round(d.cpu_util) : null, mem: d.mem_used_kb && d.mem_total_kb ? Math.round((d.mem_used_kb / d.mem_total_kb) * 100) : null,
    extIp: d.ext_ip || "", power: d.power_src || "", rx: d.rx_bps, tx: d.tx_bps, hw: d.hw_rev || "",
    kn: devKn(knownAll(), n, d.type === "switch" ? poeQ(poeOf(d)) : 0, d),
  };
  const minis = mist(tok, `${site()}/synthetic_test/search?mac=${n.mac}&duration=7d&limit=200`).then((r) => rows(r).map(miniN).sort((a, b) => b.t - a.t)).catch(() => null);
  base.minis = minis;
  base.span = span;
  const devEv = mist(tok, `${site()}/devices/events/search?mac=${n.mac}&duration=${spanD(span)}&limit=500`).then((r) => rows(r).map(devEvN).sort((a, b) => b.t - a.t)).catch(() => null);
  const fin = async (o) => Object.assign(base, o, { events: await devEv, minis: await minis });
  if (d.type === "ap") return fin(await apDetail(tok, d, n, span));
  if (d.type === "switch" || d.type === "gateway") return fin(await switchDetail(tok, d, n));
  return fin({});
}
async function apDetail(tok, d, n, span) {
  const rs = d.radio_stat || {};
  const bands = [["band_24", "24"], ["band_5", "5"], ["band_6", "6"]].filter(([k]) => rs[k]);
  const histP = insight(tok, `ap/${d.id}/stats`, "num_clients,bytes", span).catch(() => null);
  // CPU-Last als Zeitreihe ist in der Mist-API nicht für jeden Tenant dokumentiert – nur anzeigen, wenn Werte kommen
  const cpuP = insight(tok, `ap/${d.id}/stats`, "cpu_util", span).then((r) => (r.cpu_util && r.cpu_util.some((x) => x[1] != null) ? r.cpu_util : null)).catch(() => null);
  const rrmP = rrmEvents(tok, span, n.mac).catch(() => null);
  const [clients, wlans, rogues, ...rest] = await Promise.all([
    mist(tok, `${site()}/stats/clients?limit=1000`).catch(() => cache.clients),
    wlanCfg(tok).catch(() => null),
    mist(tok, `${site()}/insights/rogues?type=others&duration=${spanD(span)}&limit=1000`).catch(() => null),
    ...bands.map(([, b]) => mist(tok, `${site()}/rrm/neighbors/band/${b}?limit=1000`).catch(() => null)),
    ...AP_SLE.map((k) => sleTrend(tok, "ap", d.id, k, spanH(span))),
  ]);
  const hist = await histP, cpu = await cpuP, rrm = await rrmP;
  if (Array.isArray(clients)) cache.clients = clients;
  const neighResp = rest.slice(0, bands.length), sl = rest.slice(bands.length);
  const mine = cache.clients.filter((c) => rawMac(c.ap_mac) === n.mac).map(cliN);
  const radios = bands.map(([k, b], i) => {
    const r = rs[k] || {};
    const nb = rows(neighResp[i]).find((x) => rawMac(x.mac) === n.mac);
    return {
      band: b, off: !!r.disabled, ch: r.channel, width: r.bandwidth, power: r.power, noise: r.noise_floor, clients: r.num_clients || 0, wlans: r.num_wlans,
      util: { all: r.util_all, tx: r.util_tx, rxIn: r.util_rx_in_bss, rxOther: r.util_rx_other_bss, nonWifi: r.util_non_wifi, unknown: (r.util_unknown_wifi || 0) + (r.util_undecodable_wifi || 0) },
      cliHere: mine.filter((c) => c.band === b).length,
      neighbors: nb ? (nb.neighbors || []).map((x) => { const a = devByMac(x.mac); return { name: a ? a.name || fmtMac(a.mac) : fmtMac(x.mac), id: a ? a.id : null, rssi: x.rssi }; }).sort((a, b) => b.rssi - a.rssi) : null,
    };
  });
  // SSIDs, die dieser AP ausstrahlt (gleiche Zuordnung wie in der Tabelle „SSIDs je Access Point“)
  const ssidCli = {}; mine.forEach((c) => { ssidCli[c.ssid] = (ssidCli[c.ssid] || 0) + 1; });
  let ssids = null;
  if (wlans) {
    ssids = wlans.wl.map((w) => [w, wlanAt(wlans, w, d)]).filter((x) => x[1]).map(([w, st]) => ({
      ssid: w.ssid, bands: wlBands(w),
      auth: (w.auth && w.auth.type) || "", vlan: w.vlan_enabled ? w.vlan_id || w.vlan_ids || "" : "", hidden: !!w.hide_ssid, maybe: st < 0,
      clients: ssidCli[w.ssid] || 0,
    })).sort((a, b) => b.clients - a.clients || a.ssid.localeCompare(b.ssid));
    Object.keys(ssidCli).forEach((s) => { if (!ssids.find((x) => x.ssid === s)) ssids.push({ ssid: s, bands: [], auth: "", vlan: "", clients: ssidCli[s] }); });
  }
  const foreign = setVendors(rows(rogues).filter((r) => rawMac(r.ap_mac) === n.mac).map((r) => ({ ssid: r.ssid || "(versteckt)", bssid: fmtMac(r.bssid), ch: r.channel, band: chBand(r.channel), rssi: r.avg_rssi != null ? Math.round(r.avg_rssi) : null, aps: r.num_aps }))
    .sort((a, b) => (b.rssi || -200) - (a.rssi || -200)));
  const l = d.lldp_stat || (d.lldp_stats && Object.values(d.lldp_stats)[0]) || {};
  const eth = (d.port_stat && (d.port_stat.eth0 || Object.values(d.port_stat)[0])) || {};
  return {
    radios, ssids, clients: mine, foreign, rogueErr: !rogues, hist: hist ? { cli: hist.num_clients, rate: toMbps(hist.bytes, hist._step) } : null, cpuHist: cpu, rrm,
    uplink: { sw: l.system_name || "", port: l.port_id || l.port_desc || "", swId: (cache.devs.find((x) => x.name && x.name === l.system_name) || {}).id || null, speed: eth.speed || null, duplex: eth.full_duplex, up: eth.up, poe: l.power_draw ? Math.round(l.power_draw / 100) / 10 : null },
    sle: AP_SLE.map((k, i) => (sl[i] ? { key: k, label: SLE_META[k][0], ...sl[i] } : null)).filter(Boolean),
  };
}
async function switchDetail(tok, d, n) {
  const [ports, cfg, wc] = await Promise.all([
    mist(tok, `${site()}/stats/ports/search?mac=${n.mac}&limit=1000`).catch(() => null),
    mist(tok, `${site()}/devices/${d.id}`).catch(() => null),
    mist(tok, `${site()}/wired_clients/search?device_mac=${n.mac}&limit=1000&duration=1h`).catch(() => null),
  ]);
  const wcByPort = {}; rows(wc).forEach((c) => { [].concat(c.port_id || []).forEach((p) => { wcByPort[p] = (wcByPort[p] || 0) + 1; }); });
  // Port-Konfiguration: Bereiche wie "ge-0/0/0-11" auf einzelne Ports auflösen
  const pc = (cfg && cfg.port_config) || {};
  const cfgFor = {};
  Object.entries(pc).forEach(([k, v]) => k.split(",").forEach((part) => {
    const m = part.trim().match(/^(.*\/)(\d+)-(\d+)$/);
    if (m) for (let i = +m[2]; i <= +m[3]; i++) cfgFor[m[1] + i] = v; else cfgFor[part.trim()] = v;
  }));
  const pl = rows(ports).map((p) => {
    const c = cfgFor[p.port_id] || null;
    return {
      id: p.port_id, up: !!p.up, disabled: !!p.disabled, speed: p.speed || null, duplex: p.full_duplex, uplink: !!p.uplink,
      usage: (c && c.usage) || p.port_usage || "", desc: (c && c.description) || "", cfgSrc: c ? "Gerät" : p.port_usage ? "Profil" : "",
      poe: p.poe_on ? (p.power_draw != null ? Math.round(p.power_draw * 10) / 10 : 0) : null, poeMode: p.poe_mode || "",
      stp: [p.stp_state, p.stp_role].filter(Boolean).join(" / "), auth: p.auth_state || "",
      nbName: p.neighbor_system_name || "", nbPort: p.neighbor_port_desc || "", nbMac: p.neighbor_mac ? fmtMac(p.neighbor_mac) : "",
      nbId: p.neighbor_system_name ? (cache.devs.find((x) => x.name === p.neighbor_system_name) || {}).id || null : null,
      macs: p.mac_count != null ? p.mac_count : null, wired: wcByPort[p.port_id] || 0,
      rxErr: p.rx_errors || 0, txErr: p.tx_errors || 0, rxBps: p.rx_bps, txBps: p.tx_bps, flapped: p.last_flapped ? p.last_flapped * 1000 : 0,
      xcvr: p.xcvr_model || p.xcvr_part_number || "",
    };
  }).sort((a, b) => portSort(a.id) - portSort(b.id) || a.id.localeCompare(b.id));
  { const all = knownAll(); pl.forEach((p) => (p.kn = portKn(all, Object.assign({ swId: d.id }, p), 0))); }
  return { ports: pl, portErr: !ports, poeTotal: pl.reduce((s, p) => s + (p.poe || 0), 0) };
}
function portSort(id) { const m = String(id).match(/(\d+)\/(\d+)\/(\d+)/); const pre = /^(ge|mge|xe|et)/.exec(id); return m ? (+m[1]) * 1e6 + (+m[2]) * 1e3 + (+m[3]) + (pre && pre[1] !== "ge" && pre[1] !== "mge" ? 5e5 : 0) : 9e9; }

// Port-Verlauf: insights/switch/{mac}/{metric}?port_id=… (Fehler-Metriken sind nicht dokumentiert – nur anzeigen, wenn Werte kommen)
async function viewPort(tok, id, span) {
  const i = String(id).indexOf("|"), devId = String(id).slice(0, i), port = String(id).slice(i + 1);
  const d = cache.devs.find((x) => x.id === devId) || (await mist(tok, `${site()}/stats/devices/${devId}`));
  const mac = rawMac(d.mac), q = "&port_id=" + encodeURIComponent(port);
  const one = (m) => insight(tok, `switch/${mac}/${m}`, m, span, q).then((r) => (r[m] && r[m].some((x) => x[1] != null) ? { pts: r[m], step: r._step } : null)).catch(() => null);
  const [rx, tx, rxe, txe, ps, ev] = await Promise.all([one("rx_bytes"), one("tx_bytes"), one("rx_errors"), one("tx_errors"),
    mist(tok, `${site()}/stats/ports/search?mac=${mac}&port_id=${encodeURIComponent(port)}&limit=10`).catch(() => null),
    mist(tok, `${site()}/devices/events/search?mac=${mac}&duration=${spanD(span)}&limit=1000`).catch(() => null)]);
  const p = rows(ps).find((x) => x.port_id === port), fl = rows(ev).filter((e) => e.port_id === port && /PORT_DOWN|LINK_DOWN/i.test(e.type || "") && (e.timestamp || 0) * 1000 > Date.now() - 864e5).length;
  return {
    span, port, kn: portKn(knownAll(), { swId: devId, id: port, up: !!(p && p.up), duplex: p ? p.full_duplex : null, rxErr: (p && p.rx_errors) || 0, txErr: (p && p.tx_errors) || 0 }, fl), dev: { id: devId, name: d.name || fmtMac(d.mac) },
    cur: p ? { up: !!p.up, disabled: !!p.disabled, speed: p.speed || null, usage: p.port_usage || "", nb: p.neighbor_system_name || "", rxErr: p.rx_errors || 0, txErr: p.tx_errors || 0, flapped: p.last_flapped ? p.last_flapped * 1000 : 0 } : null,
    rx: rx ? toMbps(rx.pts, rx.step) : null, tx: tx ? toMbps(tx.pts, tx.step) : null, rxe: rxe ? rxe.pts : null, txe: txe ? txe.pts : null,
    events: ev ? rows(ev).map(devEvN).filter((e) => e.port === port).sort((a, b) => b.t - a.t) : null,
  };
}
// Alle Sites der Organisation: org-weite Abfragen (4 Aufrufe, unabhängig von der Anzahl der Sites)
async function viewSites(tok) {
  const O = `/api/v1/orgs/${CONFIG.ORG_ID}`, e = now();
  const [st, sle, aps, al] = await Promise.all([
    mist(tok, `${O}/stats/sites?limit=1000`),
    mist(tok, `${O}/insights/sites-sle?sle=wifi&start=${e - 86400}&end=${e}&limit=1000`).catch(() => null),
    mist(tok, `${O}/stats/devices?type=ap&limit=1000`).catch(() => null),
    mist(tok, `${O}/alarms/search?duration=1d&limit=1000`).catch(() => null),
  ]);
  const util = {};
  rows(aps).forEach((a) => { const sid = a.site_id; if (!sid) return; radioRows([a]).filter((r) => !r.off && r.util.all != null).forEach((r) => { const u = (util[sid] = util[sid] || { sum: 0, n: 0, max: 0 }); u.sum += r.util.all; u.n++; u.max = Math.max(u.max, r.util.all); }); });
  const alm = {};
  rows(al).filter((a) => !a.acked && a.site_id).forEach((a) => { const x = (alm[a.site_id] = alm[a.site_id] || { n: 0, crit: 0 }); x.n++; if (a.severity === "critical") x.crit++; });
  const sl = {}; rows(sle).forEach((r) => { if (r.site_id) sl[r.site_id] = r; });
  const sites = rows(st).map((x) => {
    if (ANON && x.name) aPseudo("site", x.name);
    const r = sl[x.id], m = r ? SLE_ORDER.filter((k) => typeof r[k] === "number").map((k) => ({ key: k, label: SLE_META[k][0], value: r[k] > 1 ? r[k] / 100 : r[k] })) : [];
    const worst = m.length ? m.reduce((a, b) => (b.value < a.value ? b : a)) : null, u = util[x.id], a = alm[x.id] || { n: 0, crit: 0 };
    const succ = m.find((k) => k.key === "successful-connect");
    return {
      id: x.id, name: x.name || x.id, note: [x.address, x.country_code && !x.address ? x.country_code : ""].filter(Boolean).join(""),
      ap: x.num_ap || 0, apOn: x.num_ap_connected || 0, sw: x.num_switch || 0, swOn: x.num_switch_connected || 0, gw: x.num_gateway || 0, gwOn: x.num_gateway_connected || 0,
      clients: x.num_clients != null ? x.num_clients : r && r.num_clients != null ? r.num_clients : null,
      sle: m.length ? m.reduce((s2, k) => s2 + k.value, 0) / m.length : null, worst, succ: succ ? succ.value : null,
      util: u ? { avg: Math.round(u.sum / u.n), max: Math.round(u.max) } : null, alarms: a.n, crit: a.crit,
    };
  });
  return { cur: CONFIG.SITE_ID, sites, sleErr: !sle, utilErr: !aps, alErr: !al };
}
async function viewSle(tok) {
  const r = await Promise.all(SLE_ORDER.map(async (k) => ({ key: k, s: await sleTrend(tok, "site", CONFIG.SITE_ID, k) })));
  const all = knownAll(); return { list: r.filter((x) => x.s).map((x) => ({ key: x.key, label: SLE_META[x.key][0], desc: SLE_META[x.key][1], ...x.s, kn: sleKn(all, x.key, x.s.value) })) };
}
async function viewSleMetric(tok, key) {
  const e = now(), s = e - 86400, S = CONFIG.SITE_ID;
  const [t, users] = await Promise.all([
    sleTrend(tok, "site", S, key),
    mist(tok, `${site()}/sle/site/${S}/metric/${key}/impacted-users?start=${s}&end=${e}`).catch(() => null),
  ]);
  const ul = rows(users && users.users ? users.users : users).map((u) => ({
    mac: rawMac(u.mac), name: u.name && !/^[0-9a-f]{12}$/i.test(u.name) ? u.name : cliByMac(u.mac) ? cliName(cliByMac(u.mac)) : fmtMac(u.mac), os: [u.device_type, u.device_os].filter(Boolean).join(" · "), ap: u.ap_name || apName(u.ap_mac), ssid: u.ssid || "",
    share: u.total ? u.degraded / u.total : null,
  })).sort((a, b) => (b.share || 0) - (a.share || 0));
  return { key, kn: t ? sleKn(knownAll(), key, t.value) : [], label: SLE_META[key] ? SLE_META[key][0] : key, desc: SLE_META[key] ? SLE_META[key][1] : "", s: t, users: ul, usersErr: !users };
}
async function viewAlarms(tok) {
  const r = await mist(tok, `${site()}/alarms/search?duration=7d&limit=500`);
  const all = knownAll(), l = alKeep(alarmsN(r)); return { list: l.map((a) => Object.assign({}, a, { kn: alKn(all, a) })) };
}
async function viewEvents(tok) {
  await loadConsts(tok);
  const [c, d, now] = await Promise.all([
    mist(tok, `${site()}/clients/events/search?duration=1d&limit=1000`).catch(() => null),
    mist(tok, `${site()}/devices/events/search?duration=1d&limit=500`).catch(() => null),
    mist(tok, `${site()}/stats/clients?limit=1000`).catch(() => null),   // wer ist jetzt verbunden?
  ]);
  if (Array.isArray(now)) cache.clients = now;
  return {
    connected: Array.isArray(now) ? now.map((x) => rawMac(x.mac)) : null,
    cli: c ? rows(c).map((x) => cliEvN(x)).sort((a, b) => b.t - a.t) : null, cliTotal: c && c.total,
    dev: d ? rows(d).map(devEvN).sort((a, b) => b.t - a.t) : null, devTotal: d && d.total,
  };
}
// Ereignis-Zeitleiste: alle Quellen im gewählten Zeitraum
async function viewTimeline(tok, span) {
  await loadConsts(tok);
  const D = spanD(span);
  const [c, d, al, rrm] = await Promise.all([
    mist(tok, `${site()}/clients/events/search?duration=${D}&limit=1000`).catch(() => null),
    mist(tok, `${site()}/devices/events/search?duration=${D}&limit=1000`).catch(() => null),
    mist(tok, `${site()}/alarms/search?duration=${D}&limit=500`).catch(() => null),
    rrmEvents(tok, span).catch(() => null),
  ]);
  return {
    span, cli: c ? rows(c).map((x) => cliEvN(x)) : null, cliTotal: c && c.total, dev: d ? rows(d).map(devEvN) : null, devTotal: d && d.total, alarms: al ? alarmsN(al) : null,
    rrm: rrm || (d ? rrmFromDev(rows(d)) : null), rrmDev: !rrm && !!d, rrmErr: rrm ? "" : rrmErr,
    aps: cache.devs.filter((x) => x.type === "ap").map((x) => ({ id: x.id, name: x.name || fmtMac(x.mac) })).sort((a, b) => a.name.localeCompare(b.name)),
  };
}
async function viewMinis(tok) {
  const [r, set] = await Promise.all([
    mist(tok, `${site()}/synthetic_test/search?duration=7d&limit=1000`),
    mist(tok, `${site()}/setting`).catch(() => null),
  ]);
  const st = (set && set.synthetic_test) || null;
  let cfg = null;
  if (st) {
    const nets = [].concat(st.lan_networks || []).map((x) => ({ what: [].concat(x.networks || []).join(", "), probes: [].concat(x.probes || []).join(", ") }));
    const vl = [].concat(st.vlans || []).map((x) => ({ what: "VLAN " + [].concat(x.vlan_ids || []).join(", "), probes: [].concat(x.probes || [], x.custom_test_urls || []).join(", "), off: !!x.disabled }));
    cfg = { on: !st.disabled, aggr: st.aggressiveness || "", nets: nets.concat(vl), wan: st.wan_speedtest ? (st.wan_speedtest.disabled ? "aus" : "täglich " + (st.wan_speedtest.time_of_day || "any").replace("any", "beliebige Uhrzeit")) : "" };
  }
  const l = rows(r).map(miniN).sort((a, b) => b.t - a.t), f = l.filter((m) => m.failed && m.t > Date.now() - 864e5);
  return { list: l, cfg, kn: f.length ? [kExp("Marvis-Minis-Tests fehlgeschlagen", knownOf(knownAll(), "minis", Object.fromEntries(f.map((m) => [m.type + "|" + (m.devId || m.dev), 1]))))].filter(Boolean) : [] };
}
// ---------- Zeitreihen (Mist Insights) ----------
// Liefert Punkte [t(ms), wert] je Kennzahl. 24 h in 10-Minuten-Schritten, 7 Tage stündlich.
async function insight(tok, path, metrics, span, extra) {
  const e = now(), days = span === "7d" ? 7 : 1, iv = days > 1 ? 3600 : 600;
  // Mist ist bei den Parametern je Endpunkt unterschiedlich streng – mehrere Varianten probieren
  const q0 = [/^switch\//.test(path) ? "" : "metrics=" + metrics, (extra || "").replace(/^&/, "")].filter(Boolean).join("&");
  const base = `${site()}/insights/${path}?${q0}`;
  const tries = [`${base}&start=${e - days * 86400}&end=${e}&interval=${iv === 3600 ? "1h" : "10m"}`, `${base}&duration=${days}d&interval=${iv === 3600 ? "1h" : "10m"}`, `${base}&start=${e - days * 86400}&end=${e}`, `${base}&duration=${days}d`];
  let r = null, lastErr = null;
  for (const u of tries) { try { r = await mist(tok, u); if (r) break; } catch (er) { lastErr = er; if (/\b(401|403)\b/.test(er.message)) break; } }
  if (!r) throw lastErr || new Error("keine Daten");
  if (CONFIG.DEBUG) console.log(`insights ${path}: ` + JSON.stringify(r).slice(0, 400));
  const ms = metrics.split(","), step = (r && r.interval ? r.interval : iv) * 1000;
  let t0 = (r && r.start ? r.start : e - days * 86400) * 1000;
  const times = Array.isArray(r && r.rt) ? r.rt.map((x) => (typeof x === "number" ? x * 1000 : Date.parse(String(x).replace(" ", "T")))) : null;
  const out = {};
  ms.forEach((m) => {
    let a = r ? r[m] : null;
    let ts = null;
    if (!Array.isArray(a) && r && Array.isArray(r.results)) {
      const o0 = r.results[0];
      if (r.results.length === 1 && o0 && Array.isArray(o0[m])) { a = o0[m]; if (Array.isArray(o0.rt)) ts = o0.rt; }   // {results:[{bytes:[…], rt:[…]}]}
      else if (o0 && typeof o0 === "object") { a = r.results.map((x) => (x ? x[m] : null)); ts = r.results.map((x) => (x && (x.timestamp || x.rt || x.time)) || null); }
      else if (ms.length === 1) a = r.results;
    }
    const tt = ts ? ts.map((x) => (x == null ? NaN : typeof x === "number" ? (x < 1e12 ? x * 1000 : x) : Date.parse(String(x).replace(" ", "T")))) : times;
    out[m] = Array.isArray(a) ? a.map((v, i) => [tt && !isNaN(tt[i]) ? tt[i] : t0 + i * step, v == null || isNaN(Number(v)) ? null : Number(v)]) : null;
  });
  out._step = step;
  return out;
}
const toMbps = (pts, step) => (pts ? pts.map(([t, v]) => [t, v == null ? null : Math.round(((v * 8) / (step / 1000) / 1e6) * 1e5) / 1e5]) : null);
async function viewHistory(tok, span) {
  const S = CONFIG.SITE_ID, p = `site/${S}/stats`;
  const [a, b, ce] = await Promise.all([
    insight(tok, p, "num_clients,bytes", span).catch((e) => ({ _err: e.message })),
    insight(tok, p, "num_clients", span, "&wired=true").catch(() => null),
    loadConsts(tok).then(() => mist(tok, `${site()}/clients/events/search?duration=${span === "7d" ? "7d" : "1d"}&limit=1000`)).catch(() => null),
  ]);
  const local = (() => { try { return fm.fileExists(histPath()) ? JSON.parse(fm.readString(histPath())) : []; } catch (e) { return []; } })();
  return {
    span, err: a._err || null, wifi: a._err ? null : a.num_clients, wired: b ? b.num_clients : null, rate: a._err ? null : toMbps(a.bytes, a._step),
    bytes: a._err || !a.bytes ? null : a.bytes.reduce((s, x) => s + (x[1] || 0), 0), local: local.map((x) => [x.t, x.w, x.l]),
    fails: ce ? rows(ce).map((x) => cliEvN(x)).filter((x) => x.tone === "bad") : null,
  };
}

// ---------- Funkumgebung der Site ----------
// Band aus der Kanalnummer: 1–14 = 2,4 GHz, ungerade über 14 = 6 GHz, sonst 5 GHz
// Mist liefert bei fremden WLANs kein Band. 149–177 sind gültige 5-GHz-Kanäle (auch in 6 GHz möglich) und zählen hier als 5 GHz.
function chBand(ch) { const c = parseInt(ch, 10); if (!c) return ""; if (c <= 14) return "24"; if (c >= 149 && c <= 177 && c % 4 === 1) return "5"; return c % 2 ? "6" : "5"; }
// Geschätztes Gerät hinter einer BSSID: Funkmodule senden mehrere SSIDs mit fast gleicher MAC
// (erstes Byte oft lokal verwaltet, letztes Halbbyte zählt hoch) – Schlüssel aus Byte 2–5 + erstem Halbbyte von Byte 6
// Hersteller aus dem OUI (erste 3 Bytes) einer BSSID. Auszug der IEEE-Liste (über npm „oui-data“, BSD-2-Clause), nur gängige WLAN-/Netzwerk-Hersteller.
// Lokal verwaltete MACs (Bit 0x02 im ersten Byte) haben keinen Hersteller → aus einer global vergebenen BSSID desselben Geräts übernehmen, sonst „unbekannt“.
const OUI_DATA = "Cisco Meraki:ABgKAIQeCGoLCHEcCPGzDHvIDI3bDJqsFJ9DGOTzHOWHLD8LMDtJNFb+OIR5QCeoSHDUTMihXAYQXFebZP8GaDoeaEmSbH23bH8MbMOybN6pbO+9eA+BiBVEjIiBmBiInOMwoE6NoFkRqEadrBfIrGnPrL33rMPlrNMdtN+RuAdWuKthuLTJvDNAvLHTvNsJxBSixIujxNZmyGNAzAPZzG4qzJw+2FOt3Lv64FU94Mu84NO05FWo+J4o/JQu|Cisco:AAAMAAFCAAFDAAFjAAFkAAGWAAGXAAHHAAHJAAIWAAIXAAI9AAJKAAJLAAJ9AAJ+AAK5AAK6AAL8AAL9AAMxAAMyAANrAANsAAOfAAOgAAPjAAPkAAP9AAP+AAQnAAQoAARNAAROAARtAARuAASaAASbAATAAATBAATdAATeAAUAAAUBAAUxAAUyAAVeAAVfAAVzAAV0AAWaAAWbAAXcAAXdAAYoAAYqAAZSAAZTAAZ8AAbBAAbWAAbXAAb2AAcNAAcOAAdPAAdQAAd9AAeEAAeFAAezAAe0AAfrAAfsAAggAAghAAgvAAgwAAgxAAgyAAh8AAh9AAijAAikAAjCAAjiAAjjAAkRAAkSAAlDAAlEAAl7AAl8AAm2AAm3AAnoAAnpAApBAApCAAqKAAqLAAq3AAq4AArzAAr0AAtFAAtGAAtfAAtgAAuFAAu+AAu/AAv8AAv9AAwwAAwxAAxBAAyFAAyGAAzOAAzPAA0oAA0pAA1lAA1mAA28AA29AA3sAA3tAA4IAA44AA45AA6DAA6EAA7WAA7XAA8jAA8kAA80AA81AA9mAA+PAA+QAA/3AA/4ABAHABALABANABARABAUABAfABApABAvABBUABB5ABB7ABCmABD2ABD/ABEgABEhABFcABFdABGSABGTABG7ABG8ABIAABIBABIXABJDABJEABJ/ABKAABLZABLaABMQABMZABMaABNfABNgABN/ABOAABPDABPEABQbABQcABRpABRqABSoABSpABS/ABTxABTyABUrABUsABViABVjABXGABXHABX5ABX6ABZGABZHABacABadABa2ABbHABbIABcOABcPABc7ABdZABdaABeUABeVABffABfgABgYABgZABg5ABhoABhzABh0ABi5ABi6ABj4ABkGABkHABkvABkwABlHABlVABlWABmpABmqABnnABnoABovABowABpsABptABpwABqhABqiABriABrjABsMABsNABsqABsrABtTABtUABtnABuPABuQABvUABvVABvXABwOABwPABwQABxXABxYABywAByxABz2ABz5AB1FAB1GAB1wAB1xAB1+AB2hAB2iAB3lAB3mAB4TAB4UAB5JAB5KAB5rAB55AB56AB69AB6+AB7lAB72AB73AB8mAB8nAB9sAB9tAB+dAB+eAB/JAB/KACEbACEcACEpACFVACFWACGgACGhACG+ACHXACHYACIMACINACI6ACJVACJWACJrACKQACKRACK9ACK+ACLOACMEACMFACMzACM0ACNdACNeACNpACOrACOsACO+ACPqACPrACQTACQUACRQACRRACSXACSYACTDACTEACT3ACT5ACUuACVFACVGACWDACWEACWcACW0ACW1ACYKACYLACZRACZSACaYACaZACbKACbLACcMACcNACeQACfjACnCACoQACpqACzIAC9cADAZADAkADBAADBxADB4ADB7ADCAADCFADCUADCWADCjADC2ADDyADIXADUaADjfADp9ADqYADqZADqaADqbADqcADwQAEALAECWAEHSAEJaAEJoAEUdAFALAFAPAFAUAFAqAFA+AFBQAFBTAFBUAFBzAFCAAFCiAFCnAFC9AFDRAFDiAFDwAFYrAFfSAFlsAFncAF1zAF+GAGAJAGAvAGA+AGBHAGBcAGBwAGCDAGLsAGRAAGvxAGy8AHJ4AHaGAHeNAHiIAH6VAIHEAIcxAIdkAIqWAI5zAJAMAJAhAJArAJBfAJBtAJBvAJCGAJCSAJCmAJCrAJCxAJC/AJDZAJDyAJrSAJ4eAKKJAKLuAKOOAKPRAKW/AKbKAKdCAKpuAK8fALBKALBkALCOALDCALDhALHjALZwALdxALizALxgAL51AL93AMFkAMGxAMiLAMrlAMz8ANAGANBYANBjANB5ANCQANCXANC6ANC7ANC8ANDAANDTANDkAND/ANb+ANePANpVAN77AN8dAOAUAOAeAOA0AOBPAOCPAOCjAOCwAOD3AOD5AOD+AOFtAOq9AOvVAO6rAPKLAPZjAPgsAPy6AP0iAP7IBCriBDD6BF+5BGJzBGydBHawBKdBBL2XBMWkBNrSBOOHBOtABP5/CA/lCBc1CB/zCEXRCE+pCE/5CGOKCHuHCIA5CJatCJcHCKfpCMxoCMynCNCfCOz1CPP7CPTwDBFnDCZDDCckDGgDDHL7DHW9DIUlDK8xDND4DNXTDNmWDPWkEAXKEAbtEFclEF9JEIzPEJbGEKgpELPGELPVELPWEL0YEON2EOZ2EOpZEPMREPkgFBadFBkjFIRzFKKgFLxoFOIqGDOdGFUPGFkzGFn1GICQGItFGIudGJxdGOcoGO9jGPk1HBfTHB2GHCImHGp6HISmHKoHHNHgHN6nHN8PHObHHOhdHPwXIAvFIDcGIDoHIEyeIKpLILvAIMwnIM+uINvqIPEgJAHHJBYbJBadJCoEJDbaJDdMJGyEJHEhJHZ9JH4SJIE7JLZXJLojJNXkJNecJOmzKDSiKFJhKGtcKG9/KJP+KJQPKKyeKK/9KLWRKMfOLAG1LAvpLBoFLDEkLDMRLDb4LD7PLD84LE9SLFQtLFdBLFoPLGWNLHOgLIbSLKLlLKukLKvrLNAtLOOOLPgULPibMAGvMDemMIuyMOTbMPcNMP76NBstNFTvNFiKNF2oNGKING+QNHBpNHMtNIgYNKhONLiDNL3INL36NMP9NNv9NO0bNPjnOA5NOBwaOCBWOF9mOJClOJG3OKoJOMhcOO0YOP34PAj2PA4jPBPMPCbkPDcMPEEOPFEOPFcxPF7DPIt/PM5zPN8ePP6sQAF6QAbVQAmZQBSCQEJEQFU5QGeSQKboQLXBQM4kQPB4QPSfQPTsRAOnRBpcRCsDRFgpRGQ8RIgWRI3VRK3ZRK4lRLa+RMIMRNPKROCOROTZSACzSBukSB1wSC5ySESHSHQQSIACSIsKSJHVSKFwSPizTACCTAH3TEIeTE41TF08THEMTHENTHdtTHqITIPeTKZNTLxITND5TOF1TOF2TOwPUADgUAYEUAarUA+AUBf/UBywUBy/UC+oUDlVUD3lUEkhUFeoUFyIUGG/UGeuUHFkUIeJULqEUPciVEoAVFHeVHXQVHgaVHxpVH/uVIa8VIjeVIq6VJ/GVKJ0VNRvWAogWDXZWFafWG2PWIscWI0JWJceWJe9WKx4WLwnWL/qWN9ZWPOcXDGSXD4GXFAVXFrHXGNsXGTxXHENXIOPXKSKXKYtXLEuXOF2XPxmYCaqYCrQYHNcYKlUYLnAYNF4ZADxZAhkZBIlZBaNZDrqZI8+ZJ7zZKDnZK4MZNgUZNmJZOlQZPadaASJaBXkaBxSaCx7aDt4aHFhaHkJaH20aH90aIanaIfGaJnNaJziaJ4LaLwMaL2raMrkaNlyaOWeaO6WaO+9bAMJbAO1bBPVbCBWbCnSbDEObEEObEFqbE72bE+hbFBNbF47bGzTbHENbIvTbI13bJmJbJztbKsFbLKubNbjbN0wbPqJcAG1cAtPcA9qcBBccBincB9TcDUJcGF7cGlacGu5cG0VcG5tcHCLcHmzcH25cIEFcKmDcLMXcLxIcL2WcMnGcMqbcNN5cNpIcNuYcN8vcOQicOoacPCWcPNadAwudBGydCasdFR9dIYLdIi7dI/CdKAvdKLmdK2YdN+5dOLneAKxeAzweBGdeCS+eGSgeHJdeIUXeLr5eLwaeNpuePHGfA7OfCENfCEOfDEOfGLnfGn2fIdnfJXzfK1PfK10fLIbfLNTfPiAgCSPgCdsgC2/gGEygGoAgOAdgOhvhAxthD3GhFo+hHishHzuhH1+hIAthIqNhI3HhLJhhLUXhLgChN2EhOvvhPFHhP/CiB38iEPhiE9ZiFqSiHVWiHq8iJCNiJytiPAxiPB3iPxdjBQqjB6AjESljGBPjIRCjJQfjJRhjLUOjLZPkFZxkHfukIWTkIhVkIqAkJcukOlekOtQlA1LlDPYlEZnlK7wlNRpmKLAmMQAmNfhmPBMmPwRnAmLnDgYnE3CnE4gnFQWnFetnGaXnKm4nK/KnNV9nOF2oA83oCOfoDNPoD1uoD1voFVPoJNRoKR/oLQ5oLxvoMfSoM9boOCvoOz5oPhJpABOpAzDpBC2pBG7pBh1pEwRpFMOpFYwpGwqpG4XpHgGpIhzpJNMpJcApJvNpKJKpKWEpLI5pLQ5pNzVqAwNqE+xqJ0hqLHUqLRWrCqhrDpnrEpWrEpnrHpWrH6KrKAWrLzZrNQArPLFrPXmsAC0sBv8sCaAsCtksH1HsIvPsIvQsI1XsJB+sKZRsKp3sMU8sPrrtAIWtBSJtEyQtKTjtKi5tMrdtN4xtOmwuBFLuDhhuFfWuGIfuKN3uL6/uMkkuP6QvBZlvBb1vCbHvCzmvEpWvFpWvGccvI0fvKv1vLMOvMSTvMgQvNFlvNKVvOcSvPHyvPrrwBT+wCVcwCiXwCwXwFguwGJrwGTkwGevwHu8wIsqwIxgwMHAwMaHwPh/xArLxBQ8xBj8xESgxEYGxEsxxE2ExGQTxHH+xHKVxH1PxH7gxKpDxKtNxLI5xLNqxLnNxMYDxPfVyACEyCjlyDTlyEcJyEx1yGCPyHj3yII0yIShyJwdyLNzyNcZyPn5yPsmzA3szBZ+zDbPzEbWzFpTzGozzHDtzHnXzH91zH92zI5xzJBwzJiRzLbIzNNCzNU5zNjBzNuTzO1NzO9I0AnI0Cw50FdM0HLc0IVD0KWm0MKC0MeJ0ND90Nws0OBC0Ow11Ctv1CxE1GYk1Go11G1Q1HeY1Hib1H811Iy11KAq1K1x1K291Mk81NdI1OiA1Oto2CS92GLK2GfZ2LGQ3AU53AsJ3Dl53F2J3HdM3HuU3Iw33KX03Ks53M7B3Ng73OrY3OuU3PcZ4A7a4Cpm4C9t4Diw4F+54Gm64Imd4Iw84Kzx4NFz4NSR5BNc5B975Def5Dh+5DqF5EjH5E4t5GLE5InK5KQc5Kpd5Mci5NPx6ARi6Aq56EBA6FwK6GVJ6Hmj6LdI6Lpw6Lzk6NMi6Nxs6Os06O3z7AHV7Bku7B2L7DCR7ER27KHM7KeN7Lt47L0d7MAY7MiC7M4T7N0k7OGp7PQM8AO88B0t8CVy8Ckp8EoC8HgW8H8G8J5j8LLl8Lj38NgF8PdV9A8b9B/C9DOS9Esq9E4F9Fu09F/U9HRw9H819Il09KzB9Lgh9L2e9M/i9Nvm9Opn9O4x+AvL+A9v+BTd+DkY+E9X+Gby+Gj/+GvZ+HLq+HpB+Hsg+KXF+Kc6+Lfi+MKI+MZQ+OV++OlP/CEg/Fia/Fs5/HKI/JlH/Pv7|Juniper Mist:AD5zANYmBKkkBM3AFKRUPJT9VDPGXFs1cJBBfLaNqDp5qFN9qPfZrCMWyHhn1CCw1NwJ|Juniper:AAWFABDbABIeABT2ABfLABniABvAAB21AB8SACFZACKDACOcACTcACaIADFGADWpAJBpAMUsAMw0BFxsBGmPCAXiCHZxCIH0CLJYCNAeDFmcDIEmDIYQEA5+EDnpFLOhGCrTHJyMHNIeIBvJIE5xIJM5INgLIO1HJF2SJNuUJPxOKIocKKJLKLgpKMDaLCExLCFyLEwVLGv1MGPqMHxeMLZPNChlNH1TNJNvOE9JOG3tOOrdOPINPAjNPGEEPG91PIqwPIyTPJTVQDa3QHGDQH9fQI+dQJ6kQKZ3QLTwQN6tRKpQROzORPR3SFoNSF+FSHMQTBb8TEq0TG1YTHNPTJYUUMWNUMcJVB5WVEuMVL9VVOAyWAC7WFAWWIZwWOQ0XDl3XEUnXF6rYGKaYMeNZGSbZIeIZKwrZMPWaCKOaHvcaO1XaPOObGL+bHjBdClydDZ1dOeYeBn3eE+beFB8eP49fCWGfOLKgBO+gEM/gHEfgH/4gKysgNsXhAMohBiIhFI0hLWchMHBiAqjiCj7iDA3iJAJiKJeiNmPiODziOZLjMtJjNEhlL+UlPetmEklmIaLnFqAnIrLnMiTnMyDnPmhpFFepH8bpOEaqA/KqHVqqNDlrEvIrHjRrKCdsDOmsKhusMaasOt/tBZ4tIpftPlduGH8uMJTuPAVvA/+wAOAwBlEwELQwL+nwN/txAm3yBM3yNmVyOfwyP5qzOF/zOGU0AfK0Eih0IHF0N1J1AT/1Fo/1Jls2BjT2FOa2LEi3Djh4DD54PYt5CM85F035F7M5Hk/5PJ85PyC6CSm6KJF6KVa6LbC7BPb7Dhz7D737Hxc7JTV8Bwt8Es68HzH8NMr9Kc59LUv9L+o9MxV+MAB+MEW/DNC/JZD|HPE Aruba:AAuGABQ4ABoeACRsAE41AMhOAP1FBAlzBHF5BL2ICBgUCJc0CPHqDBKtDJdfEB1uEE9YFALsFHZJFH4ZFKvsGGRyGHo7GNPPGNuIHCivHDADHJjsIEwDIGd8IJy0IKbNJGLOJN7GJPJ/KN5lMBwiMD+7MPZdNDogNIoSNMUVNPy5OBDwOBfDOCHHOJ5MOL16POhuQLk8QOPWRBJEREjBRFvtSAAgSC9rSErpSJ7LSLTDSN83TK6jTNVGTNWHUOTgVHeKVIAoVNfjVPCxWG0MXKR9XLosXO2MYCXtYCbvZOiBaCjPaFE0bMSfbPN/cBBvcDoOcJYgdDzedEYNdJ51fFc8fKYqfKjsgDDggI23hNR+iCJbiCUQiDowiOmkjHkJjIXBkCDCkEyBkFH4lBiClD/ClEDJlGDVlGQklLQPlPEolP8GmI8AmPKznBwSnDcInIzYnLymnNq3nNxxoCXXoKABpA51pD+nqFLUqFv3qLolqL0nrKMesB+MsKWzsLhntF1QtHrxuDGEuDdLuDeyuDhluDpauGzguIMDuNTnvJ/kvNelyLWtzIjHzNCD0BWm0E3G0Gcm0NPg1Bly1OBT1OBx1PXv2Fz+2JQD2LHe2MfI3GgM3Les3Lh94Acb5N5A6BCY6Byl6CaJ6Pck7AJz7Btf7DPM7FCq7GeU7Hy67JuL7LKT7Ou47PzG8Bqg8FwZ8GHA8NAY9AND9C5/9Jqx9OH8+GDw/H/x|Ubiquiti:ABVtACciBBjWDOoUGOgpHAuLHGobJFpMJKQ8KHBOLOW9RNnnWNYfYCIyaC48aHJRaNeabGP4cKdBdIPCdKy5dPksdPopeEVYeIoggCqohHhIjDBmjO3hkEGylCpvnAXWpPj/qJxsrIuptPvkzDXZ0CH51InB2LNw2MJi3J/b4GPa5DiD8J/C9JK/9OLG/Oza|AVM (FRITZ!Box):AAQOABUMABpPABxKAB8/ACT+BLT+CJbXCLZXDHJ0HO1vJGURLDr9LJGrNDHENIHENOGpOBDVPDcSPKYvRE5tSF01UOY2XEl5YLWNdEJ/fP9NgCOVmJvLmKllnMemsPIItPx9vAVDwCUGyA4UzM4e0BLL1CTd3BXI3Dlv4AhV4Cht6N9w8LAU|TP-Link:AArrABR4ABngAB0PACEnACPNACWGACcZADGSAF9nBA9mBMhFBPn4CB9xCFcADEtUDHIsDIBjDIJoDO8VECf1EFqVEP7tFHWQFIaSFMwgFM+SFNhkFObkFOu2GGlFGKb3GNbHGPIsHDvzHEQZHGG0HPOjHPpoICNRIDYmIGvnINzmIOFdJC/QJFpfJGloKCyyKIe6KJEEKO5SLHm+MGiTMLSeMLXCMN5LMPxoNGD5NJZyNLEmNLzDNOiUNPcWOINFPAanPEbYPFKhPGTPPGpIPGrSPHiVPIRqQBafQD+MQJWVQK4wQMA6QO0ARGaQRLMtSA7sSCJUSF8ISH0uSMOBTBDVUD3RUD6qUJHjUL1fUMe/UNT3UPqEVHWVVKcDVK+XVMgPVNKZVOb8VOsGWARPWEEgWNgSXGKLXGO/XImaXKZPXKbmXOkxYBVvYCkrYDKxYDp8YIPnYKPjYKS3YOMnZFYBZGazZG6XZHACaHckaH/waLrmaN23aP97bEy8bFqwbLFYbOhzcE9XdAWldDmJdNqIdOo6dP7OeCBReET9eGBbeIy1eKEGeMBafIvKfLWbfMLGfPF+gDwEgIkXgI8dgK5UgOoHhBb5hLiQhNgbiCWTiJmGjCEKjIbdjJAtjKbfkB+UkJpKkK4bkPZSlAxtlNmzlO9QmAOOmCVKmEgnmJfMmLpfmNrEmN7QnCFqnEeCnFMinKL0nKYVoPPBpBo6pCuwqBVNqClIqCncqEKhqFdOqG6ErBWirITGrKfxsBkhsEh6sE4msJV1sJWOsKe5sL52sNTmtFvRtLAktMDDuPiDuPuzvAcdvEaZvNF3vNhJwAbDwCXpwDpVwEoAwGEYwHazwMnjwOQtxG4fxHFUxOmEzAj7zDLlzDQpzGi2zLq90CeR0DdF0F0B0Hbn0MfA1AFt1G4O1Nbf2Ae22A0X2BUN2ESJ2Ecy2F1M2PEu3AB33GJ53P4Y4AXF4CgK4NNi5EPP5MMq5NMy5PrE6Ei46JT26N4n7Ahr7Bcv7CbK7GBz7HUM7IiP7Lkx8AkN8Kcx8PM29Cp99Crc9G0v9IPN9ISN9Ow49PJt9PUL+Bpn+G+w+Iwh+MkD+M4h+NER/Ncz|Netgear:AAlbAA+1ABRsABhNABsvAB4qAB8zACI/ACSyACbyAI7yBKFRCAKOCDbJCL1DEAxrEA1/ENpDFFnAIAzIIE5/IOUqKICIKJQBKMaOLDAzLLBdMEaaNJi1OJTtPDeGQF2CRJT8RKVuTGDeUEpuUGoDVAd9bLDObM3WdEQBeNKUgDdzgMychBtejDutjPZ9lBhllDsilKZ+nD3PnMnrnNNtoARgoCG3oECgoGORpCuMsDlWsH+5sLmKvKURwD8OwP/UxAQVxD3HyBAvyJ5DzEDQ3O8J4Eaa4Ebu4JH14MJQ5PTG6Pyv+HOU|Ruckus:AADFAADKAAPgAAS9AAgOAAsGAAzlAA5cAA+fAA/MABEaABGAABGuABIlABKKABLJABMRABNxABOSABQEABSaABToABUvABWWABWaABWiABWjABWkABWoABXOABXPABXQABXRABYmABZ1ABa1ABcAABeEABfiABfuABikABjAABksABleABmmABnAABobABpmABp3ABqtABrbABreABtSABvdABwRABwSABzBABzDABz7AB0uAB1rAB2+AB3NAB3OAB3PAB3QAB3RAB3SAB3TAB3UAB3VAB3WAB5GAB5aAB6NAB9BAB9+AB/EACBAACEeACE2ACFDACGAACIQACJ/ACK0ACMLACN0ACN1ACOVACOiACOjACOvACPtACPuACSCACSTACSVACSgACShACTBACXEACXxACXyACY2ACZBACZCACa6ACbZADNYADZ2AEAgAFCUAFDjAJCcAKzgANA3ANCIANCsAOBvAOY6BE5aBE+qCD4MDH+yDLdxDOrJDPTVDPiTEAWxEFYREIaMEJOXEOF3EPBoFFvRFKvwFMA+FM/iFNT+GCDVGDXRGEsNGHwLGJwnGLgfHBRIHBtoHDpgHJN8HLnEID1mIFhpIHNVIOVkIPGeIPN1JApjJHkqJJTLJKGGJMmhKHruKLNxKMh6KPXRLACrLB24LFhPLF2TLH6BLJVpLJkkLJ5fLKF9LKtGLMXTLObMMGAjMIfZNBWTNB/kNCDjNHpgNI8nNPqfOEU7OEyQOGu7OHAMOP82PARhPDbkPEOOPEahPHVKPHqKPN+pQA0QQCtQQEx3QHAJQLfzQLgtQPyJRB6YRDSnRGq3RKr1ROE3SE78SNNDTBJlTDjYTLHNUHXxUJVRUKXcUKczVD03VGXeVOLgVOwvWBn4WFboWGDYWJOWWLYzWPuWXFcaXINsXI/gXLBmXN+JXOMOYBlxYIzmYJL1YNAsYNJIZALLZBJpZFWxZO1XaDPuaJI0aP3obGOcbKYEbKqzbMHSbMoIcDIMcEd3cE+4cFQlcHYwcH5DcIXGcLFOcLJYcMqXcN/3dDF+dD4rdFYSdIoNdJEadOfGdOrodPYSeCOueGofeHGceJaEeJ9qfCY0fL+xgAOEgJaxgLw3gOVAgPDPgPUDhBg6hCOIhGGghJbYhLtphOBYiHGxiJZOiO8WjAn0jAyQjFoljFvwjGGjjHY/jHoVjH87jP50kA3LkBrKkDpykD6rkJNakJ19kLE0kMeSlGJplId8lI/PlLNPlL/ElMy5lOjFlPZlmEtKmGs9mPeBmPfXnDQmnMj8oFXeoGh+oMVioOeupAXWpBWIpEOMpHqkpJgTpOBBpO1OqAv7qBH8qHBdqJfNqJ/sqPXdrGcGrLMTrNtIrN4BrOyArPjMsF3UsHessHxRsIPWsJNbsNr5tHnItOU+tPLouBYZvC5IvFvVvGRLvJyNvMq1wAXCwImrwIrewJQ1wKANwMUgwMUiwMcKxAF8xBCKyAP1yAhzyD+0yFJhyGP8yISMyKYIyKohzBtazC3SzD55zGWtzHXizH03zKRi0Dmz0E9Y0OVN1ATN1AWY1Aqp1CwP1D/L1GhN1Gxt1KuC1LJ61L1P1MGe2CUi2Dj83EUX3KYz3K7r4BB/4CIC4LcK4Lex5FdA5GRJ5IOZ5J8e5Pdb6B2o6DOB6D786G1S6IJb6Iks6O0F6Pxf7Fjq7HCX7Iyi7KlA8D6Q8G/O8K+F8LBS8PzI9A6D+Au++C3A+GPZ+HkK+Ht6+Is3+KCX+Oce+O2l+PUy/FGk/FxF/G+3/I5+/K40|Fortinet:AAkPAAzmBAGhBNWQCFsOHMISHNEaOMDqSDoCXGOwaMyucEyldHimeBjsfCWjgFpwgIAshDmPkGyslPOSlP88rHEutLLp1Hag1LTA4CP/6By66O3W|Huawei:ABiCAB4QACKhACVoACWeAC7HADT+AD3hAD7EAEZLAEsNAE8aAFZtAFoTAGFRAGYZAGZLAGgrAGtvAIMgAIpVAJTsAJkdAJrNAKRfAKkdAK3VALscAL47AMwFANiiAOD8AOEvAOQGAPX9APetAPgcAPlSBAIfBBRxBBiSBCXFBCdYBDMfBDOJBEldBEpsBEuxBE9MBFW4BGPQBHSeBHUDBHlwBHquBIAaBIhfBIwWBIyaBJWOBJ/KBKgcBLDnBLocBL1wBL5YBMBvBMHYBMrtBMy8BNO1BOeVBPA+BPFpBPNSBPk4BP6NBP8ICAIFCBbjCBmmCBr9CCPGCCdrCC42CC/pCDGLCDGkCE8KCFEECFwbCGNhCG6cCHBzCHmMCHpMCHxDCJNWCJTsCJ6ECKhCCLPWCMAhCMBsCNlFCN2CCOflCOhPCOv2CPRYCPZ5CPooCP1YDAfzDA7LDBdzDBhODCONDCxUDC5XDC/RDDHcDDfcDEHpDEW6DE+bDGdDDHBKDIMGDIOaDIQIDIuiDI//DJa/DLUnDLWzDLeHDLeODLfsDL7xDMbMDNa9DOSgDOW1DOYjDPwYEAF3EA2MEBtUECQHEDIdEDJ+EDtUEEQAEEeAEEkOEFFyEFK9EF3cEGejEHEAEIb0EIjTEI/+EJTvEJ16EKMPEKTaEKxkELH4ELw2EMFyEMOrEMYfEM1UENpJEOlTEPwzFAM4FAncFBP7FCMKFDAEFDtRFDzDFEZYFEkgFEnFFFEgFFWUFFY6FFefFF68FF+UFGVqFHdAFInLFIxKFJqjFJ0JFKD4FKMvFKO0FKUaFKsCFLkDFLloFNEfFNFpFNHUFNq5FN45FOsIFPtwGAItGAvQGCpXGDOGGDy3GD1eGFZEGHA7GJ4sGKoPGLZXGLscGLtBGMAHGMWKGM8kGNJ2GNbdGNmPGN7XGOkdHA6vHBOGHBP6HBUfHB1nHB/xHCDbHDKsHDzUHD0vHELCHENjHEcvHFmbHGJ+HGdYHHBVHHPiHH8sHI5cHJnbHKaBHK7LHLRsHLeWHOUEHOY5HOatHPQrHPwqHP+tIAjtIAvHIBTEIB4dICg+ICvBID2yIFODIFT6IF5kIGWOIGv0IIfsIIyGIJvdIKIAIKaAIKdmIKi/IKtIIK62IMKwINoiINz9IN9zIOUlIPF8IPOjIP8MJAC6JAFvJAmVJBVRJBZtJBrmJB+gJCbWJCflJCmwJC4CJDD4JDFUJD+qJEQnJEVrJEbkJEiFJEvxJEwHJFzFJF+fJGB4JGLGJGSfJGmlJGxgJG+MJHZFJHdVJH88JIHHJJG7JJdFJJ6rJKSHJKUsJKeZJLz4JNozJNusJN7rJN9qJOKdJOnKJOqbJOvtJPYDJPtlKBHsKBcJKB37KCIeKCuWKCzEKDFSKDH4KDM0KDU6KDbwKDzkKEHGKEHsKEWsKEjnKE5EKFNOKFRxKF/bKGSwKGjSKG7UKHq0KICKKJawKJ6XKKbbKKmuKLRIKMA5KNPqKNbsKNzDKN7lKONOKOWwKPuuLAeGLAi0LAurLA0nLBXZLBoBLCCALCdoLDbyLDqRLDqxLFKvLFXTLFjoLGOhLGk+LHgOLJRSLJexLJ0eLKBCLKeXLKeeLKsALLaPLLehLMVGLMj1LM9YLOLZLOtmLOymLO2JLO2wLPBqLPKVLPvSMAXIMBmEMClLMDXFMDezMEWWMEmeME4bMGGiMGbQMHSWMHoFMHxKMIcwMImmMIr3MI3UMI7PMJYQMJY7MJ5iMKH6MKLCMKMPMKmYMKrkMMUPMNF+MNTiMOOWMOTYMOmOMOsVMPM1MPu4MP1lMP/9NACjNAqYNBDQNBL5NB5kNB5rNCYBNCkSNC62NDY4ND2pNEbsNE7iNFGENFhANGZ5NGrCNGvTNG5oNHFGNHkWNH4ANIPVNIo7NJZxNKE3NKKiNKigNLIKNLNUNM2+NNaTNO/XNPXXNP/zOA+tOCAoOCL0ODeLODlsOD/oOEe8OExPOE3SOFJHOG6yOHDyOHNuOIgeOJBSOJjpOKRLOLP3OLwBONCcOOtHOPGVOPfxOPiJOPsUOPw0PAWOPBO7PBX7PCQKPDBvPDZqPDgfPEcRPErJPFRHPFnAPGXRPGeMPHeHPHhDPIaaPJDgPJP0PJvGPJ1WPKFhPKN+PKkWPLIzPLkiPMA+PMXHPM1dPN+9POgkPO8RPPaSPPgIPPpDPPqAPP/YQAY0QAkMQA65QBStQBzUQCTSQCZBQDt7QEENQETOQEXEQE2OQE9CQGdoQG8nQHapQH0PQI7fQKZUQLFcQLbnQLcOQMO8QMuoQNylQOshQO5tQO7dRABNRAW4RAnGRAxLRCJ8RCcuRDA/RDIdRFWxRFXERFnjRGdHRGouRG7lRHZURHgxRILlRJvBRJ9GRKA4RKGRRK5ERLPFRL4LRMNGRMO2RMUyRMf8RNeRRNu+ROWbROloSAAxSAI0SAXiSBJYSBKPSCXzSCfFSCzQSC/XSDHbSDWESDhxSDwMSD/pSENaSEb7SEdLSEmCSEmWSEwpSEyGSFcCSGJ2SGNFSHBvSHtrSILfSIxjSI7vSKUWSK0ISLJdSL1KSM3TSM+pSNU5SNtQSNwtSO9hSPe8SPjbSPwHSP2OTB/MTCs7TC/XTDziTEjUTFB3TFSZTGF+TGMbTGOtTGTJTIieTIvvTI1TTK4TTK+OTLCHTLFsTMqVTMvqTNDLTNDdTNGhTNYpTN5ITOZeTPR1TPVbTPldTPtFUAFrUAHZUAS4UAsjUAsmUBS9UBTBUB2TUCHsUCX+UChzUD9QUEFyUEZKUEueUFhvUF2sUGOCUGORUGblUGgKUGisUG93UHiwUInRUIp/UI1iUI2eUJPOUJVGUJqIUJ8nUKHzUKcrUKdbUKy5UPftUPlYVAKVVAdkVA35VA4wVBAuVBLLVBMQVCEdVCJZVCNpVCXqVCYYVC8rVDTvVDnfVEOHVEQ7VFEbVFKEVFXVVFYYVFklVGBtVGmQVHHdVHNaVImYVJIJVKUbVKY3VKbbVLEhVLrWVMSAVM+NVNnGVN0hVOFbVO9DVPKUVPYHVPbiWB8oWB+OWCV1WCr3WDVdWFbCWGBfWHPRWH9mWIM2WIefWJNRWJSuWJV+WKv7WK4rWK6oWLGPWLrUWL5yWNBhWNdZWPL8WPjXWPmHWPs+XAM5XAemXAl5XAs7XBZ9XBcgXEh5XEypXFRtXF67XGEXXGR6XHB1XHj4XH1eXIUFXJFXXJqhXKhqXLAKXLOVXLQ+XL2aXMCgXMHyXMMHXMeHXNieXOdHXOiDXPlqYAGxYAgQYBCeYBI8YBg6YB9WYC4gYDCzYD0pYE3hYE9bYFNVYFN1YFaxYF5PYF+qYHnJYH7NYIMGYIM0YJFHYJakYJu0YKLGYKbFYKdRYKrvYLDoYLvrYL2DYM5BYNdVYN5EYN6UYN7zYOcBYPGKYPqdZAeMZBOrZBbwZCMVZCdTZCn/ZCysZC5BZC8cZD4KZD6MZFH0ZFPgZF4QZGFAZGfNZG1OZG1sZHkkZIdsZKGYZKKKZKZRZKljZLDoZLxDZL9rZMOUZNViZNfAZPcFZPgcaBMkaBvvaCLlaDBFaEVxaEmDaEquaEwlaGNyaIHgaInBaI+EaJUbaJYuaJtDaJ5qaKA+aKD2aKRqaKgoaLXjaMxuaNknaOIJaPVDbAKMbAR6bAbWbBRubBYybBp1bB0sbCY2bDSRbEHebEQqbFG/bFHkbFWNbGDQbGfvbGwPbHHSbHY3bHfwbH9JbIJDbLT9bLdJbLfibNHlbNY/bNcEbOh0bOu2cBkvcC81cED/cEaYcE5rcFT1cGa5cG4QcHATcHDVcHI8cHNicHmQcHvocHzjcIoJcIy2cJC3cJrEcJxFcKjjcLUacL6OcMfycNMTcN3vcOmXcOulcP1FdADodArhdAzudCK7dCQ1dChpdDQrdDwkdEUtdE1tdFDNdFkJdFqqdGD6dGPCdHBpdIcudIgqdI2qdJuJdJ2PdKBjdKUodKXjdKmBdLcldLiodMFPdNIddNbldOm/dPkPdPx3eATjeAbJeAePeAhNeA4+eBaZeBe+eBioeBoyeB26eCWZeCtgeC2teDQJeDS0eEWzeEXceFdzeFhgeFtkeFxeeGJWeGqJeHgmeINxeIX0eJZueJ9beJ+qeLRqeLVUeLXyeMX4eMiEeM8veM/5eNdSeNqveNyHeN0zeOIseOtGePCbePVXePX9fABNfAz6fBHLfBYqfBlgfBrAfBuTfBzxfDP5fDYmfDmFfD0rfD50fGCXfGaafGi5fGkrfHPrfHZofH09fIUvfIkxfJQqfJfhfKF3fKI+fLFdfLWffMOFfMiCfNPlfNmgfNxzfOU/gAUYgBOCgCXSgC7DgC7egDi8gDwggEEmgE3LgFTZgGA2gGkzgG8cgHA5gHF6gHJkgH0UgIQmgLV1gLaGgMwSgM+igNCbgNSlgNrOgOG/gPGkgPsGgP9ghBXThCHxhDz8hD6ShEb+hEdlhFB1hFTfhFsShGTdhGfohHFqhHY3hJLlhJOghJ+1hKjkhKnEhK1YhL5ShMxjhNPVhNfehNtkhNukhNushOmGhO5/hP5AiBCPiBGWiBVmiBXFiCiziDbPiD8niD/TiEAziEA7iER3iFPUiGPFiGY5iGfciGk9iG0tiG7riHRgiHR3iIG5iIYDiIkviI5oiI+kiKC+iKLXiLS+iLiZiLzBiL/kiMIniMboiM4/iM76iM+YiNoEiN24iOBWiOOriPVuiPbciPhyjAVNjAVyjA12jA/JjBXHjBe2jCEUjCUFjDRGjDT9jEJtjFrBjF69jGg6jGvbjG13jIPojIYqjIrNjKIpjKL1jKXPjKltjMnpjOXvjOvGjPrdjP0YkAEXkAMlkAbbkBa6kBc/kBeskBfIkBwjkCXykCvSkD/DkD/qkE4rkF5EkGStkGcckHTykICPkJSXkJUHkJg4kKV9kKWvkLoJkMl+kMx6kNczkPZEkPlwkPm3lACwlASclAjHlAsZlA5rlA7nlBWylCRTlCUzlCYdlDWJlDf3lEDzlEeIlEn2lFrqlGAQlHcrlHr0lH13lJAQlJy+lKB9lKJdlKT5lK0FlLJxlM4PlM+wlNANlNK8lNVNlNvalN80lOMAlOS6lOfqlOfzlOnulP4imARfmAcJmA1RmBo1mCR7mCr9mC/4mDXtmD9gmETOmEh0mEsGmFH8mFIHmFNfmFqYmGEQmHUamH61mIGKmIdsmIhsmJxXmJ8emKN1mK0dmLPvmMBjmMCKmNPXmOf1mPCDmPP2nANRnAnKnB02nCjvnDf0nEkpnFL4nFY2nFdmnGHXnGnRnHE6nHNwnHQanHRvnH2jnII/nI6cnJVnnJd0nJeTnJ5xnKEYnLKynLLonL/NnMFynM9hnNuvnN+KnON0nOxhoAhvoAqaoA6YoByNoDHboDZ5oEBvoEFHoELRoERcoEg5oFfjoHC3oHzkoIidoIz4oI0WoKDcoKM7oK1ioK8SoMINoMkmoNegoNgHoN4PoN8VoPR5oPrIpADipAmzpBbnpBeLpDb+pDc+pDgopDsOpENDpEOApEa0pGwkpG2kpHF0pHlSpHrrpHsapHzJpJM/pJOtpJP+pJlHpJtPpKRrpKr+pKwPpLYepLp2pL3EpL4rpMVOpMZPpMdLpMqgpMv2pNy+pN1YpPznqAmxqAxjqA3hqCvNqDUSqDdZqDtcqD7TqEYWqElNqFCBqFrgqG5OqHlxqHxFqH0SqIlAqKp8qLJxqMCSqMJSqMQHqMg6qMp7qNCBqNTgqNYBqOVEqOl4qPBZqPB8qPJmqPWsqP+6rAdfrCJBrDGErDMorEcbrE6RrFGrrF4UrGCJrGF1rGSQrHUdrH4BrIU9rIrHrIsyrI00rJBzrJIyrJNqrJkprLO1rL1wrMW0rM+FrNzKrOARrOIVrONCrOh7rOrqrPlwrP9rsAh1sAsisBZWsCFvsCSRsC7gsDrOsEK3sEUCsFUIsFp7sFtnsHNdsHYbsHrfsIkAsJi8sJlasKTwsMOOsMYcsMeHsMrnsMz+sNd+sOF+sOXtsOtXsOzdsPqLsP7ltAkxtBTmtBUTtB3EtCu5tDBStDg2tDlMtDritEMmtEOJtFTytGFCtG4ItHaktHsatIZVtIkBtJEHtKEKtKiYtLBVtML3tMPZtM0ntNH2tOXFtPGMtPSbtPWOtPv5tP+YuABbuAjXuAuauBRcuB0fuB6euCfFuCtouDwguFYAuF3DuF+wuHUuuHzQuH5AuIV7uI6CuJQ2uJ/MuLwbuMOFuNTDuNb2uNrouOOxvBiWvBrkvB6FvCXgvC72vDb3vD2FvD+PvEx4vEygvGIOvGjDvHV0vHZwvHbFvHtyvH97vIm2vJAcvJeJvJkwvJpTvJwxvKC5vKIxvLDnvLzKvMQnvM1/vNIGvOJlwAYMwDN5wD5QwD51wD/dwE6KwFI0wFu9wGGUwHAJwHgxwIPJwITgwIsFwJtjwKNtwKk4wKsrwLR9wLXNwLyawL+swL/AwNAmwNGTwNRrwNpewNzXwOAYwOG+wOP7wOV5wPTmwPbCwPbswPmwwP+oxAUoxAaDxAcvxA2WxBLsxBaIxBbIxBcOxCFVxCeMxCtExDRbxD6rxER9xEc/xE9fxFUNxFfNxFqGxF5cxGPExGfRxGnwxG3RxHXqxHiixHvjxIAlxIbpxJ0IxJ9MxKGuxKQCxKqZxLHZxLi0xLsDxNQ4xNc4xNjUxNsExN57xOKHxPCBxPuqxP8fxP8iyAzIyBRRyB++yDBJyDPlyDmsyD6eyFDOyFGVyGjeyITPyI2DyJD3yJGdyJS7yJ0YyJ8ayKd2yLbTyLeKyLuByLycyL/+yML6yMRlyMpjyNFeyNGpyOMdyOXgyOYAzAV3zAh7zB5WzB6XzCCMzDKWzDjhzD3RzERgzFO1zFxhzGSmzIlezIqEzJCWzJFbzJagzKIjzLCozLGCzLd1zLfEzLpvzLv+zLwrzLzjzMyBzNc8zPpmzP+Q0AR30AXk0A330Ba00C2z0D5c0E6Z0GFY0GXK0GnB0G3I0G+C0HOA0Hq10H0z0H4B0JTP0LRd0MZb0MZ/0NBL0NeD0Ne+0Od10O/B0PP10PT30PgV0P+Y1D841EDw1EZJ1E9n1F961GEu1GLq1Gqo1Gum1G5c1HMn1HQV1HlU1Ihm1I+i1JQA1JTo1JsM1J/d1KFI1KJU1Kkj1LEQ1Lvm1NUb1NiS1PJC1Pmh2AHQ2Apg2BCf2Bu12B6o2CCi2CkY2Cn42EAI2Ee72EkL2FQ32FTy2FmC2GfT2GhS2G0X2HTf2Hau2IDc2Ihj2Irc2JMz2Js72J5h2KSR2LJJ2Mdx2Mlg2MyY2Nrx2Oun2O9C3AlM3BId3Bay3CHi3Ccn3C083DM93ELI3GGA3GIf3Gsb3HKb3HOF3HeU3H4d3H713IaN3I5t3JCI3JFm3JkU3JyZ3KeC3MZL3NL83NL93NRE3Neg3NkW3Nsn3O4G3O+A4ACE4AYw4Azl4A3u4BUL4Bkd4B9q4CR/4CSB4Chh4C4/4DZ24EAH4EAn4EEj4Eum4E5d4GzF4Hcm4JeW4KOs4K2b4K6i4MC04Mx64M244NRi4NqQ4OD84ON84PMw4PRC5Abg5Acr5Ae05AoW5A7u5BnB5CaL5DST5DXI5D7G5FTl5Gij5HLi5HMZ5Hcn5H5m5IIQ5IMm5I7F5I8d5JAq5Jlf5KfF5KfQ5Ki25LEH5LIk5LVV5L775MHY5MLR5NNz5NtS5NxD5NzM5Ptd5P2h6AiL6BNu6B6S6CiN6CvF6D9n6E106E3Q6E+n6GgZ6G3p6H4c6IDn6ITG6KNO6KZg6KbK6Kvz6Kwj6L3R6MPF6M0t6Ndl6Nd16No+6Oo06OpN6PCF6PZU6Pcv6PnU6Poj6P016P+Y7BoC7B1T7CM97DiP7DpS7Dy77E1H7FNv7FUc7FYj7Fqj7HU+7Hws7IFS7IGc7Id87IkU7Iya7KHR7KYv7KqP7Lh47Lml7MAb7MXS7Msw7OYd7On17PjQ8A/s8CEO8CWO8C+n8DPl8DfP8D+V8EL18ENH8FUB8FwO8F2I8GP58Jg48Ju48KCx8KTq8KlR8LE/8LcV8L3u8MQv8MR48MhQ8Mi18Nfu8OSi8Pfn8Pf88PrH8P7n9Aaj9B1r9CSL9CX+9DjB9EGe9EWI9Ex/9E099FPk9FWc9Fsp9FxC9GLc9GMf9GgC9HlG9Hlg9IfF9IkY9I6S9J/z9KFX9KTW9KWd9LJO9LeN9L+A9McU9MtS9Nz59N6v9OP79ORR9OXy9PKK9Pu4+ACh+AET+Add+CCp+COy+CjJ+Ck6+Ct/+C4/+C9l+Dt++D3/+D6V+Eq/+Eza+FMp+G7u+HWI+HkH+H0/+JUi+JdT+Ji5+Jjv+Jol+Jp4+K8F+LEy+L8J+MOe+N5z+OgR+Pe5/Ac2/BGT/BIs/BgD/BvR/B06/CZA/D98/Ejv/Ezv/E2m/E5t/FDW/FG1/GWz/HP7/Hnd/IYq/IdD/JMd/JQ1/KDz/KJ+/KuQ/LzR/Mdm/OGm/OM8/Ot7/O/X/Pc4/Pd7|ZTE:ABXrABnGAB5zACKTACUSACbtAEp3AFbxAOfjBB3HBCCEBG7LBJVzCBgaCD+8CERzCGCDCJrHCKqJCOY7CPYGDAFLDAGlDBJiDDdHDETADHLZEBCBEBLQEDxZENCrFAB9FAm0FCAEFD6/FGCAFGuaFMpWGBMtGETmGF4LGGhqGHn9GLCkGMqnHCcEHGdKIAiJIBCKICBRIDrrIFodIImGIOiCIPMHJFhuJHX8JH5RJKZeJMATJMRKJNPyKAEcKE19KHd3KHsJKIy4KK8hKMh8KNsCKN6oKP8+LCbFLHBPLJV/LLbCLPG7MAwjMB9IMEB0MEJAMFjrMJk1MLkwMMarMMwhMNOGMNznMPMdNCQ+NC0PNDZUNDdZNEobNEtQNE3qNGmHNHg5NJZ3NKwvNNq3NN40NODPOBZaOCg1OEYIOFSbOG6IOJCvOJFIOJ6AOKogOMmxONgvOOGqOOLdOPbPPG+bPHYlPKeuPLzQPNoqPPZSPPnwQA7zQFSTRBPQRDJiREHwRFlDRJpSRKPHRPQ2RPtaRP+6SBMYSCgvSFmkSFxUSF/fSJbZSKdOSNaCTAm0TBbxTCLJTElPTEzYTKv8TKwKTMv1UEKJUF16UF4kUHizUIzJUK9NUOJOVAlVVB+NVCL4VCt2VEYXVHjwVITcVIjVVL5TVM6CVN7TWEu8WF/2WHLJWJIEWNMSWO2ZWP5+WP+hXBAeXDo9XE2/XH2uXKT0XLvuXOtSXP+pYBRmYBiIYGuzYHO8YOXYZBNsZByNZG5gZHUgZIUFZLqkZNs4ZOuUaBqyaCdfaCrdaHfaaIe9aIrwaJRKaJ4paJ/wbBG6bHdCbIsvbKdfbLiBbNAIbNK6cBEOcC4icGrJcJ8tdCONdCb/dDPpdD7qdEqkdG+IdIZvdJeBdKeOdLV+eB1KeCameDBdeDEreFI3eGaueH5CeJCieJaCeMGneOi2fDlTfGDbfH0hfIbzfLMKgAbZgC0agHwKgIgAgLB7gOikhBOfhBYjhBxwhDyZhHQqhHRghJOyhPLBhPXriF37iHssiH/ViJt0iJ6WiMF0iMePiNJ0jBS0jBgBjGjIjHlnjI4NjNwCjOCBjOEXjO79kB0nkHnPkH5DkIabkLlCkMcQkMfYkNQykNjzkP1zlAuDlChvlJhplJ+LlKe3lL+AlMvNlOPumABqmBMzmBfxmD+kmGYQmGz1mJiRmJq5mO6MmPQomPU3nC9OnE+snGNbnGPtnG9SnKnknLQAnNJLnOkcoAkuoBB3oFUuoJHIoM/1oOyApBpupEAnpH45pPM7qALbqEAhqHSEqJqMqKZorADQrAQWrGRirK1LsArVsHXVsIuSsKzSsLGUsMGetAQhtBwwtF+EtHLUtHymtJhCtLNitN7fuAWruFITuNS8uN1xuOO/uPC5vBaVvEGgvEUpvGKcvL2EvPRfvPiLvP9UwElDwFFcwJKWwJStwJ/hwLEBwP2ExCG5xCcoxHQexJLZxKNmxMz5xOv/yEx4yFqfyGTHyHtbyJgoyLCyyOr4zBr6zCm9zHY6zHs1zKCPzLd3zMJT0BVK0Fio0FkZ0Fuo0GCM0HHE0Lth0Mcw0N180Pko0Pmb1DfX1F8s1GGV1HIm1Hbq1JVd1J4F1LcJ1MHI1OPF1PdW2Al/2Arm2DEs2DE52Eor2FWj2GDm2Gv82HSV2IVe2Ixz2JoN2KDo2KjI2LKq2OhE3AKO3DBS3DZC3FGT3GiA3HE33N/W3OXY3Pi54BlU4Dg/4EEC4HwT4J0e4KHO4KRH4LZo4MKe4MPz4NrX5Eez5E4S5Fuz5GBN5Gar5Hcj5H6a5H885L1L5MoS5M2n6Aiv6ENo6FZ66G5E6IF16KH46Kyt6LVB6OfD7B1/7CN77Gy17HJb7HnA7IJj7IpM7MNC7MOw7PD+8AxR8Bsk8HpV8ITJ8Ksf8O0Z9BLa9Br39B+I9C0G9C5I9Dp79G3i9LWq9Lin9OSt9OhP9PZH9PxJ+A3w+FbD+GS4+HMa+Hko+KNP+N+o/C1e/EAJ/ESf/Io9/Ir3/JTO/Kv1/MiX/Poh|Sagemcom:AA5ZABVWABlLABu/AB50AB+VACNIACVpACaRADe3AGBMAHieAMtRAPjMBOMaCD5dCFHyCHsSCNWdDKyKEAZFECuqENewGAx6GB54GGIsGGqBGJDYIDVDIEe1IJp9ILgrJCDHJEdQJE7NJH8gKJ78LCuGLDmWLHnXLOQSLPKlLPsPMCR4MGehMJO8MPYANElbNFPSNF2eNGtGNIquNNucOBexODX7OKZZOOH0PBcQPFg2PFhdPIHYQGWjQMcpQPIBRAU/RBUkRK2xRNRTRNRUROndSClSSIPHSKq7SNJPSOJ+TBfrTBldUG8MVDztVEfMVGTZVLJ+WA6FWB3YWC/3WGh6WJBDXLE+XPolYEXNZBjfZGYkZHmZZHseZPorZP2WaBWQaGfHaKupbC6FbJlhbLq4bP/OcAsBcH2heGVZeI2veMITfANMfAPYfBaJfCZkfJgkfNSofOh/gCDahB6jhD4DhKBuhKHRhKQjiA+iiKbGjBDUjJqPjMW0jNaJjP3ekAE7kE1KkHKClDyWlJiPlP70mB4ZmEJlmItdnCRyoBspoC3boDnuoDn5oDwgoFUfoH+KoI54pAj1pCJJqGq7qJqTrDt3rITJrNdbsA2osB/0sFuZsJJKsJgrsLKPsLvlsPyItDtSuGaFuGrxuIwruNlNuO4OvDPbvEfWvNXtwDwEwKxUwNBEwP1vxOs5xOtBxOtCxOtDyJH5yM1yzADxzDO7zFgwzPrx0Bv00FeU0G3J0G7e0ISw0M8O1Cf/1FA51LXN1Pgp2DO32Gzp2H1/2KdW2M9h2Nd13JJy3Jfm4E+V5MDi6K2m6L6B6NL/6PGw7Bvx7FCm7LFX7L7d7Pwv8E3U8Htl8IF18IJh9AWV9Gvv9Os4+AhP+KsF/GY3|Technicolor:HOTdLDAaOPGP8BYo|Arcadyan:ABK/ABoqAB0ZACMIACZNBAmGBHBWBKIiCCeoDI4pGFiAGGBBGIKMGIO/GKX/HMY8HPQ/IDfwLFkXMLG1NBlNOAbmPL3FPPCDRP47SI02TAnUTBuGTCLzUH5dVD1gVLe9VMRbXNyWYEXoYI0mYJX4ZHXaZH1NZMwibBXbcD52cIU2cJdBdDFwdJC8eN0SfE+1gIL+hJAKhJymhKMpiANViCUsjBm1jHd5jIOUjKAslGqwnIDfoLVJpM7aqKI3qNP3rBAHrLaHrN+fuDuruPhTvDDZvK9uvPh+wNeqxOUyyJmyzLFIzNQu0AUq1GP+1IZg3PUb4FFj4JVZ5D7X5HXc7Gya7PRR8IYg9Mrn+D6w/D2l|Zyxel:ABNJABnLACP4AKDFBCM2BL9tCCaXEHGzEHvvEMX6FDN1FDYOFMfEHHQNKChdMBV3ML0TPPddQEoDRF6CRGPCSO3mTJ7/TMU+UGfwUOA5VIM6WIvzXGSOXGqAXOKMXPSrYDGXZN1obE+JcEmieMV9fHcWgOoLiKzAiPPVjFlzkC9GkJ8ikO9omA1noOTLsLLcuNUmuOyjvH7DvJkRvM9PwC5fxJoxyDN0yFRLyGyHzF1O1BrR1D3z2JEq2Ozl5Bhr6Dd67D6z7EP28IdW9E1c+A2p/CL0/J8q/PUo|D-Link:AAVdAA2IAA89ABGVABNGABXpABeaABlbABsRABzwAB5YACGRACKwACQBACZaAFC6AIDIAK0kBLrWCFoRDA52DLbSEGLrEL71FNZNGA92HF8rHH7lHK/3HL25KBB7KDuCNAKcNAgENAozPB4EPDMyQIbLQJvNSO4MVLgKWNVuXNmYYGNMZClDbBmPbHIgcGK4dNraeDIbeFQueJjogCaJhMmyiHa5kI14kJTknNZDoJ96oKPwoKsbpCqVqGN9rPHfsMVUtDfYuKOGvA+avCIovPaFwKC7xBL1xKgdxOkKyHh9yL4ZyNOjzLJV0DLD2P7j3Orn4Bz85G8T6MwY7CKA7K3g8H1o8LTS9Izr+OkD/HUW|ASUS:AAxuAA6mABEvABHYABPUABXyABcxABjzABqSABv8AB1gAB6MAB/GACIVACNUACSMACYYAOAYBEIaBJImBNTEBNn1CGBuCGJmCL+4DJ2SEHtEEHxhEL9IEMN7FNrpFN2pGDG/HIcsHLcsIM8wJEv+LE1ULFbcLP2hMFo6MIWpMMWZNJf2OCxKONVHPHw/QBZ+QLB2RECrSFs5TO37UEZdUOv2VASmVKBQWBEiYEXLYKRMYM+EcE17cIvNdNAreCSvfBDJiNf2kOa6nFyOoDa8oK2fqF5FrCILrJ4XsG6/sILivK7FvL8uvO57vPznyGAAyH9UzCiq0BfC1F1k2FDm4D9J4MtO6Jwl8C908HlZ9G0E+DLk/DSX/MIz|Apple:AAOTAAUCAAonAAqVAA2TABD6ABEkABRRABbLABfyABnjABtjAByzAB1PAB5SAB7CAB9bAB/zACHpACJBACMSACMyACNsACPfACQ2ACUAACVLACW8ACYIACZKACawACa7ADBlAD7hAFDkAFbNAFuUAGFxAGbcAG1SAH1gAIEqAIhlAIp2AJI1AJfxAKBAALNiAMWFAMYQAM3+ANtwAPOfAPS5APdvBAzOBBN6BBVSBB5kBCZlBC7BBDTPBEGlBEiaBEvtBFLzBFRTBGhlBGn4BHKVBHLvBJm5BJm7BJ0FBLWyBLxtBL/VBNPPBNtWBOU2BPE+BPfkCAAHCCQLCCVzCCy2CF1TCGICCGUYCGaYCG1BCHBFCHQCCIfHCI7cCJVCCMcpCMe1COZLCOaJCPSrCPacCPi8CP9EDBU5DBVjDBn4DC1xDDAhDDtQDD6fDE3pDFEBDFF+DFO3DGrEDG+LDHTCDHcaDIXhDKOyDLyfDMVsDMxdDM5rDNdGDNvqDORBDOWhDPvPEAAgEBwMEClZEC/KEDAlEEDzEEF/EEIQEH3IEJPpEJS7EJrdEJ5rEJ9BEKHaEKLTEKTJELWIELnEEL06EM7pEM8PENpjEN2xEOLJFASYFBCfFBR9FBqXFBugFCBeFCh2FC1NFDW3FFoFFGDLFHrkFH3aFH/OFIUJFIdqFIjmFI95FI/GFJRsFJXOFJh3FJniFJ2ZFLZTFL1hFMITFMiLFNANFNGeFNVcFPKHGCAyGDLeGDRRGD7vGD9wGEpTGFXjGFbDGGWQGH65GIEOGJ78GKCEGK9hGK+PGLhCGOZxGOewGOf0GO5pGPHYGPZDGPq3HA19HA7CHBrAHB3THDa7HDx4HFfcHFzyHGG/HGp2HHElHHdUHIaCHI4qHJFIHJGAHJ5GHKunHLPJHOIJHOYrHPZMHPnVIASEIA4rIBWCIBqUIC32IDLGIDelIDyuIEY6IFIdIGmAIHaPIHjNIHjwIH10IIRfIIwKIJHfIJvNIKLkIKXLIKs3IMnQIOKoIOh0IO4oIPTUIPqFJBt6JB7rJCQOJCrqJFWaJFunJF5IJG0QJKB0JKLhJKuBJLM5JNDfJOMUJPCUJPZ3KAIuKAJEKAtcKC1/KDT/KDc3KEnpKEtUKFddKFrrKGq4KGq6KHfxKIPJKI7sKI/2KKArKMGgKMU4KMcJKM/aKM/pKNWxKOAsKOFMKOfPKOotKOyVKO1qKPAzKPB2KP88LBgJLBz3LB8jLCALLDJqLDNhLFfOLGH2LHYALHzyLIG/LIIXLJUgLLQ6LLyHLL4ILMJTLMoWLN9oLPCiLPDuMAkWMA5DMBDkMDWtMDt8MFcUMGNrMHrSMIIWMJBIMJCrMKAzMKf1MMCuMNU+MNehMNh1MNnZMOBPMOImMPfFMP5sNAi8NA4iNBC+NBKYNBWeNChANCtuNDGPNDY7NEJiNFHJNGaRNHwlNIKWNIxeNKOVNKjrNKs3NLHrNMBZNMOGNNqhNOL9NOjLNO4WNPaNNPjdNP1qNP53OASEOAn7OA9KOEhMOFOcOGIzOGWyOGbwOHHeOH+LOIikOIksOJyyOLVNOMQ6OMmGOMraOOE9OOwNOPnTPAYwPAdUPAfXPBXCPB61PCL7PCzNPC75PC7/PDRkPDnIPDt3PE2+PFACPG2JPH0KPKb2PKuOPL9gPL/XPM02PM1APND4PN1XPOByPPsCQCYZQC9TQDAEQDMaQDz8QE1/QE6eQGyPQHD1QHkRQIMdQInCQJIaQJitQJwoQKbZQLOVQLP6QLxgQMcRQMvAQNFgQNMtQNpcQOZLQO3PQPlGRAAQRAnaRBj9RBuIRB6wRCX0RCpgRDWDRErbREwMRGO2RJC7RJ12RJ6LRKEORKf0RKj8RMZdRNiERNowROZuROhTRPCeRPIbRPtCSAooSCYsSCt1SDUrSDWrSDs4SEN8SEuqSGC8SHRuSKGVSKkcSLijSL9rSMpoSNcFSOFcSOHKSOnxTAkbTCC4TC60TDJ1TFadTFfKTF1qTGvoTHS/THl1THxfTHzZTIIMTI15TJfMTJ/xTKtPTK01TLGZTLkQTM22TNASTOZQTObAUB/GUCOiUDI3UDtwUFeKUHpVUHrFUIEUUILVUKZ/UKbYULEnULyWUN4GUOrWUO08UPJlUPNRUPTrVAkQVCaWVCkGVCpDVCuNVDLHVDPLVE6QVGLiVHJPVJljVJ8TVK4nVLjbVOQ6VOYbVOqoVOvpWArUWA+lWB+qWCqTWDZTWEBOWFGjWFWVWFXKWFaqWGTEWGZtWGsUWHPYWH9XWJPoWK0SWLA1WLllWNNJWOKPWOa6XAlHXBOsXBPMXBv0XB3ZXCPCXD4bXFDZXFIwXFKEXFlIXHAXXIcwXIm8XI1OXJF1XJWuXJadXJfzXJl3XJumXKEuXK26XK3PXLi3XOkeXPXaXPfmXPk4YAMIYAbjYA9rYC7VYDDUYDNLYD5fYFfIYGUlYGlEYHDAYH7JYIEQYIJGYINzYIsOYIxKYJIXYJMWYJW9YJrBYKN9YL7EYMVHYMgHYMo6YNA5YNnHYN1wYN4YYPRFYPVJYPgdYPrNYPtCYP2mYP7FZAvXZAyRZCAMZDE1ZEHmZEhCZFo2ZFrtZG0vZHAzZHa6ZJq+ZKPLZKXDZLCmZLnoZL1tZMBFZMdTZMkFZNLEZOaCaAknaBpHaC9naDA2aDsJaD7AaERlaEXMaEpfaFs1aF7daGRLaIPLaJZ7aJxwaKWTaKcpaKhtaKseaK4gaMrEaNk8aNvKaOWAaO9DaO/caPt+aP73bBJwbBnAbB+KbDr/bD5tbEAIbEqFbE1zbHCfbHLnbH5nbI3BbJT4bJbPbKsxbLEzbMJrbOXJbOhccBEkcBOEcBSmcCL+cDF/cDxpcD6scEgPcEyicFaBcGLLcHANcHL+cHPLcIHrcIzycJaEcKKzcK4qcK7VcLMGcLtbcM1gcN7icOcscOpacOzkcO8AcPCHcPlKdA6kdBTQdBX1dBuydCkXdClZdDF0dD+OdEIYdEKLdGUMdHGLdHO0dHeGdIEUdI0IdI88dJ6vdKbNdLWHdMxAdNXodOG2dOL1dOmHeAKLeDHBeDqEeD9NeE9DeF7MeGTAeGfXeGwceHU+eHmEeHuKeH5heIhteJYNeJ9weKPkeKfHeMo5eNFieNdfeOPeePvYeP2UfAGRfATQfBG+fCSZfClvfCrKfDstfEsmfE/NfFBJfFmxfGEwfG1ifG34fJodfKGufKtgfMBvfMGAfMOhfMU3fMjffNGtfNHDfNLafNYsfOyxfPBffPNNfPrffPwWgABugARfgAxngBJCgB05gD/UgEcVgElxgEoUgFTjgF/FgGV8gIIjgIP2gJKfgJU6gJaYgKmXgK8ZgLA9gLmJgL4FgMMngNHOgNYFgOZQgOqWgO0shAURhA9MhCeJhCmZhC9XhDg1hEFnhGh4hHiLhIUGhIjhhImthIyNhI4MhJQ3hKE0hKsahKwWhK2NhLFThLHkhNMohPyshPz+iAOeiBAyiBeoiBkIiB5aiB+hiCANiCwxiE18iFHyiFOViGPfiGRAiGZaiGaliGtuiGvbiHAViH6biKR5iKm3iK4HiLKRiLfriLlFiMCLiMZjiMuHiNVGiOh/iOn+iPLOjABtjAiqjCaqjCk3jC2qjDOWjFh3jHqqjHudjHySjIKDjIWQjIYejI7yjI/pjJGkjJhrjMJGjOx7jPT1jPq6jP5XkCfkkCwJkDWikDySkEzFkE3ikF96kGDxkGI/kHJAkIEqkIFYkIQNkIxDkI1skJtvkJxKkKJbkKxtkLDtkLIfkLeQkLkxkMHGkM3okN1dkOF7kOzqkP1hlAvNlAyYlA5flBYllCFXlCtolD/WlFyalIl4lJQmlK0jlLAflL8tlOlqlOoylPajlPbWmADGmAGnmAPYmAdqmA2vmBDomByimDyMmEL1mEYKmFAumFrrmGDKmGmKmJ5jmKX5mLN5mLjjmMozmMq1mM99mNa7mN1gmODZmOhZmPCrmP6UmP7hnATrnBolnCB7nCiznCk/nDXrnD5TnE/anFg8nFiEnGB2nGSLnHYOnHnjnIS/nIugnJJPnKnFnMOUnNqonOM/nOZenPOHnPOsnPSOnPp2nPwBnPwooBgooDvjoE6noE7PoFJyoFbzoHgXoHgtoIe+oJmboJqOoJ0ioKMJoLQPoMHFoNGzoNeVoOOQoO3NoO4aoPvFpAmHpBbApDE1pEKApF5gpGcGpHfzpIPnpLGXpLgFpMM3pMNhpMbwpM+ZpNGMpNHSpNI+pNkxpOl1pPHopPbmpPbopPhBpPkhpPwUqBrxqCBmqCyJqEooqFGrqFt4qFu3qFwsqF9hqGC2qGZ/qHz4qIF+qIbdqIgIqI4kqI/ZqJE9qJaKqJx4qKu1qLtWqLvPqL4nqPrYqP6drAB6rAd1rBX0rBYVrB0GrB90rCk6rDwLrEUArEnbrFwsrGHqrH8+rILwrIajrIejrIj9rJCFrJc4rLwyrLy1rMkGrM9crN+hrOS1rOb7rP3ssBgxsBnGsDSVsDW1sD9ksEgasGW9sGe1sHAtsHIZsIx1sJIAsJ+6sLupsL6DsMposNV2sN4osOXvsOX5sOxpsPHYtBjRtBl0tBuwtECktEvStFV1tFbjtFl2tIXhtIsZtJaltJzftK7BtPCrtPYctPpIuAEfuAUzuAmKuBRNuBfCuCEcuCIMuCqpuDdKuDwouEGkuETZuEXruEltuE+nuFOsuF0KuGNNuHguuHvFuIH6uI0SuJBHuLL4uMERuMdduOYMuOhWuPEquPaxuP9hvAljvBgnvCpRvDfTvDuvvEzEvE8tvFK3vFQ2vGd4vGwhvHTqvIBOvImnvInBvJJrvJ9YvJ/vvKWpvKkgvLhjvLtYvNB0vOFDvOxdvP7ZwBdUwBrawCxcwERCwGOUwGwMwIR6wJVtwJrQwJ9CwKU+wKYAwLIvwLZYwMfbwMz4wM7NwNASwOhiwPL7xAsxxBI0xBQRxBaPxCrQxCwDxDXZxEkbxFJPxFusxGGLxIRmxIT8xJEMxJiAxKyqxLMBxLNJxMF9xMNrxOuBxPRFxPfByB7nyB/oyCoUyDNLyDyFyGnNyG8dyIBtyIVQyInzyLHNyLW3yLzIyNCDyODryPZQzAiNzAjgzAj6zBFazCDozCL+zCXvzCdGzCn1zC23zD82zERjzEsEzGAjzGYKzGjgzGn6zHIqzHhfzICPzIF9zL5hzMdgzMldzNKB0ANL0BHl0CPb0CWY0Csg0DMR0D4H0D+q0E2G0E9+0Fil0GVE0Gt40IF60IgM0JKC0KY30LMk0MBQ0MXz0NI80NKw0NSf0NrX0OFA0OWB1Az91A+e1BJu1C3M1C/K1EDP1Ebh1Fdj1GGd1GHa1GPA1Giq1I6D1JCc1Jog1KM91MnX1M5A1NzN1PRv1PuO1P8a2ABN2Bx52B1y2DBi2EbO2EyQ2HR12I922JaV2J4/2KJe2Lss2L4f2M+c2NHL2NxA2N462OWT3AgP3Axc3BBX3Csq3Cth3DcU3EFf3EW43FKF3FOS3Fbn3G283HHQ3ICE3IbY3JOW3JVm3Juc3J6P3KTK3KkE3LVP3NOi3OVB3PTK4CYR4CuW4DOO4F9F4GZ44G0X4Il+4JJc4KzL4LUt4LVf4Lm64Lp44L2g4L+y4MPq4Mdn4Ml64OtA4PXG4PhH5AE75CXn5Cs05C835EOJ5FDr5FNB5HAQ5HaE5It/5JD95JjW5Jp55Jrc5Jxn5LFs5LL75MD+5MY95M6P5OCm5OSr6AQL6AaI6BzY6DYX6Ep46F8C6Hhl6H+V6IAu6IFS6IVL6I0o6Jju6Kcw6LKs6MOG6Pvp6P6+6P/07A1R7CZR7CjT7CwN7Cxz7Czi7DWG7ELM7EZU7HN57IFQ7IUv7Jei7KkH7K247M7X7NUI7Nyq7OYO7OnS7P868ATh8BiY8B/H8CR18Ceg8C9L8C+68EDZ8FzV8HZv8HgH8Hlg8Jid8Jm28Jm/8KNa8LDn8LPs8LR58MHx8MNx8Mcl8Muh8NGp8NMf8NY18NeT8Nvi8Nv48Nzi8O568PYc9AYW9A4B9A8k9Buh9CHK9DHD9DO39DTw9De39Dmm9FKT9FyJ9GWm9His9IHE9KGm9KMQ9K/n9LWZ9L7s9Mvn9NSI9Nvj9OjH9PFa9PlR9P4++AN3+BCT+B5J+B7f+CeT+Cri+C18+DiA+EKI+E2J+E5z+GIU+GZa+G/B+HGm+HPf+H12+Ifx+JXq+LHd+MPM+MsV+NPw+OJS+OXO+OlO+PWM+P/C/Bg8/B1D/CU//Cqc/DFd/EfY/E6k/FVX/GbP/Ign/Jyn/J3S/KXI/KqB/LIU/LbY/NhI/OJs/OmY/PxI|Samsung:AADwAAJ4AAerAAkYAA2uAA3lABJHABL7ABN3ABWZABW5ABYyABZrABZsABbbABfJABfVABivABqKABuYABxDAB0lAB32AB59AB7hAB7iAB/MAB/NACEZACFMACHRACHSACM5ACM6ACOZACPCACPWACPXACRUACSQACSRACTpACU4ACVmACVnACY3ACZdACZfACtwAG9kAHIEAHPgAHwtAH07AIcBALXQAL9hAMP0AOBkAOOyAPRvAPohBBgPBBu6BCkuBLGhBLQpBLnjBLqNBL2/BMsBBNaqBOS2BP4xCAI8CAjCCBCTCBUvCCHvCDc9CD2ICHgICIwsCKXfCK7WCL+gCMXhCNQrCOypCO6LCPyICP0ODAK9DBQgDC+wDDI6DHFdDIkQDI3KDKinDLMZDN+kDODcEAe2EB3AECmrECtBEDBHEDkXEDtZEHexEIn7EI7gEJJmEKvJENOKENVCEOTCEOyBFAFSFAueFB94FDLRFEngFFaOFIn9FJblFJ88FKNkFKa5FLSEFLtuFOAdFPQqGBbJGBnWGB6wGCGVGCJ+GCZUGCZmGDotGD9HGEYXGE4WGE7LGFTPGFuzGGewGGnUGIMxGIlbGKsdGLg9GL+zGM6UGOLCHCMsHDV2HDreHFo+HGK4HGaqHHbyHIaaHK8FHK9KHOV/HOYdHPjQIBPgIBXeICaAIC0HIDJsIDtnIFUxIF73IGQyIG6cIMxzINOQINW/INurJAk1JAo/JBFTJBgdJCS3JEsDJEuBJFq1JGCzJGgAJGiwJJIOJKRSJMYTJMaWJNvtJPDTJPQKJPWqJPzlKALYKAcIKCe/KDleKD3CKHLGKIM1KJh7KJ8EKK9CKLq1KMIfKMwBKN4cKOapLA49LBW/LEBTLEQBLJl1LK4rLLq6LNpGMAdNMBlmMGIiMGqFMHRnMJb7MKtqMMeuMMnMMMv4MM2nMNWHMNbJMN5SNBRfNCO6NC0NNDERNILFNIp7NKqLNL4ANMIyNMOsNOP7NPBDNPCEOAGVOAqUOAtAOBbROC3ROC3oOEqAOGikOGp3OIoGOIzvOI8wOJSWOJr2OKo8ONQLOOzkPAUYPAp6PBlePCD2PCmDPDGKPFdsPFo3PGIAPIv+PKENPLv9PNy8PPekQA6FQBHDQBY7QDXmQF72QNOuQN4kQOmbRBb6RE4aRFUrRFzpRG1sRHg+RI8XRMY8ROowRPRZSBN+SCfqSD9ySET3SEnHSFFpSGHuSHlNSJpYSJ3RSLzhSMeWSO8cTC5eTDlGTDwWTFc5TGZBTGamTKVtTLylTMleTN0xTOuwTOzuUAG7UDJ1UD2hUEmwUFCkUFa/UHcFUIVpUJK5UJ6nUKTIULfDUMjlUMz4UN2rUPDTUPUgUPyfVBBPVCGdVDrWVECtVESjVIgOVJK+VJsSVLgCVL15VNF9VN1PVPIBVPo+VPzwWCBxWHngWKY5WLEPWMOLWMXLXApbXBDFXC5ZXDwnXEl9XFE2XFGBXF4KXIZcXJlgXKOdXKw9XMHXXMuZXNM9XNxJXOjrXO30XPbcYDqvYGhOYGu9YHfiYH/LYI4IYI9cYJV4YKEKYKTQYK9tYLSiYMWtYNCpYP8SZAN/ZAf2ZBfNZBsvZByuZBywZFa1ZF30ZGbYZGyyZHeRZHvOZInxZKzgZLMQZLXyZLhTZNDWZOfYaAVxaCc3aEiYaErpaFrPaHLDaH1raH2saL/EaN/kaOfCaOuuaPzKbABrbC8sbC+KbFVjbHDLbIM2bKzCbLf0bMfsbN28bPNzcAlxcB88cCiLcCrVcE7gcFqscLE9cM6McPkncP1GdBkKdB6xdEWKdF8AdG36dIsjdJ71dOuAdPRBdPZ6eACeeB/beCMneCWteDPGeDcWeEDkeEbUeEcdeEnXeFIaeFleeGCJeJ7QeKhzeKu7eLb+eL28eMEdeMPpeNbweODFePI4ePe+fAo/fAvGfBxofCMCfC7dfDitfGRWfHUtfHh+fHu/fIlWfIu1fJEifMIlfPhUfPkOgAeUgA0/gBingBlwgCD9gDHwgDmMgEeGgE5wgE6BgFQtgFScgFcZgGVtgHW/gHs+gIbZgIlDgIq9gJ/1gM65hAsthBGehBmFhCKJhCUZhCXbhC4nhDfVhDg4hFGBhFWlhF8EhJhmhKRmhLVBhMDvhO7kiCmciDKbiF5UiHWYiIMiiJs5iJ9viKMDiK3SiL1FjBq/jC5yjGo7jHH4jHcSjHn1jIPhjJiFjKPsjLDpjLhKjL+mjMXQjMjNjN7mjOXAjOpIjPWjkADbkAYokApIkBh8kGM7kGmJkIF1kJfzkLFEkLYikO7HkPGqkPgMlAHClC3clDUKlFEDlFJElGPRlHa3lHvnlIvBlLEKlLQ6lNdxlOEplOa6mAY8mAyCmA1vmB36mC1omDmOmD/omE6KmFKxmIDumIOJmLCLmLi8mNdCmPsnnAKYnCWVnCqDnC56nDkonDqvnF+wnGWwnHOxnIMGnIxunKUTnNNbnOBjnObnnPJ+oAeYoAu6oBCBoBueoCGVoCe2oFYsoGCQoHWRoH2coIIfoKxpoLC9oLSloMv9oNBboNcioNfzpAe2pDB6pGzxpHW5pIQxpJpYpJ3dpJ/npKSQpMaapNmQpOvTqAPMqAYAqBbQqCu5qDC8qDRqqEtNqFFbqHZQqHmNqHwBqIGVqIezqJ+6qLppqMq5qNFiqNsDqO5nqPJ0rB6SrDYTrFMirFoUrF8+rGyQrID7rK+5rMM6rO6esEe/sEpqsFR2sGTgsG/gsJnXsMTnsMVZsNCcsN4xsN86sORcsOxxsPL2tAf5tAsdtBWEtBodtDootEDctGKTtHBktHRDtHmntJ0CtL/2tM5AtNXltO85uFfYuFpzuF57uGzouKC4uKgluLQJuLuvuLxbuMaOuNnOvA6rvBB7vBSFvCCkvCd6vDKyvESGvEVbvEdgvFJ0vFRRvHKxvHZevHmtvHq/vH6LvIUfvIzNvJMHvKCAvKWLvLHzvLLMvNEfvOY/vOvovPcwwBFzwBdNwCONwD0DwEjmwGWZwHrWwIfrwImXwJcnwL3IwL3RwNLdwNPAwNXiwNzaxBjpxBwHxEICxFAGxFduxF2DxGLqxHMexHdkxH2fxIjlxJPZxK4SxO89yBILyBR5yBn3yDhwyEGKyFFCyH51yJCKyKbvyKgjyLqUyL1NyL1pyNewzAUbzAerzCCszCEZzDphzEZOzG6kzLEazOaGzOn6zPgmzPnozPnwzP480APf0ASw0Bdq0BtJ0CK+0CVE0DFp0Dn60Fb70Fnk0GZ70H+g0Ifi0LEo0MGx0MJO0NAD0N/H0PzM1BGj1Cym1Hri1IfY1IiQ1Io51J3A1K4F1Oa31Oiy2Agx2Aua2DHP2FV12Ffv2Fsq2Gig2GjD2HFU2JDo2J0T2KNc2MTp2ODh3ES23GZy3Gni3HFE3HSo3If43ImD3J3t3MSc3Mzm3M+W3Nzi3PdW4ANr4Jlx4J0T4KqW4MN34Mvu4NCD4NsQ5BCI5BId5DLL5EDi5Fi45Fjn5F115Hz55H295JKC5JL75J995KQw5LAh5ODF5Ozo5PPE5Pjv5Prt6AOa6BEy6DoS6E6E6FCL6FSX6G3L6H9r6JMJ6KrL6LTI6MkT6OXW7BB77B9y7Hy27JDB7Jvz7Kol7LVQ7OCb8AUb8Ajx8CW38Dll8FJN8FoJ8Ft78GWu8Gex8GvK8HBP8HKM8Ip28M0x8OQm8Od+8O4Q8PVk9ACi9AIo9AnY9A4i9CuM9EKP9HGQ9Hte9H3v9J9U9MJI9Nn79N0G9PMJ9P77+AQu+D9R+E5Y+Ftu+He4+ITy+I8H+NC9+OYa+PHm/AOf/BkQ/BpG/B8Z/EID/GQ6/G6D/I+Q/JNr/KE+/KYh/Kq2/Mc0/N6Q/OXw/PE2|Google:ABoRAPYgBABuBMiwCIvICJ4ICLSxDMQTENmiFCI7FMFOHFP5HPKaIB87IDOJIN+5IPCUJAWIJCk0JJUvJOUPKL2JMOBEMP04NDkWNMfpNN3MOIb3OItZOO7EPChtPDF0PFq0PI0gQKRKRAcLRBAwRLs7SNbVTID7VGAJVGdJWCQpWMtSXDN7YEFaYHBsYLduZJ04aPAXcCh9cDrLdHRGfBnjfC69fNlchKgkiD0kiFQfiMNEkAzIkMr6lB3UlEVglJWglOsslPyamDofmJj7mNKTnE9foLFcpHczqPtFrD6xrGeErOa7sCpDsGpBsJyysNX7sOTVtBMktCOiuHvUuNs4uPSkvN9YwBxqyCrdzKfBzPQR1Dos1PVH2Gxj2Ix52OtG3OVb4Brf5F4b5PBC6E666NUr8Fx38HLq8O+G8Pgy9AME9H2P9PXY9PXo+A/5+Bor+I/K/EEW/JFd|Amazon:AHFHAIYhALs6APNhAPyLCBKlCFf7CGrlCHsPCHw5CISdCJEVCJGjCKa8CMIkDEP5DEfJDJP9DNyRDO6ZEAn5EJaTEK5gEL9nEM4CFArFFJE4GAsbGEi+GHQuHBKwHE1mHJPEHP4rIBCxIKFxIL64INR2IP4AJEzjJM4zKCTJKHP2KO8BLFOdLHH/ME0fNCW+NK+zNNJwOG/0OPc9PFzEPORBQInGQKLbQKnPQLTNQPa8RABJRD1UREIBRGUNRG1/RHtFRLSyRNXMSEPdSF8tSHheSLQjTBdETFP9TGCtTO/AUAfDUJlaUNRcUNznUPXaVCscWAmHWJo+WKjoWOSIXEFaXItrZMnxZM3CaAElaBPzaDfpaFT9aJqHaJ/UaLaRaNv1aPY7bAyabFWxbFaXbGiKbJmdcHCqdFjzdHVIdKfqdMJGdNQjdNY3dOIMdOyyeGyEeKA/eOEDfGFmfGMFfNVmfO3GgAz5gG1xgKY8hChZhEiAhNbQiCm/iHHljBlSjCqFjE67kBGVkCNbkDlfkKgikPgulDqRlFkVlFr8lIWAmCJumMzznMjpoALcoNDcoNKxpAK3pAgBqMp3qOYhrEFqrGO+rMz8sHOcsIuosM/LsPfEsPwNtBB6tHyctLdCtORUuF+YuP6WvNgQwAGVwI1RwJG5wJXPxJUAxJafyGw9yMmyzCKTzJ6izK/jzPc11JEP2L5l2PvW3FTX3JG/3KDQ4Msd4Pco6ExK6Nh+7A3k7Cvr7DFf7IrE7KE48Cct8C+e8E988IFz8KIl8NLx8PCk9AMq+FS4+Pzh/A92/Ekt/GXe/KGD/KZn/NdJ/OnY|Sonos:AAQ8AAj7AA5YNH5cOEILSKa4VCobXKr9YPYgdMpgeCjKgErylJ8+uOk3xDh18PbB+Fwk|HP:AAHmAAHnAAKlAATqAAgCAAiDAAjHAApXAAvNAA2dAA5/AA6zAA8gAA9hABCDABDjABEKABGFABJ5ABMhABTCABVgABY1ABcIABekABhxABj+ABm7ABpLABt4ABzEAB4LAB8pACFaACJkACN9ACSBACWzACZVADBuADDBAFCLAGCwAGjrAIBfAICgAJwCBA48CAAJCC5fDDf3EB90EGBLEGLlELZ2EOfGFFjQFMsZGGAkGKkFHMHeJGoOJL4FJPvjKIAjKJJKKMXILCM6LCfXLEE4LET9LFi5LFnlLHaKMBOLMCSpMI2ZMOFxNAM9NGSpOBazOCLiOGO7OMqEOOqnPEqSPFKCPKgqPNkrQKjwQLA0RB6hRDGSSA/PSJ69SLpOSOpiTM98UGXzUIFAWCCxXGC6XIo4XLkBZDFQZE7XZFEGaLWZbALgbAtebDvlbMIXcFoPdEagdNp4eEhZeKzAeOO1eOfRfE2PfFdYgMFugM5igOgshCr9hDSXhGmThKk+iFH7jNzUlFelmEvhmOf0nHvvnI6ZnLZUoB1IoCu4oEgcoIz9oLPMoNPBpF02qLE7rBYtrOLTrPRmsAzRsCJ6sFrasFzatJm6tLUvtLaGtOJbuIeIuK9nvA/zvOkvvOr6wBgDxDRrxGUWyFrPyMu4yNP/yNnSzD5f0H4o0K0I0L+c1IVk1Mnv2J1n2NOF3Eo+4HDq4HPn5BFb5OdJ6Dk16NjR7I617Jp07LHX8E6k8JIc9DC59DkJ9M5G+A2s+LRq+O38/BW0/D/b|Extreme Networks:AAEwAASWABl3AInJALgdANyyAOArAOYOCOpEDJt4DO1xFLqiGEn4HC1gHJhLIGyKIJ73JB+9JIGFMPhWNIWEQBixQD9DQIgvQLIVQOMXQOdnRC1JROTmSJvVTApOTCMaUAqcWFjNWFnCXA6LYB1WYC10ZMugbANwdGf3eH1TeJajfJWxfKT3gJViiFvdiH4ljEl6kLgylJssnF0SnNyZoMaPpHOrpJeRpMf2pOqOqMZHrE3ZrH+NrO0ysCfPtC1WtKO9tMeZuB4LuFABuHzyuNwovDTWvPMQxBPiyAQMyFH7yGZdyGdeyL412ALA2FSi2IRm2OAW3CM73Dn93LgI3Ls93NzD3OZQ4BxB4KEp5BYT5ETl5Nuu5P2M8Ct88GQm8Jzp9FQk9G6V9M5I9Oq1/AqB|Cambium:AARWMMvHWMF6kBSvkG1itKJcvKmTvOZ8/BFl|MikroTik:AAxCBPQcCFUxGP10JNl2LMgbODJ6SI9aSKmKTF4MZNFUbDtrdE0oeJoYuGn0xK00zC3g0OoR1AHD1Mpt3Cxu5I2M9B5X|Linksys:ABFQABc/ABzfACJ1ADC9CIY7FJGCJPWiMCMDWO9oYDjgdBITgGkalBA+lERStHUOwFYnxEEe2Oxe6J+A7BpZ|Xiaomi:AJ7IAMMKAOwKBBBrBLFnBMgHBM+MBNE6BOWYCBxuCCUlCLM5DAffDB2vDJg4DMb9DO3IDPNGECqzED9EEMGXFEnUFJk+FPZaGAHxGFk2GIdAGPDkHCV1HMzWICXMIDRiIDT7IDs0IEfaIILAIJlSIKYMIPR4JBFFJNM3KBZ/KFkjKGwHKOMfLAuXLA3PLNBmLP5PMAfrMFDONBzwNDkyNICzNLmNNM4AOKTtOMHtOMa9OOYKPBNaPDgkPH9uPK+3QAh3QDE8REo3RL3IRMutSCygSIdZSP2jTAIgTEnjTFWyTGNxTI4ZTODbTOIPTPICUD3GUGQrUI5JUI9MUJg5UKAJUNrWUO74VMceWCBZWESYXEBxXNBuYG7oYKtnZAmAZGMGZKIAZLRzZMwuZN3paE22aMRMaN/dbEg/bPeEcCF/cDpRcF+jcLvpdBV1dCNEdDgidFG6dPL6eAL4eBHceJmHeNhAfANefAOrfB3ZfCrbfEnrfKRJfNZhfP1rgDXBgIePgI+XgK0WgOY8hK7eiC+SiEYEiFLriFTgiGxgiLlRjHo9jKrOjL6+jNnWkCrukHiylBcAlHuulIfglIuTlNMxmBLgmHVSmO6UmPYhmPrjnCj3nC6hnFqBnJmgnJ7VnLzwoIbGpEUZpEvVpFBGpFWQpMO+pMeIpMyzpOKHpP+fqCvVqGqGqJztrB6erMHurOTYrPfzsAvisJxjsOI1tAWhtH6ftMT8uDvMuFOEuJTnuOqYvGGTvGrRvH+kwBaTxAvLxGlAxGq3xHEPyD3czEIQzOte0Jx60K4F0MG/0M7A1Bdh1JcL1KNl1Nlq2DLj2GN12JPU2LBT2M462ON02O2o3DKX3Grn3Lcu4B+I4GJn4IBr4Mz44Nz/5Eba5ITT5Krk5Lyq5NOY6FqL6F+06H7v6IhD6JhH6PeR7DCz7EEY7NCf8Gxd8LQp9Bqc9DCL9GDi9Isy9PXb+EPv+HEM+KRf+KuC/AKW/BmZ/ENF/FuM/GS6/Kn1/MF9/NkI|Sercomm:AA6PAMACDHMpEFByFC5eFH0FGO/ALAgjLJP7NBfdOALePGLwPJhyTPv+VOywYM6GZGdydDdfdJ15eIECeJS0iANIlEoMlPe+pAHerEantKXvvJbl1CEi1GDj4GBm6Btp9GS2|Askey:ABH1ABbjABueACFjACTSACa2AJCWCDPtCGoKCLBVHCTNHLBEJOyZLOrcOIhxTKv4TO3eUF+1dJPaeCntfLczfNuYgHhxiDN0iN58iP62kNPPlA87lDJRlJF/lMLvoGSPoIoGpJczsOq8tHSftIL+tO60wNliyLQizDep1Huw2Pte3Aja4MqU4M7D6Dnf6NEb9FJG9GlC+Fs7/BJj/LTm|Compal:NCzEOEN9VGdRXDU7aAK4kFxErCIFtPJn3FN8|Hitron:AAXKAAfYACZbAPyNDEc9HKvAIGqUMLfUOK0rYGxjZHd9aI8uaLb8dJvoeI33hAt8hJSMkFDKkKrDqE4/rCAusPUwvBQBvD4HvE370O5H2B+Z3DYM8PJJ+B0P+DRa/Fod/Hd7|Espressif (IoT):AEsSAHAHAPtKBIMIBLJHCDqNCDryCJJyCKb3CK0KCLYfCNH5CPngDE6gDIuVDLgVDNx+EAA7EAYcECC6EFHbEFIcEJGoEJe9EKhbELQdEL2jFAgIFCsvFDNcFGOTFMGfGIsOGP40HCkEHGRlHGkgHIuEHI9XHJ3CHMOrHNvUHOTLICVlIEOoIFANIG7xIJupINXCIOWkIOfIJArEJEyrJFh8JGKrJG8oJKFgJLLeJNfrJNzDJOxKKAWlKDcvKFYvKIJqKISFLDroLLy7LPQyMDD5MHb1MIOYMK6kMMb3MMkiMOi5MO2gNF9FNIUYNIZdNJRUNJh6NKuVNLRyNLfaNMk0NM2wOBgrOD5ROES+PA0NPA8CPGEFPHG/PIQnPIofPNx1POJVPOkOQCLYQCvWQEzKQJFRQPUgRBeTRBv2RB1kRHswRLF2RL2NSCfiSDG3SD/aSFUZSJ0xSK/zSMpDSOcpSPbuTBGuTHUlTIQhTMOCTOvWUAKRUHh9VBalVCuIVDIEVEOyVFqmVJ3qWCq9WCvTWIyBWLFFWL8lWM95WObFXAE7XM9/YAGUYFX5ZIkUZLcIZOgzaAlHaCXdaGclaJ3SaLazaMY6aO6PaP5xbC+gbD3YbLRWbMSvbMhAbOIQcAOfcAQdcEvKcK8JcLj2dE29dIkneBw8eCGEeEIceONteO5MfAxffCxnfE+tfHOYfIfOfJ69fNVEfN+hfOixgEVrgFPggGRvgGWZgH06gLVOgPGygPPahA2OhB/ohMe7hMyohPA7hPPrhPcDhPzmiBO/iFamiFchiPFVjEWYjEsUjE8AjIwpjJTfjKq1jL/qjM5OjP1JkBUGkDgMkGSbkHBpkJfVkLM5kNpykOWxlDzGlFHclFTFlKmQlLVVlLl+lOaGmD2umIjgmKMWmMN3mM2smPSrnBOenJbVnJwfnJ5unMwBnOCHoCCmoGAloHZOoIXjoKOzoLdloN1soPJipHudpMuPpM8SpOV8pOlypPAPqAMqqELjqEZ0qEj6qP0HrAv7rA6rrBUYrCdurGeyrKJqrKcErNB0rOvmsD/TsIGEsKYEsKcysLIcsMvYtDpFtEEWtEc1tIoKtKZKtL/ptOYttP61uB8/uHtNuLsRuNYauPAJuPhivBkmvN3CvP9NwEnvwE4wwF2JwM3WxE8zxFu+xJqQxJ5+xNjVxN1XxN7iyCuWyC4YyIVByIp7yMmjyNopyOpxyO2LyPCezFDjzGjHzHtczH4fzI2izLqXzNunzOcy0Jqv0M8T0O921AWS1Ir81IxJ1NTa1On01PmN2BMq2CMy2Dva2IWs2KAd2Lw42L/A2PFb3AZ13App3B7V3E8i3FR13FWx3LTZ3NoM4Fob4HKh4Iz+4JgG4Mfb4OLm5GW45LBj5LMj6AaQ6DHN6D3B6Gjn6Gvq6J9t6NuE6O296PYK6PuZ7AvJ7GJg7GTJ7JTL7Mn/7NYb7No77OM07Pq88AjR8BYd8CT58J6e8PW99BL69C3J9GUL9M+i+AxO+EJK+EPu+Fsb+LO3/AEs/LRn/NxV/OjA/PXE|Raspberry Pi:KM3BLM9niKKemP5UuCfr2Drd3KYy5F8B|Canon:AACFAAIgAA+gAB6PADDEALvBGAysLJ78NJ97QPjfUAPPXGJaYBKLbDx8bPLYdDi3dL/AgAMNhLo7iIcXnDLOpPAfrC/l2Ekv3MLJ9IE59KmX+A1g+KJt|Seiko Epson:AABIACarOBpSOJ2SRNJEUFecWAXZZMbSZOuMaFXUnK7TpNc8pO5XrBgmsOiSvMjM1ICL3IO/3M0v4Lue+CVR+NAn|Brother:ABeHABupAIB3MAVcPCr0lN34sHyOtCIA|Synology:ABEykAnQ|devolo:AAs7MNMtiPymuL70vPKv9AaN|Gigaset:ACEEFLNwWJ7GfC+A|Shelly:hADs|Sophos:ABqMfFocqJFiyE+G|Sonicwall:AAaxABfFGLFpGMJBLLjtwOrk/Dla|Palo Alto:ABsXAIacANonBEcqCANCCDBrCGYfHM+CJAsKNOXsPPowWEk7WHacXFjmYBUrZHzoeG2UfInBfMAlfMeQhNQSjDZ6lFZBoPJhpCeltAwlxCRWyCnIzDjQzF6l0FUz1B1x1Jz01PS+3A6W5KdJ6Jht7GiB9NWK/BAa|Ruijie:AHScEF8CEII9FBRLKND1MA2eSIHUTEloVBZRVCPjWGlsWLS7cELTcIVscIXEdAiqeOy1gAWIjN0wmEprnCumnM6IwKR2wLjmxHCrxLJbyM1VzN8C1DEn2DMq4F1U7Llw8HSN/Fmf|H3C:AL7VAN22BECpBIltBKlZBNelCDo4CDvpCGiNDCd5DDr6EBllED+MEF6uEJD6EJ9PELZeFFF+FIR3FJYtGCFiGMAJHJRoHKs0JBmlJLp5KMl6KOQkLEx9LOGHMF93MHusMICbMLA3MMbXMPUnNGtbNMqBNNyZOJD+OKkcOK2OOK2+PNLlPPXMQHNNQHepQP6VRBr6RHYJSHOXSL09TOIMTOnkUJi4VCveVMb/WLOPWMesXKchXMmZXPeWYNsVZC/HaBl3aJMgbIcgbOLTbOX3cCrXcDqmcFe/cIGFcMbddBsTdDogdEnSdFBOdIXEdK3LdNbLdOrIdOrLeCwpeKE+eKqCeO0lfBeVfB4GfGrXfHo8fN54gGFsgORVhEE8hGVpiCpeiN+ejJRqjJalkAp1kCO0kD+GkF18kHQukOcQkPeylCgulCkvlDuwlKbYlKdImCBEmITBmKktmMWzmPGBnAlxnFTCnOiVoGnZpPp2qMmKrM6SsEQUtNfbuEX0uNT3vCJHvCSSvDHivFo0vNDrxAd4xMBj0Hkv1CXe1KI92Nfz3GVV3NqA5IQp6BX+6Hju7M1M7NpZ8BCQ9HSI9Ol1+DiN/GCb|Tenda:BJXmCEDzUA/1UCtzWNnVsN/BtA87uDoIyDo1zC0h2DIU6GXU|Vantiva:AMt6CH5kCJUqCKfACMf1DAInDP57EBMxEDO/EDaqEGLQEKeTEMJaFJh9FLf4HJ1yHJ7MILABKL6bMDT2MJGPMPyMOBfhOD+zPC2ePILAPJp3PLdLQA/BQHXDRBwSRDLISAAzSBtASEvUSL3OSPfATNdKUAlZUEA1ULufVKZcWCOMWJYwWJg1XCLaXHaVXH19YD0mYNikZBI2ZBuFbD19bFXocAN+cBMBcFqefJpUgCmUgLI0gMargNBKgNrChBfviJ5oiPfHjAT/jFwgjGqNkFhRlATjlGp3mEDUmFJKmFt2mJ1dnAqznJcmoLU8oP9wpFbMpJGxpLHprEylrGL/sJZIsMKHtCoOuF5xuKU1vJtowIAJxCeVxE/VxFCcxOodzAP6zDVAzPPI0FoA0Hia0IqR0LLE1DUd1JJe1Lkv1OLL2Njl3HMG3Otp4DcX4Ihd4Lnl4NvR5L/66M0V7JN97Kgf8EuK9MEU+CDS+Dsd+F5C+NAO+NKs/FKN/JEU/JTj|Philips Hue:ABeIxCmW7LX6/CaM|Vodafone:ACSJCBYFFBRZMOSOYBtSZFn4dDZteOK9gBYFkDVuvBWs5I80|Deutsche Telekom:4K9P|Grandstream:AAuCFEz/wHSt7HTX|EnGenius:iNyWxOPO|Edimax:AAC0AA4uAB8fAFD8CL6sdNo4gB8C|Draytek:AB2qAFB/FEm8|Axis:AECMrMyOuKRP6Ccl|Hikvision:ALyZBAMSBO7NCDvBCFQRCKGJCMyBDHXSEBL7GGjLGIAlJA+bJCj9JDKuJEhFKFe+LKWcNAliPBv4QKy/QLVwRBm2REfMRKZCSHhbTB+GTGLfTL2PTPXcUOU4VIyBVMQVWAP7WFDtXDRbZNuLaG28dD/CgEifgHxigL6vgPWuhJRZhJpAiN45jCLSjOdIlOGsmIsKmJ3lmN+CmPESoP8MpBQ3pCkCpEvZpKRZpNXCrLkvrMtRsP8NtKOCvF4zvJtevK0ovLrCwFF+wFbjwG3txC+QyKcCzBPz1OhT3Af43NJq4Lqt4Mo84N8T5NWL6KDt7Klx7Mic+E38/J/9|Dahua:CO3tFKeLICwFJFJqMN2qOK8pPONrPO+MQBIzQHqkTBG/TJnoXPUaZP0pbBxxdMkpjOm0kAKpmPnMnBRjoL0dqMqHtEw7vDJfwDlaxKrE1EMO4C7+4FCL5CRs9LHC+M4H/F9J/Lad|Tuya:ADN6EFoXENVhGGnYGN5QHJD/IPGyLB27LLRxMEh9OB+NOCzlOKXJPAtZTKkZUIoGUIu5aFctcIl2fPZmgGR8hONCoJIIqIBVqKsYqN28rPh4uAYNvDUewPhTxILhzIy/0DLn0ILo0ILr1KZR2B8S2MgM2NZo2PyS5K7k+Bct/DzX/Gcf";
let OUI_MAP = null;
function ouiVendor(mac) {
  const r = rawMac(mac); if (r.length !== 12) return null;
  if (parseInt(r.slice(0, 2), 16) & 2) return null;   // lokal verwaltet
  if (!OUI_MAP) {
    OUI_MAP = new Map();
    const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    OUI_DATA.split("|").forEach((blk) => {
      const i = blk.indexOf(":"), name = blk.slice(0, i), b = blk.slice(i + 1);
      for (let j = 0; j + 3 < b.length + 1; j += 4) {
        const n = (A.indexOf(b[j]) << 18) | (A.indexOf(b[j + 1]) << 12) | (A.indexOf(b[j + 2]) << 6) | A.indexOf(b[j + 3]);
        OUI_MAP.set(n.toString(16).padStart(6, "0"), name);
      }
    });
  }
  return OUI_MAP.get(r.slice(0, 6)) || null;
}
// Hersteller für eine Liste fremder Netze setzen: v = Hersteller, vInf = aus anderer BSSID desselben Geräts abgeleitet
function setVendors(list) {
  const byG = {};
  list.forEach((f) => { f.vendor = ouiVendor(f.bssid); if (f.vendor) byG[bssGrp(f.bssid)] = f.vendor; });
  list.forEach((f) => { if (!f.vendor) { const g = byG[bssGrp(f.bssid)]; if (g) { f.vendor = g; f.vInf = true; } } });
  return list;
}
const bssGrp = (m) => { const r = rawMac(m); return r.length === 12 ? r.slice(2, 11) : r; };
function radioRows(devs) {
  const out = [];
  devs.filter((d) => d.type === "ap").forEach((a) => {
    const n = devN(a), rs = a.radio_stat || {};
    [["band_24", "24"], ["band_5", "5"], ["band_6", "6"]].forEach(([k, b]) => {
      const r = rs[k]; if (!r) return;
      out.push({
        apId: n.id, ap: n.name, on: n.on, band: b, off: !!r.disabled || !n.on, ch: r.channel, width: r.bandwidth, power: r.power, noise: r.noise_floor, clients: r.num_clients || 0,
        util: { all: r.util_all, tx: r.util_tx, rxIn: r.util_rx_in_bss, rxOther: r.util_rx_other_bss, nonWifi: r.util_non_wifi, unknown: (r.util_unknown_wifi || 0) + (r.util_undecodable_wifi || 0) },
      });
    });
  });
  return out;
}
function rfSummary(rr) {
  const act = rr.filter((r) => !r.off && r.util.all != null);
  if (!act.length) return null;
  const worst = act.reduce((a, r) => (r.util.all > a.util.all ? r : a), act[0]);
  return { avg: Math.round(act.reduce((s, r) => s + r.util.all, 0) / act.length), max: Math.round(worst.util.all), maxAp: worst.ap, maxBand: worst.band, busy: act.filter((r) => r.util.all >= 50).length, radios: act.length };
}
async function viewRf(tok, span) {
  const [d, rogues, cap] = await Promise.all([
    mist(tok, `${site()}/stats/devices?type=all&limit=1000`),
    mist(tok, `${site()}/insights/rogues?type=others&duration=${spanD(span)}&limit=1000`).catch(() => null),
    sleTrend(tok, "site", CONFIG.SITE_ID, "capacity", spanH(span)).catch(() => null),
  ]);
  cache.devs = Array.isArray(d) ? d : cache.devs;
  // fremde WLANs: je BSSID nur der stärkste Eintrag
  const fb = {};
  rows(rogues).forEach((r) => { const k = r.bssid || r.ssid; const x = fb[k]; if (!x || (r.avg_rssi || -200) > (x.avg_rssi || -200)) fb[k] = r; });
  const gid = {};
  const foreign = Object.values(fb).map((r) => ({ ssid: r.ssid || "(versteckt)", bssid: fmtMac(r.bssid), ch: String(parseInt(r.channel, 10) || r.channel || ""), band: chBand(r.channel), rssi: r.avg_rssi != null ? Math.round(r.avg_rssi) : null, aps: r.num_aps || 1, ap: apName(r.ap_mac), apId: (devByMac(r.ap_mac) || {}).id || null,
    grp: (gid[chBand(r.channel) + bssGrp(r.bssid)] = gid[chBand(r.channel) + bssGrp(r.bssid)] || Object.keys(gid).length + 1), heard: r.times_heard || null }))
    .sort((a, b) => (b.rssi || -200) - (a.rssi || -200));
  setVendors(foreign);
  const rrm = await rrmEvents(tok, span).catch(() => null);
  return { span, radios: radioRows(cache.devs), foreign, rogueErr: !rogues, rrm, cap };
}

// ---------- Applikationen (stats/apps/count) ----------
// Mist zählt erkannte Applikationen je Site; gruppierbar nach App, Kategorie, AP, SSID und Client.
// Die Zahlen sind Anzahlen laut Mist (keine Datenmengen).
const appCat = { map: null, p: null };
function loadAppCat(tok) { return appCat.p || (appCat.p = loadAppCat0(tok)); }
async function loadAppCat0(tok) {
  const map = {};
  const [a, b] = await Promise.all([mist(tok, `${site()}/apps`).catch(() => null), mist(tok, `/api/v1/const/applications`).catch(() => null)]);
  [].concat(Array.isArray(b) ? b : [], Array.isArray(a) ? a : []).forEach((x) => { if (x && x.key) map[String(x.key).toLowerCase()] = { name: x.name || x.key, group: x.group || x.category || "" }; });
  appCat.map = map;
}
function appInfo(k) { const x = appCat.map && appCat.map[String(k).toLowerCase()]; return x || { name: String(k).replace(/[_-]+/g, " ").replace(/^\w/, (c) => c.toUpperCase()), group: "" }; }
// Nur das angefragte Feld zählt – Mist liefert bei manchen Gruppierungen (z. B. category) andere Felder mit,
// die sonst fälschlich als Wert erscheinen (etwa eine MAC-Adresse).
const COUNT_KEYS = { ap: ["ap", "ap_mac"], device_mac: ["device_mac", "client_mac"], app: ["app"], ssid: ["ssid"], category: ["category", "app_category"] };
function countVal(r, distinct) {
  for (const k of COUNT_KEYS[distinct] || [distinct]) if (r[k] != null && r[k] !== "") return String(r[k]);
  return r.property != null ? String(r.property) : "";
}
// Zeitraum für App-Zählungen: Zoom-Ausschnitt oder 24 h / 7 Tage bis jetzt (Sekunden)
function appRange(span, z) { const e = now(); return z && z[0] && z[1] ? [Math.floor(z[0] / 1000), Math.floor(z[1] / 1000)] : [e - spanH(span) * 3600, e]; }
async function appsCount(tok, distinct, q, rng) {
  const base = `${site()}/stats/apps/count?distinct=${distinct}&limit=1000${q || ""}`;
  // start/end ist für diesen Endpunkt nicht dokumentiert – lehnt Mist es ab, ohne Zeitraum zählen
  const r = rng ? await mist(tok, `${base}&start=${rng[0]}&end=${rng[1]}`).catch((e) => (/\b400\b/.test(e.message) ? mist(tok, base) : Promise.reject(e))) : await mist(tok, base);
  if (CONFIG.DEBUG) console.log(`apps/count distinct=${distinct}: ` + JSON.stringify(rows(r).slice(0, 3)));
  return rows(r).map((x) => ({ v: countVal(x, distinct), n: Number(x.count) || 0 })).filter((x) => x.v !== "" && x.v !== "null").sort((a, b) => b.n - a.n);
}
const isUnknownApp = (a) => /^(unknown|unbekannt|other)$/i.test(String(a.key || a.v || "")) || /^unknown$/i.test(String(a.name || ""));
function appTop(l) { const a = l.find((x) => !isUnknownApp(x) && !/^unknown$/i.test(appInfo(x.v).name)) || l[0]; return a ? appInfo(a.v).name : ""; }
const appRows = (l) => l.map((x) => { const i = appInfo(x.v); return { key: x.v, name: i.name, group: i.group, n: x.n }; });
const apRows = (l) => l.map((x) => { const d = devByMac(x.v) || cache.devs.find((y) => y.name === x.v); return { name: d ? d.name || fmtMac(d.mac) : fmtMac(x.v), id: d ? d.id : null, n: x.n }; });
const cliRows = (l) => l.map((x) => { const c = cliByMac(x.v); return { mac: rawMac(x.v), cname: c ? cliName(c) : fmtMac(x.v), os: c ? cliN(c).os || cliN(c).mfr || "" : "", n: x.n }; });
// Zeitverlauf: den Zeitraum in Abschnitte teilen und je Abschnitt zählen (Mist hat dafür keine Zeitreihe)
async function appsSeries(tok, rng, q) {
  const n = 12, st = (rng[1] - rng[0]) / n, out = [];
  for (let i = 0; i < n; i += 4) {
    const part = await Promise.all([0, 1, 2, 3].filter((j) => i + j < n).map((j) => { const a = Math.round(rng[0] + (i + j) * st), b = Math.round(rng[0] + (i + j + 1) * st); return appsCount(tok, "app", q, [a, b]).then((l) => ({ t: (a + b) * 500, l })).catch(() => ({ t: (a + b) * 500, l: null })); }));
    out.push(...part);
  }
  return out;
}
function seriesOf(buckets, keys, total) {
  const tot = (l) => l.reduce((x, y) => x + y.n, 0);
  const ok = buckets.filter((b) => b.l);
  // Liefert jeder Abschnitt dieselben Zahlen wie der ganze Zeitraum, beachtet Mist den Zeitraum nicht
  const ignored = ok.length > 1 && ok.every((b) => tot(b.l) === total) && total > 0;
  return { ignored, series: ignored ? null : keys.map((k) => ({ key: k, pts: buckets.map((b) => [b.t, b.l ? (b.l.find((x) => x.v === k) || { n: 0 }).n : null]) })), totals: ignored ? null : buckets.map((b) => [b.t, b.l ? tot(b.l) : null]) };
}
async function viewApps(tok, span, z) {
  await loadAppCat(tok);
  const opt = (p) => p.catch(() => null), rng = appRange(span, z);
  const serP = appsSeries(tok, rng, "").catch(() => null);
  const [apps, cats0, ssids, aps] = await Promise.all([appsCount(tok, "app", "", rng), opt(appsCount(tok, "category", "", rng)), opt(appsCount(tok, "ssid", "", rng)), opt(appsCount(tok, "ap", "", rng))]);
  const al = appRows(apps);
  let cats = cats0 && cats0.length ? cats0.map((x) => ({ name: x.v.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2"), n: x.n })) : null;
  if (!cats) {   // Kategorien selbst aus dem App-Katalog summieren
    const m = {}; al.forEach((a) => { const g = isUnknownApp(a) ? "Nicht erkannt" : a.group || "Ohne Kategorie"; m[g] = (m[g] || 0) + a.n; });
    cats = Object.entries(m).map(([name, n]) => ({ name, n })).sort((a, b) => b.n - a.n);
  }
  const ser = await serP, top = al.filter((a) => !isUnknownApp(a)).slice(0, 5).map((a) => a.key);
  const hist = ser ? seriesOf(ser, top, apps.reduce((x, y) => x + y.n, 0)) : null;
  return {
    span, z: z || null, hist, apps: al, cats,
    ssids: ssids ? ssids.map((x) => ({ ssid: x.v, n: x.n })) : null, aps: aps ? apRows(aps) : null,
  };
}
async function viewApp(tok, key, span, z) {
  await loadAppCat(tok);
  const opt = (p) => p.catch(() => null), q = "&app=" + encodeURIComponent(key), rng = appRange(span, z);
  const serP = appsSeries(tok, rng, q).catch(() => null);
  const [aps, ssids, cl, all] = await Promise.all([opt(appsCount(tok, "ap", q, rng)), opt(appsCount(tok, "ssid", q, rng)), opt(appsCount(tok, "device_mac", q, rng)), opt(appsCount(tok, "app", q, rng))]);
  const i = appInfo(key), ser = await serP, tot = all ? (all.find((x) => x.v === key) || { n: 0 }).n : 0;
  const hist = ser ? seriesOf(ser.map((b) => ({ t: b.t, l: b.l ? b.l.filter((x) => x.v === key) : null })), [key], tot) : null;
  return { span, z: z || null, hist, total: all ? tot : null, key, name: i.name, group: i.group, aps: aps ? apRows(aps) : null, ssids: ssids ? ssids.map((x) => ({ ssid: x.v, n: x.n })) : null, clients: cl ? cliRows(cl) : null };
}

// ---------- Marvis-Minis-Test auslösen (schreibend, nur nach Rückfrage) ----------
async function ask(title, msg, ok) { const a = new Alert(); a.title = tr(title); a.message = tr(msg); a.addAction(tr(ok || "Starten")); a.addCancelAction(tr("Abbrechen")); return (await a.present()) === 0; }
async function askText(title, msg, def) { const a = new Alert(); a.title = tr(title); if (msg) a.message = tr(msg); a.addTextField("", def || ""); a.addAction(tr("Weiter")); a.addCancelAction(tr("Abbrechen")); return (await a.present()) === 0 ? a.textFieldValue(0).trim() : null; }
async function runMiniTest(tok, ev, toast) {
  if (ev.scope === "site") {
    if (!(await ask("Marvis Minis starten?", `Alle konfigurierten Tests laufen jetzt auf der Site „${siteInfo.name}“. Ergebnisse erscheinen nach etwa 1–2 Minuten.`))) return false;
    const r = await mist(tok, `${site()}/synthetic_test`, "POST", {});
    await toast(`Site-Test gestartet${r && r.message ? ": " + r.message : ""}. Ergebnisse folgen in 1–2 Minuten.`);
    return true;
  }
  // Test auf einem Gerät
  const d = cache.devs.find((x) => x.id === ev.id) || (await mist(tok, `${site()}/stats/devices/${ev.id}`).catch(() => null));
  if (!d) throw new Error("Gerät nicht gefunden");
  const isAp = d.type === "ap";
  const types = [["dhcp", "DHCP"], ["dns", "DNS"], ["arp", "ARP (Gateway-Erreichbarkeit)"], ["curl", "Anwendung (HTTP-Abruf)"], ["lan_connectivity", "LAN-Konnektivität (Ping/Traceroute)"]].concat(isAp ? [] : [["speedtest", "Speedtest"]]);
  const i = await pickSheet("Test auf " + (d.name || fmtMac(d.mac)), "Welcher Test soll laufen?", types.map((t) => ({ label: t[1] })), -1);
  if (i < 0) return false;
  const type = types[i][0], body = { type };
  if (type === "dns") { const v = await askText("DNS-Test", "Welcher Hostname soll aufgelöst werden?", "www.juniper.net"); if (!v) return false; body.hostname = v; }
  if (type === "arp") { const v = await askText("ARP-Test", "IP-Adresse (z. B. das Gateway des VLANs)", ""); if (!v) return false; body.ip = v; }
  if (type === "curl") { const v = await askText("HTTP-Test", "Welche URL soll abgerufen werden?", "https://www.juniper.net"); if (!v) return false; body.url = v; }
  if (type === "lan_connectivity") { const v = await askText("LAN-Konnektivität", "Hostname oder IP-Adresse für Ping/Traceroute", "8.8.8.8"); if (!v) return false; body.host = v; body.protocol = "ping"; }
  if (isAp) {   // bei APs ist das VLAN Pflicht – zuletzt getestete VLANs bzw. VLANs der WLANs vorschlagen
    const seen = (ev.vlans || []).filter(Boolean);
    const v = await askText("VLAN", "In welchem VLAN soll der AP testen?" + (seen.length ? " Bisher getestet: " + seen.join(", ") : ""), seen[0] || "");
    if (!v) return false;
    body.vlan_id = /^\d+$/.test(v) ? Number(v) : v;
  }
  if (!(await ask("Test starten?", `${types[i][1]} auf „${d.name || fmtMac(d.mac)}“${body.vlan_id != null ? " in VLAN " + body.vlan_id : ""}.`))) return false;
  await mist(tok, `${site()}/devices/${d.id}/synthetic_test`, "POST", body);
  await toast(`${types[i][1]} läuft auf ${d.name || fmtMac(d.mac)} …`);
  // Ergebnis abfragen (max. ~90 s)
  for (let k = 0; k < 18; k++) {
    await sleep(5000);
    const r = await mist(tok, `${site()}/devices/${d.id}/synthetic_test`).catch(() => null);
    const st = String((r && r.status) || "").toLowerCase();
    if (r && r.type === type && st && !/pending|running|progress|queued|started|init/.test(st)) {
      const m = miniN(r);
      const val = m.type === "speedtest" && m.rx != null ? ` · ↓ ${m.rx} / ↑ ${m.tx} Mbit/s` : m.latency != null ? ` · ${m.latency} ms` : "";
      await toast(`${m.label}: ${m.failed ? "fehlgeschlagen" + (m.reason ? " – " + m.reason : "") : "erfolgreich"}${val}`, m.failed ? "bad" : "ok");
      return true;
    }
  }
  await toast("Test gestartet – das Ergebnis erscheint gleich in der Liste.");
  return true;
}

async function openView(tok, v) {
  switch (v.view) {
    case "clients": return viewClients(tok);
    case "client": return viewClient(tok, v.id, v.span || "1d");
    case "devices": return viewDevices(tok);
    case "ssidmap": return viewSsidMap(tok);
    case "switches": return viewSwitches(tok);
    case "device": return viewDevice(tok, v.id, v.span || "1d");
    case "port": return viewPort(tok, v.id, v.span || "1d");
    case "sites": return viewSites(tok);
    case "sle": return viewSle(tok);
    case "slemetric": return viewSleMetric(tok, v.id);
    case "alarms": return viewAlarms(tok);
    case "events": return viewEvents(tok);
    case "minis": return viewMinis(tok);
    case "timeline": return viewTimeline(tok, v.span || "1d");
    case "apps": return viewApps(tok, v.span || "1d", v.z);
    case "rf": return viewRf(tok, v.span || "1d");
    case "settings": return settingsState();
    case "tenant": return settingsState();
    case "subs": return viewSubs(tok);
    case "lictype": return viewLicType(tok, v.id);
    case "topology": return topoGet(tok, true);
    case "firmware": return viewFirmware(tok).then((r) => { const all = knownAll(); return Object.assign({}, r, { list: r.list.map((x) => { const k = x.here && fwKn(all, x); return k ? Object.assign({}, x, { kn: [k] }) : x; }) }); });
    case "interview": return viewInterview();
    case "known": return viewKnown();
    case "changes": return viewChanges();
    case "news": return { version: VERSION, notes: RELEASE_NOTES.map((n) => ({ v: n.v, date: n.date, items: LANG === "en" ? n.en : n.de })) };
    case "history": return viewHistory(tok, v.span || "1d");
    case "app": return viewApp(tok, v.id, v.span || "1d", v.z);
  }
  throw new Error("Unbekannte Ansicht " + v.view);
}

// ------------------------- SSIDs je Access Point ----------------------
// Quelle ist wlans/derived: alle WLANs, die an der Site gelten, mit Vorlage und Zuordnung. Mist nennt je Access Point nur die Anzahl, nicht die SSIDs.
// Ob ein WLAN für einen Access Point gilt, ergibt sich aus ap_ids, Labels (WxTags mit Access Points) und dem Profilfilter der Vorlage.
// Vorlagen und Labels werden nur geholt, wenn ein WLAN darauf verweist, und wie die Profilnamen 10 Minuten gemerkt
const WLC = {};
const wlKeep = (tok, path) => { const x = WLC[path]; if (x && Date.now() - x.t < 600e3) return x.p; const p = mist(tok, path).then(rows); WLC[path] = { t: Date.now(), p }; p.catch(() => delete WLC[path]); return p; };
const wlBands = (w) => (w.bands && w.bands.length ? w.bands : [w.band || "24", "5"]).map(String).filter((x) => /^(24|5|6)$/.test(x));
async function wlanCfg(tok) {
  const O = `/api/v1/orgs/${CONFIG.ORG_ID}`, all = rows(await mist(tok, `${site()}/wlans/derived?resolve=true`)).filter((w) => w.ssid), wl = all.filter((w) => w.enabled !== false);
  let terr = ""; const map = (l) => new Map(l.map((x) => [x.id, x])), need = (f) => wl.some(f), tagged = (w) => w.apply_to === "wxtags";
  const [tpl, t1, t2] = await Promise.all([
    need((w) => w.template_id) ? wlKeep(tok, `${O}/templates?limit=1000`).catch((e) => { terr = e.message; return []; }) : [],
    need((w) => tagged(w) && w.for_site !== false && !w.template_id) ? wlKeep(tok, `${site()}/wxtags?limit=1000`).catch(() => []) : [],
    need((w) => tagged(w) && (w.for_site === false || w.template_id)) ? wlKeep(tok, `${O}/wxtags?limit=1000`).catch(() => []) : [],
  ]);
  return { wl, off: new Set(all.map((w) => w.ssid).filter((s) => !wl.some((w) => w.ssid === s))).size, terr, tpl: map(tpl), tag: map(t1.concat(t2)) };
}
// Herkunft: Ein WLAN ist entweder in der Org angelegt (WLAN-Vorlage) oder an der Site. 1 = Org, 2 = Site
const wlSrc = (w) => (w.template_id || w.for_site === false ? 1 : 2);
// Gilt das WLAN für diesen Access Point? 1 ja, 0 nein, -1 nicht auflösbar. Einzelne Access Points, Labels und Profilfilter schränken nur ein, sie sind keine Herkunft
function wlanAt(c, w, d) {
  const t = w.template_id ? c.tpl.get(w.template_id) : null; let st = 1;
  if (t && t.filter_by_deviceprofile) { const p = t.deviceprofile_ids || []; if (!p.length) st = -1; else if (!p.includes(d.deviceprofile_id)) return 0; }
  if (w.apply_to === "aps") return (w.ap_ids || []).includes(d.id) ? st : 0;
  if (w.apply_to !== "wxtags") return st;
  let open = !(w.wxtag_ids || []).length, hit = false;
  (w.wxtag_ids || []).forEach((id) => { const g = c.tag.get(id); if (!g || g.type !== "match" || g.match !== "ap_id") { open = true; return; } if ((g.values || []).includes(d.id) !== (g.op === "not_in")) hit = true; });
  return hit ? st : open ? -1 : 0;
}
async function viewSsidMap(tok) {
  let err = "", perr = "";
  const [dv, c] = await Promise.all([viewDevices(tok), wlanCfg(tok).catch((e) => { err = e.message; return null; })]);
  const raw = new Map(cache.devs.map((d) => [d.id, d])), aps = dv.list.filter((d) => d.type === "ap"), cols = new Map(), pid = (d) => raw.get(d.id).deviceprofile_id || "", rad = radioRows(cache.devs);
  const pn = aps.some(pid) ? new Map((await wlKeep(tok, `/api/v1/orgs/${CONFIG.ORG_ID}/deviceprofiles?type=ap&limit=1000`).catch((e) => { perr = e.message; return []; })).map((p) => [p.id, p.name || ""])) : new Map();
  const list = aps.map((d) => {
    const rs = rad.filter((r) => r.apId === d.id), m = new Map();
    (c ? c.wl : []).forEach((w) => {
      const st = wlanAt(c, w, raw.get(d.id)), src = wlSrc(w); if (!st) return;
      const b = wlBands(w), s = st < 0 || (d.on && !rs.length) ? 0 : rs.some((r) => !r.off && b.includes(r.band)) ? 2 : 1, o = m.get(w.ssid);   // 2 strahlt aus, 1 eingerichtet, 0 nicht auflösbar
      if (!cols.has(w.ssid)) cols.set(w.ssid, { ssid: w.ssid, n: 0, plan: false });
      if (w.schedule && w.schedule.enabled) cols.get(w.ssid).plan = true;
      m.set(w.ssid, !o || s > o[0] ? [s, src] : s === o[0] ? [s, o[1] | src] : o);   // mehrere WLANs mit gleicher SSID, etwa eines je Band oder je eines aus Org und Site
    });
    return { d, rs, m };
  });
  list.forEach((x) => x.m.forEach((v, s) => { if (v[0] === 2) cols.get(s).n++; }));
  const L = [...cols.values()].sort((a, b) => b.n - a.n || a.ssid.localeCompare(b.ssid)), ix = new Map(L.map((x, i) => [x.ssid, i]));
  return {
    err, perr, terr: c ? c.terr : "", off: c ? c.off : 0, cols: L, bands: ["24", "5", "6"].filter((b) => rad.some((r) => r.band === b)),
    // c: [Spalte, Zustand, Herkunft]
    list: list.map((x) => ({ id: x.d.id, name: x.d.name, on: x.d.on, sg: pn.get(pid(x.d)) || "", kn: x.d.kn, pw: x.rs.map((r) => ({ b: r.band, off: r.off, p: r.power })), c: [...x.m].map(([s, v]) => [ix.get(s), v[0], v[1]]) })),
  };
}
// ------------------------- Bekannte Themen in den Berichten -----------
// Vor dem PDF-Bericht fragt das Dashboard, welche Themen schon bewusst sind. Antworten liegen je Site in einer Datei:
// { "<Thema>": { c: Kommentar, r: "JJJJ-MM-TT" (Review), at: Zeitpunkt, t: Text des Themens, m: Umfang { id: Zahl } } }
const knownPath = () => fm.joinPath(fm.documentsDirectory(), `${KCP}_known_${DEMO ? "demo" : CONFIG.SITE_ID}.json`);
const isoDay = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const inMonths = (n) => { const d = new Date(), t = d.getDate(); d.setHours(12); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(t, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return isoDay(d); };
// Lokaler Gesamtstand, gelöschte Themen als { del: 1, at }, damit ein anderes Gerät sie nicht zurückbringt. x = spätestes Review, das es je gab
function knownRaw(txt) {
  let m = {}; try { m = JSON.parse(txt == null ? (fm.fileExists(knownPath()) ? fm.readString(knownPath()) : "{}") : txt) || {}; } catch (e) { console.log("Bekannte Themen: " + e.message); }
  const old = isoDay(new Date(Date.now() - 180 * 864e5)); Object.keys(m).forEach((k) => { const e = m[k]; if (!e || !e.r || (e.x > e.r ? e.x : e.r) < old) delete m[k]; }); return m;   // ein halbes Jahr nach dem Review vergessen
}
const knownAll = () => Object.fromEntries(Object.entries(knownRaw()).filter((x) => !x[1].del));
const knownJson = (m) => JSON.stringify(Object.fromEntries(Object.keys(m).sort().map((k) => [k, m[k]])));
// iCloud: Ordner „Mist Dashboard“ in Scriptable. Jedes Gerät schreibt nur seine eigene Datei und liest alle, je Thema gilt die neueste Antwort.
// So können sich zwei Geräte nicht überschreiben. Der Dateiname nutzt die Site-ID
function knownDevice() { const p = fm.joinPath(fm.documentsDirectory(), KCP + "_device.txt"); let s = ""; try { if (fm.fileExists(p)) s = String(fm.readString(p)); } catch (e) {} if (!/^[a-z0-9]{8}$/.test(s)) { s = (Math.random().toString(36).slice(2) + "00000000").slice(0, 8); fm.writeString(p, s); } return s; }
async function knownSync() {
  if (DEMO) { knC.cl = ""; return; }
  const path = knownPath(), k0 = knSite(); let all, cl = "ok", ic, dir;
  try { ic = FileManager.iCloud(); dir = ic.joinPath(ic.documentsDirectory(), "Mist Dashboard"); } catch (e) { console.log("iCloud: " + e.message); knC.cl = "off"; return; }
  try {
    const pre = ("known_" + CONFIG.SITE_ID).replace(/[^\w-]/g, "-") + "_", own = pre + knownDevice() + ".json"; let mine = null;
    const names = ic.fileExists(dir) ? [...new Set(ic.listContents(dir).map((n) => String(n).replace(/^\.(.+)\.icloud$/, "$1")))].filter((n) => n.startsWith(pre) && /^[a-z0-9]{8}( \d+)?\.json$/.test(n.slice(pre.length))) : [];   // „.name.icloud“ = noch nicht geladen
    const txt = await Promise.all(names.map(async (n) => {
      const f = ic.joinPath(dir, n);
      try { if (!ic.fileExists(f) || !ic.isFileDownloaded(f)) await Promise.race([ic.downloadFileFromiCloud(f), sleep(8000).then(() => { throw new Error("Zeit"); })]); const s = ic.readString(f); JSON.parse(s); return s; } catch (e) { console.log("iCloud " + n + ": " + e.message); cl = "part"; return null; }
    }));
    if (knSite() !== k0) return; all = knownRaw();   // erst jetzt lesen: Während des Wartens kann eine Antwort gespeichert worden sein
    txt.forEach((s, i) => { if (s == null) return; if (names[i] === own) mine = s; const m = knownRaw(s); Object.keys(m).forEach((k) => { if (!all[k] || (m[k].at || 0) > (all[k].at || 0)) all[k] = m[k]; }); });
    const js = knownJson(all); if (Object.keys(all).length || fm.fileExists(path)) fm.writeString(path, js);
    if (mine !== js && (mine != null || js !== "{}")) { if (!ic.fileExists(dir)) ic.createDirectory(dir, true); ic.writeString(ic.joinPath(dir, own), js); }
  } catch (e) { console.log("iCloud: " + e.message); cl = "off"; }
  knC.cl = cl;
}
// Themen, die je Switch beantwortet werden. Schlüssel „Thema|Switch“, Texte für mehrere Ports und für einen
const KN_GRP = {
  flap: ["Switch-Ports mit Link-Abbrüchen in 24 h", "Switch-Port mit Link-Abbrüchen in 24 h"], err: ["Switch-Ports mit Fehlerzählern", "Switch-Port mit Fehlerzählern"], dup: ["Switch-Ports im Halbduplex", "Switch-Port im Halbduplex"],
};
const grpT = (g, n) => Number(n).toLocaleString(LANG === "en" ? "en-GB" : "de-DE") + " " + tr(KN_GRP[g][n === 1 ? 1 : 0]);
const alKey = (a) => ["al", a.type].concat((a.devs || []).map((x) => String(x.id || x.name)).sort()).join("|"), offKey = (x) => "off|" + x.id + "|" + x.name;
const errN = (p) => (p.rxErr || 0) + (p.txErr || 0), fwTopic = (x) => "fw|" + x.type + "|" + (x.model || ""), slePc = (v) => 100 - Math.round(v * 100);
function portSpans(ids) {
  const g = new Map(); ids.forEach((id) => { const m = /^(.*?)(\d+)$/.exec(String(id)), k = m ? m[1] : "=" + id; if (!g.has(k)) g.set(k, []); if (m) g.get(k).push(Number(m[2])); });
  return [...g.keys()].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((k) => {
    if (k[0] === "=") return k.slice(1);
    const s = [...new Set(g.get(k))].sort((a, b) => a - b), o = []; s.forEach((n) => { const l = o[o.length - 1]; if (l && l[1] === n - 1) l[1] = n; else o.push([n, n]); });
    return k + o.map((x) => (x[0] === x[1] ? x[0] : x[0] + (x[1] === x[0] + 1 ? ", " : "–") + x[1])).join(", ");
  });
}
// Erklärung zu einem Eintrag der Oberfläche. m = was der Eintrag betrifft, null = dazu gibt es keine Antwort
function knownOf(all, k, m) {
  const g = k.split("|")[0], e = all[k] || (KN_GRP[g] && all[g]); if (!e) return null;
  const ids = Object.keys(m).filter((x) => !/^([ve]:.*|[tvx])$/.test(x)); if (ids.length && !ids.some((x) => (e.m || {})[x] != null)) return null;
  const s = knownState(e, { k, m }); return { c: s.c, r: s.r, st: s.st, why: s.why || "" };
}
const kExp = (t, s) => (s ? Object.assign({ src: "k", t }, s) : null);   // aus den bekannten Themen
const cExp = (a) => ({ src: "c", t: a.title, st: a.acked ? "clr" : "", note: a.note, user: a.user, at: a.ackT || a.t });   // in Mist am Alarm hinterlegt
// In Mist bestätigte oder kommentierte Alarme eines Geräts. „Offline“-Alarme zählen nur, solange das Gerät offline ist
const alHand = (a) => !!(a.note || a.user), AL_OFF = /down|disconnect|offline|unreachable/i;
const devAl = (d) => (cache.al.s === CONFIG.SITE_ID ? cache.al.l : []).filter((a) => alHand(a) && a.devs.some((x) => x.id === d.id) && (!d.on || !AL_OFF.test(a.type))).slice(0, 3).map(cExp);
function alKeep(l) { const o = cache.al.s === CONFIG.SITE_ID ? cache.al.l : [], ids = new Set(l.map((a) => a.id)), w = Date.now() - 7 * 864e5; cache.al = { s: CONFIG.SITE_ID, l: l.concat(o.filter((a) => !ids.has(a.id) && a.t > w)) }; return l; }
const alKn = (all, a) => [!a.acked && a.sev === "critical" ? kExp("Kritischer Alarm", knownOf(all, alKey(a), { x: 1 })) : null, alHand(a) ? cExp(a) : null].filter(Boolean);
const portKn = (all, p, flaps) => { const q = (g) => knownOf(all, g + "|" + p.swId, { [p.swId + "|" + p.id]: 1 }); return [errN(p) > 0 && kExp("Fehlerzähler", q("err")), flaps > 0 && kExp("Link-Abbrüche", q("flap")), p.up && p.duplex === false && kExp("Halbduplex", q("dup"))].filter(Boolean); };
const fwKn = (all, x) => (!x ? null : x.kind === "upd" ? kExp("Firmware-Update empfohlen", knownOf(all, fwTopic(x), Object.assign({ [String(x.id)]: 1 }, x.rec ? { ["v:" + x.rec]: 1 } : {}))) : x.kind === "fail" ? kExp("Firmware-Update fehlgeschlagen", knownOf(all, "fwfail", { [String(x.id)]: 1 })) : null);
// Erklärungen zu einem Gerät, in Listen und auf der Geräteseite gleich. pq = belegter Anteil des PoE-Budgets, raw = Gerät aus Mist für die Firmware
const devKn = (all, d, pq, raw) => [!d.on && kExp("Gerät offline", knownOf(all, offKey(d), { t: d.seen || 0 })), pq >= 0.75 && kExp("PoE-Budget", knownOf(all, "poe|" + d.id, { v: pq >= 0.9 ? 2 : 1 })), raw && fwC.key === fwKey() && fwC.rec && fwType(raw.type) ? fwKn(all, fwRow(raw, CONFIG.SITE_ID)) : null].filter(Boolean).concat(devAl(d));
const poeQ = (p) => (p && p.max ? p.draw / p.max : 0);
const sleKn = (all, k, v) => (v < 0.8 ? [kExp("Service Level", knownOf(all, "sle|" + k, { v: slePc(v) }))].filter(Boolean) : []);
const licKey = (i) => "lic|" + i.type + "|" + i.k, licM = (i) => (i.k === "over" ? { v: i.over } : { ["e:" + isoDay(new Date(i.t1))]: 1 });
const licKn = (all, l) => (l || []).map((i) => kExp("Subscription", knownOf(all, licKey(i), licM(i)))).filter(Boolean);
// Die Punkte unter „Was Aufmerksamkeit braucht“. k = woran ein Thema wiedererkannt wird, m = Umfang
function repPoints(R) {
  const T = (s) => tr(s), LOC = LANG === "en" ? "en-GB" : "de-DE", o = R.ov, sw = R.sw, out = [], ids = (l) => Object.fromEntries(l.map((x) => [x, 1])), nf = (n) => Number(n).toLocaleString(LOC), W = (x) => (Math.round(x * 10) / 10).toLocaleString(LOC) + " W";
  const ago = (t) => { if (!t) return "–"; const m = Math.round((Date.now() - t) / 60000), x = m < 60 ? m + " min" : m < 2880 ? Math.round(m / 60) + " h" : Math.round(m / 1440) + (LANG === "en" ? " days" : " Tagen"); return LANG === "en" ? x + " ago" : "vor " + x; };
  // l = Einzelheiten für die Fragen vor dem Bericht: v + id öffnen die Ansicht, err/nb/desc/x werden angezeigt
  const PMAX = 200, dev = (x, ...i) => ({ v: x.id ? "device" : "", id: String(x.id || ""), t: x.name, x: i.filter(Boolean) }), prt = (id, p) => ({ v: "port", id: id + "|" + p.id, t: "Port " + p.id, err: errN(p) ? [p.rxErr ? nf(p.rxErr) + " " + T("RX-Fehler") : "", p.txErr ? nf(p.txErr) + " " + T("TX-Fehler") : ""].filter(Boolean).join(", ") : "", nb: p.nb || "", desc: p.nb ? "" : p.usage || "", x: [p.flaps ? nf(p.flaps) + " " + T(p.flaps === 1 ? "Abbruch in 24 h" : "Abbrüche in 24 h") + (p.flapT ? ", " + T("zuletzt") + " " + ago(p.flapT) : "") : "", p.duplex === false && p.up ? T("Halbduplex") : "", p.disabled ? T("deaktiviert") : p.up ? T("aktiv") : T("inaktiv")].filter(Boolean) });
  const add = (k, tone, t, m, sec, l) => out.push({ k, tone, t, m: m || { x: 1 }, sec: !!sec, l: (l || []).slice(0, PMAX) }), grp = (k, g, tone, sw, id, l, m, sec) => out.push({ k: k + "|" + id, g, sw, n: l.length, d: portSpans(l.map((p) => p.id)).join(", "), tone, t: sw + ": " + grpT(g, l.length), m, sec: !!sec, l: l.slice(0, PMAX).map((p) => prt(id, p)) }), DT = { ap: "Access Point", switch: "Switch", gateway: "Gateway" };
  (o.offline || []).forEach((x) => add(offKey(x), "c", (DT[x.type] || "Gateway") + " " + x.name + " " + T("ist offline") + " (" + T("zuletzt gesehen") + " " + ago(x.seen) + ")", { t: x.seen || 0 }, 0, [dev(x, x.model, x.ip)]));
  const pc = (v) => Math.round(v * 100) + " %";
  (o.alarms || []).filter((a) => a.sev === "critical" && !a.acked).slice(0, 5).forEach((a) => add(alKey(a), "c", T("Kritischer Alarm:") + " " + a.title + (a.devs && a.devs.length ? " (" + a.devs.map((x) => x.name).slice(0, 3).join(", ") + ")" : ""), null, 0, [{ v: "alarms", id: a.id, t: a.devs && a.devs.length ? a.devs.map((x) => x.name).slice(0, 4).join(", ") : a.title, x: [T("seit") + " " + ago(a.first || a.t).replace(/^vor /, "").replace(/ ago$/, "")].concat(a.count > 1 ? nf(a.count) + "×" : []) }]));
  (o.sle || []).filter((m) => m.value < 0.8).forEach((m) => add("sle|" + m.key, m.value < 0.6 ? "c" : "w", T("Service Level") + " " + T(m.label) + ": " + pc(m.value) + (m.top ? " – " + T("Ursache:") + " " + m.top : ""), { v: slePc(m.value) }, 0, [{ v: "slemetric", id: m.key, t: T(m.label), x: [T("Mittel der letzten 24 h")] }]));
  if (sw) {
    sw.list.filter((x) => x.on && poeQ(x.poe) >= 0.75).forEach((x) => { const c = poeQ(x.poe) >= 0.9; add("poe|" + x.id, c ? "c" : "w", T("PoE-Budget") + " " + x.name + ": " + Math.round(poeQ(x.poe) * 100) + " % " + T("belegt") + " (" + W(x.poe.draw) + " " + T("von") + " " + W(x.poe.max) + ")", { v: c ? 2 : 1 }, 0, [dev(x, x.model, x.poePorts ? nf(x.poePorts) + " " + T("Ports mit PoE") : "")]); });
    const by = (k, l) => { const m = new Map(); l.forEach((p) => { if (!m.has(p.swId)) m.set(p.swId, []); m.get(p.swId).push(p); }); m.forEach((x, id) => grp(k, k, "w", x[0].sw, id, x, ids(x.map((p) => id + "|" + p.id)))); };
    by("flap", sw.ports.filter((p) => p.flaps > 0)); by("err", sw.ports.filter((p) => errN(p) > 0)); by("dup", sw.ports.filter((p) => p.up && p.duplex === false));
  }
  const rf = o.kpi.rf; if (rf && rf.max >= 70) { const t = (((o.rfp || {}).top) || []).slice(0, 3); add("rf", "w", T("Hohe Kanalauslastung: max.") + " " + rf.max + " %", { v: rf.max }, 0, t.map((r) => ({ v: r.apId ? "device" : "", id: String(r.apId || ""), t: r.ap, x: [r.util + " %", (r.band === "24" ? "2,4" : r.band) + " GHz", T("Kanal") + " " + (r.ch || "–")] }))); }
  const mf = o.minisF || []; if (mf.length) { const n = mf.reduce((s, x) => s + x.n, 0); add("minis", "c", nf(n) + " " + T(n === 1 ? "Marvis-Minis-Test fehlgeschlagen" : "Marvis-Minis-Tests fehlgeschlagen"), ids(mf.map((x) => x.type + "|" + (x.devId || x.dev))), 0, mf.map((x) => ({ v: x.devId ? "device" : "", id: String(x.devId || ""), t: x.dev, err: T(x.label), x: [nf(x.n) + "×", x.reason, x.vlan ? "VLAN " + x.vlan : ""].filter(Boolean) }))); }
  if (R.fw && !R.fw.part) {
    const f = R.fw.list.filter((x) => x.kind === "fail"), up = (l) => l.map((x) => dev(x, (x.ver || "–") + (x.rec ? " → " + x.rec : ""), x.st ? String(x.st).replace(/_/g, " ") : "")), g = new Map();
    if (f.length) add("fwfail", "c", nf(f.length) + " " + T(f.length === 1 ? "Firmware-Update fehlgeschlagen" : "Firmware-Updates fehlgeschlagen"), ids(f.map((x) => String(x.id))), 0, up(f));
    R.fw.list.filter((x) => x.kind === "upd").forEach((x) => { const k = fwTopic(x); if (!g.has(k)) g.set(k, []); g.get(k).push(x); });
    g.forEach((l, k) => add(k, "w", T("Firmware-Update empfohlen:") + " " + nf(l.length) + " × " + (DT[l[0].type] || "Gateway") + (l[0].model ? " " + l[0].model : "") + (l[0].rec ? ", " + T("Version") + " " + l[0].rec : ""), Object.assign(ids(l.map((x) => String(x.id))), l[0].rec ? { ["v:" + l[0].rec]: 1 } : {}), 0, up(l)));
  }
  ((o.lic && o.lic.issues) || []).forEach((i) => add(licKey(i), i.tone === "c" ? "c" : "w", T("Subscription:") + " " + T(i.text), licM(i), 0, [{ v: "lictype", id: i.type, t: i.type, x: i.t1 ? [T("Ablauf") + " " + new Date(i.t1).toLocaleDateString(LOC, { day: "2-digit", month: "2-digit", year: "numeric" })] : [] }]));
  return out;
}
// Für den Bericht: Switches mit gleicher Antwort zu einem Punkt zusammenfassen. Namen stehen dabei, wenn nicht alle Switches des Themas gemeint sind
function repMerge(l) {
  const out = [], all = {}; l.forEach((p) => { if (p.g) all[p.g] = (all[p.g] || 0) + 1; });
  l.forEach((p) => { const x = p.g && p.n0.st !== "more" && out.find((y) => y.g === p.g && y.n0.st === p.n0.st && y.n0.c === p.n0.c && y.n0.r === p.n0.r); if (x) { x.sws.push(p.sw); x.n += p.n; } else out.push(Object.assign({}, p, p.g ? { sws: [p.sw] } : {})); });
  out.forEach((p) => { if (p.g) { const s = p.sws; p.who = all[p.g] === s.length ? "" : s.slice(0, 4).join(", ") + (s.length > 4 ? " + " + (s.length - 4) : ""); p.t = (p.who ? p.who + ": " : "") + grpT(p.g, p.n); } }); return out;
}
// Stand eines Themens: "" = noch keine Antwort, "ok" = bekannt, "due" = Review fällig, "more" = Umfang gewachsen
function knownState(e, p) {
  if (!e) return { st: "" }; const b = { c: e.c || "", r: e.r }; if (isoDay(new Date()) >= e.r) return Object.assign(b, { st: "due" });
  if (!p) return Object.assign(b, { st: "ok" }); const a = e.m || {}, K = p.k.split("|")[0], tol = K === "off" ? 36e5 : K === "rf" ? 14 : K === "sle" ? 5 : 0, n = Object.keys(p.m).filter((k) => p.m[k] > (a[k] || 0) + (a[k] == null ? 0 : tol));
  if (!n.length) return Object.assign(b, { st: "ok" }); const d = n.filter((k) => !/^[ve]:/.test(k));
  const why = K === "off" ? tr("Seitdem erneut offline") : K === "sle" ? tr("Seitdem weiter gesunken") : K === "poe" || K === "rf" || K === "lic" && p.m.v != null ? tr("Seitdem weiter gestiegen") : K === "lic" ? tr("Neues Ablaufdatum") : !d.length ? tr("Neue empfohlene Version") : d.length + " " + tr("seitdem dazugekommen");
  return Object.assign(b, { st: "more", why });
}
// Zuletzt gezeigte Themen: knC.R = gesammelte Berichtsdaten, l = [{ k, p }] in der Reihenfolge der Ansicht
const knC = { key: "", R: null, l: [], cl: "" };
// Antworten anderer Geräte einmal je Site im Hintergrund holen, damit die Erklärungen im Dashboard auch ohne Bericht aktuell sind
let knBg = ""; function knownBg() { const k = knSite(); if (DEMO || knBg === k) return; knBg = k; knownSync().catch((e) => console.log("iCloud: " + e.message)); }
const knSite = () => (DEMO ? "demo|" : "") + CONFIG.SITE_ID;
function knownAsk(R) {   // true = es gibt Themen ohne gültige Antwort
  const all = knownAll(), seen = new Set(); knC.R = R; knC.key = knSite();
  knC.l = repPoints(R).filter((p) => !seen.has(p.k) && seen.add(p.k)).map((p) => ({ k: p.k, p })); return knC.l.some((x) => knownState(all[x.k], x.p).st !== "ok");
}
function viewInterview() {
  if (!knC.R || knC.key !== knSite()) throw new Error(tr("Bitte den Bericht neu starten."));
  const all = knownAll(); return { ask: 1, cl: knC.cl, min: isoDay(new Date(Date.now() + 864e5)), def: inMonths(3), q: [1, 3, 6, 12].map((n) => [n, inMonths(n)]), list: knC.l.map((x, i) => Object.assign({ i, t: x.p.t, tone: x.p.tone, sec: x.p.sec, l: x.p.l }, x.p.g ? { g: x.p.g, sw: x.p.sw, n: x.p.n, d: x.p.d, gt: KN_GRP[x.p.g].map(tr) } : {}, knownState(all[x.k], x.p))) };
}
async function viewKnown() {
  await knownSync();
  const all = knownAll(); knC.R = null; knC.key = knSite(); knC.l = Object.keys(all).sort((a, b) => (all[a].r < all[b].r ? -1 : 1)).map((k) => ({ k, p: null }));
  return { ask: 0, cl: knC.cl, min: isoDay(new Date(Date.now() + 864e5)), def: inMonths(3), q: [1, 3, 6, 12].map((n) => [n, inMonths(n)]), list: knC.l.map((x, i) => Object.assign({ i, t: all[x.k].t || x.k, tone: "n", sec: false }, KN_GRP[x.k.split("|")[0]] ? { g: x.k.split("|")[0], gt: KN_GRP[x.k.split("|")[0]].map(tr) } : {}, knownState(all[x.k], null))) };
}
// l = [{ i, on, c, r }] aus der Oberfläche; c = null heißt Kommentar unverändert
async function knownSave(l) {
  if (knC.key !== knSite()) throw new Error(tr("Die Site wurde inzwischen gewechselt.")); if (!l || !l.length) return 0;
  const all = knownRaw(), max = (a, b) => (a > b ? a : b); l.forEach((e) => {
    const x = knC.l[e.i]; if (!x) return; const o0 = all[x.k] || {}, o = o0.del ? {} : o0; if (!e.on) { if (o.r) all[x.k] = { del: 1, at: Date.now(), r: o.r, x: max(o.x || "", o.r) }; return; }
    let c = e.c == null ? o.c || "" : String(e.c).trim().slice(0, 500);
    if (e.c != null && ANON) [...anon.rev.entries()].sort((a, b) => b[0].length - a[0].length).forEach(([p, v]) => { if (p.length > 3 && c.includes(p)) c = c.split(p).join(v); });   // Platzhalter nicht speichern
    const r = /^\d{4}-\d\d-\d\d$/.test(e.r || "") ? e.r : inMonths(3); all[x.k] = { c, r, x: max(max(o0.x || "", o0.r || ""), r), at: Date.now(), t: x.p ? x.p.t : o.t, m: x.p ? x.p.m : o.m };
  });
  fm.writeString(knownPath(), knownJson(all)); await knownSync(); return l.length;
}
const knDay = (r) => { const p = String(r).split("-"); return new Date(+p[0], p[1] - 1, +p[2], 12).toLocaleDateString(LANG === "en" ? "en-GB" : "de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }); };
// Satz unter einem Thema im PDF
function knownText(n) {
  const c = n.c ? String(n.c).replace(/\s+/g, " ") : "", T = (s) => tr(s);
  if (n.st === "ok") return T("Bekannt") + (c ? ": " + c : "") + " (" + T("Review am") + " " + knDay(n.r) + ")";
  return (n.st === "due" ? T("Review fällig seit") : n.why) + (n.st === "due" ? " " + knDay(n.r) : "") + (c ? ". " + T("Bisheriger Kommentar:") + " " + c : "");
}
// ------------------------- PDF-Bericht --------------------------------
// Eigener, schlanker PDF-Erzeuger (A4, Helvetica, WinAnsi) – keine Bibliothek, kein Netzwerk nötig.
const PDF_W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const PDF_MAP = { "€": 128, "‚": 130, "„": 132, "…": 133, "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "™": 153 };
const PDF_SUB = { "≥": ">=", "≤": "<=", "→": "->", "←": "<-", "↑": "", "↓": "", "≈": "~", "›": ">", "‹": "<", "✓": "", "✕": "x", "−": "-", "\u202f": " ", "\u2009": " ", "\u00a0": " " };
function pdfEnc(str) {
  const out = [];
  for (const ch of String(str == null ? "" : str)) {
    if (PDF_SUB[ch] != null) { for (const c of PDF_SUB[ch]) out.push(c.charCodeAt(0)); continue; }
    const c = ch.codePointAt(0);
    if (c >= 32 && c < 127) out.push(c); else if (PDF_MAP[ch]) out.push(PDF_MAP[ch]); else if (c >= 160 && c <= 255) out.push(c); else if (c === 10 || c === 9) out.push(32);
    // alles andere (Emojis, Symbole) fällt weg
  }
  return out;
}
function pdfWidth(codes, size, bold) {
  let w = 0;
  codes.forEach((c) => { w += c >= 32 && c < 127 ? PDF_W[c - 32] : c === 133 ? 1000 : c === 149 || c === 183 ? 350 : c === 150 ? 556 : c === 151 ? 1000 : c >= 192 && c <= 222 ? 722 : 556; });
  return (w * size) / 1000 * (bold ? 1.06 : 1);
}
function pdfDoc() {
  const PW = 595.28, PH = 841.89, M = 40;
  const pages = []; let ops = null;
  const f = (n) => (Math.round(n * 100) / 100).toString();
  const col = (hex) => { const h = String(hex || "#000").replace("#", ""); return [0, 2, 4].map((i) => f(parseInt(h.substr(i, 2), 16) / 255)).join(" "); };
  const pstr = (codes) => "(" + codes.map((c) => (c === 40 || c === 41 || c === 92 ? "\\" : "") + String.fromCharCode(c)).join("") + ")";
  const d = { PW, PH, M, y: 0, pages, CW: PW - 2 * M };
  d.page = () => { ops = []; pages.push(ops); d.y = PH - M; if (d.onPage) d.onPage(); };
  d.need = (h) => { if (!ops || d.y - h < M + 24) d.page(); };
  d.text = (x, y, str, o) => {
    o = o || {}; const size = o.size || 9.5; let c = pdfEnc(str);
    if (o.max && pdfWidth(c, size, o.bold) > o.max) { while (c.length && pdfWidth(c.concat([133]), size, o.bold) > o.max) c.pop(); c = c.concat([133]); }
    const w = pdfWidth(c, size, o.bold), xx = o.align === "r" ? x - w : o.align === "c" ? x - w / 2 : x;
    ops.push(col(o.color || "#1d1d1f") + " rg BT /" + (o.bold ? "F2" : "F1") + " " + f(size) + " Tf " + f(xx) + " " + f(y) + " Td " + pstr(c) + " Tj ET");
    return w;
  };
  d.width = (str, size, bold) => pdfWidth(pdfEnc(str), size || 9.5, bold);
  d.rect = (x, y, w, h, c) => ops.push(col(c) + " rg " + f(x) + " " + f(y) + " " + f(w) + " " + f(h) + " re f");
  d.rrect = (x, y, w, h, r, c) => { const k = 0.5523 * r; ops.push(col(c) + " rg " + f(x + r) + " " + f(y) + " m " + f(x + w - r) + " " + f(y) + " l " + f(x + w - r + k) + " " + f(y) + " " + f(x + w) + " " + f(y + r - k) + " " + f(x + w) + " " + f(y + r) + " c " + f(x + w) + " " + f(y + h - r) + " l " + f(x + w) + " " + f(y + h - r + k) + " " + f(x + w - r + k) + " " + f(y + h) + " " + f(x + w - r) + " " + f(y + h) + " c " + f(x + r) + " " + f(y + h) + " l " + f(x + r - k) + " " + f(y + h) + " " + f(x) + " " + f(y + h - r + k) + " " + f(x) + " " + f(y + h - r) + " c " + f(x) + " " + f(y + r) + " l " + f(x) + " " + f(y + r - k) + " " + f(x + r - k) + " " + f(y) + " " + f(x + r) + " " + f(y) + " c f"); };
  d.line = (x1, y1, x2, y2, c, lw) => ops.push(col(c) + " RG " + f(lw || 0.5) + " w " + f(x1) + " " + f(y1) + " m " + f(x2) + " " + f(y2) + " l S");
  d.circle = (x, y, r, c) => { const k = 0.5523 * r; ops.push(col(c) + " rg " + f(x + r) + " " + f(y) + " m " + f(x + r) + " " + f(y + k) + " " + f(x + k) + " " + f(y + r) + " " + f(x) + " " + f(y + r) + " c " + f(x - k) + " " + f(y + r) + " " + f(x - r) + " " + f(y + k) + " " + f(x - r) + " " + f(y) + " c " + f(x - r) + " " + f(y - k) + " " + f(x - k) + " " + f(y - r) + " " + f(x) + " " + f(y - r) + " c " + f(x + k) + " " + f(y - r) + " " + f(x + r) + " " + f(y - k) + " " + f(x + r) + " " + f(y) + " c f"); };
  d.poly = (pts, c) => ops.push(col(c) + " rg " + pts.map((p, i) => f(p[0]) + " " + f(p[1]) + (i ? " l" : " m")).join(" ") + " h f");
  d.build = (title, footer) => {
    pages.forEach((p, i) => { ops = p; if (footer) footer(d, i + 1, pages.length); });
    const objs = [];
    const add = (s) => { objs.push(s); return objs.length; };
    const cat = add(""), pg = add(""), f1 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"), f2 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    const info = add("<< /Title " + pstr(pdfEnc(title)) + " /Producer " + pstr(pdfEnc("Mist Dashboard " + VERSION + " (Scriptable)")) + " >>");
    const kids = pages.map((p) => { const body = p.join("\n"); const c = add("<< /Length " + body.length + " >>\nstream\n" + body + "\nendstream"); return add("<< /Type /Page /Parent " + pg + " 0 R /MediaBox [0 0 " + f(PW) + " " + f(PH) + "] /Resources << /Font << /F1 " + f1 + " 0 R /F2 " + f2 + " 0 R >> >> /Contents " + c + " 0 R >>"); });
    objs[cat - 1] = "<< /Type /Catalog /Pages " + pg + " 0 R >>";
    objs[pg - 1] = "<< /Type /Pages /Kids [" + kids.map((k) => k + " 0 R").join(" ") + "] /Count " + kids.length + " >>";
    let out = "%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n"; const off = [];
    objs.forEach((o, i) => { off.push(out.length); out += (i + 1) + " 0 obj\n" + o + "\nendobj\n"; });
    const xref = out.length;
    out += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n" + off.map((o) => String(o).padStart(10, "0") + " 00000 n \n").join("");
    out += "trailer\n<< /Size " + (objs.length + 1) + " /Root " + cat + " 0 R /Info " + info + " 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
    return out;   // Zeichen 0–255 = Bytes
  };
  return d;
}
function b64Bytes(s) {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"; let o = "";
  for (let i = 0; i < s.length; i += 3) {
    const a = s.charCodeAt(i) & 255, b = i + 1 < s.length ? s.charCodeAt(i + 1) & 255 : 0, c = i + 2 < s.length ? s.charCodeAt(i + 2) & 255 : 0, n = (a << 16) | (b << 8) | c;
    o += A[(n >> 18) & 63] + A[(n >> 12) & 63] + (i + 1 < s.length ? A[(n >> 6) & 63] : "=") + (i + 2 < s.length ? A[n & 63] : "=");
  }
  return o;
}
function pdfLines(d, s, max, size, bold) {
  const w = (x) => d.width(x, size, bold), out = []; let z = "";
  String(s).split(" ").forEach((q) => {
    if (z && w(z + " " + q) <= max) { z += " " + q; return; } if (z) out.push(z); z = q;
    while (w(z) > max && z.length > 1) { let n = z.length - 1; while (n > 1 && w(z.slice(0, n)) > max) n--; const m = z.slice(0, n).search(/[-_./:][^-_./:]*$/); if (m > 2) n = m + 1; out.push(z.slice(0, n)); z = z.slice(n); }
  });
  out.push(z); return out;
}
// Inhalt des Berichts: Übersicht (wie im Dashboard), Switches, Hinweise. R ist bereits anonymisiert, falls der anonyme Modus an ist.
function reportPdf(R) {
  const T = (s) => tr(s), o = R.ov, k = o.kpi, sw = R.sw, d = pdfDoc(), M = d.M, CW = d.CW;
  const LOC = LANG === "en" ? "en-GB" : "de-DE";
  const C = CVD ? { g: "#2f6fd6", w: "#d4a017", c: "#b3134a", n: "#8e8e93" } : { g: "#0aac23", w: "#d4a017", c: "#dc3c3d", n: "#8e8e93" };
  const INK = "#1d1d1f", MUT = "#6e6e73", LINE = "#d8d8dc", CARD = "#f2f2f5", ACC = "#338ced";
  const nfx = (n) => (n == null ? "–" : Number(n).toLocaleString(LOC));
  const pc = (v) => (v == null ? "–" : Math.round(v * 100) + " %");
  const W = (x) => (Math.round(x * 10) / 10).toLocaleString(LOC) + " W";
  const when = (t) => (t ? new Date(t).toLocaleString(LOC, { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "–");
  const ago2 = (t) => { if (!t) return "–"; const m = Math.round((Date.now() - t) / 60000), x = m < 60 ? m + " min" : m < 2880 ? Math.round(m / 60) + " h" : Math.round(m / 1440) + (LANG === "en" ? " days" : " Tagen"); return LANG === "en" ? x + " ago" : "vor " + x; };
  // Statusmarke mit Form (✓-Kreis gut, Dreieck Warnung, Quadrat kritisch) – nicht nur Farbe
  const mark = (x, y, tone) => { const c = C[tone] || C.n; if (tone === "w") d.poly([[x - 3.6, y - 3], [x + 3.6, y - 3], [x, y + 3.6]], c); else if (tone === "c") d.rect(x - 3.1, y - 3.1, 6.2, 6.2, c); else d.circle(x, y, 3.2, c); };
  const head = (t, sub) => { d.need(72); d.y -= 14; d.text(M, d.y, T(t), { size: 12.5, bold: true }); if (sub) d.text(M + CW, d.y, T(sub), { size: 8.5, color: MUT, align: "r" }); d.y -= 6; d.line(M, d.y, M + CW, d.y, LINE, 0.6); d.y -= 13; };
  const empty = (t) => { d.need(14); d.text(M, d.y, T(t), { size: 9, color: MUT }); d.y -= 14; };
  const bar = (x, y, w, v, c) => { d.rrect(x, y - 1, w, 5, 2.5, "#e5e5ea"); if (v > 0) d.rrect(x, y - 1, Math.max(5, (w * Math.min(100, v)) / 100), 5, 2.5, c); };
  // Tabelle: cols = [{t, w, r}] (w = Anteil), rows = [[...]] – Zelle: String oder {t, tone, bold, color}
  const table = (cols, rows) => {
    const tw = cols.reduce((s, c) => s + c.w, 0), xs = []; let x = M; cols.forEach((c) => { xs.push(x); x += (c.w / tw) * CW; });
    const cw = (i) => (cols[i].w / tw) * CW;
    const hdr = () => { cols.forEach((c, i) => d.text(c.r ? xs[i] + cw(i) - 10 : xs[i] + (i && cols[i - 1].r ? 4 : 0), d.y, T(c.t), { size: 8, bold: true, color: MUT, align: c.r ? "r" : "l", max: cw(i) - 6 })); d.y -= 5; d.line(M, d.y, M + CW, d.y, LINE, 0.5); d.y -= 11; };
    d.need(34); hdr();
    rows.forEach((r) => {
      if (d.y < M + 34) { d.page(); hdr(); }
      r.forEach((cell, i) => {
        const o2 = typeof cell === "object" && cell ? cell : { t: cell };
        let tx = xs[i] + (cols[i].r ? cw(i) - 10 : i && cols[i - 1].r ? 4 : 0);
        if (o2.tone && !cols[i].r) { mark(xs[i] + 3.5, d.y + 3, o2.tone); tx += 11; }
        d.text(tx, d.y, o2.t == null || o2.t === "" ? "–" : String(o2.t), { size: 9, bold: o2.bold, color: o2.color || INK, align: cols[i].r ? "r" : "l", max: cw(i) - (o2.tone ? 17 : 6) });
      });
      d.y -= 4.5; d.line(M, d.y, M + CW, d.y, "#ececf0", 0.4); d.y -= 10.5;
    });
    d.y -= 4;
  };
  const para = (str, size, color) => {
    const words = String(str).split(/\s+/); let line = "";
    const flush = () => { if (!line) return; d.need(size + 4); d.text(M, d.y, line, { size, color }); d.y -= size + 3.5; line = ""; };
    words.forEach((w) => { const t = line ? line + " " + w : w; if (d.width(t, size) > CW) { flush(); line = w; } else line = t; });
    flush();
  };

  // --- Kopf ---
  d.page();
  d.rect(0, d.PH - 6, d.PW, 6, ACC);
  d.text(M, d.y - 8, T("Netzwerkbericht"), { size: 21, bold: true });
  d.text(M + CW, d.y - 8, "Juniper Mist", { size: 10, bold: true, color: ACC, align: "r" });
  d.y -= 26; d.text(M, d.y, [o.org, o.site].filter(Boolean).join(" · "), { size: 11.5, color: INK, max: CW });
  d.y -= 15; d.text(M, d.y, T("Erstellt am") + " " + when(o.t) + " · " + T("Zeitraum: aktueller Stand, Ereignisse der letzten 24 h") + (ANON ? " · " + T("anonymisiert") : "") + (DEMO ? " · " + T("Demo-Daten") : ""), { size: 8.5, color: MUT, max: CW });
  d.y -= 18;

  // --- Kennzahlen ---
  const dev = (x) => (!x || !x.total ? ["–", T("keine Geräte"), "n"] : [x.on + " / " + x.total, x.total - x.on ? x.total - x.on + " " + T("offline") : T("alle online"), x.total - x.on ? (x.on ? "w" : "c") : "g"]);
  const poe = k.sw && k.sw.poe;
  const tiles = [
    [T("Access Points")].concat(dev(k.ap)), [T("Switches")].concat(dev(k.sw)), [T("Gateways")].concat(dev(k.gw)),
    [T("WLAN-Clients"), nfx(k.wifi), k.wired != null ? nfx(k.wired) + " " + T("LAN-Clients") : "", ""],
    [T("Offene Alarme"), nfx(k.alarms), k.alarms == null ? T("nicht verfügbar") : k.crit ? k.crit + " " + T("kritisch") : T("keine kritischen"), k.alarms == null ? "n" : k.crit ? "c" : k.alarms ? "w" : "g"],
    [T("Wi-Fi SLE (24 h)"), pc(k.sle), k.sle == null ? T("keine Daten") : T("Ø aller Service Levels"), k.sle == null ? "n" : k.sle >= 0.9 ? "g" : k.sle >= 0.75 ? "w" : "c"],
    [T("Verbindungsfehler (24 h)"), nfx(k.fails), o.onboarding && o.onboarding.total != null ? T("bei") + " " + o.onboarding.clients + " " + T("Clients") : T("nicht verfügbar"), k.fails ? "w" : "g"],
    [T("Marvis Minis (24 h)"), k.minis && k.minis.total ? nfx(k.minis.total - k.minis.failed) + " / " + nfx(k.minis.total) : "–", !k.minis || !k.minis.total ? T("keine Tests") : k.minis.failed ? k.minis.failed + " " + T("fehlgeschlagen") : T("alle Tests ok"), !k.minis || !k.minis.total ? "n" : k.minis.failed ? "c" : "g"],
    [T("Funkumgebung"), k.rf ? "Ø " + k.rf.avg + " %" : "–", k.rf ? "max " + k.rf.max + " % " + T("Kanalauslastung") : T("keine Daten"), k.rf ? (k.rf.max >= 70 ? "c" : k.rf.max >= 50 ? "w" : "g") : "n"],
    [T("PoE-Verbrauch"), poe ? W(poe.draw) : "–", poe ? T("von") + " " + W(poe.max) + " · " + poe.pct + " %" : T("keine Daten"), poe ? (poe.pct >= 90 ? "c" : poe.pct >= 75 ? "w" : "g") : "n"],
    [T("Applikationen"), k.apps && k.apps.n ? nfx(k.apps.n) : "–", k.apps && k.apps.n ? T("Top:") + " " + k.apps.top : T("nicht verfügbar"), ""],
    [T("Subscriptions"), o.lic ? (o.lic.issues.length ? o.lic.issues.length + " " + T("Hinweise") : "ok") : "–", o.lic ? (o.lic.issues.length ? T("Ablauf oder Überbelegung") : T("keine Auffälligkeiten")) : T("nicht verfügbar"), o.lic ? (o.lic.issues.length ? (o.lic.issues.some((i) => i.tone === "c") ? "c" : "w") : "g") : "n"],
  ];
  const tw = (CW - 3 * 8) / 4, th = 50;
  tiles.forEach((t, i) => {
    const cx = M + (i % 4) * (tw + 8), cy = d.y - Math.floor(i / 4) * (th + 8) - th;
    d.rrect(cx, cy, tw, th, 6, CARD);
    d.text(cx + 9, cy + th - 14, t[0], { size: 8, color: MUT, max: tw - 18 });
    d.text(cx + 9, cy + th - 31, t[1], { size: 15, bold: true, max: tw - 18 });
    if (t[3]) mark(cx + 12.5, cy + 9.6, t[3]);
    d.text(cx + (t[3] ? 20 : 9), cy + 7, t[2], { size: 7.8, color: MUT, max: tw - (t[3] ? 28 : 18) });
  });
  d.y -= Math.ceil(tiles.length / 4) * (th + 8) + 4;

  // --- Was braucht Aufmerksamkeit ---
  const att = repMerge(repPoints(R).map((p, i) => Object.assign({ n0: (R.kn || [])[i] || { st: "" } }, p))), kno = att.filter((a) => a.n0.st === "ok");
  const note = (n, x) => { if (!n || !n.st) return; pdfLines(d, knownText(n), CW - x, 8.5).forEach((l) => { d.need(12); d.text(M + x, d.y, l, { size: 8.5, color: n.st === "ok" ? MUT : INK }); d.y -= 11.5; }); d.y -= 2; };
  head("Was Aufmerksamkeit braucht", att.length ? att.length + " " + T(att.length === 1 ? "Punkt" : "Punkte") + (kno.length ? ", " + T("davon bekannt:") + " " + kno.length : "") : "");
  if (!att.length) { mark(M + 3.5, d.y + 3, "g"); d.text(M + 12, d.y, T("Keine Auffälligkeiten."), { size: 9.5 }); d.y -= 15; }
  const attL = (l) => l.forEach((a) => { d.need(a.n0.st ? 28 : 14); mark(M + 3.5, d.y + 3, a.tone); d.text(M + 12, d.y, a.t, { size: 9.5, max: CW - 12 }); d.y -= 14; note(a.n0, 12); });
  attL(att.filter((a) => a.n0.st !== "ok")); if (kno.length) { d.need(46); if (kno.length < att.length) d.y -= 4; d.text(M, d.y, T("Bereits bekannt"), { size: 9, bold: true, color: MUT }); d.y -= 14; attL(kno); }

  // --- Service Levels ---
  head("Service Levels (WLAN)", "24 h");
  if (!(o.sle || []).length) empty("Keine SLE-Daten.");
  (o.sle || []).forEach((m) => {
    d.need(15); const t = m.value >= 0.9 ? "g" : m.value >= 0.75 ? "w" : "c";
    mark(M + 3.5, d.y + 3, t); d.text(M + 12, d.y, m.label, { size: 9.5, max: 160 });
    if (m.top) d.text(M + 180, d.y, T("Ursache:") + " " + m.top, { size: 8.5, color: MUT, max: 150 });
    bar(M + 340, d.y + 1, CW - 395, m.value * 100, C[t]); d.text(M + CW, d.y, pc(m.value), { size: 9.5, bold: true, align: "r" }); d.y -= 15;
  });

  // --- Geräte ---
  head("Geräte offline", (o.offline || []).length + "");
  if (!(o.offline || []).length) empty("Alle Geräte sind online.");
  else table([{ t: "Name", w: 3 }, { t: "Typ", w: 1.6 }, { t: "Modell", w: 1.6 }, { t: "IP", w: 1.6 }, { t: "Zuletzt gesehen", w: 2, r: 1 }],
    o.offline.map((x) => [{ t: x.name, tone: "c" }, x.type === "ap" ? "Access Point" : x.type === "switch" ? "Switch" : "Gateway", x.model, x.ip, when(x.seen)]));

  head("Access Points mit der höchsten Auslastung", T("max. Kanalauslastung je AP"));
  const aps = (o.aps || []).filter((a) => a.on).slice().sort((a, b) => b.umax - a.umax).slice(0, 8);
  if (!aps.length) empty("Keine Daten.");
  aps.forEach((a) => { d.need(15); const t = a.umax >= 70 ? "c" : a.umax >= 50 ? "w" : "g"; mark(M + 3.5, d.y + 3, t); d.text(M + 12, d.y, a.name, { size: 9.5, max: 190 }); d.text(M + 250, d.y, nfx(a.clients) + " " + T("Clients"), { size: 9, color: MUT, align: "r" }); bar(M + 270, d.y + 1, CW - 320, a.umax, C[t]); d.text(M + CW, d.y, a.umax + " %", { size: 9.5, bold: true, align: "r" }); d.y -= 15; });

  // --- Switches ---
  if (sw && sw.list.length) {
    head("Switches", T("PoE-Budget und Ports"));
    table([{ t: "Switch", w: 2.6 }, { t: "Modell", w: 1.8 }, { t: "Ports aktiv", w: 1.3, r: 1 }, { t: "PoE", w: 2.2, r: 1 }, { t: "belegt", w: 1, r: 1 }, { t: "Fehler-Ports", w: 1.4, r: 1 }, { t: "Abbrüche 24 h", w: 1.6, r: 1 }],
      sw.list.map((x) => { const p = x.poe && x.poe.max ? Math.round((x.poe.draw / x.poe.max) * 100) : null; return [{ t: x.name, tone: !x.on ? "c" : x.errPorts || x.flaps || (p != null && p >= 75) ? "w" : "g" }, x.model, x.on ? x.portsUp + " / " + x.ports : T("offline"), x.poe ? W(x.poe.draw) + (x.poe.max ? " / " + W(x.poe.max) : "") : "–", p != null ? p + " %" : "–", nfx(x.errPorts), nfx(x.flaps)]; }));
    const errN = (p) => p.rxErr + p.txErr, bad = sw.ports.filter((p) => errN(p) > 0 || p.flaps > 0 || (p.up && p.duplex === false)).sort((a, b) => errN(b) + b.flaps * 1000 - (errN(a) + a.flaps * 1000)).slice(0, 15);
    if (bad.length) {
      head("Auffällige Switch-Ports", T("Fehlerzähler seit letztem Zurücksetzen"));
      table([{ t: "Switch", w: 2 }, { t: "Port", w: 1.6 }, { t: "Nachbar / Profil", w: 2.6 }, { t: "RX-Fehler", w: 1.3, r: 1 }, { t: "TX-Fehler", w: 1.3, r: 1 }, { t: "Abbrüche 24 h", w: 1.6, r: 1 }, { t: "Hinweis", w: 1.5 }],
        bad.map((p) => [{ t: p.sw, tone: p.flaps || errN(p) >= 1000 ? "c" : "w" }, { t: p.id, bold: true }, p.nb || p.usage, nfx(p.rxErr), nfx(p.txErr), nfx(p.flaps), p.up && p.duplex === false ? T("Halbduplex") : !p.up ? T("inaktiv") : ""]));
    }
    const top = sw.ports.filter((p) => p.poe).sort((a, b) => b.poe - a.poe).slice(0, 10);
    if (top.length) { head("Größte PoE-Verbraucher", ""); table([{ t: "Gerät am Port", w: 3 }, { t: "Switch", w: 2 }, { t: "Port", w: 1.6 }, { t: "Profil", w: 1.6 }, { t: "PoE", w: 1.2, r: 1 }], top.map((p) => [p.nb || "–", p.sw, p.id, p.usage, W(p.poe)])); }
  }

  // --- Firmware ---
  const Fw = R.fw;
  if (Fw) {
    const TY = { ap: ["Access Point", "Access Points"], switch: ["Switch", "Switches"], gateway: ["Gateway", "Gateways"] }, upd = Fw.list.filter((x) => x.kind === "upd").length, tone = { fail: "c", upd: "w", run: "n", na: "n", ok: "g" };
    head("Firmware", Fw.part ? "" : upd ? upd + " " + T(upd === 1 ? "Update empfohlen" : "Updates empfohlen") : T("keine Updates empfohlen"));
    const cols = [{ t: "Geräte", w: 2.6 }, { t: "Modell", w: 1.6 }, { t: "Installiert", w: 1.6 }];
    table(Fw.part ? cols : cols.concat([{ t: "Vorgeschlagen", w: 1.8 }, { t: "Befund", w: 2.4 }]), fwGroups(Fw.list).map((g) => {
      const x = g[0], r = [{ t: g.length === 1 ? x.name : g.length + " " + T(TY[x.type][1]), tone: Fw.part ? undefined : tone[x.kind] || "n" }, x.model || "–", x.ver || "–"];
      return Fw.part ? r : r.concat([x.rec ? { t: x.rec, bold: x.kind === "upd" } : "–", T(FW_WHY[x.kind])]);
    }));
    para(T(Fw.part ? "Vorschläge waren bei Mist nicht abrufbar, angezeigt sind nur die installierten Versionen." : "Die vorgeschlagene Version kommt von Mist (je Modell als „suggested“ markiert). Einen Grund für das Update nennt Mist nicht. „Aktuell“ heißt: gleich oder neuer als vorgeschlagen."), 8, MUT);
  }

  // --- Alarme ---
  const opA = (o.alarms || []).filter((a) => !a.acked);
  head("Offene Alarme", opA.length + "");
  if (!opA.length) empty("Keine offenen Alarme.");
  else table([{ t: "Alarm", w: 3.2 }, { t: "Schwere", w: 1.3 }, { t: "Betroffen", w: 3 }, { t: "Anzahl", w: 1, r: 1 }, { t: "Zuletzt", w: 2, r: 1 }],
    opA.map((a) => [{ t: a.title, tone: a.sev === "critical" ? "c" : a.sev === "warn" ? "w" : "n" }, a.sev === "critical" ? T("kritisch") : a.sev === "warn" ? T("Warnung") : T("Info"), [(a.devs || []).map((x) => x.name).join(", ") || a.ssids, a.note ? T("Notiz in Mist:") + " " + a.note : ""].filter(Boolean).join(" · "), nfx(a.count), when(a.t)]));
  if ((o.alH || []).length) {
    head("In Mist bestätigte Alarme", "24 h");
    table([{ t: "Alarm", w: 2.6 }, { t: "Betroffen", w: 2.6 }, { t: "Notiz in Mist", w: 3.4 }, { t: "Bestätigt von", w: 2 }, { t: "Bestätigt am", w: 2, r: 1 }],
      o.alH.map((a) => [{ t: a.title, tone: "n" }, (a.devs || []).map((x) => x.name).join(", ") || a.ssids || "", a.note, a.user, when(a.ackT)]));
  }

  // --- Clients ---
  head("Clients", nfx(k.wifi) + " " + T("WLAN-Clients verbunden"));
  const tot = (o.bands["24"] || 0) + (o.bands["5"] || 0) + (o.bands["6"] || 0), sgt = (o.sig.good || 0) + (o.sig.fair || 0) + (o.sig.poor || 0);
  const kvRow = (l, list) => { d.need(15); d.text(M, d.y, T(l), { size: 9, bold: true, color: MUT }); let x = M + 110; list.forEach((it) => { const s = it[0] + " " + it[1]; if (x + d.width(s, 9.5) > M + CW) return; if (it[2]) { mark(x + 3.5, d.y + 3, it[2]); x += 11; } d.text(x, d.y, s, { size: 9.5 }); x += d.width(s, 9.5) + 16; }); d.y -= 15; };
  if (tot) kvRow("Frequenzband", [["2,4 GHz", nfx(o.bands["24"])], ["5 GHz", nfx(o.bands["5"])], ["6 GHz", nfx(o.bands["6"])]]);
  if (sgt) kvRow("Signalstärke", [[T("gut"), nfx(o.sig.good), "g"], [T("mittel"), nfx(o.sig.fair), "w"], [T("schwach"), nfx(o.sig.poor), "c"]]);
  if ((o.ssids || []).length) kvRow("SSIDs", o.ssids.slice(0, 6).map((s) => [s.name, nfx(s.n)]));
  if ((o.oses || []).length) kvRow("Betriebssysteme", o.oses.slice(0, 6).map((s) => [s.name, nfx(s.n)]));
  if (o.onboarding && o.onboarding.top && o.onboarding.top.length) {
    head("Verbindungsfehler nach Art", "24 h");
    table([{ t: "Fehlerart", w: 4 }, { t: "Ereignisse", w: 1.2, r: 1 }, { t: "Clients", w: 1.2, r: 1 }], o.onboarding.top.slice(0, 8).map((x) => [{ t: x.label, tone: "w" }, nfx(x.n), nfx(x.c)]));
  }
  d.need(40); d.y -= 8;
  para(T("Hinweis: Daten aus der Juniper-Mist-API zum Zeitpunkt der Erstellung. Service Levels, Verbindungsfehler und Link-Abbrüche beziehen sich auf die letzten 24 Stunden. Fehlerzähler der Switch-Ports laufen fortlaufend bis zum nächsten Zurücksetzen."), 8, MUT);

  return d.build(T("Netzwerkbericht") + " " + (o.site || ""), (dd, i, n) => {
    dd.line(M, M - 6, M + CW, M - 6, LINE, 0.5);
    dd.text(M, M - 18, "Mist Dashboard " + VERSION + " · " + [o.org, o.site].filter(Boolean).join(" · ") + " · " + when(o.t), { size: 7.5, color: MUT, max: CW - 80 });
    dd.text(M + CW, M - 18, T("Seite") + " " + i + " / " + n, { size: 7.5, color: MUT, align: "r" });
  });
}
async function gatherReport(tok) {
  await knownSync();
  const ov = await loadOverview(tok);
  const sw = ov.kpi.sw && ov.kpi.sw.total ? await viewSwitches(tok).catch(() => null) : null;
  return { ov, sw, fw: await fwReport(tok).catch(() => null) };
}
// G = Ergebnis von gatherReport(). Kommentare zu bekannten Themen kommen in jeden Bericht
function makeReport(G) {
  const all = knownAll(), R = toUI(Object.assign({}, G, { kn: repPoints(G).map((p) => knownState(all[p.k], p)) })), pdf = reportPdf(R);
  const dt = new Date(), p2 = (n) => String(n).padStart(2, "0");
  const name = (LANG === "en" ? "Network-report_" : "Netzwerkbericht_") + String(R.ov.site || "Site").replace(/[^\wÄÖÜäöüß-]+/g, "-").slice(0, 40) + "_" + dt.getFullYear() + "-" + p2(dt.getMonth() + 1) + "-" + p2(dt.getDate()) + "_" + p2(dt.getHours()) + p2(dt.getMinutes()) + ".pdf";
  const path = fm.joinPath(fm.temporaryDirectory(), name);
  fm.write(path, Data.fromBase64String(b64Bytes(pdf)));
  return path;
}

// ------------------------- Oberfläche --------------------------------
const CSS = `
:root{--bg:#0e0e10;--card:#1a1a1d;--card2:#232327;--line:#2a2a2e;--t1:#efefef;--t2:#9c9c9c;--t3:#6e6e73;--ctl:#2a2a2e;--trk:#2c2c30;--hov:#232327;--deep:#151517;--dash:#3a3a3e;--warnbg:#3a2a10;--badT:#ff8a8b;--okT:#5fd872;--fT:#b9adf5;--spT:#c9c9cc;--shd:rgba(0,0,0,.5);color-scheme:dark;

--b24:#338ced;--b5:#e76624;--b6:#00a888;--acc:#338ced;--good:#0aac23;--goodRgb:10,172,35;--warn:#fbb315;--serious:#e8702a;--crit:#dc3c3d;
--u1:#338ced;--u2:#00a888;--u3:#c9b8ff;--u4:#d4a017;--u5:#6e6e73;}
html[data-theme=light]{--bg:#f2f2f7;--card:#ffffff;--card2:#f4f4f7;--line:#e3e3e8;--t1:#1c1c1e;--t2:#5e5e63;--t3:#8a8a8f;--ctl:#e9e9ee;--trk:#e6e6eb;--hov:#f0f0f4;--deep:#f5f5f8;--dash:#c7c7cc;--warnbg:#fff3d4;--badT:#c42b2c;--okT:#178a2c;--fT:#6a55d8;--spT:#3a3a3e;--shd:rgba(0,0,0,.15);--warn:#e8a200;color-scheme:light}
@media (prefers-color-scheme: light){html[data-theme=auto]{--bg:#f2f2f7;--card:#ffffff;--card2:#f4f4f7;--line:#e3e3e8;--t1:#1c1c1e;--t2:#5e5e63;--t3:#8a8a8f;--ctl:#e9e9ee;--trk:#e6e6eb;--hov:#f0f0f4;--deep:#f5f5f8;--dash:#c7c7cc;--warnbg:#fff3d4;--badT:#c42b2c;--okT:#178a2c;--fT:#6a55d8;--spT:#3a3a3e;--shd:rgba(0,0,0,.15);--warn:#e8a200;color-scheme:light}}
html[data-cvd="1"]{--good:#3d8ee8;--goodRgb:61,142,232;--okT:#7cb8ff;--crit:#c4304a;--badT:#ff8fa3}
html[data-cvd="1"][data-theme=light]{--good:#1f6fd1;--goodRgb:31,111,209;--okT:#1f5fb8;--crit:#b3263f;--badT:#b3263f}
@media (prefers-color-scheme: light){html[data-cvd="1"][data-theme=auto]{--good:#1f6fd1;--goodRgb:31,111,209;--okT:#1f5fb8;--crit:#b3263f;--badT:#b3263f}}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%;background:var(--bg);color:var(--t1);font:15px/1.35 -apple-system,system-ui,sans-serif;-webkit-user-select:none;user-select:none;overflow:hidden}
.num{font-variant-numeric:tabular-nums}
.page{position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;padding:max(14px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));background:var(--bg)}
#detail{z-index:5;transform:translateX(100%);transition:transform .28s cubic-bezier(.2,.8,.2,1)}
#detail.in{transform:none}
header{display:flex;align-items:center;gap:12px;min-height:44px;flex:none}
header h1{font-size:24px;font-weight:700;letter-spacing:-.4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
header .org{color:var(--t2);font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
header .sp{flex:1}
.stamp{color:var(--t2);font-size:13px;text-align:right;white-space:nowrap}
.btn{background:var(--ctl);color:var(--t1);border:0;border-radius:11px;padding:10px 14px;font:600 15px -apple-system,system-ui;display:inline-flex;align-items:center;gap:7px;min-height:44px;white-space:nowrap}
.btn:active,.tap:active{opacity:.6}
.btn svg{width:18px;height:18px}
.back{color:var(--acc);background:none;padding-left:0;font-size:17px}
.spin svg{animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
.tap{cursor:pointer}
.chev::after{content:"›";color:var(--t3);font-size:20px;margin-left:auto;padding-left:8px;line-height:1}
.favs{display:none;gap:7px;overflow-x:auto;flex:none;scrollbar-width:none;-webkit-overflow-scrolling:touch}.favs::-webkit-scrollbar{display:none}
.favs .fv{flex:none;display:flex;align-items:center;gap:8px;background:var(--card);border-radius:12px;padding:7px 12px 7px 10px;max-width:280px;min-width:0}
.favs .fv .st{color:#d4a017;font-size:13px;line-height:1}.favs .fv b{display:block;font-size:13.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.favs .fv small{display:block;font-size:11.5px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.btn.fav.on{color:#d4a017}.btn.fav.on svg{fill:#d4a017}
.kpis{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:7px;flex:none}
.kpi{background:var(--card);border-radius:14px;padding:11px 8px 11px 11px;display:flex;flex-direction:column;gap:3px;min-width:0}
.kpi .l{color:var(--t2);font-size:12.5px;font-weight:600;display:flex;align-items:center;white-space:nowrap;overflow:hidden}
.kpi .v{font-size:28px;white-space:nowrap;font-weight:700;letter-spacing:-1px;line-height:1.05}
.kpi .v small{font-size:16px;color:var(--t2);font-weight:600;letter-spacing:0}
.kpi .s{font-size:11.5px;color:var(--t2);display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dot{width:9px;height:9px;border-radius:50%;flex:none;display:inline-block}
.dot.g{background:var(--good)}.dot.w{background:var(--warn)}.dot.c{background:var(--crit)}.dot.n{background:var(--t3)}.dot.se{background:var(--serious)}
/* Form zusätzlich zur Farbe (Farbschwäche): ✓ ok, ◆ eingeschränkt, ▲ Warnung, ✕ kritisch */
.dot.g,.dot.w,.dot.c,.dot.se{width:11px;height:11px;border-radius:0}
.dot.g{clip-path:polygon(0 55%,16% 39%,38% 61%,84% 12%,100% 28%,38% 92%)}
.dot.w{clip-path:polygon(50% 2%,100% 96%,0 96%)}
.dot.se{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.dot.c{clip-path:polygon(20% 0,50% 30%,80% 0,100% 20%,70% 50%,100% 80%,80% 100%,50% 70%,20% 100%,0 80%,30% 50%,0 20%)}
.grid{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:minmax(0,1fr) minmax(0,1fr);gap:12px}
.card{background:var(--card);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;min-height:0;min-width:0}
.card h2{font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;margin-bottom:8px;flex:none}
.card h2 .sub{color:var(--t2);font-weight:500;font-size:13px;margin-left:auto;white-space:nowrap}
.tmap{overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;max-height:72vh}.tmz{justify-content:flex-end;margin-bottom:8px}.tmz .chip{min-width:44px;min-height:38px;justify-content:center}.tmap svg{display:block}
.tn{position:absolute;background:var(--ctl);border:2px solid transparent;border-radius:13px;padding:7px 6px;text-align:center;overflow:hidden;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:0;box-sizing:border-box}
.tn .ti{color:var(--t2);height:26px}.tn .ti svg{width:24px;height:24px}
.tn b{font-size:13px;font-weight:600;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tn small{font-size:11px;color:var(--t2);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tn small .dot{margin-right:4px}
.tn.um{border:1.5px dashed var(--t3);background:none}.tn.on,.tn.sel{border:2px solid var(--acc)}.tn.on .ti,.tn.sel .ti{color:var(--acc)}.tn.sel{background:var(--hov)}.tn.tg{border:1.5px solid var(--t3)}
.tn.hit{border:2px solid var(--acc);box-shadow:0 0 0 3px var(--acc)}.tn.nohit{opacity:.35}.tn.nohit.sel,.tn.nohit.on{opacity:1}
.tnet{position:absolute;top:0;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:var(--trk);border-radius:20px;padding:7px 14px;font-size:13.5px;font-weight:600;white-space:nowrap}.tnet svg{width:20px;height:20px}.tnet.on{color:var(--acc)}
.tpl{position:absolute;transform:translateX(-50%);background:var(--card);border-radius:6px;padding:0 4px;font-size:11px;line-height:16px;color:var(--t2);white-space:nowrap;font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;box-sizing:border-box}.tpl.on{color:var(--acc);font-weight:600}.tpl.sp{color:var(--t3)}.tpl.sp.on{color:var(--acc)}
.legend .tl{display:inline-block;width:18px;height:3px;border-radius:2px;background:var(--t3);vertical-align:middle;margin-right:6px}.legend .tl.ds{background:repeating-linear-gradient(90deg,var(--t3) 0 5px,transparent 5px 9px)}
.tway{font-size:14.5px;line-height:1.6}.tiso{display:flex;flex-wrap:wrap;gap:10px}.tiso .tn{position:relative;width:138px;height:84px}
.tsl{border:1px solid var(--line);border-radius:12px;padding:0 12px;margin-bottom:10px;max-height:300px;overflow-y:auto}.tsl .item:last-child{border-bottom:0}
.cp{display:flex;flex-direction:column}.cpr{display:flex;align-items:center;gap:12px;padding:4px 0}.cpr .ti{width:36px;height:36px;border-radius:10px;background:var(--ctl);display:flex;align-items:center;justify-content:center;color:var(--t2);flex:none}.cpr .ti svg{width:20px;height:20px}.cpr .tt{font-weight:600}.cpr .dd{font-size:12.5px;color:var(--t2)}
.cph{margin-left:17px;border-left:2px solid var(--t3);padding:4px 0 4px 27px;font-size:12px;color:var(--t2);font-variant-numeric:tabular-nums;min-height:12px}
@media (min-width:601px){#overview .card h2{white-space:nowrap}#overview .card h2 .sub{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#overview .card h2 .chip.tlb{flex:none}}
.fwl .item{gap:10px}.fwa{color:var(--t2);flex:none;align-self:center;font-size:13px;width:12px;text-align:center}.fwr{color:var(--t1);font-weight:600}.fwd{margin:0 0 6px 20px;padding-left:10px;border-left:2px solid var(--line)}.fwl .item .dd{white-space:normal;overflow:visible;overflow-wrap:anywhere}
.gback{display:none;position:fixed;inset:0;z-index:2}
.gbox{display:none;position:fixed;z-index:4;align-items:center;overflow:hidden;background:var(--ctl);border-radius:12px;transition:width .22s cubic-bezier(.2,.8,.2,1);box-shadow:0 0 0 1.5px var(--acc),0 8px 24px var(--shd)}.gbox:not(.in){box-shadow:none}
.gbox svg{width:20px;height:20px;flex:none;margin:0 2px 0 12px;color:var(--t2)}.gbox input.search{flex:1;min-width:0;width:auto;background:none;padding:0 8px;min-height:0;height:100%;outline:none;box-shadow:none;border-radius:0}.gbox button{flex:none;width:44px;height:100%;border:0;background:none;color:var(--t2);font:600 15px -apple-system,system-ui}
.gpan{display:none;position:fixed;z-index:3;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px;box-shadow:0 14px 40px var(--shd)}
.gpan .card h2{flex-wrap:nowrap;white-space:nowrap}.gpan .card h2 .sub{flex:none!important;width:auto;margin-left:auto}.gpan .card{background:none;padding:0;border-radius:0}.gpan .loading{padding:14px 0}
@media (prefers-reduced-motion:reduce){.gbox{transition:none}}
.tsr{display:flex;gap:8px;align-items:center;margin-bottom:8px}.tsr .search{flex:1;max-width:460px;min-width:0;width:auto}
#gRes{display:flex;flex-direction:column;gap:12px}.item .tm.gs{max-width:38%;overflow:hidden;text-overflow:ellipsis}.item .tm.gs.ot{color:var(--acc);font-weight:600}
.chgbar{display:none;align-items:center;gap:8px;background:var(--card);border-radius:12px;padding:4px 6px 4px 14px;font-size:13.5px;flex:none}.chgbar .cgo{flex:1;min-width:0;display:flex;align-items:center;gap:4px 16px;min-height:36px;flex-wrap:wrap}.chgbar b{font-weight:600}.cgl{display:flex;flex-wrap:wrap;gap:2px 14px;color:var(--t2);min-width:0}.cgi{white-space:nowrap}.cgi .dot{margin-right:5px}.chgbar .chip{min-width:40px;background:none}
@media (max-width:600px){.chgbar .cgo{padding:5px 0}}
@media (max-width:600px){#overview header>div:first-child{flex:0 0 calc(100% - 48px)!important}#overview header .btn.gsb{order:0;width:40px}#overview header .stamp{flex:1 1 0;min-width:0;white-space:normal}}
#overview header>div:first-child{flex:0 1 auto}#overview header>div:first-child{flex-wrap:wrap;gap:1px 10px!important}#overview header #org{display:-webkit-box;flex:1 1 100%;min-width:0;font-size:13px;line-height:1.2;white-space:normal;overflow-wrap:anywhere;-webkit-line-clamp:2;-webkit-box-orient:vertical}#overview header #org:empty{display:none}
@media (max-width:1180px){#overview header .btn:not(.gsb) .txt{display:none}}
@media (max-width:600px){.card h2 .sub{white-space:normal;text-align:right;min-width:0;line-height:1.35}}
.card h2.tap::after{content:"›";color:var(--t3);font-size:20px;line-height:1}
.scroll{overflow-y:auto;-webkit-overflow-scrolling:touch;min-height:0;flex:1}
.empty{color:var(--t3);font-size:14px;padding:10px 0}
.note{color:var(--t3);font-size:12px;margin-top:10px}
.sec{color:var(--t2);font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.5px;margin:10px 0 6px}
.sec:first-child{margin-top:0}
.track{height:8px;border-radius:4px;background:var(--trk);overflow:hidden;display:flex;gap:2px}
.track b{display:block;height:100%;border-radius:4px}
.stack{display:flex;height:14px;gap:2px;margin:4px 0 8px}
.stack span{height:100%}.stack span:first-child{border-radius:4px 0 0 4px}.stack span:last-child{border-radius:0 4px 4px 0}.stack span:only-child{border-radius:4px}
.legend{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:13px;color:var(--t2);margin-bottom:6px}
.legend b{color:var(--t1);font-weight:600}
.legend .sq{width:10px;height:10px;border-radius:3px;display:inline-block;margin-right:5px;vertical-align:-1px}
.row{display:grid;grid-template-columns:minmax(0,1fr) 110px 46px;align-items:center;gap:10px;padding:5px 0;font-size:14px}
.row .n{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .n i{display:block;font-style:normal;color:var(--t2);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .p{text-align:right;font-weight:600}
.item{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line);min-width:0}
.item:last-child{border-bottom:0}
.item .tx{flex:1;min-width:0}
.item .tt{font-size:14.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.item .dd{font-size:12.5px;color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.item .tm{font-size:12.5px;color:var(--t2);white-space:nowrap;text-align:right}
.item.dim>:not(.kni){opacity:.45}
.ivr{border-bottom:1px solid var(--line);padding:11px 0}.ivr:last-child{border-bottom:0}.ivh{display:flex;gap:10px;align-items:center}.ivh .tx{flex:1;min-width:0}.ivh .tt{white-space:normal;overflow-wrap:anywhere}.ivh .fsub{white-space:normal;overflow-wrap:anywhere;margin-top:3px}.ivw{color:var(--warn)}.ivs{position:static;z-index:auto;box-shadow:none;flex:none}.ivs button{min-height:36px}.ivf{margin:10px 0 2px 20px}.ivf textarea{width:100%;box-sizing:border-box;background:var(--ctl);color:var(--t1);border:0;border-radius:11px;padding:10px 12px;font:16px/1.35 -apple-system,system-ui;resize:vertical;margin-bottom:8px;-webkit-user-select:text;user-select:text}.ivf input[type=date]{background:var(--ctl);color:var(--t1);border:0;border-radius:11px;padding:0 12px;font:16px -apple-system,system-ui;min-height:36px}.ivl{font-size:14px;color:var(--t2)}.ivb{position:sticky;bottom:-20px;margin-bottom:-20px;padding:10px 0 20px;background:var(--bg);z-index:5}.ivb .btn{width:100%;min-height:46px;justify-content:center}
@media (max-width:600px){.ivh{flex-wrap:wrap}.ivh .tx{flex:1 1 calc(100% - 30px)}.ivs{margin-left:20px;flex:1}.ivs button{flex:1}}
.ivg{margin:8px 0 0 20px;padding-left:12px;border-left:2px solid var(--line)}.ivg .ivr:last-child{padding-bottom:2px}.ivgb{margin:8px 0 0 20px}.ivd{margin:8px 0 0 20px;display:flex;flex-direction:column;gap:6px;align-items:flex-start}.ivp{display:flex;align-items:center;gap:8px;width:100%;background:var(--card2);border-radius:10px;padding:9px 12px;font-size:14px;line-height:1.35}.ivp .tx{flex:1;min-width:0;overflow-wrap:anywhere}.ivp .fsub{white-space:normal}.ive{color:var(--badT)}
.kni{flex:none;display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;width:22px;height:22px;margin:-4px 0 -4px 7px;padding:0;border:1.5px solid var(--acc);border-radius:50%;background:none;color:var(--acc);font:700 13px/1 Georgia,serif;position:relative}.kni::after{content:"";position:absolute;inset:-11px}.ach .kni{margin-left:0}.row .n .kni{width:18px;height:18px;font-size:11px;margin:-2px 0 0 7px}.kni.due{border-color:var(--warn);color:var(--warnT,var(--warn))}
.knp{display:none;position:fixed;inset:0;z-index:25;background:rgba(0,0,0,.45);align-items:center;justify-content:center;padding:20px}.knp.on{display:flex}.knb{width:min(520px,100%);max-height:80vh;overflow-y:auto;background:var(--card);border-radius:16px;padding:16px 18px;box-shadow:0 12px 40px var(--shd)}.knb .btn{width:100%;justify-content:center;margin-top:14px}
.kne{padding:10px 0;border-bottom:1px solid var(--line)}.kne:last-of-type{border-bottom:0}.kne b{display:block;font-size:14px}.kne p{font-size:16px;line-height:1.4;margin:4px 0;white-space:pre-wrap;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}.kne .fsub{white-space:normal}
.badge{font-size:11px;font-weight:700;padding:2px 7px;border-radius:6px;background:var(--trk);color:var(--t2);white-space:nowrap}
.badge.bad{background:rgba(220,60,61,.18);color:var(--badT)}.badge.ok{background:rgba(var(--goodRgb),.18);color:var(--okT)}
table{width:100%;border-collapse:collapse;font-size:14px}
th{text-align:left;color:var(--t2);font-size:12px;font-weight:600;padding:0 8px 6px;position:sticky;top:0;background:var(--card);z-index:1;white-space:nowrap}
td{padding:8px;border-top:1px solid var(--line);white-space:nowrap;vertical-align:middle}
td.nm{max-width:260px;overflow:hidden;text-overflow:ellipsis}
td.r,th.r{text-align:right}
tr.tap:active td{background:var(--hov)}
.muted{color:var(--t3)}
.ub{display:flex;align-items:center;gap:6px;min-width:90px}
.ub .track{flex:1;height:6px}
.ub em{font-style:normal;font-size:12px;color:var(--t2);width:32px;text-align:right}
.chart{position:relative;flex:1;min-height:80px}
.chart svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ts{position:relative;margin-top:4px;touch-action:pan-y}
.tsSel{position:absolute;background:rgba(51,140,237,.22);border-left:2px solid var(--acc);border-right:2px solid var(--acc);pointer-events:none}
.tip{position:absolute;pointer-events:none;background:var(--trk);border-radius:8px;padding:6px 9px;font-size:12px;white-space:nowrap;display:none;z-index:2}
.tip b{font-size:14px}
.warnbar{background:var(--warnbg);color:var(--warn);border-radius:10px;padding:8px 12px;font-size:13px;display:none;flex:none}
.err{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.6);z-index:20}
.err>div{background:var(--card);border-radius:18px;padding:24px 28px;max-width:540px}
.err h3{margin-bottom:8px}.err p{color:var(--t2);margin-bottom:16px}
.loading{display:flex;align-items:center;justify-content:center;color:var(--t2);font-size:17px;flex:1}
/* Detail */
.dbody>*{flex:none}
.dbody{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:12px;padding-bottom:20px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(380px,100%),1fr));gap:12px;align-items:start}
.cols3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:start}
.cols21{grid-template-columns:2fr 1fr}.cols12{grid-template-columns:1fr 2fr}
.tw{overflow-x:auto;-webkit-overflow-scrolling:touch;max-width:100%}
.ico{display:none}.only-phone{display:none}
.facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}
.fact{background:var(--card);border-radius:14px;padding:10px 13px;min-width:0}
.fact .l{font-size:12px;color:var(--t2);font-weight:600}
.fact .v{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.fact.tap .v{color:var(--acc)}
.fact:not(.tap){cursor:pointer}
.fact.full{grid-column:span 2}
.fact.full .v{white-space:normal;overflow:visible;word-break:break-word}
.seg{display:flex;gap:4px;background:var(--card);border-radius:12px;padding:4px;position:sticky;top:0;z-index:4;flex:none;overflow-x:auto;box-shadow:0 6px 12px -6px var(--bg)}
.seg button{flex:1 0 auto;border:0;background:none;color:var(--t2);font:600 14px -apple-system,system-ui,sans-serif;padding:8px 12px;border-radius:9px;white-space:nowrap}
.seg button.on{background:var(--trk);color:var(--t1)}
.rbar{margin:2px 0 8px;align-items:center}
.expl{background:var(--hov);border-radius:9px;padding:8px 10px;margin-top:8px;font-size:13.5px;line-height:1.4;color:var(--t1);white-space:normal}.expl b{color:var(--t2);font-weight:600}
.chip.tlb{margin-left:auto;padding:4px 10px;font-size:12.5px;min-height:0}
.sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:12px}
.scard{background:var(--card);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;min-width:0;border:2px solid transparent}
.scard.cur{border-color:var(--acc)}.scard .hd{display:flex;align-items:center;gap:8px;min-width:0}.scard .hd b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.scard .ad{font-size:12px;color:var(--t3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:-6px}
.scard .nums{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.scard .nums div{background:var(--card2);border-radius:10px;padding:6px 8px;min-width:0}
.scard .nums i{display:block;font-style:normal;font-size:11.5px;color:var(--t2);font-weight:600}.scard .nums b{font-size:18px}.scard .nums small{color:var(--t2);font-size:12px}
.scard .row{grid-template-columns:minmax(0,1fr) 84px 72px}
.scard .iss{font-size:12.5px;color:var(--t2);line-height:1.35}.scard .iss .bad{color:var(--badT);font-weight:600}
.sel{background:var(--ctl);color:var(--t1);border:0;border-radius:18px;padding:7px 12px;font:500 14px -apple-system,system-ui,sans-serif;max-width:220px}
.kb{font-size:10.5px;font-weight:700;color:#0e0e10;border-radius:5px;padding:2px 5px;flex:none;width:44px;text-align:center}
.tli .tm{text-align:right}.chip.um{margin-top:4px;padding:3px 9px;font-size:12px;min-height:0}
.chv{overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:2px}.chvIn{display:flex;gap:3px;min-width:100%}
.chc{flex:1 0 26px;display:flex;flex-direction:column;align-items:stretch;border-radius:6px;padding:4px 1px 2px;cursor:pointer}
.chv.dense .chc{flex-basis:22px}.chc.on{background:var(--trk)}.chc.empty .chl{color:var(--t3)}
.chb{height:120px;display:flex;gap:2px;align-items:flex-end;justify-content:center;border-bottom:1px solid var(--line)}
.cho,.chf{width:42%;max-width:14px;display:flex;flex-direction:column-reverse;gap:1px}.cho span,.chf span{display:block;border-radius:2px 2px 0 0}
.chl{text-align:center;font-size:11px;font-weight:600;color:var(--t1);padding-top:3px}.chn{text-align:center;font-size:10.5px;color:var(--t2);line-height:1.2}.chn.f{color:var(--fT)}
.chd{background:var(--deep);border-radius:10px;padding:10px 12px;margin:8px 0 4px}.rhint{font-size:12.5px;margin-left:4px}
@media (max-width:600px){.seg button{font-size:13px;padding:7px 9px}.rhint{flex-basis:100%;margin:2px 0 0}}
.chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center;flex:none}
.sett{max-width:760px;margin:0 auto;padding-bottom:30px;min-width:0;width:100%;box-sizing:border-box}
.sgT{font:600 12.5px -apple-system,system-ui;color:var(--t2);text-transform:uppercase;letter-spacing:.04em;margin:20px 16px 7px}
.sett .sgT:first-child{margin-top:4px}
.sgC{background:var(--card);border-radius:14px;overflow:hidden}
.srow{display:flex;align-items:center;gap:12px;padding:10px 14px;min-height:50px;border-bottom:1px solid var(--line)}
.srow:last-child{border-bottom:0}.srow.tap:active{background:var(--hov)}
.srow .ic{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex:none;color:#fff}.srow .ic svg{width:18px;height:18px}
.srow .lb{flex:1;min-width:0}.srow .lb b{display:block;font-weight:500;font-size:15.5px;color:var(--t1)}.srow .lb small{display:block;color:var(--t2);font-size:12.5px;margin-top:2px}
.srow.red .lb b{color:var(--crit)}
.srow .val{color:var(--t2);font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%}
.srow .chev{margin-left:-6px}
.srow.dis{opacity:.4;pointer-events:none}
.srow.tv .lb small{margin:0 0 2px}.srow.tv .lb b{word-break:break-all;font-size:15.5px}.srow.tv{align-items:center}
.cpb{color:var(--acc);display:inline-flex;flex:none}.cpb svg{width:20px;height:20px}
.btn.cpall{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:18px;min-height:48px;border-radius:14px;background:var(--card);color:var(--acc);font-weight:600;font-size:15.5px}
.fsub{font-size:12.5px;font-weight:400;color:var(--t2);margin-top:3px;white-space:normal;line-height:1.3}
.srow.tap::after{content:none}
.sw{width:51px;height:31px;border-radius:16px;background:var(--trk);border:0;position:relative;flex:none;transition:background .2s;padding:0}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.25);transition:left .2s}
.sw.on{background:var(--good)}.sw.on::after{left:22px}
.seg{display:flex;background:var(--ctl);border-radius:9px;padding:2px;flex:none}
.seg button{border:0;background:none;color:var(--t1);font:500 13.5px -apple-system,system-ui;padding:6px 13px;border-radius:7px}
.seg button.on{background:var(--card);box-shadow:0 1px 3px var(--shd);font-weight:600}
.sfoot{color:var(--t2);font-size:12.5px;margin:7px 16px 0;line-height:1.4}
@media (max-width:600px){.srow.wrapR{flex-wrap:wrap}.srow.wrapR .seg{width:calc(100% - 42px);margin-left:42px;box-sizing:border-box}.srow.wrapR .seg button{flex:1}.sgT{margin-left:6px}.sfoot{margin-left:6px;margin-right:6px}}
.ltx{font-size:15px;line-height:1.45;color:var(--t1)}
.offbar{display:none;align-items:center;gap:8px;background:var(--hov);color:var(--t1);border-radius:10px;padding:8px 12px;font-size:13.5px;flex:none}.offbar.off{background:var(--warnbg)}.offbar .lt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sel{-webkit-appearance:none;appearance:none;background:var(--ctl);color:var(--t1);border:0;border-radius:18px;padding:8px 30px 8px 14px;font:600 14px -apple-system,system-ui;min-height:36px;max-width:220px;background-image:linear-gradient(45deg,transparent 50%,var(--t2) 50%),linear-gradient(135deg,var(--t2) 50%,transparent 50%);background-position:calc(100% - 16px) 15px,calc(100% - 11px) 15px;background-size:5px 5px;background-repeat:no-repeat}.sel.on{background-color:var(--acc);color:#fff}
.licbar{display:none;align-items:center;gap:8px;background:var(--warnbg);color:var(--t1);border-radius:10px;padding:8px 12px;font-size:13.5px;flex:none;cursor:pointer}
.licbar .lt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.licbar::after{content:"›";color:var(--t3);font-size:20px;line-height:1}
.lrow{display:grid;grid-template-columns:minmax(0,1fr) 150px 84px;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}.lrow:last-child{border-bottom:0}
.lrow .nm b{display:block;font-weight:600;font-size:14.5px}.lrow .nm small{display:block;color:var(--t2);font-size:12.5px;margin-top:2px}.lrow .p{text-align:right;font-weight:600}
@media (max-width:600px){.lrow{grid-template-columns:minmax(0,1fr) 72px;}.lrow .track{grid-column:1/-1;order:3}}
.chip{background:var(--ctl);color:var(--t1);border:0;border-radius:18px;padding:8px 14px;font:600 14px -apple-system,system-ui;min-height:36px;white-space:nowrap}
.chip.on{background:var(--acc);color:#fff}
.chip .x{margin-left:6px;opacity:.7}
input.search{background:var(--ctl);border:0;border-radius:11px;color:var(--t1);font:16px -apple-system,system-ui;padding:9px 14px;min-height:40px;width:280px;-webkit-user-select:text;user-select:text}
.exp{display:none;background:var(--card2);border-radius:10px;padding:10px 12px;margin:2px 0 8px;font-size:13px;color:var(--t2)}
.exp.open{display:block}
.exp b{color:var(--t1);font-weight:600}
.kv{display:grid;grid-template-columns:150px 1fr;gap:4px 12px}
.kv div:nth-child(odd){color:var(--t3)}
.kv div:nth-child(even){color:var(--t1);word-break:break-word}
.cpf{outline:2px solid var(--acc);outline-offset:-2px;border-radius:8px}
.dcT{font-size:18px;font-weight:700}.dcL{margin:8px 0 0}.dcL .srow{padding:9px 0}
.link{color:var(--acc);font-weight:600}
.anonBadge{display:none;background:#5b3df5;color:#fff;font-size:11px;font-weight:800;letter-spacing:.6px;padding:3px 8px;border-radius:6px;white-space:nowrap}
.anon .anonBadge{display:inline-block}
.demoBadge{display:none;background:#e8702a;color:#fff;font-size:11px;font-weight:800;letter-spacing:.4px;padding:3px 8px;border-radius:6px;white-space:nowrap;cursor:pointer}
.demo .demoBadge{display:inline-block}
.tour{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(620px,calc(100% - 24px));background:var(--card);color:var(--t1);border-radius:16px;padding:14px 16px 10px;box-shadow:0 12px 40px var(--shd);border:1px solid var(--line);z-index:30;display:none}
.tour .tt{display:flex;align-items:center;gap:10px;margin-bottom:6px}.tour .tt b{font-size:16px;flex:1}
.tour .tx{font-size:14.5px;line-height:1.45;color:var(--t1)}
.tour .tb{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}.tour .tb .chip{min-height:34px;padding:6px 12px}
.tour .tp{height:3px;background:var(--trk);border-radius:2px;margin-top:10px;overflow:hidden}.tour .tp i{display:block;height:100%;width:0;background:var(--acc);animation:tp linear forwards}
.tour.paused .tp i{animation-play-state:paused}@keyframes tp{to{width:100%}}
.toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,140%);background:var(--trk);color:var(--t1);border-radius:14px;padding:14px 20px;font-size:15px;font-weight:600;max-width:70%;box-shadow:0 10px 30px var(--shd);transition:transform .3s,opacity .3s;z-index:30;opacity:0;pointer-events:none}
.toast.show{transform:translate(-50%,0);opacity:1}.toast.ok{border-left:4px solid var(--good)}.toast.bad{border-left:4px solid var(--crit)}
.btn.pri{background:var(--acc);color:#fff}
.ibtn{background:var(--ctl);color:var(--t2);border:0;border-radius:9px;padding:6px 10px;font:600 12px -apple-system,system-ui;min-height:32px;flex:none}
.mx{border-collapse:separate;border-spacing:4px}.mx td,.mx th{border:0;text-align:center;padding:6px}.mx td.c0{text-align:left}
.mx .cell{display:inline-flex;align-items:center;justify-content:center;min-width:64px;height:30px;border-radius:8px;font-size:12px;font-weight:700}
.cell.ok{background:rgba(var(--goodRgb),.22);color:var(--okT)}.cell.bad{background:rgba(220,60,61,.22);color:var(--badT)}.cell.none{background:var(--hov);color:var(--t3)}
.hero{display:flex;align-items:center;gap:22px}
.hero .big{font-size:52px;font-weight:700;letter-spacing:-1.5px}
.face{background:#1b1b1e;border:1px solid #3a3a3e;border-radius:12px;padding:10px 14px;overflow-x:auto;margin-bottom:10px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}
.fpc{display:flex;gap:18px;align-items:center;width:max-content}.fname{font-size:11px;font-weight:700;color:#8e8e93;writing-mode:vertical-rl;transform:rotate(180deg)}
.fblk{display:flex;gap:4px}.fblk.fup{padding-left:14px;border-left:1px solid #3a3a3e}
.fcol{display:flex;flex-direction:column;align-items:center;gap:3px}.flb{font-size:9.5px;line-height:11px;height:11px;color:#8e8e93;font-weight:600}
.rj{width:36px;height:30px;box-sizing:border-box;background:#0a0a0b;border:1.5px solid #4a4a50;border-radius:3px;position:relative}
.rj::before{content:"";position:absolute;left:50%;margin-left:-7px;width:14px;height:6px;background:#4a4a50;bottom:-1.5px}.rj.b::before{bottom:auto;top:-1.5px}
.rj i{position:absolute;left:3px;top:3px;width:8px;height:4px;border-radius:1px;background:#2e2e33}.rj.b i{top:auto;bottom:3px}
.rj.up{background:#0f1a12;border-color:#5a5a60}.rj.up i{background:var(--good);box-shadow:0 0 4px var(--good)}.rj.perr i{background:var(--warn);box-shadow:0 0 4px var(--warn)}
.rj em{position:absolute;right:3px;top:2px;font-style:normal;font-size:10px;line-height:1;color:#d4a017}.rj.b em{top:auto;bottom:2px}
.rj.dis{border-style:dashed;opacity:.55}.rj.empty{opacity:.25}.rj.sel{outline:2px solid var(--acc);outline-offset:2px}
.rj.sfp{width:40px;height:24px;border-radius:2px}.rj.sfp::before{display:none}
.fled{display:inline-block;width:10px;height:5px;border-radius:1px;background:#2e2e33;margin-right:5px;vertical-align:middle;border:1px solid #4a4a50}.fled.g{background:var(--good);border-color:var(--good)}.fled.w{background:var(--warn);border-color:var(--warn)}.fled.d{background:transparent;border-style:dashed}
.port{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px;margin-bottom:10px}
.port div{height:38px;border-radius:7px;background:var(--trk);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--t2);position:relative}
.port div.up{background:rgba(var(--goodRgb),.25);color:var(--okT)}
.port div.dis{background:var(--card);border:1px dashed var(--dash)}
.port div.poe::after{content:"⚡";position:absolute;top:1px;right:3px;font-size:9px}
.port div.sel{outline:2px solid var(--acc)}
/* iPad hochkant und schmale Fenster: scrollen statt quetschen */
@media (max-aspect-ratio:1/1),(max-width:900px),(max-height:500px){
  .page{overflow-y:auto;-webkit-overflow-scrolling:touch}
  #oMain{flex:none!important}
  .kpis{grid-template-columns:repeat(4,1fr)}
  .grid{grid-template-columns:1fr 1fr;grid-template-rows:none;flex:none}
  .grid .card{max-height:520px}
  .grid .card .scroll{max-height:440px}
  .grid .card .chart{min-height:160px;flex:none}
  .cols3,.cols12,.cols21{grid-template-columns:1fr}
}
/* iPhone (hoch): eine Spalte, kompakte Kopfzeile, Listen statt breiter Tabellen */
@media (max-width:600px){
  body{font-size:15px}
  .page{gap:10px;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}
  header{gap:8px;flex-wrap:wrap}
  header h1{font-size:21px}
  #overview header>div:first-child{flex:1 1 100%;order:0}
  #overview header .sp{display:none}
  .stamp{order:2;text-align:left;font-size:11.5px;flex:1}
  #overview header .btn{order:3;padding:8px 11px;min-height:40px}
  .txt{display:none}
  .kpis{grid-template-columns:1fr 1fr;gap:8px}
  .kpi{padding:10px 12px}
  .kpi .v{font-size:26px}
  .grid{grid-template-columns:1fr;gap:10px}
  .grid .card{max-height:none}
  .grid .card .scroll{max-height:420px}
  .card{padding:12px 13px;border-radius:14px}
  .card h2{flex-wrap:wrap;row-gap:6px}
  .card h2 .btn{flex:1 1 100%;justify-content:center}
  .row{grid-template-columns:minmax(0,1fr) 80px 44px;gap:8px}
  #detail header{flex-wrap:nowrap}
  #dTitle{font-size:17px!important}
  .back{font-size:16px;max-width:30vw;overflow:hidden}
  #dHome{display:none!important}
  .dbody{gap:10px}
  .facts{grid-template-columns:1fr 1fr;gap:8px}
  .fact{padding:9px 11px}
  .fact .v{font-size:15px}
  .chips{gap:6px}
  .chip{padding:7px 11px;font-size:13px;min-height:34px}
  input.search{width:100%}
  .kv{grid-template-columns:110px 1fr}
  .item .tm{font-size:11.5px}
  .item .chev::after{display:none}
  .ibtn{padding:5px 8px}
  .hero{flex-direction:column;align-items:flex-start;gap:8px}
  .hero .big{font-size:42px}
  .hero>div:last-child{width:100%}
  .sleR{grid-template-columns:minmax(0,1fr) 80px 48px!important}
  .sleBig{gap:10px!important}.sleBig .spark{max-width:90px}
  .only-phone{display:block}.no-phone{display:none}
  td{padding:7px 6px}th{padding:0 6px 6px}
  td.nm{max-width:150px}
  .toast{max-width:92%;bottom:18px}
  .port{grid-template-columns:repeat(auto-fill,minmax(38px,1fr))}
}
/* SSIDs je Access Point: Punkte-Tabelle wie im Central Dashboard */
.cfgm{display:inline-block;width:12px;height:12px;border-radius:50%;box-sizing:border-box;vertical-align:-1px;border:1.5px solid var(--t3);opacity:.45}
.cfgm.s,.cfgm.g,.cfgm.d,.cfgm.i{opacity:1}.cfgm.s{background:var(--acc);border-color:var(--acc)}.cfgm.g{background:linear-gradient(90deg,var(--acc) 50%,transparent 50%);border-color:var(--acc)}.cfgm.d{border-color:var(--acc)}.cfgm.i{background:var(--t3)}
.cfgt table{table-layout:fixed}.cfgth{position:sticky;top:0;z-index:3;overflow:hidden;background:var(--card);padding-top:6px;border-bottom:1px solid var(--line)}.cfgt .cfgc2{width:24%}.cfgt th{white-space:normal;overflow-wrap:anywhere;vertical-align:bottom;border:0}.cfgt td.nm{white-space:normal;overflow-wrap:anywhere}.cfgt td.nm .dd{color:var(--t2);font-size:12.5px;margin:2px 0 0 19px}
.cfgt td.c,.cfgt th+th{text-align:center}.cfgt th+th{color:var(--t1)}.cfgt th b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}.cfgt th small{display:block;font-weight:400;color:var(--t2)}.cfgt th.on{color:var(--acc)}.cfgt tr:not(.cfgd)>td:first-child,.cfgt th:first-child{position:sticky;left:0;background:var(--card);z-index:1}.cfgt .cfgh td{color:var(--t2);font-size:12.5px;font-weight:600;padding-top:14px}
.smt td small{display:block;color:var(--t2);font-size:11px;line-height:1.3}.smt td small.src{color:var(--t1);white-space:normal}.smt td{padding-top:6px;padding-bottom:6px}.smt td.c{padding-left:3px;padding-right:3px}.smt th{font-size:12.5px}.smt .cfgh td{padding-top:12px;padding-bottom:9px}.smt .cfgh.tap{cursor:pointer}.smo{display:inline-block;border:5px solid transparent;border-left:7px solid var(--acc);border-right:0;margin-right:9px;transition:transform .15s}.cfgh.on .smo{transform:rotate(90deg)}.smn{font-weight:400;color:var(--t3);margin-left:3px}.smt td small.smx{color:var(--crit)}
.cfgl{margin-top:12px;display:flex;flex-wrap:wrap;gap:6px 16px}.cfgl>span{display:inline-flex;align-items:center;gap:6px}
.smq{color:var(--t2);font-weight:600}
/* iPhone quer: zwei Spalten, wenig Höhe */
@media (max-height:500px) and (min-width:601px){
  .kpis{grid-template-columns:repeat(4,1fr)}
  .kpi .v{font-size:24px}
  header h1{font-size:20px}
  .grid .card .scroll{max-height:300px}
}`;

// Läuft in der WebView (wird als Text eingebettet – nur Browser-APIs verwenden)
function UI() {
  const LOC = window.LANG === "en" ? "en-GB" : "de-DE";
  const Q = []; window.popEvent = () => (Q.length ? JSON.stringify(Q.shift()) : null);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const nf = (n) => (n == null ? "–" : Number(n).toLocaleString(LOC));
  const pct = (v, d) => (v == null ? "–" : (Math.floor(v * 1000) / 10).toLocaleString(LOC, { maximumFractionDigits: d == null ? 1 : d }) + " %");
  const fmac = (m) => (String(m || "").match(/.{2}/g) || []).join(":");
  const BAND = { 24: ["2,4 GHz", "var(--b24)"], 5: ["5 GHz", "var(--b5)"], 6: ["6 GHz", "var(--b6)"] };
  const bandTxt = (b) => (BAND[b] ? BAND[b][0] : b ? b + " GHz" : "–");
  const hm = (t) => new Date(t).toLocaleTimeString(LOC, { hour: "2-digit", minute: "2-digit" });
  const dt = (t) => (t ? new Date(t).toLocaleString(LOC, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "–");
  function ago(t) { if (!t) return ""; const s = (Date.now() - t) / 1000; if (s < 90) return "gerade eben"; if (s < 3600) return "vor " + Math.round(s / 60) + " min"; if (s < 86400) return "vor " + Math.round(s / 3600) + " h"; return "vor " + Math.round(s / 86400) + " d"; }
  function dur(s) { if (!s) return "–"; s = Math.round(s); const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60); return d ? d + " d " + h + " h" : h ? h + " h " + m + " min" : m + " min"; }
  function bytes(b) { if (b == null) return "–"; const u = ["B", "KB", "MB", "GB", "TB"]; let i = 0; b = Number(b); while (b >= 1000 && i < 4) { b /= 1000; i++; } return b.toLocaleString(LOC, { maximumFractionDigits: 1 }) + " " + u[i]; }
  function bps(b) { if (b == null) return "–"; b = Number(b); return b >= 1e9 ? (b / 1e9).toLocaleString(LOC, { maximumFractionDigits: 1 }) + " Gbit/s" : b >= 1e6 ? (b / 1e6).toLocaleString(LOC, { maximumFractionDigits: 1 }) + " Mbit/s" : Math.round(b / 1e3).toLocaleString(LOC) + " kbit/s"; }
  // Frontansicht wie am echten Switch: oben gerade, unten ungerade Ports, Blöcke à 12, Uplink-Modul rechts, je FPC (Virtual Chassis) eine Zeile
  // Uplink-Steckplätze bekannter Modelle (PIC → Anzahl, Präfix). Mist meldet leere SFP-Schächte oft nicht – sie werden als „leer“ ergänzt.
  const UPLINKS = [[/^EX2300-C/i, [[1, 2, "xe"]]], [/^EX2300/i, [[1, 4, "xe"]]], [/^EX3400/i, [[1, 2, "et"], [2, 4, "xe"]]]];
  function faceplate(ports, sel, model) {
    const fpcs = {}, order = [];
    const portSort = (id) => { const m = String(id).match(/(\d+)\/(\d+)\/(\d+)/); return m ? +m[1] * 1e6 + +m[2] * 1e3 + +m[3] : 9e9; };
    ports.forEach((p) => {
      const m = String(p.id).match(/^([a-z]+)-(\d+)\/(\d+)\/(\d+)$/), f = m ? m[2] : "x";
      if (!fpcs[f]) { fpcs[f] = { main: [], up: [] }; order.push(f); }
      if (m && m[3] === "0") fpcs[f].main[+m[4]] = p; else fpcs[f].up.push(p);
    });
    const cell = (p, bot, sfp) => {
      if (!p) return sfp ? "" : '<div class="rj empty' + (bot ? " b" : "") + '"></div>';
      if (p.empty) return '<div class="rj sfp empty' + (bot ? " b" : "") + '" title="' + esc(p.id) + ' · leer"></div>';
      const err = p.rxErr + p.txErr > 0;
      return '<div class="rj tap' + (bot ? " b" : "") + (sfp ? " sfp" : "") + (p.disabled ? " dis" : p.up ? (err ? " up perr" : " up") : "") + (sel === p.id ? " sel" : "") + '" onclick="setUi(\'port\',\'' + (sel === p.id ? "" : esc(p.id)) + '\')" title="' + esc(p.id + (p.nbName ? " · " + p.nbName : "")) + '"><i></i>' + (p.poe ? "<em>⚡</em>" : "") + "</div>";
    };
    const col = (t, b, sfp) => '<div class="fcol"><div class="flb">' + (t ? esc(portLbl(t.id)) : "") + "</div>" + cell(t, false, sfp) + cell(b, true, sfp) + '<div class="flb">' + (b ? esc(portLbl(b.id)) : "") + "</div></div>";
    return '<div class="face">' + order.map((f) => {
      const F = fpcs[f], n = F.main.length, cols = Math.ceil(n / 2), blocks = [];
      for (let c = 0; c < cols; c++) { const bi = Math.floor(c / 6); (blocks[bi] = blocks[bi] || []).push(col(F.main[2 * c], F.main[2 * c + 1])); }
      const up = F.up.slice(), ucols = [];
      // Lücken auffüllen: bekannte Modell-Uplinks, sonst fehlende Nummern unterhalb der höchsten gemeldeten je PIC
      const has = (pic, i) => up.some((p) => { const m = String(p.id).match(/(\d+)\/(\d+)\/(\d+)$/); return m && m[1] === f && +m[2] === pic && +m[3] === i; });
      const known = (UPLINKS.find((x) => x[0].test(model || "")) || [null, null])[1];
      const slots = known ? known.slice() : [];
      if (!known) { const mx = {}; up.forEach((p) => { const m = String(p.id).match(/^([a-z]+)-(\d+)\/(\d+)\/(\d+)$/); if (m) mx[m[3]] = [Math.max((mx[m[3]] || [0, -1])[1] + 1, +m[4] + 1), m[1]]; }); Object.keys(mx).forEach((pic) => slots.push([+pic, mx[pic][0], mx[pic][1]])); }
      slots.forEach(([pic, cnt, pre]) => { for (let i = 0; i < cnt; i++) if (!has(pic, i)) up.push({ id: pre + "-" + f + "/" + pic + "/" + i, empty: true }); });
      up.sort((a, b) => portSort(a.id) - portSort(b.id) || a.id.localeCompare(b.id));
      for (let i = 0; i < up.length; i += 2) ucols.push(col(up[i], up[i + 1], true));
      return '<div class="fpc">' + (order.length > 1 ? '<div class="fname">FPC ' + esc(f) + "</div>" : "") + blocks.map((b) => '<div class="fblk">' + b.join("") + "</div>").join("") + (ucols.length ? '<div class="fblk fup">' + ucols.join("") + "</div>" : "") + "</div>";
    }).join("") + "</div>";
  }
  function portLbl(id) { const m = String(id).match(/(\d+)\/(\d+)\/(\d+)$/); return m ? (m[2] === "0" ? m[3] : m[2] + "/" + m[3]) : String(id).split("/").pop(); }
  const sleCls = (v) => (v >= 0.9 ? "g" : v >= 0.75 ? "w" : v >= 0.5 ? "se" : "c");
  const sleCol = (v) => (v >= 0.9 ? "var(--good)" : v >= 0.75 ? "var(--warn)" : v >= 0.5 ? "var(--serious)" : "var(--crit)");
  const utilCol = (u) => (u >= 70 ? "var(--crit)" : u >= 50 ? "var(--warn)" : "var(--acc)");
  const rssiCls = (r) => (r == null ? "n" : r >= -67 ? "g" : r >= -75 ? "w" : "c");
  const toneDot = (t) => (t === "bad" ? "c" : t === "good" ? "g" : "n");
  const sevC = { critical: "c", warn: "w", info: "n" }, sevT = { critical: "Kritisch", warn: "Warnung", info: "Info" };
  const typeT = { ap: "Access Point", switch: "Switch", gateway: "Gateway" };
  const bar = (v, col) => '<div class="track"><b style="width:' + Math.max(2, Math.min(100, v)) + "%;background:" + col + '"></b></div>';
  const ub = (u) => (u == null ? '<span class="muted">–</span>' : '<div class="ub">' + bar(u, utilCol(u)) + '<em class="num">' + u + "%</em></div>");
  function spark(series, w, h, col) {
    const pts = series.map((v, i) => [i, v]).filter((p) => p[1] != null);
    if (pts.length < 2) return '<span class="muted">–</span>';
    const lo = Math.max(0, Math.min(...pts.map((p) => p[1])) - 0.05), n = series.length - 1 || 1, x = (i) => (i / n) * w, y = (v) => 2 + (h - 4) * ((1 - v) / Math.max(0.05, 1 - lo));
    let d = "", prev = -2; pts.forEach((p) => { d += (p[0] === prev + 1 ? "L" : "M") + x(p[0]).toFixed(1) + " " + y(p[1]).toFixed(1); prev = p[0]; });
    return '<svg class="spark" viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" style="display:block;overflow:visible;width:100%;max-width:' + w + "px;height:" + h + 'px"><path d="' + d + '" fill="none" stroke="' + (col || "var(--acc)") + '" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }
  function fact(l, v, go) { return '<div class="fact' + (go ? " tap" : "") + '"' + (go ? " data-go='" + esc(JSON.stringify(go)) + "'" : "") + '><div class="l">' + esc(l) + '</div><div class="v">' + (v == null || v === "" ? "–" : v) + "</div></div>"; }
  function kv(pairs) { return '<div class="kv">' + pairs.filter((p) => p[1] != null && p[1] !== "").map((p) => "<div>" + esc(p[0]) + "</div><div>" + p[1] + "</div>").join("") + "</div>"; }
  function busy(b) { document.querySelectorAll(".rf").forEach((x) => x.classList.toggle("spin", b)); }

  // ---------- Navigation ----------
  const phone = () => window.matchMedia("(max-width:600px)").matches;
  let wasPhone = phone();
  window.addEventListener("resize", () => { if (phone() !== wasPhone) { wasPhone = phone(); renderTop(); } });
  const stack = []; let rid = 0;
  // Gemeinsamer Zeitraum aller Zeit-Ansichten: Spanne (24 h / 7 Tage) und Zoom-Ausschnitt
  const TR = { span: "1d", z: null };
  const TIMEV = { history: 1, client: 1, device: 1, rf: 1, apps: 1, app: 1, timeline: 1, port: 1 };
  const ZOOMV = { apps: 1, app: 1 };   // zählen serverseitig → bei Zoom neu laden
  const zKey = () => (TR.z ? TR.z.join("-") : "");
  const spanMs = () => (TR.span === "7d" ? 7 : 1) * 864e5;
  // aktueller Ausschnitt: [T0, T1, t0, t1, z]
  function range() { const T1 = Date.now(), T0 = T1 - spanMs(); let z = TR.z; if (z && (z[1] < T0 || z[0] > T1)) z = null; return { T0, T1, t0: z ? Math.max(T0, z[0]) : T0, t1: z ? Math.min(T1, z[1]) : T1, z }; }
  const spanTxt = () => (TR.span === "7d" ? "7 Tage" : "24 h");
  window.send = (type, extra) => { Q.push(Object.assign({ type }, extra || {})); if (type === "refresh") busy(true); };
  function go(v) {
    v.rid = ++rid; v.data = null; v.ui = v.ui || {};
    v.lspan = TR.span; v.lz = zKey();
    const o = stack[stack.length - 1]; if (o) o._st = $("dBody").scrollTop;
    stack.push(v); $("detail").classList.add("in"); renderTop(); Q.push({ type: "open", view: v.view, id: v.id, rid: v.rid, span: TR.span, z: ZOOMV[v.view] ? TR.z : null });
  }
  window.go = go;
  window.back = () => {
    stack.pop(); if (!stack.length) { $("detail").classList.remove("in"); return; }
    const v = stack[stack.length - 1];
    if (TIMEV[v.view] && (v.lspan !== TR.span || (ZOOMV[v.view] && v.lz !== zKey()))) { v.data = null; renderTop(); reloadTop(); } else { renderTop(); if (v.view === "interview") $("dBody").scrollTop = v._st || 0; }   // Zeitraum wurde unterwegs geändert
  };
  window.home = () => { stack.length = 0; $("detail").classList.remove("in"); };
  window.openSettings = () => { const t = stack[stack.length - 1]; if (t && t.view === "settings") return; go({ view: "settings", title: "Einstellungen" }); };
  window.sAct = (a, el) => {   // sofort sichtbar umschalten, dann an das Script
    if (el && el.classList.contains("sw")) { el.classList.toggle("on"); el.setAttribute("aria-checked", el.classList.contains("on")); }
    if (el && el.parentNode && el.parentNode.classList.contains("seg")) { el.parentNode.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === el)); }
    send("setact", { a });
  };
  // Einstellungen neu zeichnen, ohne Ladeanzeige (Antwort auf eine Aktion)
  window.setRefresh = (d) => { const v = stack[stack.length - 1]; if (!v || v.view !== "settings") return; v.data = d; const sc = $("dBody").scrollTop; showView(v.rid, d); $("dBody").scrollTop = sc; };
  window.reloadTop = () => { const v = stack[stack.length - 1]; if (!v) return; v.rid = ++rid; v.lspan = TR.span; v.lz = zKey(); busy(true); Q.push({ type: "open", view: v.view, id: v.id, rid: v.rid, span: TR.span, z: ZOOMV[v.view] ? TR.z : null }); };
  window.setZoom = (a, b) => { TR.z = a == null ? null : [Math.round(a), Math.round(b)]; const v = stack[stack.length - 1]; if (v && ZOOMV[v.view]) { reloadTop(); renderTop(); } else renderTop(); };
  window.setSpan = (sp) => { if (sp === TR.span) return; TR.span = sp; TR.z = null; const v = stack[stack.length - 1]; if (!v) return; v.data = null; renderTop(); reloadTop(); };
  window.showView = (r, data) => { busy(false); const v = stack.find((x) => x.rid === r); if (!v) return; v.data = data; v.err = null; if (v === stack[stack.length - 1]) renderTop(); };
  window.viewErr = (r, msg) => { busy(false); const v = stack.find((x) => x.rid === r); if (!v) return; v.err = msg; if (v === stack[stack.length - 1]) renderTop(); };
  document.addEventListener("click", (e) => {
    const ex = e.target.closest("[data-exp]"), el = e.target.closest("[data-go]");
    const fc = e.target.closest(".fact");
    if (fc && !el && !ex) { const vv = fc.querySelector(".v"); if (fc.classList.contains("full") || (vv && vv.scrollWidth > vv.clientWidth + 1)) fc.classList.toggle("full"); return; }
    const toggle = () => { const t = document.getElementById(ex.getAttribute("data-exp")); if (t) t.classList.toggle("open"); };
    if (ex && el && el !== ex && el.contains(ex)) { e.stopPropagation(); toggle(); return; }   // Details-Knopf in einer anspringbaren Zeile
    if (el) { e.stopPropagation(); go(JSON.parse(el.getAttribute("data-go"))); return; }
    if (ex) toggle();
  });
  const G = (o) => " data-go='" + esc(JSON.stringify(o)) + "'";

  function renderTop() {
    const v = stack[stack.length - 1]; if (!v) return;
    const prev = stack.length > 1 ? stack[stack.length - 2].title : "Übersicht";
    $("dBack").innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>' + esc(prev.length > (phone() ? 10 : 18) ? prev.slice(0, phone() ? 9 : 17) + "…" : prev);
    $("dHome").style.display = stack.length > 1 ? "" : "none";
    $("dTitle").textContent = v.title || ""; $("dSub").textContent = v.sub || "";
    const b = $("dBody"), keep = b.scrollTop, same = b.dataset.rid === String(v.rid) || b.dataset.key === v.view + (v.id || "");
    if (v.err) { b.innerHTML = '<div class="card"><h2>Laden fehlgeschlagen</h2><p class="muted" style="margin-bottom:12px">' + esc(v.err) + '</p><div><button class="btn" onclick="reloadTop()">Erneut versuchen</button></div></div>'; return; }
    if (!v.data) { b.innerHTML = '<div class="loading">Wird geladen …</div>'; b.dataset.key = ""; return; }
    TS.length = 0; SPEC.length = 0;
    try { b.innerHTML = VIEWS[v.view](v.data, v); } catch (e) { b.innerHTML = '<div class="card"><h2>Darstellungsfehler</h2><p class="muted">' + esc(e.message) + "</p></div>"; }
    b.dataset.key = v.view + (v.id || ""); b.scrollTop = same ? keep : 0;
    if (v.after) v.after();
    drawTs(); drawSpec(); updFav();
  }
  // SSIDs je Access Point: Profil i oder alle ein- und ausklappen, seitlich verschobene Spalten bleiben stehen
  const smDo = (fn) => { const v = stack[stack.length - 1], w = () => document.querySelector("#dBody .smt .tw"), x = w() ? w().scrollLeft : 0; if (!v || !v.sm) return; v.ui.cl = v.ui.cl || {}; fn(v.ui.cl, v.sm); renderTop(); if (x && w()) { w().scrollLeft = x; w().previousElementSibling.scrollLeft = x; } };
  window.smTog = (i) => smDo((c, g) => { c[g[i]] = c[g[i]] ? 0 : 1; });
  window.smAll = (o) => smDo((c, g) => g.forEach((k) => { c[k] = o; }));
  window.setUi = (k, val) => { const v = stack[stack.length - 1]; v.ui[k] = val; renderTop(); };

  // ---------- Topologie ----------
  const TICO = { gateway: '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 18h.01M10 18h.01M15 10v4M17.84 7.17a4 4 0 0 0-5.66 0M20.66 4.34a8 8 0 0 0-11.31 0"/>', switch: '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>', ap: '<path d="M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0M8.5 16.429a5 5 0 0 1 7 0"/>', um: '<circle cx="12" cy="12" r="10"/><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5M12 17h.01"/>', other: '<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>', net: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>', client: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>' };
  const tIco = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (TICO[k] || TICO.other) + "</svg>";
  const TN = (n) => n.name || n.nb || (n.mac ? fmac(n.mac) : "Fremdgerät"), tDot = (n) => (n.on === false ? "c" : n.h || (n.on ? "g" : "n"));
  const spdS = (m) => (m >= 1000 ? (m / 1000).toLocaleString(LOC) + "G" : Math.round(m) + "M"), spdTx = (m) => (m >= 1000 ? (m / 1000).toLocaleString(LOC) + " Gbit/s" : Math.round(m) + " Mbit/s");
  window.topoSel = (i) => { const v = topV(), id = v.data.nodes[i].id; v.ui.sel = v.ui.sel === id ? "" : id; v.ui._show = 1; renderTop(); };
  window.topoGrp = (k) => { topV().ui["g" + k] = 1; renderTop(); };
  // Topologie ohne fremde Endgeräte. Sichtbar bleiben fremde Geräte auf dem Weg ins Internet, zwischen verwalteten Geräten und das gewählte Gerät.
  // Die Liste der Verbindungen bleibt ganz, weil die Geräte über ihre Nummer darauf verweisen
  let topoF = false;   // true = auch fremde zeigen, gilt bis zum Schließen des Dashboards
  function topoMg(d, sel) {
    const by = {}, keep = new Set(), deg = {}; d.nodes.forEach((n) => (by[n.id] = n));
    if (d.nodes.every((n) => n.type === "um")) return { d, hid: 0 };
    d.links.forEach((l) => [[l.a, l.b], [l.b, l.a]].forEach(([a, b]) => { if (by[a] && by[a].type === "um" && by[b] && by[b].type !== "um") (deg[a] = deg[a] || new Set()).add(b); }));
    const up = (n) => { while (n && !keep.has(n.id)) { keep.add(n.id); n = by[n.p]; } };
    d.nodes.forEach((n) => { if (n.type !== "um" || (d.root && d.root.id === n.id) || (deg[n.id] && deg[n.id].size > 1)) up(n); });
    // Uplink nicht erkannt: wenige fremde Nachbarn des obersten Geräts bleiben stehen, einer davon kann der Uplink sein
    if (d.root && /none/.test(d.root.how)) { const l = d.nodes.filter((n) => n.type === "um" && n.p === d.root.id); if (l.length <= 4) l.forEach(up); }
    const hid = d.nodes.length - keep.size; up(by[sel]);
    return { d: Object.assign({}, d, { nodes: d.nodes.filter((n) => keep.has(n.id)) }), hid };
  }
  window.topoFr = (a) => { topoF = !!a; const v = topV(); v._sx = null; v._z = null; if (!a && ((v.data.nodes.find((n) => n.id === v.ui.sel)) || {}).type === "um") v.ui.sel = ""; renderTop(); };
  window.topoAll = (a) => { const v = topV(); Object.keys(v.ui).forEach((k) => { if (/^g\d/.test(k)) delete v.ui[k]; }); v.ui.all = a; renderTop(); };
  window.topoPin = (i) => { const v = topV(); send("toproot", { id: i < 0 ? "" : v.data.nodes[i].id }); v.data = null; renderTop(); reloadTop(); };
  // Zoom: Knöpfe oder mit zwei Fingern; „Ganz“ passt die Karte in die Breite
  const topoSetZ = (z) => { const v = topV(), m = $("tMap"), w = $("tMw"), s = $("tMs"); if (!m || !w) return; const o = v._z || 1; z = Math.max(0.25, Math.min(2.5, z)); v._z = z;
    const cx = (m.scrollLeft + m.clientWidth / 2) / o, cy = (m.scrollTop + m.clientHeight / 2) / o; w.style.transform = "scale(" + z + ")"; s.style.width = w.offsetWidth * z + "px"; s.style.height = w.offsetHeight * z + "px";
    m.scrollLeft = cx * z - m.clientWidth / 2; m.scrollTop = cy * z - m.clientHeight / 2; const l = $("tZl"); if (l) l.textContent = Math.round(z * 100) + " %"; };
  window.topoZoom = (f) => { const m = $("tMap"), w = $("tMw"); if (!m || !w) return; topoSetZ(f === 0 ? Math.min(1, (m.clientWidth - 8) / w.offsetWidth) : (topV()._z || 1) * f); };
  // Suche: Treffer werden hervorgehoben, die Liste springt zum Gerät
  window.topoFind = (q) => { const v = topV(); v.ui.q = q; topoMark(); };
  function topoMark() {
    const v = topV(), q = String(v.ui.q || "").toLowerCase().trim(), d = v.data, box = $("tHits"); if (!d || !box) return;
    const hit = q ? d.nodes.filter((n) => [TN(n), n.model, n.ip, n.mac, fmac(n.mac)].filter(Boolean).join(" ").toLowerCase().includes(q)) : [];
    const hs = new Set(hit.map((n) => n.i));
    document.querySelectorAll("#tMap .tn[data-i]").forEach((e) => { const i = +e.dataset.i; e.classList.toggle("hit", q !== "" && hs.has(i)); e.classList.toggle("nohit", q !== "" && !hs.has(i)); });
    box.innerHTML = !q ? "" : !hit.length ? '<div class="note" style="margin:0 0 8px">Nichts gefunden.</div>' : '<div class="tsl">' + hit.slice(0, 8).map((n) => '<div class="item tap" onclick="topoHit(' + n.i + ')"><span class="dot ' + tDot(n) + '"></span><div class="tx"><div class="tt">' + esc(TN(n)) + '</div><div class="dd">' + esc([n.type === "um" ? "nicht verwaltet" : n.model || typeT[n.type] || "", n.ip].filter(Boolean).join(" · ")) + "</div></div></div>").join("") + (hit.length > 8 ? '<div class="note" style="margin:6px 0">' + hit.length + " Treffer, die ersten 8 sind gelistet.</div>" : "") + "</div>";
  }
  window.topoHit = (i) => { const v = topV(); v.ui.sel = v.data.nodes[i].id; v.ui._show = 1; v.ui._go = 1; if ($("topoQ")) $("topoQ").blur(); renderTop(); };
  // ---------- Firmware ----------
  const FK = { fail: ["Update fehlgeschlagen", "c"], upd: ["Update empfohlen", "w"], run: ["Update läuft", "n"], na: ["keine Empfehlung", "n"], ok: ["aktuell", "g"] }, FT = { ap: "Access Points", switch: "Switches", gateway: "Gateways" };
  const fwCnt = (n, a, b) => n + " " + (n === 1 ? a : b);
  window.fwOpen = (k) => { const u = topV().ui; u.open = u.open === k ? "" : k; renderTop(); };
  // Chip in der Karte Access Points. Passt die Kopfzeile nicht, wird sie stufenweise kürzer: kurzer Chip-Text, dann ohne Untertitel, dann nur die Zahl
  function setFw(f) {
    const b = $("oFw"); if (!b) return; const h = b.parentNode, sub = $("oApSub");
    for (let k = 0; k < 4; k++) { b.innerHTML = fwChip(f, k > 2 ? 2 : k ? 1 : 0); sub.style.display = k > 1 ? "none" : ""; if (phone() || (h.scrollWidth <= h.clientWidth + 1 && (k > 1 || sub.scrollWidth <= sub.clientWidth + 1))) break; }
  }
  function fwChip(f, kurz) {
    if (f && !(f.upd + f.run + f.fail + f.ok + f.na)) f = null;
    if (kurz === 2) return '<span class="dot ' + (!f ? "n" : f.fail ? "c" : f.upd ? "w" : "g") + '"></span> ' + (f && (f.upd || f.fail) ? f.upd + f.fail : "") + " ›";
    if (kurz && f && (f.upd || f.fail)) return '<span class="dot ' + (f.fail ? "c" : "w") + '"></span> <span>' + (f.upd ? fwCnt(f.upd, "Update", "Updates") : f.fail + " fehlgeschlagen") + "</span> ›";
    return '<span class="dot ' + (!f ? "n" : f.fail ? "c" : f.upd ? "w" : "g") + '"></span> ' + (!f ? "<span>Firmware</span>" : f.fail ? (f.upd ? "<span>" + fwCnt(f.upd, "Firmware-Update", "Firmware-Updates") + "</span>, " : "<span>Firmware:</span> ") + "<span>" + f.fail + " fehlgeschlagen</span>" : f.upd ? "<span>" + fwCnt(f.upd, "Firmware-Update", "Firmware-Updates") + "</span>" : f.run ? "<span>" + fwCnt(f.run, "Update läuft", "Updates laufen") + "</span>" : "<span>Firmware aktuell</span>") + " ›";
  }
  // ---------- Suche über alle Sites ----------
  const GK = { site: "Sites", ap: "Access Points", switch: "Switches", gateway: "Gateways", client: "Clients" };
  const topV = () => stack[stack.length - 1];
  // Feld und Treffer liegen über der Übersicht, Detailseiten schieben sich darüber: „Zurück“ führt wieder zu den Treffern
  const GS = { ui: {}, hits: null, info: null, open: false };
  function gPlace() {   // rechte Kante = Lupe, nach links so breit wie möglich, höchstens 460 px; die Treffer enden über der Tastatur
    const b = document.querySelector("#overview .gsb").getBoundingClientRect(), x = $("gBox"), p = $("gPan"), vv = window.visualViewport, m = innerWidth <= 600 ? 12 : 18, r = innerWidth - b.right, w = Math.min(460, b.right - m);
    x.style.top = b.top + "px"; x.style.right = p.style.right = r + "px"; x.style.height = b.height + "px"; x.style.width = (GS.open ? w : b.width) + "px";
    p.style.top = b.bottom + 8 + "px"; p.style.width = w + "px"; p.style.maxHeight = Math.max(140, (vv ? vv.height + vv.offsetTop : innerHeight) - b.bottom - 20) + "px";
  }
  // Der Cursor muss im selben Antippen ins Feld, sonst öffnet iOS die Tastatur nicht
  window.openSearch = () => {
    if (GS.open) return $("gQ").focus();
    const x = $("gBox"); GS.ui = {}; GS.hits = null; $("gQ").value = ""; clearTimeout(GS.t); gPlace(); x.style.display = "flex"; $("gBack").style.display = "block"; x.getBoundingClientRect();
    GS.open = true; x.classList.add("in"); gPlace(); $("gQ").focus({ preventScroll: true }); gDraw(); send("find", { q: "" });
  };
  window.closeSearch = () => {
    if (!GS.open) return; GS.open = false; clearTimeout(window._gt); $("gQ").blur(); $("gBack").style.display = "none"; $("gBox").classList.remove("in"); gPlace(); gDraw();
    GS.t = setTimeout(() => { if (!GS.open) $("gBox").style.display = "none"; }, 240);
  };
  ["resize", "scroll"].forEach((e) => { if (window.visualViewport) visualViewport.addEventListener(e, () => { if (GS.open) gPlace(); }); }); addEventListener("resize", () => { if (GS.open) gPlace(); });
  window.gType = (q, now) => { GS.ui.q = q; GS.ui.more = ""; clearTimeout(window._gt); if (!q.trim()) { GS.hits = null; gDraw(); return; } if (!GS.hits) gDraw(); window._gt = setTimeout(() => send("find", { q }), now ? 0 : 200); };
  window.gClear = () => { const i = $("gQ"); if (!i.value) return closeSearch(); i.value = ""; gType(""); i.focus(); };   // ✕: erst leeren, dann schließen
  window.showHits = (r) => { GS.info = r; if (!GS.open) return; if ((GS.ui.q || "") === r.q) GS.hits = r.q.trim() ? r : null; gDraw(); };
  window.gMore = (k) => { GS.ui.more = k; gDraw(); };
  window.gOpen = (i) => {
    const h = GS.hits.hits[i], o = h.k === "client" ? { view: "client", id: h.id, title: h.name } : { view: "device", id: h.id, title: h.name }; $("gQ").blur(); if (h.k === "site" || !h.cur) closeSearch();
    if (h.k === "site") return send("setsite", { id: h.id });
    if (h.cur) return go(o); send("hit", { sid: h.sid, v: o });
  };
  window.gEnter = () => { const h = GS.hits; if (h && h.hits.length === 1) gOpen(0); else $("gQ").blur(); };
  function gDraw() {
    const b = $("gRes"), v = GS, r = v.hits; let h = ""; $("gPan").style.display = v.open && (v.ui.q || "").trim() ? "block" : "none"; if (!v.open) return;
    if (!r) { b.innerHTML = (v.ui.q || "").trim() ? '<div class="loading">Wird gesucht …</div>' : ""; return; }
    if (!r.ready && !r.fail) h += '<div class="note">Bisher nur an dieser Site gesucht, die übrigen Sites werden geladen …</div>';
    if (r.part) h += '<div class="note"><span class="dot w"></span> <span>Nicht vollständig geladen:</span> ' + esc(r.part) + "</div>";
    if (!r.hits.length) h += r.ready || r.fail ? '<div class="card"><div class="empty">Nichts gefunden.</div></div>' : "";
    Object.keys(GK).forEach((k) => {
      const l = r.hits.map((x, i) => [x, i]).filter(([x]) => x.k === k); if (!l.length) return; const MAX = v.ui.more === k ? 999 : 6, n = r.n[k] || l.length;
      h += '<div class="card"><h2>' + GK[k] + ' <span class="sub">' + nf(n) + "</span></h2>" + l.slice(0, MAX).map(([x, i]) => {
        const d = k === "site" ? [x.note ? esc(x.note) : "", x.devs != null ? "<span>" + nf(x.devs) + " Geräte</span>" : "", x.clients != null ? "<span>" + nf(x.clients) + " Clients</span>" : ""]
          : k === "client" ? [esc(x.ssid || "WLAN"), x.on ? "" : x.seen ? "<span>zuletzt</span> " + ago(x.seen) : x.on === false ? "nicht verbunden" : "", x.ap ? esc(x.ap) : "", x.ip ? esc(x.ip) : "", x.mac !== x.name ? esc(x.mac) : ""]
          : [esc(x.model || ""), x.on ? "" : "offline", x.ip ? esc(x.ip) : "", x.serial ? esc(x.serial) : ""];
        return '<div class="item tap" onclick="gOpen(' + i + ')"><span class="dot ' + (x.on == null ? "n" : x.on ? "g" : k === "client" ? "n" : "c") + '"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + d.filter(Boolean).map((y) => "<span>" + y + "</span>").join(" · ") + "</div></div>" + (k !== "site" && x.site ? '<div class="tm gs' + (x.cur ? "" : " ot") + '">' + esc(x.site) + "</div>" : "") + "</div>"; }).join("")
        + (l.length > MAX ? '<div class="item tap" onclick="gMore(\'' + k + '\')"><span class="link">Weitere zeigen</span></div>' : n > l.length ? '<div class="note">Nur die ersten ' + l.length + " Treffer. Ein genauerer Suchtext hilft.</div>" : "") + "</div>";
    });
    if (r.hits.some((x) => !x.cur && x.k !== "site")) h += '<div class="note">Blau = andere Site. Antippen wechselt das Dashboard dorthin und öffnet den Treffer.</div>';
    if (r.ready && r.sites > 1) h += '<div class="note">über alle ' + r.sites + " Sites</div>";
    b.innerHTML = h;
  }
  // ---------- Was hat sich geändert ----------
  const CK = { off: ["offline", "Jetzt offline", "c"], gone: ["nicht mehr da", "Nicht mehr an dieser Site", "w"], on: ["wieder online", "Wieder online", "g"], neu: ["neu", "Neue Geräte", "g"], upl: ["× Uplink", "Anderer Uplink", "w"], ver: ["× Firmware", "Andere Firmware", "n"], boot: ["× Neustart", "Neu gestartet", "w"], ser: ["× getauscht", "Gerät getauscht", "w"], name: ["× Name", "Umbenannt", "n"] };
  const cWhen = (t) => new Date(t).toLocaleString(LOC, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  window.setChg = (c) => {
    const b = $("chg"); if (!b) return; b.style.display = c ? "flex" : "none"; if (!c) { b.innerHTML = ""; return; }
    const l = Object.keys(CK).filter((k) => c.n[k]);
    b.innerHTML = '<div class="tap cgo"' + G({ view: "changes", title: "Was hat sich geändert" }) + "><b><span>Geändert seit</span> " + cWhen(c.t) + '</b><span class="cgl">' + l.map((k) => '<span class="cgi"><span class="dot ' + CK[k][2] + '"></span><span>' + c.n[k] + (CK[k][0][0] === "×" ? "" : " ") + CK[k][0] + "</span></span>").join("") + '</span></div><button class="chip" onclick="cSeen()" aria-label="Als gesehen markieren">✕</button>';
  };
  window.cSeen = () => { setChg(null); send("chgseen"); if (topV() && topV().view === "changes") home(); };
  window.cMore = (k) => { topV().ui["m" + k] = 1; renderTop(); };

  // ---------- Übersicht ----------
  let D = null, nextAt = 0;
  function kpi(label, val, sub, cls, goTo) { return '<div class="kpi' + (goTo ? " tap" : "") + '"' + (goTo ? G(goTo) : "") + '><div class="l' + (goTo ? " chev" : "") + '">' + label + '</div><div class="v num">' + val + '</div><div class="s">' + (cls ? '<span class="dot ' + cls + '"></span>' : "") + sub + "</div></div>"; }
  function devKpi(label, o, t) {
    const goTo = t === "switch" && o.total ? { view: "switches", title: "Switches" } : { view: "devices", title: label, ui: { type: t } };
    if (!o.total) return kpi(label, "–", "keine Geräte", "n", goTo);
    const off = o.total - o.on, pz = o.poe && o.poe.pct != null ? o.poe : null;
    return kpi(label, o.on + "<small> / " + o.total + "</small>", (off ? off + " offline" : pz ? "online · PoE " + pz.pct + " %" : "alle online"), off ? (o.on ? "w" : "c") : pz && pz.pct >= 90 ? "w" : "g", goTo);
  }
  window.render = (d) => {
    D = d; busy(false); setChg(d.chg || null); $("oLoading").style.display = "none"; $("oMain").style.display = "flex";
    $("site").textContent = d.site; $("org").textContent = d.org;
    nextAt = Date.now() + d.refresh * 1000; tick();
    const w = $("warn"); w.style.display = d.warn.length ? "block" : "none"; w.textContent = "Teilweise nicht geladen: " + d.warn.join(" · ");
    const ob = $("offbar"), os = d.cacheOff || d.stale;
    ob.style.display = os ? "flex" : "none"; ob.classList.toggle("off", !!d.cacheOff);
    if (os) { const mins = Math.round((Date.now() - os.t) / 60000); ob.innerHTML = '<span class="dot ' + (d.cacheOff ? "w" : "n") + '"></span><span class="lt">' + (d.cacheOff ? "Offline · Stand " : "Stand ") + hm(os.t) + " Uhr (" + (mins < 1 ? "gerade eben" : mins < 120 ? "vor " + mins + " min" : "vor " + Math.round(mins / 60) + " h") + ")" + (d.cacheOff ? " · Keine Verbindung zu Mist" : " · wird aktualisiert …") + "</span>"; ob.title = d.cacheOff ? d.cacheOff.err || "" : ""; }
    const lb = $("licbar"), li = d.lic && d.lic.issues.length ? d.lic.issues : null;
    lb.style.display = li ? "flex" : "none";
    if (li) { lb.classList.toggle("crit", li[0].tone === "c"); lb.innerHTML = '<span class="dot ' + (li[0].tone === "c" ? "c" : "w") + '"></span><span class="lt">Subscriptions: ' + esc(li[0].text) + (li.length > 1 ? " · +" + (li.length - 1) + " weitere" : "") + "</span>"; }
    FAVK = new Set(d.favKeys || []); updFav();
    const fv = $("favs"), fl = d.favs || [];
    fv.style.display = fl.length ? "flex" : "none";
    fv.innerHTML = fl.map((f) => {
      const sub = f.k === "d" ? (f.tone === "n" ? "nicht gefunden" : !f.on ? "offline · zuletzt " + hm(f.seen) : (f.type === "ap" ? nf(f.clients) + " Clients" + (f.umax >= 0 ? " · max " + f.umax + " %" : "") : "online"))
        : f.on ? [f.ap, f.rssi != null ? f.rssi + " dBm" : ""].filter(Boolean).join(" · ") : f.fail ? "fehlgeschlagen: " + f.fail : "nicht verbunden" + (f.last ? " · zuletzt " + hm(f.last) : "");
      return '<div class="fv tap"' + G({ view: f.k === "d" ? "device" : "client", id: f.id, title: f.name }) + '><span class="st">★</span><span class="dot ' + f.tone + '"></span><div style="min-width:0"><b>' + esc(f.name) + "</b><small>" + esc(sub) + "</small></div></div>";
    }).join("");
    const k = d.kpi;
    $("kpis").innerHTML = devKpi("Access Points", k.ap, "ap") + devKpi("Switches", k.sw, "switch") + devKpi("Gateways", k.gw, "gateway")
      + kpi("Clients", nf(k.wifi), "WLAN" + (k.wired != null ? " · " + nf(k.wired) + " LAN" : ""), "", { view: "clients", title: "WLAN-Clients" })
      + kpi("Events", nf(k.fails), d.onboarding.total == null ? "nicht verfügbar" : "bei " + d.onboarding.clients + " Clients", d.onboarding.total == null ? "n" : k.fails ? "w" : "g", { view: "events", title: "Events", ui: { tab: "fail" } })
      + kpi("Offene Alarme", nf(k.alarms), k.alarms == null ? "nicht verfügbar" : k.crit ? k.crit + " kritisch" : k.alarms ? "keine kritischen" : "alles ruhig", k.alarms == null ? "n" : k.crit ? "c" : k.alarms ? "w" : "g", { view: "alarms", title: "Alarme" })
      + (k.minis ? kpi("Marvis Minis", k.minis.total ? nf(k.minis.total - k.minis.failed) + "<small> / " + nf(k.minis.total) + "</small>" : "–", !k.minis.total ? "keine Tests · 24 h" : k.minis.failed ? k.minis.failed + " fehlgeschlagen" : "alle Tests ok · 24 h", !k.minis.total ? "n" : k.minis.failed ? "c" : "g", { view: "minis", title: "Marvis Minis", ui: { f: k.minis.failed ? "fail" : "" } }) : kpi("Marvis Minis", "–", "nicht verfügbar", "n", { view: "minis", title: "Marvis Minis" }))
      + kpi("Wi-Fi SLE", k.sle == null ? "–" : pct(k.sle), k.sle == null ? "keine Daten" : "Mittel · 24 h", k.sle == null ? "n" : sleCls(k.sle), { view: "sle", title: "Service Levels" })
      + kpi("Funkumgebung", k.rf ? "<small>Ø </small>" + k.rf.avg + "<small> %</small>" : "–", k.rf ? "max " + k.rf.max + " %" : "keine Daten", k.rf ? (k.rf.max >= 70 ? "c" : k.rf.max >= 50 ? "w" : "g") : "n", { view: "rf", title: "Funkumgebung" })
      + kpi("Applikationen", k.apps && k.apps.n ? nf(k.apps.n) : "–", !k.apps ? "nicht verfügbar" : k.apps.n ? esc(k.apps.top) : "keine erkannt", k.apps && k.apps.n ? "" : "n", { view: "apps", title: "Applikationen" });
    // SLE
    $("oSle").innerHTML = d.sle.length ? d.sle.map((m) => '<div class="row tap"' + G({ view: "slemetric", id: m.key, title: m.label }) + '><div class="n">' + esc(m.label) + kI(m.kn) + (m.top ? "<i>Ursache: " + esc(m.top) + "</i>" : "") + "</div>" + bar(m.value * 100, sleCol(m.value)) + '<div class="p num">' + pct(m.value).replace(" %", "%") + "</div></div>").join("") : '<div class="empty">Keine SLE-Daten (zu wenige Clients oder fehlende Rechte).</div>';
    // Clients
    const tot = d.bands["24"] + d.bands["5"] + d.bands["6"];
    $("oCliSub").textContent = nf(k.wifi) + " verbunden";
    let h = '<div class="sec">Frequenzband</div>';
    if (tot) h += '<div class="stack">' + ["24", "5", "6"].filter((b) => d.bands[b]).map((b) => '<span class="tap" style="flex:' + d.bands[b] + ";background:" + BAND[b][1] + '"' + G({ view: "clients", title: "Clients " + BAND[b][0], ui: { band: b } }) + "></span>").join("") + "</div>";
    h += '<div class="legend">' + ["24", "5", "6"].map((b) => '<span class="tap"' + G({ view: "clients", title: "Clients " + BAND[b][0], ui: { band: b } }) + '><span class="sq" style="background:' + BAND[b][1] + '"></span>' + BAND[b][0] + ' <b class="num">' + d.bands[b] + "</b></span>").join("") + "</div>";
    const sg = [["good", "var(--good)", "gut ≥ −67 dBm"], ["fair", "var(--warn)", "mittel"], ["poor", "var(--crit)", "schwach < −75"]];
    h += '<div class="sec">Signalstärke</div>';
    if (d.sig.good + d.sig.fair + d.sig.poor) h += '<div class="stack">' + sg.filter((x) => d.sig[x[0]]).map((x) => '<span class="tap" style="flex:' + d.sig[x[0]] + ";background:" + x[1] + '"' + G({ view: "clients", title: "Signal " + x[2], ui: { sig: x[0] } }) + "></span>").join("") + "</div>";
    h += '<div class="legend">' + sg.map((x) => '<span class="tap"' + G({ view: "clients", title: "Signal " + x[2], ui: { sig: x[0] } }) + '><span class="sq" style="background:' + x[1] + '"></span>' + esc(x[2]) + ' <b class="num">' + d.sig[x[0]] + "</b></span>").join("") + "</div>";
    h += '<div class="sec">SSIDs</div>';
    const mx = Math.max(1, ...d.ssids.map((s) => s.n));
    h += d.ssids.length ? d.ssids.slice(0, 8).map((s) => '<div class="row tap"' + G({ view: "clients", title: "SSID " + s.name, ui: { ssid: s.name } }) + '><div class="n">' + esc(s.name) + "</div>" + bar((s.n / mx) * 100, "var(--acc)") + '<div class="p num">' + s.n + "</div></div>").join("") : '<div class="empty">Keine WLAN-Clients verbunden.</div>';
    h += '<div class="sec">Betriebssysteme</div>';
    const mo = Math.max(1, ...d.oses.map((s) => s.n));
    h += d.oses.slice(0, 6).map((s) => '<div class="row tap"' + G({ view: "clients", title: s.name, ui: { q: s.name } }) + '><div class="n">' + esc(s.name) + "</div>" + bar((s.n / mo) * 100, "var(--acc)") + '<div class="p num">' + s.n + "</div></div>").join("");
    $("oCli").innerHTML = h;
    // Vorschau Funkumgebung
    const rp = d.rfp;
    let rh = "";
    if (!rp || !rp.bands.length) rh = '<div class="empty">Keine Funkdaten.</div>';
    else {
      rh += '<div class="sec" style="margin-top:0">Ø Auslastung je Band</div>' + rp.bands.map((b) => '<div class="row tap"' + G({ view: "rf", title: "Funkumgebung", ui: { band: b.band } }) + '><div class="n">' + bandSq(b.band) + BAND[b.band][0] + "<i>" + b.n + " Funkmodule · max " + b.max + " %</i></div>" + bar(b.avg, utilCol(b.avg)) + '<div class="p num">' + b.avg + "%</div></div>").join("");
      rh += '<div class="sec">Vollste Funkmodule</div>' + rp.top.map((r) => '<div class="row' + (r.apId ? " tap" : "") + '"' + (r.apId ? G({ view: "device", id: r.apId, title: r.ap, ui: { tab: "rf", band: r.band } }) : "") + '><div class="n">' + esc(r.ap) + "<i>" + BAND[r.band][0] + " · Kanal " + esc(r.ch || "–") + (r.width ? " · " + r.width + " MHz" : "") + " · " + nf(r.clients) + " Clients</i></div>" + bar(r.util, utilCol(r.util)) + '<div class="p num">' + r.util + "%</div></div>").join("");
      if (rp.foreign && rp.foreign.length) {
        const fm = Math.max(...rp.foreign.map((f) => f.n));
        rh += '<div class="sec">Fremde WLANs (BSSIDs) · 24 h</div>' + rp.foreign.map((f) => '<div class="row tap"' + G({ view: "rf", title: "Funkumgebung", ui: { band: f.band, tab: "fo" } }) + '><div class="n">' + bandSq(f.band) + BAND[f.band][0] + "<i>≈ " + f.dev + " Geräte</i></div>" + bar((f.n / fm) * 100, "var(--u3)") + '<div class="p num">' + nf(f.n) + "</div></div>").join("");
      }
    }
    $("oRf").innerHTML = rh;
    // Vorschau Applikationen
    const ap = d.appp;
    $("oAppSub").textContent = ap && ap.n ? nf(ap.n) + " erkannt" : "";
    if (!ap) $("oApps").innerHTML = '<div class="empty">Applikationserkennung nicht verfügbar.</div>';
    else if (!ap.n) $("oApps").innerHTML = '<div class="empty">Keine Applikationen erkannt.</div>';
    else {
      const am = Math.max(1, ...ap.top.map((x) => x.n)), cm = Math.max(1, ...ap.cats.map((x) => x.n));
      $("oApps").innerHTML = '<div class="sec" style="margin-top:0">Top-Applikationen</div>' + ap.top.map((x) => '<div class="row tap"' + G({ view: "app", id: x.key, title: x.name }) + '><div class="n">' + esc(x.name) + (x.group ? "<i>" + esc(x.group) + "</i>" : "") + "</div>" + bar((x.n / am) * 100, "var(--acc)") + '<div class="p num">' + nf(x.n) + "</div></div>").join("")
        + '<div class="sec">Kategorien</div>' + ap.cats.map((x) => '<div class="row tap"' + G({ view: "apps", title: "Applikationen" }) + '><div class="n">' + esc(x.name) + "</div>" + bar((x.n / cm) * 100, "var(--u2)") + '<div class="p num">' + nf(x.n) + "</div></div>").join("");
    }
    // APs kompakt
    const on = d.aps.filter((a) => a.on).length;
    $("oApSub").textContent = on + " von " + d.aps.length + " online"; setFw(d.fw);
    $("oAps").innerHTML = d.aps.length ? "<div class='tw'><table><thead><tr><th>Name</th><th class='r'>Clients</th><th>max. Kanalauslastung</th></tr></thead><tbody>" + d.aps.map((a) => '<tr class="tap' + (a.on ? "" : " muted") + '"' + G({ view: "device", id: a.id, title: a.name }) + '><td class="nm"><span class="dot ' + (a.on ? "g" : "c") + '"></span> ' + esc(a.name) + kI(a.kn) + '</td><td class="r num">' + (a.on ? a.clients : "–") + "</td><td>" + (a.on ? ub(a.umax < 0 ? null : a.umax) : "offline") + "</td></tr>").join("") + "</tbody></table></div>" : '<div class="empty">Keine Access Points an dieser Site.</div>';
    // Onboarding
    const o = d.onboarding;
    if (o.total == null) $("oOnb").innerHTML = '<div class="empty">Client-Events nicht verfügbar.</div>';
    else {
      let s = '<div class="legend"><span><b class="num">' + nf(o.total) + "</b> Events</span><span><b class=\"num\">" + nf(o.fails) + "</b> Fehler</span><span class=\"tap lnk\"" + G({ view: "clients", title: "WLAN-Clients", ui: { tab: "off" } }) + "><b class=\"num\">" + nf(o.clients) + "</b> betroffene Clients ›</span>" + (o.sample < o.total ? '<span class="muted">(ausgewertet: neueste ' + nf(o.sample) + ")</span>" : "") + "</div>";
      if (!o.top.length) s += '<div class="empty"><span class="dot g"></span> Keine Onboarding-Fehler.</div>';
      else {
        const m2 = Math.max(...o.top.map((x) => x.n));
        s += '<div class="sec">Häufigste Fehler</div>' + o.top.map((x) => '<div class="row tap"' + G({ view: "events", title: "Events", ui: { tab: "fail", type: x.type } }) + '><div class="n">' + esc(x.label) + "<i>" + x.c + " Clients</i></div>" + bar((x.n / m2) * 100, "var(--serious)") + '<div class="p num">' + x.n + "</div></div>").join("");
        s += '<div class="sec">Zuletzt</div>' + o.latest.map((e) => '<div class="item' + (e.mac ? " tap" : "") + '"' + (e.mac ? G({ view: "client", id: e.mac, title: e.cname }) : "") + '><span class="dot c"></span><div class="tx"><div class="tt">' + esc(e.cname || "Client") + '</div><div class="dd">' + esc(e.label) + (e.ap ? " · " + esc(e.ap) : "") + '</div></div><div class="tm">' + ago(e.t) + "</div></div>").join("");
      }
      $("oOnb").innerHTML = s;
    }
  };
  function tick() { if (!D) return; const s = Math.max(0, Math.round((nextAt - Date.now()) / 1000)); $("stamp").innerHTML = "Stand " + hm(D.t) + " Uhr<br>nächste in " + s + " s · " + D.calls + " API-Aufrufe"; }
  setInterval(tick, 1000);
  window.addEventListener("resize", () => { drawTs(); drawSpec(); });
  window.showErr = (m) => { busy(false); $("errMsg").textContent = m; $("err").style.display = "flex"; };
  window.hideErr = () => { $("err").style.display = "none"; };
  let toastT = 0;
  window.toast = (m, tone) => { const t = $("toast"); t.textContent = m; t.className = "toast show " + (tone || ""); clearTimeout(toastT); toastT = setTimeout(() => (t.className = "toast"), tone ? 9000 : 6000); };
  window.miniTest = (scope, id, vlans) => send("minitest", { scope, id, vlans: vlans || [] });

  // ---------- Detailansichten ----------
  // 802.11-Reason-Codes (für Deauth/Disassoc)
  const RC80211 = { 1: "Unbekannter Grund", 2: "Vorherige Authentifizierung nicht mehr gültig", 3: "Client hat das Netz verlassen (abgemeldet)", 4: "Inaktivität – Client war zu lange still", 5: "AP ist ausgelastet (zu viele Clients)", 6: "Falscher Frame vor der Authentifizierung", 7: "Falscher Frame vor der Anmeldung", 8: "Client verlässt den AP (z. B. Roaming)", 9: "Client nicht authentifiziert", 10: "Sendeleistung nicht akzeptabel", 11: "Unterstützte Kanäle nicht akzeptabel", 13: "Ungültiges Informationselement", 14: "MIC-Fehler (Schlüssel passt nicht)", 15: "4-Way-Handshake-Timeout – meist falsches Passwort", 16: "Group-Key-Handshake-Timeout", 17: "Informationselement im Handshake abweichend", 18: "Ungültige Gruppen-Verschlüsselung", 19: "Ungültige paarweise Verschlüsselung", 20: "Ungültiges AKM", 21: "RSN-Version nicht unterstützt", 22: "Ungültige RSN-Fähigkeiten", 23: "802.1X-Authentifizierung fehlgeschlagen", 24: "Verschlüsselung durch Richtlinie abgelehnt", 32: "Unbekannter QoS-Grund", 33: "Zu wenig Bandbreite am AP", 34: "Schlechte Funkbedingungen (zu viele unbestätigte Frames)", 35: "Übertragung außerhalb der erlaubten TXOPs", 36: "Gegenstelle verlässt den BSS", 39: "Timeout", 45: "Peer-Schlüssel nicht erreichbar" };
  function evExplain(e) {
    const t = String(e.text || "") + " " + String(e.type || "");
    const rules = [
      [/bandsteer|band steer/i, "Band Steering: Der AP hat die Anmeldung auf diesem Band absichtlich abgelehnt" + (e.ch && +e.ch <= 14 ? " (Kanal " + e.ch + ", also 2,4 GHz)" : "") + ", damit der Client ein schnelleres Band (5 oder 6 GHz) nutzt. Das ist meist harmlos, wenn sich der Client kurz danach dort verbindet. Häufen sich die Meldungen ohne Erfolg, ist das Signal auf 5/6 GHz am Standort des Clients zu schwach oder der Client kommt mit Band Steering nicht zurecht – dann Band Steering für diese SSID prüfen."],
      [/max(imum)?[ _-]?clients?|client[ _-]?limit|too many clients/i, "Client-Limit erreicht: Der AP bzw. die SSID nimmt keine weiteren Clients an."],
      [/min(imum)?[ _-]?rssi|rssi.{0,12}(low|weak)|weak signal|low rssi/i, "Signal zu schwach: Der AP lehnt Clients unter einem Mindestpegel ab (Min-RSSI). Der Client ist zu weit weg oder hört einen anderen AP besser."],
      [/4-?way|handshake|mic failure|psk|wrong (password|key)|passphrase/i, "Schlüssel-Handshake gescheitert: Meist ist das WLAN-Passwort (PSK) auf dem Gerät falsch oder veraltet."],
      [/radius|eap|802\.1x|dot1x|reject/i, "802.1X/RADIUS: Die Anmeldung am RADIUS-Server ist gescheitert oder er hat nicht geantwortet (Zugangsdaten, Zertifikat oder Erreichbarkeit des Servers prüfen)."],
      [/\bacl\b|block|blacklist|banned|deny list/i, "Der Client ist gesperrt (Block-Liste oder Zugriffsregel)."],
      [/dhcp/i, "DHCP: Der Client hat keine (gültige) IP-Adresse bekommen. DHCP-Server, VLAN und Adresspool prüfen."],
      [/dns/i, "DNS: Namensauflösung hat nicht geklappt. DNS-Server und Erreichbarkeit prüfen."],
      [/\barp\b/i, "ARP: Das Gateway hat auf ARP nicht geantwortet – Problem im VLAN oder am Gateway."],
    ];
    const hit = rules.find((r) => r[0].test(t));
    if (hit) return hit[1];
    if (/DEAUTH|DISASSOC|DEASSOC/i.test(e.type) && e.rc != null && RC80211[e.rc]) return "802.11-Reason-Code " + e.rc + ": " + RC80211[e.rc] + ".";
    if (/AUTH_DENIED/i.test(e.type)) return "Der AP hat die 802.11-Anmeldung des Clients abgelehnt. Der Text von Mist nennt den Grund.";
    return "";
  }
  // Was ist danach mit dem Client passiert? (nächstes Ereignis desselben Clients nach diesem)
  function evAfter(e, list) {
    if (e.tone !== "bad" || !e.mac) return "";
    const nx = list.filter((x) => x.mac === e.mac && x.t > e.t).sort((a, b) => a.t - b.t);
    const ok = nx.find((x) => x.tone === "good");
    if (!nx.length) return "Danach keine weiteren Ereignisse dieses Clients im Zeitraum.";
    const d = (x) => { const s = Math.round((x.t - e.t) / 1000); return s < 90 ? s + " s" : Math.round(s / 60) + " min"; };
    if (ok) return "Nach " + d(ok) + ": " + ok.label + [ok.band ? bandTxt(ok.band) + (ok.ch ? " · Kanal " + ok.ch : "") : "", ok.ap].filter(Boolean).map((x) => " · " + x).join("") + ".";
    return "Danach " + nx.length + " weitere Ereignisse, keine erfolgreiche Verbindung im Zeitraum.";
  }
  // Detail-Block eines Client- oder Geräte-Ereignisses (Protokoll und Zeitleiste)
  function evDet(e, kind, list) {
    return kind === "dev"
        ? kv([["Zeit", dt(e.t)], ["Typ", "<code>" + esc(e.type) + "</code>"], ["Gerät", e.devId ? '<span class="link"' + G({ view: "device", id: e.devId, title: e.dev }) + ">" + esc(e.dev) + " ›</span>" : esc(e.dev)], ["Port", esc(e.port)], ["Kanal", esc(e.ch)], ["Sendeleistung", esc(e.power)], ["Firmware", esc(e.ver)], ["Text", esc(e.text)]])
        : kv([["Zeit", dt(e.t)], ["Typ", "<code>" + esc(e.type) + "</code>"], ["Client", e.mac && !(stack.length && stack[stack.length - 1].view === "client" && stack[stack.length - 1].id === e.mac) ? '<span class="link"' + G({ view: "client", id: e.mac, title: e.cname }) + ">" + esc(e.cname) + " ›</span>" : esc(e.cname)], ["Access Point", e.apId ? '<span class="link"' + G({ view: "device", id: e.apId, title: e.ap }) + ">" + esc(e.ap) + " ›</span>" : esc(e.ap)], ["SSID", esc(e.ssid)], ["Band / Kanal", e.band ? esc(bandTxt(e.band) + (e.ch ? " · Kanal " + e.ch : "")) : ""], ["Protokoll", esc(e.proto ? "802.11" + e.proto : "")], ["Schlüssel", esc(e.key)], ["Signal", e.rssi != null ? e.rssi + " dBm" : ""], [/DEAUTH|DISASSOC/i.test(e.type) ? "Reason-Code" : "Code (Mist)", esc(e.code)], ["Text", esc(e.text)]])
          + (evExplain(e) ? '<div class="expl"><b>Was bedeutet das?</b> ' + esc(evExplain(e)) + "</div>" : "")
          + (evAfter(e, list) ? '<div class="expl"><b>Danach:</b> ' + esc(evAfter(e, list)) + "</div>" : "")
          + (e.raw ? '<div class="sec" style="margin:10px 0 2px">Weitere Felder von Mist</div>' + kv(Object.keys(e.raw).sort().map((k) => [k, esc(e.raw[k])])) : "");
  }
  function eventList(list, kind, ui, idp, jumpDev) {
    if (!list.length) return '<div class="empty">Keine Events im Zeitraum.</div>';
    return list.slice(0, ui.limit || 200).map((e, i) => {
      const id = idp + i;
      const head = kind === "dev"
        ? '<div class="tt">' + esc(e.label) + '</div><div class="dd">' + esc(e.dev) + (e.port ? " · Port " + esc(e.port) : "") + (e.ch ? " · Kanal " + esc(e.ch) : "") + (e.text ? " · " + esc(e.text) : "") + "</div>"
        : '<div class="tt">' + esc(kind === "site" ? (e.cname || "Client") + " – " + e.label : e.label) + '</div><div class="dd">' + [e.ap, e.ssid, e.band ? bandTxt(e.band) : "", e.text].filter(Boolean).map(esc).join(" · ") + "</div>";
      const det = evDet(e, kind, list);
      // Antippen klappt die Details auf; Client, AP und Gerät sind dort verlinkt
      return '<div class="item tap" data-exp="' + id + '"><span class="dot ' + toneDot(e.tone) + '"></span><div class="tx">' + head + '</div><div class="tm">' + hm(e.t) + "<br>" + ago(e.t) + '</div></div><div class="exp" id="' + id + '">' + det + "</div>";
    }).join("") + (list.length > (ui.limit || 200) ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + ((ui.limit || 200) + 300) + ')">Weitere anzeigen</button></div>' : "");
  }
  function sleCards(list) {
    if (!list.length) return '<div class="empty">Keine SLE-Daten für die letzten 24 Stunden.</div>';
    return list.map((m) => '<div class="row sleR" style="grid-template-columns:minmax(0,1fr) 150px 60px"><div class="n">' + esc(m.label) + (m.cls && m.cls[0] && m.value < 0.995 ? "<i>Ursache: " + esc(m.cls[0].name) + " (" + pct(m.cls[0].share, 0) + ")</i>" : "") + "</div>" + spark(m.series, 150, 28, sleCol(m.value)) + '<div class="p num" style="color:' + sleCol(m.value) + '">' + pct(m.value, 0).replace(" %", "%") + "</div></div>").join("");
  }
  const chip = (label, on, js) => '<button class="chip' + (on ? " on" : "") + '" onclick="' + js + '">' + label + "</button>";

  // ---------- Zeitreihen-Diagramme (Linien, Punkte, Zeitleiste) mit Fadenkreuz ----------
  const TS = [];
  function tsChart(cfg) { TS.push(cfg); return '<div class="ts" data-ts="' + (TS.length - 1) + '" style="height:' + (cfg.h || 180) + 'px"><div class="tip"></div></div>'; }
  function niceMax(v) { if (!(v > 0)) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); for (const m of [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p; return 10 * p; }
  const tsTick = (t, span) => (span > 2 * 864e5 ? new Date(t).toLocaleDateString(LOC, { weekday: "short", day: "2-digit" }) : hm(t));
  const tsFull = (t, span) => (span > 2 * 864e5 ? new Date(t).toLocaleDateString(LOC, { weekday: "short", day: "2-digit", month: "2-digit" }) + " " + hm(t) : hm(t));
  function drawTs() {
    document.querySelectorAll("#dBody .ts").forEach((el) => {
      const c = TS[+el.dataset.ts]; if (!c) return;
      el.querySelectorAll("svg").forEach((x) => x.remove());
      const W = el.clientWidth, H = el.clientHeight, tip = el.querySelector(".tip");
      if (W < 50) return;
      const pl = c.tl ? 2 : c.pl || 66, pr = 8, pt = 8, pb = 20, t0 = c.t0, t1 = c.t1, span = t1 - t0;
      const X = (t) => pl + (W - pl - pr) * ((t - t0) / Math.max(1, span));
      let g = "";
      const n = W < 420 ? 3 : W < 700 ? 4 : 6;
      for (let i = 0; i <= n; i++) { const t = t0 + (span * i) / n; g += '<text x="' + X(t).toFixed(1) + '" y="' + (H - 5) + '" fill="var(--t3)" font-size="11" text-anchor="' + (i === 0 ? "start" : i === n ? "end" : "middle") + '">' + tsTick(t, span) + "</text>"; }
      let Y = null;
      if (c.tl) {
        (c.segs || []).forEach((sg) => { const x0 = X(Math.max(t0, sg.t0)), x1 = X(Math.min(t1, sg.t1)), w = Math.max(2, x1 - x0 - 2); g += '<rect x="' + x0.toFixed(1) + '" y="' + pt + '" width="' + w.toFixed(1) + '" height="18" rx="4" fill="' + sg.col + '"' + (sg.op ? ' fill-opacity="' + sg.op + '"' : "") + '/>' + (w > 60 ? '<text x="' + (x0 + 6).toFixed(1) + '" y="' + (pt + 13) + '" fill="#0e0e10" font-size="11" font-weight="600">' + esc(sg.label.length > w / 7 ? sg.label.slice(0, Math.floor(w / 7) - 1) + "…" : sg.label) + "</text>" : ""); });
        const my = c.segs && c.segs.length ? pt + 36 : pt + 10;
        g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + my + '" y2="' + my + '" stroke="var(--line)"/>';
        (c.marks || []).forEach((m) => { g += '<circle cx="' + X(m.t).toFixed(1) + '" cy="' + my + '" r="4.5" fill="' + m.col + '" stroke="var(--card)" stroke-width="2"/>'; });
      } else {
        const all = []; c.series.forEach((sr) => (sr.pts || []).forEach((q) => q[1] != null && all.push(q[1])));
        const lo = c.yMin != null ? c.yMin : 0, mx = Math.max(0, ...all), hi = c.yMax != null ? c.yMax : mx > 0 ? niceMax(mx * 1.05) : 1;
        Y = (v) => pt + (H - pt - pb) * (1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo || 1));
        for (let i = 0; i <= 2; i++) { const v = lo + ((hi - lo) * i) / 2; g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="var(--line)"/><text x="' + (pl - 6) + '" y="' + (Y(v) + 4).toFixed(1) + '" fill="var(--t3)" font-size="11" text-anchor="end">' + c.fmt(v) + "</text>"; }
        (c.refs || []).forEach((r) => { g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(r.v).toFixed(1) + '" y2="' + Y(r.v).toFixed(1) + '" stroke="' + r.col + '" stroke-dasharray="4 4" opacity=".7"/>'; });
        c.series.forEach((sr) => {
          const pts = (sr.pts || []).filter((q) => q[0] >= t0 && q[0] <= t1);
          if (sr.dots) { pts.forEach((q) => { if (q[1] != null) g += '<circle cx="' + X(q[0]).toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="4" fill="' + sr.col + '" stroke="var(--card)" stroke-width="2"/>'; }); return; }
          // zusammenhängende Abschnitte (Lücken bleiben Lücken)
          const runs = []; let cur = null;
          pts.forEach((q) => { if (q[1] == null) { cur = null; return; } if (!cur) runs.push((cur = [])); cur.push(q); });
          runs.forEach((rn) => {
            const d = rn.map((q, i) => (i ? "L" : "M") + X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1)).join("");
            if (sr.area && rn.length > 1) g += '<path d="' + d + "L" + X(rn[rn.length - 1][0]).toFixed(1) + " " + Y(lo).toFixed(1) + "L" + X(rn[0][0]).toFixed(1) + " " + Y(lo).toFixed(1) + 'Z" fill="' + sr.col + '" opacity=".14"/>';
            g += rn.length > 1 ? '<path d="' + d + '" fill="none" stroke="' + sr.col + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>' : '<circle cx="' + X(rn[0][0]).toFixed(1) + '" cy="' + Y(rn[0][1]).toFixed(1) + '" r="2" fill="' + sr.col + '"/>';
          });
        });
        if (!all.length) g += '<text x="' + ((W + pl) / 2) + '" y="' + (H / 2) + '" fill="var(--t3)" font-size="13" text-anchor="middle">Keine Daten im Zeitraum</text>';
      }
      el.insertAdjacentHTML("beforeend", '<svg width="' + W + '" height="' + H + '" style="position:absolute;left:0;top:0">' + g + '<line class="xh" y1="' + pt + '" y2="' + (H - pb) + '" stroke="var(--t2)" stroke-width="1" style="display:none"/></svg>');
      const xh = el.querySelector(".xh");
      const move = (e) => {
        const r = el.getBoundingClientRect(), cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
        const t = t0 + ((cx - pl) / Math.max(1, W - pl - pr)) * span; if (t < t0 - span * 0.02 || t > t1 + span * 0.02) return out();
        let html = "", tx = t;
        if (c.tl) {
          const m = (c.marks || []).reduce((a, x) => (Math.abs(X(x.t) - cx) < 14 && (!a || Math.abs(x.t - t) < Math.abs(a.t - t)) ? x : a), null);
          const sg = (c.segs || []).find((x) => t >= x.t0 && t <= x.t1);
          if (m) { tx = m.t; html = tsFull(m.t, span) + '<br><b>' + esc(m.label) + "</b>" + (m.sub ? "<br>" + esc(m.sub) : ""); }
          else if (sg) html = esc(sg.label) + "<br>" + tsFull(sg.t0, span) + " – " + tsFull(sg.t1, span);
          else return out();
        } else {
          c.series.forEach((sr) => {
            const q = (sr.pts || []).filter((x) => x[1] != null).reduce((a, x) => (!a || Math.abs(x[0] - t) < Math.abs(a[0] - t) ? x : a), null);
            if (!q || (sr.dots && Math.abs(X(q[0]) - cx) > 16)) return;
            if (!html) { html = tsFull(q[0], span); tx = q[0]; }
            html += '<br><span class="sq" style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + sr.col + '"></span> ' + esc(sr.name) + ": <b>" + c.fmt(q[1]) + "</b>";
          });
          if (!html) return out();
        }
        xh.setAttribute("x1", X(tx)); xh.setAttribute("x2", X(tx)); xh.style.display = "";
        tip.innerHTML = html; tip.style.display = "block";
        tip.style.left = Math.min(W - tip.offsetWidth, Math.max(0, X(tx) - tip.offsetWidth / 2)) + "px"; tip.style.top = "-6px";
      };
      const out = () => { xh.style.display = "none"; tip.style.display = "none"; };
      if (!c.zoom) { el.ontouchstart = el.ontouchmove = move; el.onmousemove = move; el.ontouchend = el.onmouseleave = out; return; }
      // Ziehen = Zeitraum wählen und hineinzoomen; Tippen/Halten = Werte
      let sel = null, sx0 = 0, sy0 = 0, mode = 0;
      const pos = (e) => { const r = el.getBoundingClientRect(), p = e.touches ? e.touches[0] || e.changedTouches[0] : e; return [p.clientX - r.left, p.clientY - r.top]; };
      const tAt = (x) => t0 + ((Math.max(pl, Math.min(W - pr, x)) - pl) / Math.max(1, W - pl - pr)) * span;
      const start = (e) => { const [x, y] = pos(e); sx0 = x; sy0 = y; mode = 0; move(e); };
      const drag = (e) => {
        const [x, y] = pos(e);
        if (mode === 0 && (Math.abs(x - sx0) > 10 || Math.abs(y - sy0) > 10)) mode = Math.abs(x - sx0) > Math.abs(y - sy0) ? 1 : 2;
        if (mode === 1) {
          if (e.cancelable) e.preventDefault();
          if (!sel) { sel = document.createElement("div"); sel.className = "tsSel"; el.appendChild(sel); }
          const a = Math.max(pl, Math.min(sx0, x)), b = Math.min(W - pr, Math.max(sx0, x));
          sel.style.left = a + "px"; sel.style.width = b - a + "px"; sel.style.top = pt + "px"; sel.style.height = H - pt - pb + "px";
          tip.innerHTML = tsFull(tAt(a), span) + " – " + tsFull(tAt(b), span); tip.style.display = "block"; tip.style.left = Math.min(W - tip.offsetWidth, Math.max(0, a)) + "px"; tip.style.top = "-6px"; xh.style.display = "none";
        } else if (mode === 0 || e.type === "mousemove") move(e);
      };
      const end = (e) => {
        if (mode === 1 && sel) { const [x] = pos(e); const a = tAt(Math.min(sx0, x)), b = tAt(Math.max(sx0, x)); sel.remove(); sel = null; mode = 0; if (Math.abs(x - sx0) > 16 && b - a > 6e4 * 10) { window.setZoom(a, b); return; } }
        mode = 0; out();
      };
      el.ontouchstart = start; el.ontouchmove = drag; el.ontouchend = end; el.ontouchcancel = end;
      let down = false;
      el.onmousedown = (e) => { down = true; start(e); }; el.onmousemove = (e) => { if (down) drag(e); else move(e); }; el.onmouseup = (e) => { down = false; end(e); }; el.onmouseleave = () => { down = false; if (sel) { sel.remove(); sel = null; } mode = 0; out(); };
    });
  }
  const legendOf = (l) => '<div class="legend" style="margin:2px 0 8px">' + l.map((x) => '<span><span class="sq" style="background:' + x[1] + '"></span>' + esc(x[0]) + "</span>").join("") + "</div>";
  const fmtNum = (v) => Math.round(v).toLocaleString(LOC);
  // Tabs auf langen Detailseiten: Abschnitte sind mit <!--T:schlüssel--> markiert, der Rest gehört zu „ov“
  function tabbed(h, v, tabs) {
    const parts = {}, bits = h.split(/<!--T:(\w+)-->/);
    parts.ov = bits[0]; for (let i = 1; i < bits.length; i += 2) parts[bits[i]] = (parts[bits[i]] || "") + bits[i + 1];
    const av = tabs.filter((t) => parts[t[0]] && parts[t[0]].trim());
    const cur = av.find((t) => t[0] === v.ui.tab) ? v.ui.tab : av[0][0];
    return '<div class="seg">' + av.map((t) => '<button class="' + (t[0] === cur ? "on" : "") + '" onclick="setTab(\'' + t[0] + '\')">' + t[1] + "</button>").join("") + "</div>" + parts[cur];
  }
  window.setTab = (t) => { const v = stack[stack.length - 1]; if (!v) return; v.ui.tab = t; renderTop(); $("dBody").scrollTop = 0; };
  // Zeitraum-Leiste: 24 h / 7 Tage, Zoom-Ausschnitt oder Hinweis – gilt für alle Ansichten
  function rangeBar(presets) {
    const r = range();
    return '<div class="chips rbar">' + chip("24 h", TR.span === "1d", "setSpan('1d')") + chip("7 Tage", TR.span === "7d", "setSpan('7d')")
      + (r.z ? chip("🔍 " + tsFull(r.t0, r.T1 - r.T0) + " – " + tsFull(r.t1, r.T1 - r.T0) + '<span class="x">✕</span>', true, "setZoom(null)") : "")
      + (r.z ? "" : (presets || []).map((p) => chip(p[0], false, "setZoom(" + p[1] + "," + p[2] + ")")).join(""))
      + (r.z ? "" : '<span class="muted rhint">Im Diagramm waagerecht ziehen = Zeitraum wählen · gilt für alle Ansichten</span>') + "</div>";
  }
  const lastHourPresets = () => { const T1 = Date.now(); return TR.span === "7d" ? [["Letzte 24 h", T1 - 864e5, T1]] : [["Letzte Stunde", T1 - 36e5, T1], ["Letzte 6 h", T1 - 6 * 36e5, T1]]; };
  // SLE-Reihe (je Intervall) in Zeitpunkte umrechnen
  function slePts(s, series) {
    if (!s || !series || !series.length) return null;
    const st = (s.start || 0) * 1000, iv = (s.interval || 3600) * 1000, T1 = Date.now();
    const t0 = st || T1 - series.length * iv;
    return series.map((x, i) => [t0 + i * iv + iv / 2, x]);
  }
  const RRM_EV = {
    "scheduled-site_rrm": ["Geplante RRM-Optimierung", "var(--acc)"], "triggered-site_rrm": ["Manuell ausgelöste RRM-Optimierung", "var(--acc)"],
    "interference-ap-co-channel": ["Co-Channel-Interferenz", "var(--warn)"], "interference-ap-non-wifi": ["Nicht-WLAN-Störung", "var(--u4)"],
    "neighbor-ap-down": ["Nachbar-AP ausgefallen", "var(--serious)"], "neighbor-ap-recovered": ["Nachbar-AP wieder da", "var(--good)"],
    "radar-detected": ["Radar erkannt (DFS)", "var(--crit)"], "rrm-radar": ["Radar erkannt (DFS)", "var(--crit)"],
  };
  const rrmLab = (e) => (RRM_EV[e.ev] || [String(e.ev || "RRM").replace(/[-_]/g, " ")])[0];
  const rrmCol = (e) => (RRM_EV[e.ev] || [0, "#9c9c9c"])[1];
  const rrmWhat = (e) => [e.pre && e.pre !== e.ch ? "Kanal " + e.pre + " → " + e.ch : e.ch ? "Kanal " + e.ch : "", e.preW && e.preW !== e.width ? e.preW + " → " + e.width + " MHz" : "", e.prePower && e.prePower !== e.power ? e.prePower + " → " + e.power + " dBm" : ""].filter(Boolean).join(" · ");
  function rrmList(l, withAp) {
    if (!l.length) return '<div class="empty">Keine RRM-Ereignisse im Zeitraum.</div>';
    return l.slice(0, 60).map((e) => '<div class="item' + (withAp && e.apId ? " tap" : "") + '"' + (withAp && e.apId ? G({ view: "device", id: e.apId, title: e.ap, ui: { tab: "rf", band: e.band } }) : "") + '><span class="dot" style="background:' + rrmCol(e) + '"></span><div class="tx"><div class="tt">' + esc(rrmLab(e)) + '</div><div class="dd">' + esc([withAp ? e.ap : "", bandTxt(e.band), rrmWhat(e)].filter(Boolean).join(" · ")) + '</div></div><div class="tm">' + tsFull(e.t, spanMs()) + "</div></div>").join("") + (l.length > 60 ? '<div class="muted" style="font-size:13px;padding-top:6px">… und ' + (l.length - 60) + " weitere</div>" : "");
  }
  const CAP_CLS = { "wifi-interference": ["WLAN-Interferenz", "var(--u3)"], "non-wifi-interference": ["Nicht-WLAN-Störer", "var(--u4)"], "client-usage": ["Auslastung durch Clients", "var(--u1)"], "client-count": ["Viele Clients", "var(--u2)"] };
  // Kapazität im Zeitverlauf: SLE erfüllt + Ursachen je Intervall
  function capBlock(cap, r) {
    if (!cap || !cap.series) return '<div class="empty">Keine Kapazitäts-Daten (SLE) im Zeitraum.</div>';
    let h = tsChart({ h: 120, t0: r.t0, t1: r.t1, zoom: 1, yMin: 0, yMax: 1, fmt: (x) => Math.round(x * 100) + " %", refs: [{ v: 0.9, col: "var(--warn)" }], series: [{ name: "Kapazität erfüllt", col: "var(--good)", pts: slePts(cap, cap.series), area: true }] });
    const cl = (cap.cls || []).filter((c) => c.series && c.series.some((x) => x > 0)).slice(0, 4);
    if (cl.length) {
      const ser = cl.map((c, i) => ({ name: (CAP_CLS[c.key] || [c.name])[0], col: (CAP_CLS[c.key] || [0, AP_COLS[i % AP_COLS.length]])[1], pts: slePts(cap, c.series) }));
      h += '<div class="sec">Kapazitätsprobleme nach Ursache <span style="font-weight:500;text-transform:none;letter-spacing:0">· Anteil der Zeit</span></div>' + legendOf(ser.map((x) => [x.name, x.col]))
        + tsChart({ h: 120, t0: r.t0, t1: r.t1, zoom: 1, yMin: 0, fmt: (x) => Math.round(x * 100) + " %", series: ser });
    }
    return h;
  }
  // Kanalverlauf eines Funkmoduls aus den RRM-Ereignissen (ältestes zuerst)
  function chanSegs(ev, band, curCh, T0, T1) {
    const l = ev.filter((e) => e.band === band && e.ch).sort((a, b) => a.t - b.t), segs = [];
    let ch = l.length ? l[0].pre || l[0].ch : curCh, t = T0;
    const shade = ["var(--b24)", "var(--b5)", "var(--b6)"][["24", "5", "6"].indexOf(band)] || "var(--acc)";
    const push = (a, b, c, i) => { if (c && b > a) segs.push({ t0: a, t1: b, label: "Kanal " + c, col: shade, op: i % 2 ? 0.55 : 1 }); };
    l.forEach((e, i) => { if (e.ch !== ch) { push(t, e.t, ch, segs.length); t = e.t; ch = e.ch; } });
    push(t, T1, curCh || ch, segs.length);
    return segs;
  }
  // AP-Zustand: Neustarts, Abbrüche, Offline-Abschnitte aus den Geräte-Events
  const isRestart = (e) => /RESTART|REBOOT/i.test(e.type);
  const isDown = (e) => /DISCONNECT|_DOWN$|OFFLINE/i.test(e.type) && !/PORT/i.test(e.type);
  const isUp = (e) => /(^|_)(RE)?CONNECTED$|_UP$|ONLINE/i.test(e.type) && !/DISCONNECT|PORT/i.test(e.type);
  // Port-Link: Down bis zum nächsten Up als Fläche
  const portDown = (e) => /PORT_DOWN|LINK_DOWN/i.test(e.type), portUp = (e) => /PORT_UP|LINK_UP/i.test(e.type);
  function portTl(ev, T1) {
    const l = ev.slice().sort((a, b) => a.t - b.t), segs = []; let down = null;
    l.forEach((e) => { if (portDown(e)) { if (down == null) down = e.t; } else if (portUp(e) && down != null) { segs.push({ t0: down, t1: e.t, label: "Down", col: "var(--crit)" }); down = null; } });
    if (down != null) segs.push({ t0: down, t1: T1, label: "Down", col: "var(--crit)" });
    return { segs, marks: l.map((e) => ({ t: e.t, col: portDown(e) ? "var(--crit)" : portUp(e) ? "var(--good)" : "#9c9c9c", label: e.label, sub: e.text })) };
  }
  function swHist(d) {
    const r = range(), ev = (d.events || []).filter((e) => e.t >= r.T0 && e.port), by = {};
    ev.forEach((e) => (by[e.port] = by[e.port] || []).push(e));
    const ports = Object.keys(by).sort((a, b) => by[b].length - by[a].length).slice(0, 12), go = (p) => G({ view: "port", id: d.d.id + "|" + p, title: "Port " + p });
    let h = '<div class="card"><h2>Ports im Zeitverlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>" + rangeBar(lastHourPresets());
    if (d.events == null) h += '<div class="empty">Events nicht verfügbar.</div>';
    else if (!ports.length) h += '<div class="empty">Keine Port-Ereignisse im Zeitraum.</div>';
    else { ports.forEach((p) => { const tl = portTl(by[p], r.T1); h += '<div class="sec tap"' + go(p) + ">" + esc(p) + " · " + by[p].length + " Ereignisse ›</div>" + tsChart({ h: tl.segs.length ? 64 : 48, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: tl.segs, marks: tl.marks }); });
      h += legendOf([["Down", "var(--crit)"], ["Up", "var(--good)"], ["Sonstiges", "#9c9c9c"]]); }
    const pl = (d.ports || []).filter((p) => p.up || by[p.id]);
    if (pl.length) h += '<div class="sec">Port-Verlauf mit Durchsatz und Fehlern</div><div class="chips">' + pl.map((p) => '<button class="chip"' + go(p.id) + ">" + esc(portLbl(p.id)) + (p.uplink ? " ⬆" : "") + "</button>").join("") + "</div>";
    return h + "</div>";
  }
  function healthTl(ev, T0, T1) {
    const l = ev.slice().sort((a, b) => a.t - b.t), segs = []; let down = null;
    l.forEach((e) => { if (isDown(e)) { if (down == null) down = e.t; } else if (isUp(e) && down != null) { segs.push({ t0: down, t1: e.t, label: "offline", col: "var(--crit)" }); down = null; } });
    if (down != null) segs.push({ t0: down, t1: T1, label: "offline", col: "var(--crit)" });
    const marks = l.filter((e) => isRestart(e) || isDown(e) || isUp(e) || /CONFIG|UPGRADE|FIRMWARE/i.test(e.type)).map((e) => ({ t: e.t, col: isRestart(e) ? "var(--serious)" : isDown(e) ? "var(--crit)" : isUp(e) ? "var(--good)" : "#9c9c9c", label: e.label, sub: e.text }));
    return { segs, marks };
  }
  // Zoom-Leiste: zeigt den gewählten Zeitraum oder den Hinweis zum Ziehen
  function zoomBar(z, span, presets) {
    return '<div class="chips" style="margin:2px 0 6px">' + (z ? chip("🔍 " + tsFull(z[0], span) + " – " + tsFull(z[1], span) + '<span class="x">✕</span>', true, "setZoom(null)") : '<span class="muted" style="font-size:12.5px">Im Diagramm waagerecht ziehen = Zeitraum wählen und hineinzoomen</span>')
      + (presets || []).map((p) => chip(p[0], false, "setZoom(" + p[1] + "," + p[2] + ")")).join("") + "</div>";
  }
  const fmtMb = (v) => (v >= 1000 ? (v / 1000).toLocaleString(LOC, { maximumFractionDigits: 1 }) + " Gbit/s" : v >= 10 || v === 0 ? Math.round(v).toLocaleString(LOC) + " Mbit/s" : v >= 1 ? v.toLocaleString(LOC, { maximumFractionDigits: 1 }) + " Mbit/s"
    : v * 1000 >= 1 ? (v * 1000).toLocaleString(LOC, { maximumFractionDigits: v * 1000 >= 10 ? 0 : 1 }) + " kbit/s" : Math.round(v * 1e6).toLocaleString(LOC) + " bit/s");
  const peak = (pts) => (pts || []).reduce((a, q) => (q[1] != null && (!a || q[1] > a[1]) ? q : a), null);
  const avgOf = (pts) => { const l = (pts || []).filter((q) => q[1] != null); return l.length ? l.reduce((s, q) => s + q[1], 0) / l.length : null; };
  const lastOf = (pts) => { const l = (pts || []).filter((q) => q[1] != null); return l.length ? l[l.length - 1] : null; };
  const AP_COLS = ["#00a888", "#c9b8ff", "#d4a017", "#338ced", "#e76624", "#8e8e93"];
  // Verbindungsverlauf eines Clients: AP-Abschnitte und Ereignisse
  function clientTimeline(ev, t0, t1, connectedAp) {
    const l = ev.slice().sort((a, b) => a.t - b.t), segs = [], cols = {};
    const colOf = (ap) => (cols[ap] = cols[ap] || AP_COLS[Object.keys(cols).length % AP_COLS.length]);
    l.forEach((e) => {
      if (!e.ap) return;
      const cur = segs[segs.length - 1];
      if (cur && cur.label === e.ap && !/DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i.test(e.type)) { cur.t1 = e.t; return; }
      if (cur && /DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i.test(e.type) && cur.label === e.ap) { cur.t1 = e.t; cur.closed = true; return; }
      if (cur && !cur.closed) cur.t1 = e.t;
      if (!/DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i.test(e.type)) segs.push({ t0: e.t, t1: e.t + 6e5, label: e.ap, col: colOf(e.ap) });
    });
    const last = segs[segs.length - 1];
    if (last && !last.closed && connectedAp && last.label === connectedAp) last.t1 = t1;
    const marks = l.map((e) => ({ t: e.t, col: e.tone === "bad" ? "var(--crit)" : /ROAM/i.test(e.type) ? "var(--acc)" : e.tone === "good" ? "var(--good)" : "#9c9c9c", label: e.label, sub: [e.ap, e.ssid, e.rssi != null ? e.rssi + " dBm" : ""].filter(Boolean).join(" · ") }));
    return { segs, marks, legend: Object.keys(cols).map((k) => [k, cols[k]]) };
  }
  // ---------- Funk ----------
  const UTIL = [["tx", "Senden", "var(--u1)"], ["rxIn", "Empfang eigene Clients", "var(--u2)"], ["rxOther", "Fremde WLANs (Co-Channel)", "var(--u3)"], ["nonWifi", "Nicht-WLAN-Störer", "var(--u4)"], ["unknown", "Unbekannt / nicht dekodierbar", "var(--u5)"]];
  const utilLegend = () => '<div class="legend" style="margin-top:10px">' + UTIL.map((x) => '<span><span class="sq" style="background:' + x[2] + '"></span>' + x[1] + "</span>").join("") + "</div>";
  const bandSq = (b) => "<span class='sq' style='display:inline-block;width:9px;height:9px;border-radius:2px;background:" + (BAND[b] ? BAND[b][1] : "var(--t3)") + "'></span> ";
  function utilBar(ut) {
    ut = ut || {}; const all = ut.all != null ? Math.round(ut.all) : null;
    const segs = UTIL.filter((x) => ut[x[0]] > 0.5).map((x) => '<span style="flex:' + ut[x[0]] + ";background:" + x[2] + '"></span>').join("");
    return '<div style="display:flex;align-items:center;gap:8px"><div class="track" style="flex:1;height:12px;background:var(--trk)">' + (all ? '<div style="display:flex;gap:2px;width:' + Math.min(100, all) + '%">' + segs + "</div>" : "") + '</div><b class="num" style="width:42px;text-align:right">' + (all != null ? all + "%" : "–") + "</b></div>";
  }
  // ---------- Kanalansicht ----------
  const CH5 = [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165, 169, 173, 177];
  const CHANS = { 24: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 5: CH5, 6: Array.from({ length: 59 }, (_, i) => 1 + i * 4) };
  // Kanäle, die ein Funkmodul mit seiner Kanalbreite belegt (5/6 GHz: Blöcke im Kanalraster)
  function covered(band, ch, width) {
    ch = +ch; const n = Math.max(1, Math.round((+width || 20) / 20));
    if (band === "24" || n === 1) return [ch];
    const l = band === "6" ? CHANS[6] : CH5, i = l.indexOf(ch); if (i < 0) return [ch];
    const st = Math.floor(i / n) * n; return l.slice(st, st + n);
  }
  const rssiStrong = (r) => r != null && r >= -67, rssiWeak = (r) => r == null || r < -80;
  function chanView(band, radios, fo, sel) {
    const own = radios.filter((r) => r.band === band && !r.off && r.ch), fl = fo.filter((f) => f.band === band);
    const chs = CHANS[band].slice(); [...own.map((r) => +r.ch), ...fl.map((f) => +f.ch)].forEach((c) => { if (c && !chs.includes(c)) chs.push(c); }); chs.sort((a, b) => a - b);
    const st = {}; chs.forEach((c) => (st[c] = { prim: [], cov: [], fs: 0, fm: 0, fw: 0 }));
    own.forEach((r) => covered(band, r.ch, r.width).forEach((c) => { if (!st[c]) return; (c === +r.ch ? st[c].prim : st[c].cov).push(r); }));
    fl.forEach((f) => { const x = st[+f.ch]; if (!x) return; if (rssiStrong(f.rssi)) x.fs++; else if (rssiWeak(f.rssi)) x.fw++; else x.fm++; });
    const mx = Math.max(1, ...chs.map((c) => { const x = st[c]; return Math.max(x.prim.length + x.cov.length, x.fs + x.fm + x.fw); }));
    const col = BAND[band][1], H = 120, hh = (n) => Math.round((n / mx) * H);
    const dense = chs.length > 30;
    let h = '<div class="chv' + (dense ? " dense" : "") + '"><div class="chvIn">' + chs.map((c) => {
      const x = st[c], k = band + ":" + c, on = sel === k, ft = x.fs + x.fm + x.fw, ot = x.prim.length + x.cov.length;
      const tip = "Kanal " + c + ": " + x.prim.length + " eigene" + (x.cov.length ? " (+" + x.cov.length + " per Kanalbreite)" : "") + ", " + ft + " fremde";
      return '<div class="chc' + (on ? " on" : "") + (ot || ft ? "" : " empty") + '" title="' + esc(tip) + '" onclick="setUi(\'ch\',\'' + (on ? "" : k) + '\')">'
        + '<div class="chb"><div class="cho">' + (x.cov.length ? '<span style="height:' + hh(x.cov.length) + "px;background:" + col + ';opacity:.4"></span>' : "") + (x.prim.length ? '<span style="height:' + hh(x.prim.length) + "px;background:" + col + '"></span>' : "") + "</div>"
        + '<div class="chf">' + (x.fw ? '<span style="height:' + hh(x.fw) + 'px;background:var(--u3);opacity:.35"></span>' : "") + (x.fm ? '<span style="height:' + hh(x.fm) + 'px;background:var(--u3);opacity:.65"></span>' : "") + (x.fs ? '<span style="height:' + hh(x.fs) + 'px;background:var(--u3)"></span>' : "") + "</div></div>"
        + '<div class="chn">' + (ot ? "<b>" + ot + "</b>" : "&nbsp;") + "</div><div class=\"chl num\">" + c + '</div><div class="chn f">' + (ft || "&nbsp;") + "</div></div>";
    }).join("") + "</div></div>";
    if (band === "24") { const ov = fl.filter((f) => ![1, 6, 11].includes(+f.ch)).length; if (ov) h += '<div class="muted" style="font-size:12.5px;margin-top:4px">' + ov + " fremde Netze außerhalb von 1, 6, 11 – sie überlappen und stören beide Nachbarkanäle.</div>"; }
    return h;
  }
  const chanLegend = (band) => '<div class="legend" style="margin-top:6px"><span><span class="sq" style="background:' + BAND[band][1] + '"></span>eigene APs (Primärkanal)</span><span><span class="sq" style="background:' + BAND[band][1] + ';opacity:.4"></span>belegt per Kanalbreite</span><span><span class="sq" style="background:var(--u3)"></span>fremde, stark ≥ −67 dBm</span><span><span class="sq" style="background:var(--u3);opacity:.65"></span>mittel</span><span><span class="sq" style="background:var(--u3);opacity:.35"></span>schwach &lt; −80</span><span class="muted">Kanal antippen = Details · Zahl oben eigene, unten fremde</span></div>';
  function chanDetail(k, radios, fo) {
    const [band, c] = k.split(":"), own = radios.filter((r) => r.band === band && !r.off && r.ch && covered(band, r.ch, r.width).includes(+c)), fl = fo.filter((f) => f.band === band && +f.ch === +c).sort((a, b) => (b.rssi || -200) - (a.rssi || -200));
    let h = '<div class="chd"><div class="sec" style="margin-top:0">' + bandTxt(band) + " · Kanal " + esc(c) + "</div>";
    h += '<div class="cols"><div><div class="muted" style="font-size:12.5px;margin-bottom:4px">Eigene Funkmodule (' + own.length + ")</div>" + (own.length ? own.map((r) => '<div class="item' + (r.apId ? " tap" : "") + '"' + (r.apId ? G({ view: "device", id: r.apId, title: r.ap, ui: { tab: "rf", band } }) : "") + '><span class="dot" style="background:' + BAND[band][1] + (+r.ch === +c ? "" : ";opacity:.4") + '"></span><div class="tx"><div class="tt">' + esc(r.ap) + '</div><div class="dd">' + esc((+r.ch === +c ? "Primärkanal" : "per Kanalbreite, Primärkanal " + r.ch) + " · " + (r.width || 20) + " MHz · " + nf(r.clients) + " Clients") + '</div></div><div class="tm num">' + (r.util.all != null ? Math.round(r.util.all) + " %" : "") + "</div></div>").join("") : '<div class="empty">Keine.</div>') + "</div>";
    h += '<div><div class="muted" style="font-size:12.5px;margin-bottom:4px">Fremde WLANs (' + fl.length + ")</div>" + (fl.length ? fl.slice(0, 20).map((x) => '<div class="item"><span class="dot ' + rssiCls(x.rssi) + '"></span><div class="tx"><div class="tt">' + esc(x.ssid) + '</div><div class="dd num">' + esc(x.bssid) + " · gehört von " + esc(x.ap) + (x.aps > 1 ? " (+" + (x.aps - 1) + ")" : "") + '</div></div><div class="tm num">' + (x.rssi != null ? x.rssi + " dBm" : "") + "</div></div>").join("") + (fl.length > 20 ? '<div class="muted" style="font-size:13px;padding-top:6px">… und ' + (fl.length - 20) + " weitere</div>" : "") : '<div class="empty">Keine.</div>') + "</div></div></div>";
    return h;
  }
  // ---------- Spektrum: jeder Sender als Fläche über seine Kanalbreite ----------
  const SPEC = [];
  // Position im Raster: 2,4 GHz echte Kanalabstände (5 MHz, ein Sender belegt ±2 Kanäle), 5/6 GHz je 20-MHz-Kanal ein Feld
  function specSlots(band, extra) {
    if (band === "24") return { list: Array.from({ length: 17 }, (_, i) => i - 1), pos: (c) => +c + 1, lab: (c) => c >= 1 && c <= 13 };
    const list = CHANS[band].slice(); (extra || []).forEach((c) => { if (c && !list.includes(+c)) list.push(+c); }); list.sort((a, b) => a - b);
    return { list, pos: (c) => list.indexOf(+c), lab: () => true };
  }
  const ownKey = (r) => "o" + r.apId + ":" + r.band;
  function specSpan(band, sl, ch, width) {
    if (band === "24") { const p = sl.pos(ch); return [p - 2, p + 2]; }
    const cv = covered(band, ch, width); return [sl.pos(cv[0]), sl.pos(cv[cv.length - 1])];
  }
  function specChart(band, radios, foAll, sel) {
    const own = radios.filter((r) => r.band === band && !r.off && r.ch);
    const fo = foAll.map((f, i) => Object.assign({ i }, f)).filter((f) => f.band === band && parseInt(f.ch, 10));
    const sl = specSlots(band, own.map((r) => r.ch).concat(fo.map((f) => parseInt(f.ch, 10))));
    const ow = own.map((r) => { const [p0, p1] = specSpan(band, sl, r.ch, r.width); return { k: ownKey(r), p0, p1, label: r.ap + " · " + (r.width || 20) + " MHz", util: r.util.all }; });
    const fs = fo.map((f) => { const [p0, p1] = specSpan(band, sl, parseInt(f.ch, 10), 20); return { k: "f" + f.i, p0, p1, rssi: f.rssi, ssid: f.ssid, col: AP_COLS[(f.grp || 0) % AP_COLS.length] }; });
    SPEC.push({ band, n: sl.list.length, chs: sl.list.map((c, i) => [i, c, sl.lab(c)]), own: ow, fo: fs, sel, col: BAND[band][1] });
    return '<div class="tw spec"><div class="specIn" data-spec="' + (SPEC.length - 1) + '"></div></div>';
  }
  function drawSpec() {
    document.querySelectorAll("#dBody .specIn").forEach((el) => {
      const c = SPEC[+el.dataset.spec]; if (!c) return;
      const avail = el.parentNode.clientWidth; if (avail < 50) return;
      const pl = 40, pr = 8, minW = c.band === "6" ? 15 : 22, W = Math.max(avail, pl + pr + c.n * minW), sw = (W - pl - pr) / c.n;
      const X = (p) => pl + (p + 0.5) * sw, top = 12, Hf = phone() ? 130 : 160, yb = top + Hf;
      const Y = (r) => yb - Hf * Math.max(0.03, Math.min(1, ((r == null ? -95 : r) + 95) / 65));
      let g = "";
      [-40, -60, -80].forEach((v) => { g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="var(--line)" stroke-dasharray="3 3"/><text x="' + (pl - 6) + '" y="' + (Y(v) + 4).toFixed(1) + '" fill="var(--t3)" font-size="10.5" text-anchor="end">' + v + "</text>"; });
      g += '<text x="' + (pl - 6) + '" y="' + (top - 2) + '" fill="var(--t3)" font-size="10" text-anchor="end">dBm</text>';
      // fremde Netze: starke zuerst, schwache obenauf (damit auch sie antippbar bleiben)
      const fl = c.fo.slice().sort((a, b) => (b.rssi == null ? -99 : b.rssi) - (a.rssi == null ? -99 : a.rssi)), labs = [];
      fl.forEach((f) => {
        const x0 = X(f.p0) - sw / 2 + 1, x1 = X(f.p1) + sw / 2 - 1, y = Y(f.rssi), s2 = Math.min(sw * 0.45, (x1 - x0) / 4), on = c.sel === f.k, dim = c.sel && !on;
        g += '<path d="M' + x0.toFixed(1) + " " + yb + "L" + (x0 + s2).toFixed(1) + " " + y.toFixed(1) + "L" + (x1 - s2).toFixed(1) + " " + y.toFixed(1) + "L" + x1.toFixed(1) + " " + yb + 'Z" fill="' + f.col + '" fill-opacity="' + (on ? 0.55 : dim ? 0.05 : 0.14) + '" stroke="' + f.col + '" stroke-opacity="' + (dim ? 0.25 : 1) + '" stroke-width="' + (on ? 2.6 : 1.2) + '" style="cursor:pointer" onclick="setUi(\'tx\',\'' + (on ? "" : f.k) + '\')"/>';
      });
      // Namen der stärksten Netze (ohne Überlappung)
      fl.filter((f) => f.rssi != null && f.rssi >= -75 || c.sel === f.k).forEach((f) => {
        const t = String(f.ssid || ""), w = Math.min(t.length, 16) * 6.2, cx = Math.max(pl + w / 2 + 2, Math.min(W - pr - w / 2, (X(f.p0) + X(f.p1)) / 2)), y = Y(f.rssi) - 4;
        if (c.sel !== f.k && labs.some((l) => Math.abs(l[0] - cx) < (l[2] + w) / 2 && Math.abs(l[1] - y) < 12)) return;
        labs.push([cx, y, w]);
        g += '<text x="' + cx.toFixed(1) + '" y="' + y.toFixed(1) + '" fill="' + (c.sel === f.k ? "var(--t1)" : "var(--spT)") + '" font-size="11" font-weight="' + (c.sel === f.k ? 700 : 500) + '" text-anchor="middle" style="pointer-events:none">' + esc(t.length > 16 ? t.slice(0, 15) + "…" : t) + "</text>";
      });
      g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + yb + '" y2="' + yb + '" stroke="var(--dash)"/>';
      // eigene Funkmodule als Leiste (Zeilen, damit sich nichts verdeckt)
      const rows = [], ly = yb + 8;
      c.own.slice().sort((a, b) => a.p0 - b.p0 || b.p1 - a.p1).forEach((o) => { let r = rows.findIndex((e) => e < o.p0); if (r < 0) { rows.push(o.p1); r = rows.length - 1; } else rows[r] = o.p1; o.row = r; });
      c.own.forEach((o) => {
        const x0 = X(o.p0) - sw / 2 + 1, x1 = X(o.p1) + sw / 2 - 1, y = ly + o.row * 20, on = c.sel === o.k, dim = c.sel && !on, w = x1 - x0;
        g += '<g style="cursor:pointer" onclick="setUi(\'tx\',\'' + (on ? "" : o.k) + '\')"><rect x="' + x0.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="16" rx="4" fill="' + c.col + '" fill-opacity="' + (on ? 1 : dim ? 0.25 : 0.8) + '"' + (on ? ' stroke="#fff" stroke-width="1.5"' : "") + "/>"
          + (w > 34 ? '<text x="' + (x0 + 5).toFixed(1) + '" y="' + (y + 12) + '" fill="#0e0e10" font-size="10.5" font-weight="600" style="pointer-events:none">' + esc(o.label.length > w / 6.3 ? o.label.slice(0, Math.max(1, Math.floor(w / 6.3) - 1)) + "…" : o.label) + "</text>" : "") + "</g>";
      });
      const cy = ly + Math.max(1, rows.length) * 20 + 10, step = Math.max(1, Math.ceil(26 / sw));
      c.chs.forEach(([i, ch, show], j) => { if (show && j % step === 0) g += '<text x="' + X(i).toFixed(1) + '" y="' + cy + '" fill="var(--t2)" font-size="10.5" text-anchor="middle">' + ch + "</text>"; });
      const H = cy + 6;
      el.style.width = W + "px"; el.style.height = H + "px";
      el.innerHTML = '<svg width="' + W + '" height="' + H + '" style="display:block">' + g + "</svg>";
      const so = c.sel && (c.fo.find((x) => x.k === c.sel) || c.own.find((x) => x.k === c.sel));
      if (so && W > avail) el.parentNode.scrollLeft = Math.max(0, (X(so.p0) + X(so.p1)) / 2 - avail / 2);
    });
  }
  const specLegend = () => '<div class="legend" style="margin-top:8px"><span><span class="sq" style="background:var(--b24)"></span>eigene Funkmodule (Leiste, Breite = Kanalbreite)</span><span><span class="sq" style="border:1.5px solid var(--u3);background:rgba(201,184,255,.15)"></span>fremde Netze, Höhe = Signalstärke, gleiche Farbe = vermutlich gleiches Gerät</span><span class="muted">Sender antippen = Details</span></div>'
    + '<div class="note">Mist meldet für fremde Netze nur den Primärkanal. Sie werden daher mit 20 MHz gezeichnet (2,4 GHz: 22 MHz, also ±2 Kanäle).</div>';
  // Details zu einem angetippten Sender
  function txDetail(k, radios, fo) {
    if (k[0] === "o") {
      const r = radios.find((x) => ownKey(x) === k); if (!r) return "";
      const cv = r.band === "24" ? [+r.ch] : covered(r.band, r.ch, r.width), ovl = (x) => x !== r && !x.off && x.band === r.band && x.ch && (r.band === "24" ? Math.abs(x.ch - r.ch) < 5 : covered(x.band, x.ch, x.width).some((c) => cv.includes(c)));
      const others = radios.filter(ovl), fx = fo.filter((f) => f.band === r.band && (r.band === "24" ? Math.abs(parseInt(f.ch, 10) - r.ch) < 5 : cv.includes(parseInt(f.ch, 10))));
      return '<div class="chd"><div class="sec" style="margin-top:0">' + bandSq(r.band) + "Eigenes Funkmodul</div>"
        + '<div class="item tap"' + G({ view: "device", id: r.apId, title: r.ap, ui: { tab: "rf", band: r.band } }) + '><span class="dot ' + (r.on ? "g" : "c") + '"></span><div class="tx"><div class="tt">' + esc(r.ap) + '</div><div class="dd">' + esc(bandTxt(r.band) + " · Kanal " + r.ch + " · " + (r.width || 20) + " MHz") + '</div></div><span class="chev"></span></div>'
        + kv([["Belegte Kanäle", esc(cv.length > 1 ? cv[0] + "–" + cv[cv.length - 1] + " (" + cv.join(", ") + ")" : String(cv[0]))], ["Sendeleistung", r.power != null ? r.power + " dBm" : ""], ["Rauschpegel", r.noise != null ? r.noise + " dBm" : ""], ["Clients", nf(r.clients)], ["Auslastung", utilBar(r.util)],
          ["Eigene APs auf denselben Kanälen", others.length ? esc(others.map((x) => x.ap + " (" + x.ch + ")").join(", ")) : "keine"], ["Fremde Netze auf denselben Kanälen", nf(fx.length) + (fx.length ? " · stärkstes " + Math.max(...fx.map((f) => f.rssi == null ? -99 : f.rssi)) + " dBm" : "")]]) + "</div>";
    }
    const f = fo[+k.slice(1)]; if (!f) return "";
    const same = fo.filter((x) => x !== f && x.grp === f.grp), c = parseInt(f.ch, 10);
    const ownOn = radios.filter((r) => r.band === f.band && !r.off && r.ch && (f.band === "24" ? Math.abs(r.ch - c) < 5 : covered(r.band, r.ch, r.width).includes(c)));
    return '<div class="chd"><div class="sec" style="margin-top:0">' + bandSq(f.band) + "Fremdes Netz</div>"
      + '<div class="item"><span class="dot ' + rssiCls(f.rssi) + '"></span><div class="tx"><div class="tt">' + esc(f.ssid) + '</div><div class="dd num">' + esc(f.bssid) + '</div></div><div class="tm num">' + (f.rssi != null ? f.rssi + " dBm" : "") + "</div></div>"
      + kv([["Hersteller", esc(venTxt(f)) + (f.vInf ? ' <span class="muted">(von einer anderen BSSID desselben Geräts)</span>' : !f.vendor && parseInt(String(f.bssid).replace(/[^0-9a-f]/gi, "").charAt(1) || "0", 16) & 2 ? ' <span class="muted">(lokal verwaltete MAC, ohne Herstellerkennung)</span>' : "")], ["Band / Kanal", esc(bandTxt(f.band) + " · Kanal " + f.ch)], ["Am stärksten gehört von", f.apId ? '<span class="link"' + G({ view: "device", id: f.apId, title: f.ap, ui: { tab: "rf", band: f.band } }) + ">" + esc(f.ap) + " ›</span>" : esc(f.ap)], ["Gehört von", nf(f.aps) + (f.aps === 1 ? " AP" : " APs")],
        ["Weitere SSIDs desselben Geräts (geschätzt)", same.length ? esc(same.map((x) => x.ssid + " (" + bandTxt(x.band) + " · " + x.ch + ")").join(", ")) : "keine"], ["Eigene APs auf diesem Kanal", ownOn.length ? esc(ownOn.map((r) => r.ap).join(", ")) : "keine"]]) + "</div>";
  }
  // Fremde Access Points je Band
  const venTxt = (x) => x.vendor || "unbekannt";
  function foreignStats(radios, fo, bands) {
    return "<div class='tw'><table><thead><tr><th>Band</th><th class='r'>Netze (BSSIDs)</th><th class='r'>≈ Geräte</th><th class='r'>SSIDs</th><th style='width:30%'>Signalstärke</th><th>Vollste Kanäle</th></tr></thead><tbody>" + bands.map((b) => {
      const l = fo.filter((f) => f.band === b), s = l.filter((f) => rssiStrong(f.rssi)).length, w = l.filter((f) => rssiWeak(f.rssi)).length, m = l.length - s - w;
      const byCh = {}; l.forEach((f) => (byCh[f.ch] = (byCh[f.ch] || 0) + 1));
      const top = Object.entries(byCh).sort((a, b) => b[1] - a[1]).slice(0, 3);
      const seg = (n, op) => (n ? '<span style="flex:' + n + ";background:var(--u3);opacity:" + op + '"></span>' : "");
      return '<tr class="tap" onclick="setUi(\'band\',\'' + b + '\')"><td>' + bandSq(b) + bandTxt(b) + '</td><td class="r num"><b>' + nf(l.length) + '</b></td><td class="r num">' + nf(new Set(l.map((f) => f.grp)).size) + '</td><td class="r num">' + nf(new Set(l.map((f) => f.ssid)).size) + "</td>"
        + "<td>" + (l.length ? '<div class="track" style="display:flex;gap:2px;height:12px;background:none">' + seg(s, 1) + seg(m, 0.65) + seg(w, 0.35) + '</div><div class="muted num" style="font-size:12px;margin-top:3px">' + s + " stark · " + m + " mittel · " + w + " schwach</div>" : "–") + "</td>"
        + "<td class='num'>" + (top.length ? top.map((t) => "Kanal " + esc(t[0]) + " <span class='muted'>(" + t[1] + ")</span>").join(", ") : "–") + "</td></tr>";
    }).join("") + "</tbody></table></div>"
      + '<div class="note">Eine BSSID ist ein ausgestrahltes Netz. Ein Access Point sendet meist mehrere SSIDs, daher ist „≈ Geräte“ eine Schätzung über ähnliche MAC-Adressen. Gezählt wird, was die eigenen APs im Zeitraum gehört haben.</div>';
  }
  function bandChips(bands, cur) {
    const have = ["24", "5", "6"].filter((b) => bands.includes(b));
    if (have.length < 2) return "";
    return '<div class="chips" style="margin-bottom:8px">' + chip("Alle Bänder", !cur, "setUi('band','')") + have.map((b) => chip(bandSq(b) + bandTxt(b), cur === b, "setUi('band','" + b + "')")).join("") + "</div>";
  }
  function radioTable(list, withAp) {
    if (!list.length) return '<div class="empty">Keine Funkdaten.</div>';
    return "<div class='tw'><table><thead><tr>" + (withAp ? "<th>Access Point</th>" : "") + "<th>Band</th><th>Kanal</th><th>Breite</th><th>Sendeleistung</th><th>Rauschpegel</th><th class='r'>Clients</th>" + (withAp ? "" : "<th class='r'>WLANs</th>") + "<th style='width:" + (withAp ? 30 : 38) + "%'>Auslastung</th></tr></thead><tbody>" + list.map((r) =>
      "<tr" + (withAp && r.apId ? ' class="tap"' + G({ view: "device", id: r.apId, title: r.ap }) : "") + ">" + (withAp ? '<td class="nm" style="max-width:170px"><span class="dot ' + (r.on ? "g" : "c") + '"></span> ' + esc(r.ap) + "</td>" : "") + "<td>" + bandSq(r.band) + bandTxt(r.band) + "</td>"
      + (r.off ? "<td colspan='" + (withAp ? 6 : 7) + "' class='muted'>" + (r.on === false ? "offline" : "Funkmodul deaktiviert") + "</td>" : '<td class="num">' + (r.ch || "–") + '</td><td class="num">' + (r.width ? r.width + " MHz" : "–") + '</td><td class="num">' + (r.power != null ? r.power + " dBm" : "–") + '</td><td class="num">' + (r.noise != null ? r.noise + " dBm" : "–") + '</td><td class="r num">' + nf(r.clients) + "</td>" + (withAp ? "" : '<td class="r num">' + nf(r.wlans) + "</td>") + "<td>" + utilBar(r.util) + "</td>") + "</tr>").join("") + "</tbody></table></div>" + utilLegend();
  }
  // Applikationen: Balkenliste (Anzahl laut Mist)
  function cntRows(l, lab, go, col, lim) {
    if (!l || !l.length) return '<div class="empty">Keine Daten.</div>';
    const mx = Math.max(1, ...l.map((x) => x.n));
    return l.slice(0, lim || 12).map((x) => { const g = go && go(x); return '<div class="row' + (g ? " tap" : "") + '"' + (g ? G(g) : "") + '><div class="n">' + lab(x) + "</div>" + bar((x.n / mx) * 100, col || "var(--acc)") + '<div class="p num">' + nf(x.n) + "</div></div>"; }).join("");
  }
  const appInfo0 = (l, k) => ((l || []).find((a) => a.key === k) || { name: k }).name;
  const appGo = (x) => ({ view: "app", id: x.key, title: x.name });
  const appLab = (x) => esc(x.name) + (x.group ? "<i>" + esc(x.group) + "</i>" : "");
  // Zeitverlauf der App-Nutzung (Anzahl je Abschnitt)
  function appHist(d, names) {
    const r = range();
    let h = '<div class="card"><h2>Zeitverlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + " · Anzahl je Abschnitt</span></h2>" + rangeBar(lastHourPresets());
    if (!d.hist) return h + '<div class="empty">Nicht verfügbar.</div></div>';
    if (d.hist.ignored) return h + '<div class="note" style="margin:0">Mist liefert für diese Abfrage keinen Zeitbezug (jeder Abschnitt zeigt dieselben Zahlen). Angezeigt werden die Gesamtzahlen.</div></div>';
    const ser = d.hist.series.filter((x) => x.pts.some((q) => q[1])).map((x, i) => ({ name: names(x.key), col: ["var(--b24)", "var(--u2)", "var(--u3)", "var(--u4)", "var(--warn)"][i % 5], pts: x.pts }));
    if (!ser.length) return h + '<div class="empty">Keine Daten im Zeitraum.</div></div>';
    return h + (ser.length > 1 ? legendOf(ser.map((x) => [x.name, x.col])) : "") + tsChart({ h: phone() ? 170 : 220, t0: r.t0, t1: r.t1, pl: 46, zoom: 1, yMin: 0, fmt: fmtNum, series: ser.map((x, i) => Object.assign(x, { area: ser.length === 1 })) }) + "</div>";
  }
  const APPNOTE = '<div class="note">Anzahl laut Mist-Statistik (keine Datenmenge). Benötigt Applikationserkennung (z. B. Marvis/Insights-Lizenz).</div>';
  // Symbole: Lucide Icons (ISC-Lizenz, lucide.dev), einfarbige Linien
  const SICO = {"file-down": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M12 18v-6\" /> <path d=\"m9 15 3 3 3-3\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />", "hash": "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/> <line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/> <line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/> <line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>", "server": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\"/> <rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\"/> <line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"/> <line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"/>", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>", "receipt-text": "<path d=\"M13 16H8\"/> <path d=\"M14 8H8\"/> <path d=\"M16 12H8\"/> <path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/>", "smartphone": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"/> <path d=\"M12 18h.01\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/> <path d=\"M2 12h20\"/>", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/> <circle cx=\"12\" cy=\"12\" r=\"3\"/>", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"/> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"/>", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>", "cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\"/>", "trash-2": "<path d=\"M10 11v6\"/> <path d=\"M14 11v6\"/> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/> <path d=\"M3 6h18\"/> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "venetian-mask": "<path d=\"M18 11c-1.5 0-2.5.5-3 2\"/> <path d=\"M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z\"/> <path d=\"M6 11c1.5 0 2.5.5 3 2\"/>", "clapperboard": "<path d=\"m12.296 3.464 3.02 3.956\"/> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\"/> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/> <path d=\"m6.18 5.276 3.1 3.899\"/>", "plug": "<path d=\"M12 22v-5\"/> <path d=\"M15 8V2\"/> <path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\"/> <path d=\"M9 8V2\"/>", "key-round": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/> <circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/> <path d=\"M18 17V9\"/> <path d=\"M13 17V5\"/> <path d=\"M8 17v-3\"/>", "building-2": "<path d=\"M10 12h4\"/> <path d=\"M10 8h4\"/> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/> <path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/> <path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>", "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/> <path d=\"M20 2v4\"/> <path d=\"M22 4h-4\"/> <circle cx=\"4\" cy=\"20\" r=\"2\"/>", "sun-moon": "<path d=\"M12 2v2\"/> <path d=\"M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715\"/> <path d=\"M16 12a4 4 0 0 0-4-4\"/> <path d=\"m19 5-1.256 1.256\"/> <path d=\"M20 12h2\"/>", "router": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\"/> <path d=\"M6.01 18H6\"/> <path d=\"M10.01 18H10\"/> <path d=\"M15 10v4\"/> <path d=\"M17.84 7.17a4 4 0 0 0-5.66 0\"/> <path d=\"M20.66 4.34a8 8 0 0 0-11.31 0\"/>"};
  const osFam = (c) => { const o = String(c.os || "").trim(); return o ? (o.match(/^(iPadOS|iOS|macOS|Mac OS X|Android|Windows|Linux|ChromeOS|Chrome OS)/i) || [o.split(" ")[0]])[0] : ""; };
  // Ursache eines fehlgeschlagenen Onboardings (aus Typ, Text und 802.11-Reason-Code)
  const FAIL_CAUSE = [["psk", "Falsches Passwort (PSK)"], ["radius", "RADIUS / 802.1X"], ["auth", "Anmeldung abgelehnt"], ["dhcp", "DHCP"], ["dns", "DNS"], ["gw", "Gateway / ARP"], ["steer", "Band Steering"], ["other", "Sonstige"]];
  const failCause = (e) => {
    const t = (e.type || "") + " " + (e.text || "");
    if (/psk|4-?way|handshake|mic[ _]failure|wrong (password|key)|passphrase/i.test(t) || e.rc === 14 || e.rc === 15) return "psk";
    if (/radius|eap|802\.?1x|dot1x/i.test(t) || e.rc === 23) return "radius";
    if (/dhcp/i.test(t)) return "dhcp";
    if (/dns/i.test(t)) return "dns";
    if (/\barp\b|gateway/i.test(t)) return "gw";
    if (/bandsteer|band steer/i.test(t)) return "steer";
    if (/AUTH|ASSOC|DENIED|REJECT/i.test(t)) return "auth";
    return "other";
  };
  // Nicht verbundene Clients mit fehlgeschlagenem Onboarding (eine Zeile je Gerät)
  function failClients(fails, connected, u) {
        // eine Zeile je Gerät: Ursache (häufigste), Versuche, letzter Versuch, danach verbunden?
        const per = {}, cli = fails;
        fails.forEach((e) => { if (!e.mac) return; const c = (per[e.mac] = per[e.mac] || { mac: e.mac, name: e.cname || fmac(e.mac), n: 0, last: 0, ssid: "", ap: "", causes: {}, text: "" }); const k = failCause(e);
          c.n++; c.causes[k] = (c.causes[k] || 0) + 1; if (e.t > c.last) { c.last = e.t; c.ssid = e.ssid || c.ssid; c.ap = e.ap || c.ap; c.text = e.text || e.label; } });
        const okAt = {}; cli.forEach((e) => { if (e.mac && e.tone === "good") okAt[e.mac] = Math.max(okAt[e.mac] || 0, e.t); });
        const conn = connected ? new Set(connected) : null;
        const all = Object.values(per).map((c) => Object.assign(c, { cause: Object.entries(c.causes).sort((a, b) => b[1] - a[1])[0][0], ok: conn ? conn.has(c.mac) : (okAt[c.mac] || 0) > c.last }));
        const cnt = {}; all.filter((c) => u.withOk || !c.ok).forEach((c) => (cnt[c.cause] = (cnt[c.cause] || 0) + 1));
        const showAll = !!u.withOk;
        const l = all.filter((c) => (!u.cause || c.cause === u.cause) && (showAll || !c.ok)).sort((a, b) => (a.ok - b.ok) || b.last - a.last);
        const cl = (k) => (FAIL_CAUSE.find((x) => x[0] === k) || [k, k])[1];
        let r = '<div class="chips">' + chip("Alle Ursachen (" + all.filter((c) => u.withOk || !c.ok).length + ")", !u.cause, "setUi('cause','')") + FAIL_CAUSE.filter(([k]) => cnt[k]).map(([k, t]) => chip(t + " (" + cnt[k] + ")", u.cause === k, "setUi('cause','" + (u.cause === k ? "" : k) + "')")).join("")
          + '<span style="width:8px"></span>' + chip("Auch inzwischen verbundene (" + all.filter((c) => c.ok).length + ")", !!u.withOk, "setUi('withOk'," + (u.withOk ? 0 : 1) + ")") + "</div>";
        r += '<div class="card"><h2>' + (showAll ? "Clients, deren Verbindung fehlgeschlagen ist" : "Fehlgeschlagen und jetzt nicht verbunden") + ' <span class="sub">' + l.length + " Geräte · antippen = Client</span></h2>";
        if (!l.length) r += '<div class="empty">' + (!showAll && !u.cause && all.length ? "Alle Geräte mit Fehlern sind inzwischen verbunden." : "Keine fehlgeschlagenen Verbindungen für diese Auswahl.") + "</div>";
        else if (phone()) r += l.map((c) => '<div class="item tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><span class="dot ' + (c.ok ? "w" : "c") + '"></span><div class="tx"><div class="tt">' + esc(c.name) + '</div><div class="dd">' + esc([cl(c.cause), c.ssid].filter(Boolean).join(" · ")) + '</div><div class="dd">' + (c.ok ? "jetzt verbunden" : "nicht verbunden") + '</div></div><div class="tm num">' + c.n + "×<br>" + ago(c.last) + "</div></div>").join("");
        else r += "<div class='tw'><table><thead><tr><th>Gerät</th><th>SSID</th><th>Ursache</th><th>Letzte Meldung</th><th class='r'>Versuche</th><th class='r'>Letzter Versuch</th><th>Jetzt</th></tr></thead><tbody>"
          + l.map((c) => '<tr class="tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><td class="nm"><span class="dot ' + (c.ok ? "w" : "c") + '"></span> ' + esc(c.name) + '</td><td class="nm" style="max-width:140px">' + esc(c.ssid || "–") + "</td><td>" + esc(cl(c.cause)) + (Object.keys(c.causes).length > 1 ? ' <span class="muted">+' + (Object.keys(c.causes).length - 1) + "</span>" : "") + '</td><td class="nm muted" style="max-width:260px">' + esc(c.text || "") + '</td><td class="r num">' + c.n + '</td><td class="r">' + ago(c.last) + "</td><td>" + (c.ok ? '<span class="muted">jetzt verbunden</span>' : '<span style="color:var(--badT)">nicht verbunden</span>') + "</td></tr>").join("") + "</tbody></table></div>";
        r += "</div><div class=\"note\">Ursache aus Ereignistyp, Text und 802.11-Reason-Code geschätzt. „Jetzt verbunden“ kommt aus der aktuellen Client-Liste der Site. Zeitraum der Fehler: letzte 24 h, ausgewertet werden die neuesten Ereignisse.</div>";
        return r;
  }
  const VIEWS = {
    firmware(d, v) {
      const u = v.ui, site = d.list.filter((x) => u.all || x.here), T = site.filter((x) => !u.type || x.type === u.type), l = T.filter((x) => !u.kind || x.kind === u.kind), cnt = (k) => T.filter((x) => x.kind === k).length, old = cnt("upd"), far = d.list.some((x) => !x.here);
      v.sub = d.part ? "keine Empfehlungen abrufbar" : old ? fwCnt(old, "Update empfohlen", "Updates empfohlen") : "keine Updates empfohlen"; $("dSub").textContent = v.sub;
      const set = (k, x) => "setUi('" + k + "','" + (u[k] === x ? "" : x) + "')";
      let h = '<div class="chips">' + (far ? chip("Diese Site (" + d.list.filter((x) => x.here).length + ")", !u.all, "setUi('all',0)") + chip("Alle Sites (" + d.list.length + ")", !!u.all, "setUi('all',1)") + '<span style="width:10px"></span>' : "")
        + Object.keys(FT).filter((t) => site.some((x) => x.type === t)).map((t) => chip(FT[t] + " (" + site.filter((x) => x.type === t).length + ")", u.type === t, set("type", t))).join("") + "</div>";
      if (d.err) h += '<div class="card"><div class="empty">' + (/\b403\b/.test(d.err) ? "Der Token darf die Firmware-Versionen der Organisation nicht lesen (403)." : "Firmware-Empfehlungen nicht abrufbar: " + esc(d.err)) + "</div></div>";
      if (!d.part) h += '<div class="facts">' + Object.keys(FK).filter((k) => cnt(k)).map((k) => '<div class="fact tap' + (u.kind === k ? " asel" : "") + '" onclick="' + set("kind", k) + '"><div class="l"><span class="dot ' + FK[k][1] + '"></span> <span>' + FK[k][0] + '</span></div><div class="v">' + nf(cnt(k)) + "</div></div>").join("") + "</div>";
      // Gleiches Modell, gleiche Versionen und gleicher Befund = eine Zeile
      const g = new Map(), R = Object.keys(FK); l.forEach((x) => { const k = [x.type, x.model, x.ver, x.rec, x.kind].join("|"); if (!g.has(k)) g.set(k, []); g.get(k).push(x); });
      const gs = [...g.values()].sort((a, b) => R.indexOf(a[0].kind) - R.indexOf(b[0].kind) || b.length - a.length || String(a[0].model).localeCompare(b[0].model, undefined, { numeric: true }));
      const one = (x) => (x.type === "ap" ? "Access Point" : x.type === "switch" ? "Switch" : "Gateway"), MAX = 100;
      h += '<div class="card fwl">' + (gs.length ? gs.map((a) => {
        const x = a[0], k = [x.type, x.model, x.ver, x.rec, x.kind].join("|"), solo = a.length === 1, op = !solo && u.open === k, K = FK[x.kind];
        return '<div class="item' + (solo && !x.here ? '"' : solo ? ' tap"' + G({ view: "device", id: x.id, title: x.name }) : ' tap" onclick="fwOpen(' + esc(JSON.stringify(k)) + ')"') + '><span class="dot ' + K[1] + '"></span><div class="tx"><div class="tt">' + (solo ? esc(x.name) : (x.model ? esc(x.model) + " · " : "") + "<span>" + fwCnt(a.length, one(x), FT[x.type]) + "</span>") + '</div><div class="dd">' + (solo ? [esc(x.model), u.all && x.site ? esc(x.site) : ""].filter(Boolean).map((z) => z + " · ").join("") : "") + (solo && x.old ? "<span>letzter Versuch fehlgeschlagen</span> · " : "") + '<span class="num">' + esc(x.ver || "–") + "</span>" + (x.rec && x.kind === "upd" ? ' <b>→</b> <span class="num fwr">' + esc(x.rec) + "</span>" : x.newer ? " · <span>vorgeschlagen:</span> " + esc(x.rec) : "") + "</div></div>" + kI(solo ? x.kn : [].concat(...a.map((y) => y.kn || [])).slice(0, 1)) + '<div class="tm">' + K[0] + '</div><span class="fwa">' + (solo ? (x.here ? "›" : "") : op ? "▾" : "▸") + "</span></div>"
          + (op ? '<div class="fwd">' + a.slice().sort((p, q) => p.name.localeCompare(q.name, undefined, { numeric: true })).slice(0, MAX).map((y) => '<div class="item' + (y.here ? " tap" : "") + '"' + (y.here ? G({ view: "device", id: y.id, title: y.name }) : "") + '><span class="dot ' + (y.on ? "g" : "c") + '"></span><div class="tx"><div class="tt">' + esc(y.name) + '</div><div class="dd">' + [u.all && y.site ? esc(y.site) : "", y.on ? "" : "offline", y.old ? "letzter Versuch fehlgeschlagen" : "", y.st ? esc(y.st.replace(/_/g, " ")) + (y.prog != null && y.kind === "run" ? " " + y.prog + " %" : "") : ""].filter(Boolean).join(" · ") + "</div></div>" + (y.here ? '<span class="fwa">›</span>' : "") + "</div>").join("") + (a.length > MAX ? '<div class="note">+ ' + (a.length - MAX) + " weitere</div>" : "") + "</div>" : "");
      }).join("") : '<div class="empty">Keine Geräte für diesen Filter.</div>') + "</div>";
      return h + '<div class="note">' + (d.part ? "Angezeigt sind die installierten Versionen." : "Die vorgeschlagene Version kommt von Mist (je Modell als „suggested“ markiert). Einen Grund für das Update nennt Mist nicht. „Aktuell“ heißt: gleich oder neuer als vorgeschlagen.") + "</div>";
    },
    topology(d0, v) {
      const u = v.ui, ph = phone(), by = {}, kids = {}, MG = topoMg(d0, u.sel), d = topoF ? d0 : MG.d, vis = new Set(d.nodes.map((n) => n.id)), nV = d.links.filter((l) => vis.has(l.a) && vis.has(l.b)).length; d0.nodes.forEach((n, i) => { n.i = i; by[n.id] = n; }); d.nodes.forEach((n) => { if (n.p) (kids[n.p] = kids[n.p] || []).push(n); });
      const rk = { gateway: 0, switch: 1, other: 2, ap: 3, um: 4 }, cmp = (a, b) => rk[a.type] - rk[b.type] || String(TN(a)).localeCompare(TN(b), undefined, { numeric: true });
      Object.values(kids).forEach((l) => l.sort(cmp));
      const R = d.root, rn = R && by[R.id], sure = R && R.how !== "none", LIM = ph ? 2 : 5;
      const linked = new Set(); d.links.forEach((l) => { if (vis.has(l.a) && vis.has(l.b)) { linked.add(l.a); linked.add(l.b); } });
      const tops = d.nodes.filter((n) => !n.p && (n === rn || linked.has(n.id))), iso = d.nodes.filter((n) => !n.p && n !== rn && !linked.has(n.id)).sort(cmp);
      const nd = d.nodes.filter((n) => n.dev).length;
      v.sub = nd + (nd === 1 ? " Gerät" : " Geräte") + " · " + nV + (nV === 1 ? " Verbindung" : " Verbindungen"); $("dSub").textContent = v.sub;
      if (!d.nodes.length) return '<div class="card"><div class="empty">An dieser Site gibt es keine Geräte.</div></div>';
      // Baum aufbauen: viele Geräte gleicher Art ohne eigene Nachbarn werden gebündelt
      let grouped = false;
      const tree = (n) => {
        const ks = kids[n.id] || [], out = [], sel = by[u.sel];
        ["gateway", "switch", "other", "ap", "um"].forEach((t) => {
          const l = ks.filter((x) => x.type === t), leaf = l.filter((x) => !(kids[x.id] || []).length), key = n.i + t;
          l.filter((x) => !leaf.includes(x)).forEach((x) => out.push(tree(x)));
          if ((t === "ap" || t === "um") && leaf.length > LIM) { grouped = true; if (!u.all && u["g" + key] !== 1 && !leaf.includes(sel) && !(u.q && leaf.some((x) => TN(x).toLowerCase().includes(String(u.q).toLowerCase())))) { out.push({ g: key, t, l: leaf, k: [] }); return; } }
          leaf.forEach((x) => out.push({ n: x, k: [] }));
        });
        return { n, k: out };
      };
      const W = ph ? 108 : 138, H = 84, GX = ph ? 8 : 14, GY = 104, top0 = 74, F = tops.sort((a, b) => (b === rn) - (a === rn)).map(tree);
      let x0 = 0, depth = 0; const all = [];
      const place = (t, lv) => { t.lv = lv; depth = Math.max(depth, lv); all.push(t); if (!t.k.length) { t.x = x0 + W / 2; x0 += W + GX; } else { t.k.forEach((k) => place(k, lv + 1)); t.x = (t.k[0].x + t.k[t.k.length - 1].x) / 2; } };
      F.forEach((t) => place(t, 0));
      const tw = Math.max(x0 - GX, W), avail = Math.max(280, ($("dBody").clientWidth || 360) - (ph ? 28 : 40)), pad = Math.max(0, (avail - tw) / 2), mw = Math.max(tw, avail), mh = top0 + (depth + 1) * H + depth * GY + 4;
      const X = (t) => t.x + pad, Y = (t) => top0 + t.lv * (H + GY);
      const path = new Set(); let c = by[u.sel], g = 0; while (c && g++ < 40) { path.add(c.id); c = by[c.p]; }
      const full = path.size && rn && path.has(rn.id), hc = { c: "var(--crit)", w: "var(--warn)" };
      let svg = "", lab = "";
      const line = (x1, y1, x2, y2, o) => { const m = (y1 + y2) / 2; svg += '<path d="M' + x1 + " " + y1 + "C" + x1 + " " + m + " " + x2 + " " + m + " " + x2 + " " + y2 + '" fill="none" stroke="' + (o.on ? "var(--acc)" : o.col || "var(--t3)") + '" stroke-width="' + (o.on ? 3.5 : o.col ? 2.5 : 1.8) + '"' + (o.dash ? ' stroke-dasharray="5 5"' : "") + "/>"; };
      const drop = (x1, y1, x2, y2, o) => { svg += '<path d="M' + x1 + " " + y1 + (x1 === x2 ? "" : "C" + x1 + " " + (y1 + 22) + " " + x2 + " " + (y1 + 4) + " " + x2 + " " + (y1 + 28)) + "L" + x2 + " " + y2 + '" fill="none" stroke="' + (o.on ? "var(--acc)" : o.col || "var(--t3)") + '" stroke-width="' + (o.on ? 3.5 : o.col ? 2.5 : 1.8) + '"' + (o.dash ? ' stroke-dasharray="5 5"' : "") + "/>"; };
      if (F[0] && rn) line(X(F[0]), 38, X(F[0]), top0, { on: full, dash: !sure });
      const posOf = {}; all.forEach((t) => { if (t.n) posOf[t.n.id] = t; else t.l.forEach((x) => (posOf[x.id] = t)); });
      all.forEach((t) => t.k.forEach((k) => {
        const l = k.n && d.links[k.n.l], worst = k.g ? k.l.reduce((m, x) => { const h = (d.links[x.l] || {}).h; return h === "c" ? "c" : h || m; }, "") : l && l.h;
        drop(X(t), Y(t) + H, X(k), Y(k), { on: k.n && path.has(k.n.id), col: hc[worst] });
        // Beide Ports, jeder bei seinem Gerät: oben der des oberen, unten der des unteren, dazwischen die Geschwindigkeit
        if (l) {
          const pp = l.a === t.n.id ? l.ap : l.bp, cp = l.a === t.n.id ? l.bp : l.ap, y1 = Y(t) + H + (t.k.length > 1 ? 30 : 6), y2 = Y(k) - 22, on = path.has(k.n.id) ? " on" : "";
          const tag = (y, x, cl) => '<div class="tpl' + cl + on + '" style="left:' + X(k) + "px;top:" + y + "px;max-width:" + (W + GX - 4) + 'px">' + x + "</div>", port = (p) => esc(p[0]) + (p.length > 1 ? " +" + (p.length - 1) : "");
          lab += (pp.length ? tag(y1, port(pp), "") : "") + (cp.length ? tag(y2, port(cp), "") : "") + (l.speed ? tag((y1 + y2) / 2, spdS(l.speed), " sp") : "");
        }
      }));
      // Querverbindungen, die nicht zum Baum gehören
      const used = new Set(d.nodes.map((n) => n.l).filter((x) => x != null)), extra = d.links.filter((l, i) => !used.has(i) && vis.has(l.a) && vis.has(l.b));
      extra.forEach((l) => { const a = posOf[l.a], b = posOf[l.b]; if (!a || !b || a === b) return; const p = X(a) < X(b) ? a : b, q = p === a ? b : a, y1 = Y(p) + H / 2, y2 = Y(q) + H / 2, x1 = X(p) + W / 2, x2 = X(q) - W / 2;
        if (p.lv === q.lv && x2 - x1 > 40) { const yb = y1 + H / 2 + 14; svg += '<path d="M' + X(p) + " " + (y1 + H / 2) + "C" + X(p) + " " + (yb + 16) + " " + X(q) + " " + (yb + 16) + " " + X(q) + " " + (y2 + H / 2) + '" fill="none" stroke="var(--t3)" stroke-width="1.8" stroke-dasharray="4 5"/>'; }
        else svg += '<path d="M' + x1 + " " + y1 + "L" + x2 + " " + y2 + '" fill="none" stroke="var(--t3)" stroke-width="1.8" stroke-dasharray="4 5"/>'; });
      const box = (n) => '<div class="ti">' + tIco(n.type) + '</div><b>' + esc(TN(n)) + '</b><small><span class="dot ' + tDot(n) + '"></span>' + esc(n.type === "um" ? "nicht verwaltet" : n.on === false ? "offline" : n.model || typeT[n.type] || "") + "</small>";
      const node = (n, st) => '<div class="tn tap' + (n.type === "um" ? " um" : "") + (u.sel === n.id ? " sel" : path.has(n.id) ? " on" : "") + '" data-i="' + n.i + '" onclick="topoSel(' + n.i + ')"' + (st ? ' style="' + st + '"' : "") + ">" + box(n) + "</div>";
      const z = v._z || 1;
      let map = '<div class="tmap" id="tMap"><div id="tMs" style="position:relative;width:' + mw * z + "px;height:" + mh * z + 'px"><div class="tmw" id="tMw" style="position:absolute;left:0;top:0;transform-origin:0 0;transform:scale(' + z + ");width:" + mw + "px;height:" + mh + 'px"><svg width="' + mw + '" height="' + mh + '" style="position:absolute;left:0;top:0">' + svg + "</svg>";
      if (F[0] && rn) map += '<div class="tnet' + (full ? " on" : "") + '" style="left:' + X(F[0]) + 'px">' + tIco("net") + "Internet</div>";
      all.forEach((t) => { const st = "left:" + (X(t) - W / 2) + "px;top:" + Y(t) + "px;width:" + W + "px;height:" + H + "px";
        if (t.n) map += node(t.n, st); else { const off = t.l.filter((x) => x.on === false).length; map += '<div class="tn tg tap" onclick="topoGrp(\'' + t.g + '\')" style="' + st + '"><div class="ti">' + tIco(t.t) + "</div><b>" + t.l.length + " " + (t.t === "ap" ? "Access Points" : "weitere") + '</b><small><span class="dot ' + (off ? "c" : t.t === "um" ? "n" : "g") + '"></span>' + (off ? off + " offline" : "aufklappen") + "</small></div>"; } });
      map += lab + "</div></div></div>";
      const how = !R ? "" : { pin: "von dir festgelegt", gw: "Gateway der Site" + (R.port ? ", WAN-Port " + R.port : ""), router: "Router oder Firewall am Uplink, per LLDP erkannt", port: "Gegenstelle am Uplink-Port", none: "Kein Uplink erkannt. Oben steht der Switch mit den meisten Verbindungen." }[R.how];
      let h = '<div class="card"><h2>Weg ins Internet <span class="sub">' + (R ? (R.how === "none" ? "nicht erkannt" : "über " + esc(TN(rn))) : "nicht erkannt") + "</span></h2>"
        + '<div class="muted" style="font-size:13px;margin:-2px 0 10px"><span class="dot ' + (sure ? "g" : "w") + '"></span> ' + esc(how || "Kein Uplink erkannt.") + (sure || !R ? "" : " Tippe das richtige Gerät an, um es festzulegen." + (MG.hid && !topoF ? " <span>Fehlt es in der Grafik, blende die fremden Geräte ein.</span>" : "")) + "</div>"
        + (MG.hid ? '<div class="chips" id="tFr" style="margin-bottom:8px">' + chip("Nur Mist", !topoF, "topoFr(0)") + chip("Auch fremde (" + MG.hid + ")", topoF, "topoFr(1)") + "</div>" : "")
        + (d0.nodes.length > 12 ? '<div class="tsr"><input class="search" id="topoQ" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="Gerät suchen: Name, Modell, IP, MAC …" value="' + esc(u.q || "") + '" oninput="topoFind(this.value)"></div><div id="tHits"></div>' : "")
        + '<div class="chips tmz">' + (grouped ? chip("Geräte bündeln", !u.all, "topoAll(0)") + chip("Einzeln zeigen", !!u.all, "topoAll(1)") + '<span style="flex:1"></span>' : "") + chip("−", false, "topoZoom(0.8)") + chip('<span id="tZl">' + Math.round(z * 100) + " %</span>", false, "topoZoom(1/(topV()._z||1))") + chip("+", false, "topoZoom(1.25)") + chip("Ganz", false, "topoZoom(0)") + "</div>" + map
        + '<div class="legend"><span><i class="tl"></i>Verbindung</span><span><i class="tl" style="background:var(--warn)"></i>Port mit Fehlern</span>' + (extra.length ? '<span><i class="tl ds"></i>zusätzlich</span>' : "") + '<span class="muted">Gerät antippen = Uplink und Details · zoomen mit zwei Fingern</span></div></div>';
      const s = by[u.sel];
      if (s) {
        const l = d.links[s.l], pn = s.p && by[s.p], me = (x) => (x.a === s.id ? x.ap : x.bp).join(", "), ot = (x) => (x.a === s.id ? x.bp : x.ap).join(", "), ch = []; let q = s, k = 0; while (q && k++ < 40) { ch.push(q); q = by[q.p]; }
        const end = ch[ch.length - 1] === rn;
        h += '<div class="card" id="tDet"><h2><span class="dot ' + tDot(s) + '"></span> <span>' + esc(TN(s)) + '</span> <span class="sub">' + (s.type === "um" ? "nicht verwaltet" : esc(typeT[s.type] || s.model)) + "</span>" + (s.dev ? '<button class="chip tlb"' + G({ view: "device", id: s.id, title: TN(s) }) + ">Gerät öffnen ›</button>" : "") + '</h2><div class="facts">'
          + fact("Uplink zu", pn ? esc(TN(pn)) + (l && ot(l) ? '<div class="fsub">Port ' + esc(ot(l)) + "</div>" : "") : s === rn ? "Internet" + (R.port ? '<div class="fsub">Port ' + esc(R.port) + "</div>" : "") : "nicht erkannt")
          + (l && me(l) ? fact("Eigener Port", esc(me(l))) : "") + (l && l.speed ? fact("Geschwindigkeit", spdTx(l.speed)) : "")
          + (s.model ? fact("Modell", esc(s.model)) : "") + (s.ip ? fact("IP-Adresse", esc(s.ip)) : "") + (s.mac ? fact("MAC", '<span class="num">' + esc(fmac(s.mac)) + "</span>") : "") + "</div>";
        h += '<div class="sec">Weg ins Internet</div><div class="tway">' + ch.map((n, i) => "<span" + (i ? ' class="link" onclick="topoSel(' + n.i + ')"' : "") + ">" + esc(TN(n)) + "</span>").join(" → ") + (end ? (sure ? " → Internet" : " → Internet (vermutet)") : " → ?") + "</div>";
        const ls = d.links.filter((x) => x.a === s.id || x.b === s.id);
        if (ls.length) h += '<div class="sec">Verbindungen <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + ls.length + '</span></div><div style="max-height:320px;overflow-y:auto">' + ls.map((x) => { const o = by[x.a === s.id ? x.b : x.a]; return '<div class="item tap" onclick="topoSel(' + o.i + ')"><span class="dot ' + (x.h || "g") + '"></span><div class="tx"><div class="tt">' + esc(TN(o)) + (x === l ? ' <span class="badge">Uplink</span>' : "") + '</div><div class="dd">' + esc([me(x) ? "Port " + me(x) : "", ot(x) ? "dort " + ot(x) : ""].filter(Boolean).join(" · ")) + '</div></div><div class="tm num">' + (x.speed ? spdTx(x.speed) : "") + "</div></div>"; }).join("") + "</div>";
        const pin = R && R.how === "pin" && R.id === s.id;
        if (pin || s !== rn) h += '<div style="padding-top:10px"><button class="chip" onclick="topoPin(' + (pin ? -1 : s.i) + ')">' + (pin ? "Uplink wieder automatisch erkennen" : "Als Weg ins Internet festlegen") + "</button></div>";
        h += "</div>";
      }
      if (iso.length) h += '<div class="card"><h2>Ohne erkannte Verbindung <span class="sub">' + iso.length + '</span></h2><div class="tiso">' + iso.map((n) => node(n, "")).join("") + '</div><div class="note">Offline-Geräte und Geräte ohne LLDP-Nachbarn haben keine erkannte Verbindung.</div></div>';
      h += '<div class="note">Quelle: LLDP-Nachbarn der Switch- und Gateway-Ports sowie der Access Points, von Mist gemeldet. Nicht verwaltete Geräte erscheinen gestrichelt.' + (d.portErr ? " Switch-Ports nicht verfügbar (" + esc(d.portErr) + "), gezeigt werden nur die Nachbarn der Access Points." : "") + "</div>";
      v.after = () => { const m = $("tMap"); if (!m) return; topoMark();
        if (v._sx == null || u._go) { const sn = u._go && by[u.sel] && posOf[u.sel], p = sn ? X(sn) : F[0] ? X(F[0]) : 0; v._sx = Math.max(0, p * z - m.clientWidth / 2); if (sn) m.scrollTop = Math.max(0, Y(sn) * z - 80); u._go = 0; }
        m.scrollLeft = v._sx; m.addEventListener("scroll", () => (v._sx = m.scrollLeft), { passive: true });
        let z0 = 1; m.addEventListener("gesturestart", (e) => { e.preventDefault(); z0 = v._z || 1; }); m.addEventListener("gesturechange", (e) => { e.preventDefault(); topoSetZ(z0 * e.scale); });
        if (u._show) { u._show = 0; const e = $("tDet"); if (e && e.getBoundingClientRect().top > innerHeight - 160) e.scrollIntoView({ block: "nearest", behavior: "smooth" }); } };
      return h;
    },
    changes(d, v) {
      v.sub = d.t ? "seit " + cWhen(d.t) : ""; $("dSub").textContent = v.sub; if (!d.list.length) return '<div class="card"><div class="empty">Keine Änderungen seit dem letzten Besuch.</div></div>';
      const arrow = (a, b) => (a ? esc(a) : "–") + " → <b>" + (b ? esc(b) : "–") + "</b>", up = (u) => [u.nb, u.port].filter(Boolean).join(" ");
      let h = '<div class="chips"><button class="chip" onclick="cSeen()">Als gesehen markieren</button><span class="muted" style="font-size:12.5px">Vergleich mit deinem letzten Besuch dieser Site</span></div>';
      Object.keys(CK).forEach((k) => {
        const l = d.list.filter((x) => x.k === k); if (!l.length) return; const MAX = v.ui["m" + k] ? 9999 : 20;
        h += '<div class="card"><h2><span><span class="dot ' + CK[k][2] + '"></span> ' + CK[k][1] + '</span> <span class="sub">' + l.length + "</span></h2>" + l.slice(0, MAX).map((x) => {
          const s = k === "ver" ? arrow(x.v0.ver, x.v1.ver) : k === "upl" ? arrow(up(x.u0), up(x.u1)) : k === "name" ? "<span>bisher</span> " + esc(x.n0.nb) : k === "ser" ? arrow(x.s0.serial, x.s1.serial) : k === "neu" && !x.on ? "offline" : "";
          return '<div class="item' + (x.id ? " tap" : "") + '"' + (x.id ? G({ view: "device", id: x.id, title: x.nb }) : "") + '><span class="dot ' + CK[k][2] + '"></span><div class="tx"><div class="tt">' + esc(x.nb) + '</div><div class="dd">' + [esc(x.model || typeT[x.type] || ""), s].filter(Boolean).join(" · ") + "</div></div>" + (x.t ? '<div class="tm">' + ago(x.t) + "</div>" : "") + "</div>"; }).join("")
          + (l.length > MAX ? '<div class="item tap" onclick="cMore(\'' + k + '\')"><span class="link">Weitere zeigen</span></div>' : "") + "</div>";
      });
      return h + (d.list.some((x) => x.k === "ser") ? '<div class="note">Gleicher Name, andere Kennung: Das Gerät wurde vermutlich getauscht.</div>' : "") + '<div class="note">Der Vergleich beginnt neu, wenn das Dashboard mehr als 30 Minuten nicht offen war. Der Stand liegt nur auf diesem Gerät.</div>';
    },
    sites(d, v) {
      const u = v.ui, so = u.sort || "prob";
      const lvl = (x) => { const iss = []; let L = 0;
        const off = x.ap - x.apOn + (x.sw - x.swOn) + (x.gw - x.gwOn);
        if (off) { iss.push([off === 1 ? "1 Gerät offline" : off + " Geräte offline", 2]); L = 2; }
        if (x.crit) { iss.push([x.crit === 1 ? "1 kritischer Alarm" : x.crit + " kritische Alarme", 2]); L = 2; } else if (x.alarms) { iss.push([x.alarms === 1 ? "1 offener Alarm" : x.alarms + " offene Alarme", 1]); L = Math.max(L, 1); }
        if (x.worst && x.worst.value < 0.9) { iss.push([x.worst.label + " " + Math.round(x.worst.value * 100) + " %", x.worst.value < 0.75 ? 2 : 1]); L = Math.max(L, x.worst.value < 0.75 ? 2 : 1); }
        if (x.util && x.util.max >= 50) { iss.push(["Funk max " + x.util.max + " %", x.util.max >= 70 ? 2 : 1]); L = Math.max(L, x.util.max >= 70 ? 2 : 1); }
        return { L, iss }; };
      const l = d.sites.map((x) => Object.assign({}, x, lvl(x)));
      l.sort(so === "name" ? (a, b) => a.name.localeCompare(b.name) : so === "cli" ? (a, b) => (b.clients || 0) - (a.clients || 0) : (a, b) => b.L - a.L || b.iss.length - a.iss.length || a.name.localeCompare(b.name));
      const tot = (k) => l.reduce((s2, x) => s2 + (x[k] || 0), 0);
      v.sub = l.length + " Sites"; $("dSub").textContent = v.sub;
      let h = '<div class="facts">' + fact("Sites", nf(l.length)) + fact("Access Points online", nf(tot("apOn")) + " / " + nf(tot("ap"))) + fact("Clients", nf(tot("clients")))
        + fact("Sites mit Problemen", '<span class="dot ' + (l.some((x) => x.L === 2) ? "c" : l.some((x) => x.L) ? "w" : "g") + '"></span> ' + nf(l.filter((x) => x.L).length)) + "</div>";
      h += '<div class="chips">' + chip("Probleme zuerst", so === "prob", "setUi('sort','prob')") + chip("Name", so === "name", "setUi('sort','name')") + chip("Clients", so === "cli", "setUi('sort','cli')") + '<span class="muted" style="font-size:12.5px">Site antippen = Dashboard dieser Site</span></div>';
      const dv = (on, all) => (all ? '<b class="num">' + on + '</b><small> / ' + all + "</small>" : '<b class="muted">–</b>');
      const meter = (lab, val, col, txt) => '<div class="row" style="padding:2px 0"><div class="n">' + lab + "</div>" + (val == null ? '<div></div><div class="p num muted">–</div>' : bar(val, col) + '<div class="p num">' + txt + "</div>") + "</div>";
      h += '<div class="sgrid">' + l.map((x) => '<div class="scard tap' + (x.id === d.cur ? " cur" : "") + '" onclick="send(\'setsite\',{id:' + esc(JSON.stringify(x.id)) + '})">'
        + '<div class="hd"><span class="dot ' + (x.L === 2 ? "c" : x.L ? "w" : "g") + '"></span><b>' + esc(x.name) + "</b>" + (x.id === d.cur ? ' <span class="badge">aktuell</span>' : "") + "</div>"
        + (x.note ? '<div class="ad">' + esc(x.note) + "</div>" : "")
        + '<div class="nums"><div><i>Clients</i><b class="num">' + nf(x.clients) + "</b></div><div><i>APs online</i>" + dv(x.apOn, x.ap) + "</div><div><i>" + (x.sw ? "Switches" : "Gateways") + "</i>" + (x.sw ? dv(x.swOn, x.sw) : dv(x.gwOn, x.gw)) + "</div></div>"
        + meter("Wi-Fi SLE", x.sle == null ? null : x.sle * 100, x.sle == null ? "" : sleCol(x.sle), x.sle == null ? "" : pct(x.sle).replace(" %", "%"))
        + meter("Verbindungen", x.succ == null ? null : x.succ * 100, x.succ == null ? "" : sleCol(x.succ), x.succ == null ? "" : Math.round(x.succ * 100) + "%")
        + meter("Funk Ø / max", x.util ? x.util.max : null, x.util ? utilCol(x.util.max) : "", x.util ? x.util.avg + " / " + x.util.max + "%" : "")
        + '<div class="iss">' + (x.iss.length ? x.iss.map((i) => (i[1] === 2 ? '<span class="bad">' + esc(i[0]) + "</span>" : esc(i[0]))).join(" · ") : '<span class="dot g"></span> Keine Auffälligkeiten') + "</div></div>").join("") + "</div>";
      if (d.sleErr || d.utilErr || d.alErr) h += '<div class="note">' + ["SLE", "Funkauslastung", "Alarme"].filter((x, i) => [d.sleErr, d.utilErr, d.alErr][i]).join(", ") + " für die Organisation nicht verfügbar (Rechte des Tokens?).</div>";
      return h;
    },
    lictype(d, v) {
      const t = d.t, act = d.subs.filter((x) => !x.exp);
      const dd = (x) => new Date(x).toLocaleDateString(LOC, { day: "2-digit", month: "2-digit", year: "numeric" });
      const inD = (n) => (n <= 0 ? "abgelaufen" : n === 1 ? "in 1 Tag" : "in " + n + " Tagen");
      v.title = t.name; $("dTitle") && ($("dTitle").textContent = t.name); v.sub = t.key; $("dSub").textContent = v.sub;
      const pc = t.ent ? (t.used / t.ent) * 100 : t.used ? 100 : 0, col = t.used > t.ent ? "var(--crit)" : pc >= 90 ? "var(--warn)" : "var(--good)";
      let h = '<div class="card"><h2>Wofür ist diese Subscription?</h2><div class="ltx">' + (d.desc ? esc(d.desc) : d.raw ? esc(d.raw) : "Für diesen Lizenztyp ist keine Beschreibung hinterlegt.") + "</div>"
        + "</div>";
      h += '<div class="facts">' + fact("Genutzt / lizenziert", nf(t.used) + " / " + nf(t.ent) + (d.unit ? '<div class="fsub">' + esc(d.unit) + "</div>" : ""))
        + fact("Frei", t.ent - t.used >= 0 ? nf(t.ent - t.used) : '<span style="color:var(--badT)">' + nf(t.ent - t.used) + "</span>")
        + fact("Bei voller Nutzung", t.full != null ? nf(t.full) + '<div class="fsub">wenn alle Geräte den Dienst nutzen</div>' : "–")
        + fact("Nächster Ablauf", t.next ? '<span class="dot ' + (t.days <= 30 ? "c" : t.days <= 90 ? "w" : "g") + '"></span> ' + dd(t.next) + '<div class="fsub">' + inD(t.days) + "</div>" : "–") + "</div>";
      h += '<div class="card"><h2>Auslastung</h2>' + bar(pc, col) + '<div class="note" style="margin:8px 0 0">' + (t.used > t.ent ? "Es werden mehr Lizenzen genutzt als vorhanden. Mist zeigt dann Hinweise, und Funktionen können eingeschränkt werden." : pc >= 90 ? "Fast alle Lizenzen sind belegt. Für neue Geräte reicht es eventuell nicht mehr." : "Genug freie Lizenzen vorhanden.") + "</div></div>";
      if (d.issues.length) h += '<div class="card"><h2>Hinweise</h2>' + d.issues.map((i) => '<div class="item"><span class="dot ' + i.tone + '"></span><div class="tx"><div class="tt" style="white-space:normal">' + esc(i.text) + "</div></div></div>").join("") + "</div>";
      h += '<div class="card"><h2>Abonnements <span class="sub">' + act.length + " aktiv</span></h2>" + (d.subs.length ? d.subs.map((x) => '<div class="item"><span class="dot ' + (x.exp ? "n" : x.days <= 30 ? "c" : x.days <= 90 ? "w" : "g") + '"></span><div class="tx"><div class="tt">' + esc(x.id) + (x.order ? ' <span class="muted" style="font-weight:400">· Bestellung ' + esc(x.order) + "</span>" : "") + '</div><div class="dd">' + nf(x.q) + " Lizenzen" + (x.rem != null ? " · " + nf(x.rem) + " frei" : "") + " · " + dd(x.t0) + " – " + dd(x.t1) + '</div></div><div class="tm">' + inD(x.days) + "</div></div>").join("") : '<div class="empty">Keine Abonnements.</div>') + "</div>";
      h += '<div class="note">Beschreibung sinngemäß nach Juniper, ohne Gewähr. Verbindlich sind Vertrag und Mist-Portal.</div>';
      return h;
    },
    subs(d, v) {
      const now = d.now, act = d.subs.filter((x) => !x.exp), exp = d.subs.filter((x) => x.exp), u = v.ui;
      const dd = (t) => new Date(t).toLocaleDateString(LOC, { day: "2-digit", month: "2-digit", year: "numeric" });
      const inD = (n) => (n <= 0 ? "abgelaufen" : n === 1 ? "in 1 Tag" : "in " + n + " Tagen");
      const nx = act[0];
      v.sub = act.length + " aktive Abonnements"; $("dSub").textContent = v.sub;
      let h = '<div class="facts">' + fact("Lizenztypen", nf(d.types.length)) + fact("Aktive Abonnements", nf(act.length))
        + fact("Nächster Ablauf", nx ? '<span class="dot ' + (nx.days <= 30 ? "c" : nx.days <= 90 ? "w" : "g") + '"></span> ' + dd(nx.t1) + '<div class="fsub">' + inD(nx.days) + " · " + esc(nx.type) + "</div>" : "–")
        + fact("Hinweise", d.issues.length ? '<span class="dot ' + (d.issues[0].tone === "c" ? "c" : "w") + '"></span> ' + d.issues.length : '<span class="dot g"></span> keine') + "</div>";
      if (d.issues.length) h += '<div class="card"><h2>Hinweise</h2>' + d.issues.map((i) => '<div class="item"><span class="dot ' + i.tone + '"></span><div class="tx"><div class="tt" style="white-space:normal">' + esc(i.text) + "</div></div></div>").join("") + "</div>";
      h += '<div class="card"><h2>Lizenzen je Typ <span class="sub">antippen = Details</span></h2>' + (d.types.length ? d.types.map((t) => {
        const pc = t.ent ? (t.used / t.ent) * 100 : t.used ? 100 : 0, col = t.used > t.ent ? "var(--crit)" : pc >= 90 ? "var(--warn)" : "var(--good)";
        return '<div class="lrow tap"' + G({ view: "lictype", id: t.key, title: t.name }) + '><div class="nm"><b><span class="dot ' + t.tone + '"></span> ' + esc(t.name) + "</b><small>" + esc(t.key) + (t.next ? " · nächster Ablauf " + dd(t.next) + " (" + inD(t.days) + ")" : " · kein aktives Abonnement") + (t.full != null && t.full > t.used ? " · bei voller Nutzung " + t.full : "") + "</small></div>"
          + bar(pc, col) + '<div class="p num">' + nf(t.used) + " / " + nf(t.ent) + "</div></div>";
      }).join("") : '<div class="empty">Keine Lizenzen gefunden.</div>') + "</div>";
      const list = u.exp ? d.subs : act;
      const stDot = (x) => (x.exp ? "n" : x.days <= 30 ? "c" : x.days <= 90 ? "w" : "g");
      h += '<div class="card"><h2>Abonnements <span class="sub">nach Ablaufdatum</span></h2>' + (exp.length ? '<div class="chips" style="margin-bottom:6px">' + chip("Aktive (" + act.length + ")", !u.exp, "setUi('exp',0)") + chip("Mit abgelaufenen (" + d.subs.length + ")", !!u.exp, "setUi('exp',1)") + "</div>" : "")
        + (!list.length ? '<div class="empty">Keine Abonnements.</div>' : phone()
          ? list.map((x) => '<div class="item tap"' + G({ view: "lictype", id: x.type, title: x.type }) + '><span class="dot ' + stDot(x) + '"></span><div class="tx"><div class="tt">' + esc(x.id) + " · " + esc(x.type) + '</div><div class="dd">' + nf(x.q) + " Lizenzen · " + dd(x.t0) + " – " + dd(x.t1) + "</div></div><div class=\"tm\">" + inD(x.days) + "</div></div>").join("")
          : "<div class='tw'><table><thead><tr><th>Abonnement</th><th>Typ</th><th class='r'>Anzahl</th><th class='r'>frei</th><th>Beginn</th><th>Ende</th><th class='r'>Restlaufzeit</th></tr></thead><tbody>"
            + list.map((x) => '<tr class="tap"' + G({ view: "lictype", id: x.type, title: x.type }) + '><td class="num"><span class="dot ' + stDot(x) + '"></span> ' + esc(x.id) + "</td><td>" + esc(x.type) + '</td><td class="r num">' + nf(x.q) + '</td><td class="r num">' + (x.rem != null ? nf(x.rem) : "–") + '</td><td class="num">' + dd(x.t0) + '</td><td class="num">' + dd(x.t1) + '</td><td class="r">' + inD(x.days) + "</td></tr>").join("") + "</tbody></table></div>")
        + "</div>";
      h += '<div class="note">Daten aus Mist (Organisation). Hinweise erscheinen im Dashboard, wenn Lizenzen in 90 Tagen ablaufen oder mehr genutzt als lizenziert werden. Geprüft wird höchstens alle 6 Stunden.</div>';
      return h;
    },
    tenant(d, v) {
      v.sub = d.org || ""; $("dSub").textContent = v.sub;
      const icS = (e, c) => '<span class="ic" style="background:' + c + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (SICO[e] || "") + "</svg></span>";
      const cpB = '<span class="cpb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + SICO.copy + "</svg></span>";
      const r = (e, c, t, val, k, mono) => '<div class="srow tap tv" onclick="sAct(\'copy:' + k + '\')">' + icS(e, c) + '<span class="lb"><small>' + esc(t) + "</small><b" + (mono ? ' class="num"' : "") + ">" + esc(val || "–") + "</b></span>" + cpB + "</div>";
      return '<div class="sett"><div class="sgT">Organisation</div><div class="sgC">'
        + r("building-2", "#338ced", "Org-Name", d.org, "name")
        + r("hash", "#8e8e93", "Org-ID", d.orgId, "id", true)
        + r("server", "#5ac8fa", "Instanz / Cluster", (d.cloud ? d.cloud + " · " : "") + d.host, "cloud")
        + '</div><div class="sfoot">Antippen kopiert den Wert in die Zwischenablage.</div>'
        + '<button class="btn cpall" onclick="sAct(\'copy:all\')">' + cpB + "<span>Alle Angaben kopieren</span></button>"
        + '<div class="sfoot" style="text-align:center">z. B. für den Juniper-SE bei neuen Subscriptions</div></div>';
    },
    settings(d, v) {
      v.sub = "Version " + d.version; $("dSub").textContent = v.sub;
      const ic = (e, c) => '<span class="ic" style="background:' + c + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (SICO[e] || "") + "</svg></span>";
      const lb = (t, sub) => '<span class="lb"><b>' + esc(t) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</span>";
      const sw = (on, a) => '<button class="sw' + (on ? " on" : "") + '" role="switch" aria-checked="' + !!on + '" onclick="event.stopPropagation();sAct(\'' + a + "',this)\"></button>";
      const seg = (opts, cur, pre) => '<span class="seg">' + opts.map(([k, t]) => '<button class="' + (k === cur ? "on" : "") + '" onclick="sAct(\'' + pre + k + "',this)\">" + esc(t) + "</button>").join("") + "</span>";
      const row = (inner, a, cls) => '<div class="srow' + (a ? " tap" : "") + (cls ? " " + cls : "") + '"' + (a ? " onclick=\"" + a + "\"" : "") + ">" + inner + "</div>";
      const nav = (e, c, t, val, a, cls, sub) => row(ic(e, c) + lb(t, sub) + (val ? '<span class="val">' + esc(val) + "</span>" : "") + '<span class="chev"></span>', a, cls);
      const tog = (e, c, t, sub, on, a) => row(ic(e, c) + lb(t, sub) + sw(on, a), "this.querySelector('.sw').click()");
      const grp = (t, rows, foot) => '<div class="sgT">' + esc(t) + '</div><div class="sgC">' + rows.join("") + "</div>" + (foot ? '<div class="sfoot">' + esc(foot) + "</div>" : "");
      const nt = (k) => d.notify.indexOf(k) >= 0;
      let h = '<div class="sett">';
      h += grp("Darstellung", [
        row(ic("sun-moon", "#5e5ce6") + lb("Hell / Dunkel") + seg([["auto", "Automatisch"], ["light", "Hell"], ["dark", "Dunkel"]], d.theme, "theme:"), null, "wrapR"),
        row(ic("globe", "#338ced") + lb("Sprache") + seg([["de", "Deutsch"], ["en", "English"]], d.lang, "lang:"), null, "wrapR"),
        tog("eye", "#8e8e93", "Rot-Grün-Schwäche", "Blau und Karmin statt Grün und Rot", d.cvd, "cvd"),
      ], "Automatisch folgt der hellen bzw. dunklen Darstellung von iOS.");
      h += grp("Datenschutz", [
        tog("venetian-mask", "#636366", "Anonymer Modus", "Namen, SSIDs, MAC- und IP-Adressen als Platzhalter", d.anon, "anon"),
        nav("trash-2", "#e0352b", "Client-Verlauf dieser Site löschen", "", "sAct('clearhist')", "red"),
      ], "Der API-Token liegt in der iOS-Keychain.");
      h += grp("Benachrichtigungen", [
        tog("router", "#e8702a", "Gerät offline / wieder online", "", nt("dev"), "notify:dev"),
        tog("smartphone", "#00a888", "Neue Clients", "", nt("cli"), "notify:cli"),
        tog("star", "#d4a017", "Probleme bei Favoriten", "offline, schwaches Signal, fehlgeschlagen", !nt("nofav"), "notify:fav"),
        nav("bell", "#d4a017", "Testbenachrichtigung senden", "", "sAct('notetest')"),
      ], "Geprüft wird bei jeder Aktualisierung: bei offenem Dashboard jede Minute, sonst wenn iOS das Widget aktualisiert (meist alle 15–30 Minuten). Ohne Widget auf dem Home-Bildschirm kommen Meldungen nur, solange das Dashboard offen ist.");
      const dis = d.demo ? "dis" : "";
      h += grp("Verwaltung", [
        nav("file-down", "#5e5ce6", "PDF-Bericht erstellen", "zum Weitergeben", "send('report')"),
        nav("eye", "#5e5ce6", "Bekannte Themen", "", "go({view:'known',title:'Bekannte Themen'})", "", "Kommentare und Review-Daten für die Berichte"),
        nav("receipt-text", "#00a888", "Subscriptions", d.lic ? (d.lic.iss ? d.lic.iss + (d.lic.iss === 1 ? " Hinweis" : " Hinweise") : d.lic.n + " aktiv") : "", "go({view:'subs',title:'Subscriptions'})"),
        nav("building-2", "#338ced", "Organisation / Site", [d.org, d.site].filter(Boolean).join(" · "), "sAct('org')", dis),
        nav("key-round", "#8e8e93", "API-Token ändern", "", "sAct('token')", dis),
        nav("cloud", "#5ac8fa", "Mist-Cloud", d.host, "sAct('cloud')", dis),
      ], d.demo ? "Im Demo-Modus nicht verfügbar. Beende zuerst den Demo-Modus unter „Demo & Tour“." : "");
      h += grp("Demo & Tour", d.demo ? [
        nav("play", "#e8702a", "Tour starten", "", "startTour()"),
        nav("plug", "#00a888", "Demo-Modus beenden und mit Mist verbinden", "", "sAct('demoend')"),
      ] : [
        nav("clapperboard", "#e8702a", "Demo-Modus mit Tour starten", "", "sAct('demo:tour')"),
        nav("clapperboard", "#8e8e93", "Demo-Modus ohne Tour starten", "", "sAct('demo:plain')"),
      ], d.demo ? "Der Demo-Modus ist aktiv. Es werden keine echten Daten abgefragt." : "Der Demo-Modus zeigt erfundene Testdaten einer Demo-Organisation, ganz ohne Mist-Zugang. Deine Zugangsdaten bleiben gespeichert und unverändert.");
      h += grp("Info", [
        nav("building-2", "#338ced", "Tenant-Info", d.org || "", "go({view:'tenant',title:'Tenant-Info'})"),
        nav("sparkles", "#c9b8ff", "Was ist neu", "Version " + d.version, "go({view:'news',title:'Was ist neu'})"),
        row(ic("chart-column", "#8e8e93") + lb("API-Aufrufe in dieser Sitzung") + '<span class="val num">' + fmtNum(d.apiCalls) + "</span>"),
      ]);
      return h + "</div>";
    },
    news(d, v) {
      v.sub = "Version " + d.version; $("dSub").textContent = v.sub;
      return d.notes.map((n, i) => '<div class="card"><h2>Version ' + esc(n.v) + (i === 0 ? ' <span class="badge" style="color:var(--acc)">aktuell</span>' : "") + ' <span class="sub">' + new Date(n.date).toLocaleDateString(LOC, { day: "2-digit", month: "long", year: "numeric" }) + "</span></h2>"
        + n.items.map((x) => '<div class="item"><span class="dot" style="background:' + (i === 0 ? "var(--acc)" : "var(--t3)") + '"></span><div class="tx"><div class="tt" style="font-weight:500;white-space:normal">' + esc(x) + "</div></div></div>").join("") + "</div>").join("");
    },
    history(d, v) {
      const sp = d.span === "7d" ? "7d" : "1d", { T0, T1, t0, t1, z } = range();
      v.sub = (sp === "7d" ? "7 Tage" : "24 h") + (d.err ? " · lokal aufgezeichnet" : " · Mist Insights"); $("dSub").textContent = v.sub;
      let h = rangeBar(lastHourPresets());
      let wifi = d.wifi, wired = d.wired;
      if (!wifi) { wifi = d.local.map((x) => [x[0], x[1]]); wired = d.local.some((x) => x[2] != null) ? d.local.map((x) => [x[0], x[2]]) : null; }
      const pk = peak(wifi), la = lastOf(wifi), av = avgOf(wifi), rp = peak(d.rate), ra = avgOf(d.rate);
      h += '<div class="facts">' + fact("WLAN-Clients jetzt", la ? fmtNum(la[1]) : "–") + fact("Spitze", pk ? fmtNum(pk[1]) + " · " + tsFull(pk[0], t1 - t0) : "–") + fact("Durchschnitt", av != null ? fmtNum(av) : "–")
        + fact("LAN-Clients jetzt", wired && lastOf(wired) ? fmtNum(lastOf(wired)[1]) : "–") + fact("Datenrate Spitze", rp ? fmtMb(rp[1]) + " · " + tsFull(rp[0], t1 - t0) : "–") + fact("Datenrate Ø", ra != null ? fmtMb(ra) : "–") + fact("Datenvolumen", d.bytes != null ? bytes(d.bytes) : "–") + "</div>";
      if (d.err) h += '<div class="card"><div class="note" style="margin:0">Mist Insights nicht verfügbar (' + esc(d.err) + '). Angezeigt wird der lokal aufgezeichnete Verlauf, solange das Dashboard läuft.</div></div>';
      const fl = (d.fails || []).filter((e) => e.t >= T0);
      h += '<div class="card"><h2>Clients <span class="sub">' + (sp === "7d" ? "stündlich" : "alle 10 Minuten") + "</span></h2>" + legendOf([["WLAN", "var(--b24)"]].concat(wired ? [["LAN", "var(--b5)"]] : []))
        + tsChart({ h: phone() ? 190 : 250, t0, t1, pl: 40, zoom: 1, fmt: fmtNum, series: [{ name: "WLAN", col: "var(--b24)", pts: wifi, area: true }].concat(wired ? [{ name: "LAN", col: "var(--b5)", pts: wired }] : []) }) + "</div>";
      if (d.fails) h += '<div class="card"><h2>Onboarding-Fehler <span class="sub">jeder Punkt ein Fehler-Event' + (sp === "7d" ? " · max. 1000" : "") + "</span></h2>" + tsChart({ h: 52, t0, t1, zoom: 1, tl: true, segs: [], marks: fl.map((e) => ({ t: e.t, col: "var(--crit)", label: e.label, sub: [e.cname, e.ap].filter(Boolean).join(" · ") })) }) + "</div>";
      h += '<div class="card"><h2>Datenrate <span class="sub">Ø je Intervall, alle Clients</span></h2>' + (d.rate ? tsChart({ h: phone() ? 170 : 210, t0, t1, zoom: 1, fmt: fmtMb, series: [{ name: "Datenrate", col: "var(--u2)", pts: d.rate, area: true }] }) : '<div class="empty">Nicht verfügbar.</div>') + "</div>";
      if (z && d.fails) {   // Fehler im gewählten Zeitraum
        const inZ = fl.filter((e) => e.t >= t0 && e.t <= t1).sort((a, b) => b.t - a.t);
        h += '<div class="cols cols12">' + typeSummary(inZ, v.ui, "Fehlerarten im Zeitraum") + '<div class="card"><h2>Fehler im Zeitraum <span class="sub">' + inZ.length + " · antippen = Client</span></h2>" + eventList(inZ.filter((e) => !v.ui.type || e.type === v.ui.type), "site", v.ui, "hz") + "</div></div>";
      }
      return h;
    },
    rf(d, v) {
      const u = v.ui, bf = u.band || "", inB = (x) => !bf || x.band === bf;
      const sq = (u.q || "").trim().toLowerCase(), foTot = d.foreign.length;
      if (sq) d = Object.assign({}, d, { foreign: d.foreign.filter((f) => String(f.ssid || "").toLowerCase().includes(sq) || String(f.bssid || "").toLowerCase().includes(sq) || String(f.vendor || "").toLowerCase().includes(sq)) });
      v.after = () => { const i = $("ssidQ"); if (i && document.activeElement !== i && u._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } };
      const rr = d.radios.filter(inB), act = rr.filter((r) => !r.off && r.util.all != null), fo = d.foreign.filter(inB);
      v.sub = act.length + " aktive Funkmodule" + (bf ? " · " + bandTxt(bf) : ""); $("dSub").textContent = v.sub;
      const avg = (k) => { const l = act.filter((r) => r.util[k] != null || k === "noise" || k === "power"); return l.length ? l.reduce((s, r) => s + (k === "noise" ? r.noise || 0 : k === "power" ? r.power || 0 : r.util[k] || 0), 0) / l.length : null; };
      const worst = act.reduce((a, r) => (!a || r.util.all > a.util.all ? r : a), null);
      const chans = {}; act.forEach((r) => { const k = r.band + ":" + r.ch; (chans[k] = chans[k] || { band: r.band, ch: r.ch, aps: [], util: 0, fo: 0 }).aps.push(r); chans[k].util = Math.max(chans[k].util, r.util.all || 0); });
      fo.forEach((f) => { const k = f.band + ":" + f.ch; if (chans[k]) chans[k].fo++; });
      const cl = Object.values(chans).sort((a, b) => (a.band === b.band ? (+a.ch || 0) - (+b.ch || 0) : ["24", "5", "6"].indexOf(a.band) - ["24", "5", "6"].indexOf(b.band)));
      const co = cl.filter((c) => c.aps.length > 1).length;
      const chipsH = '<div class="chips">' + chip("Alle Bänder", !bf, "setUi('band','')") + ["24", "5", "6"].filter((b) => d.radios.some((r) => r.band === b)).map((b) => chip(bandSq(b) + bandTxt(b) + " (" + d.radios.filter((r) => r.band === b && !r.off).length + ")", bf === b, "setUi('band','" + b + "')")).join("") + '<input class="search" id="ssidQ" style="width:240px" placeholder="SSID, BSSID oder Hersteller filtern …" value="' + esc(u.q || "") + '" oninput="const v=stack[stack.length-1];v.ui.q=this.value;v.ui.tx=\'\';v.ui._focus=1;clearTimeout(window._qt);window._qt=setTimeout(()=>renderTopPub(),250)">'
        + (u.q ? chip("✕", false, "const v=stack[stack.length-1];v.ui.q='';v.ui.tx='';v.ui._focus=0;renderTopPub()") : "") + "</div>"
        + (sq ? '<div class="note" style="margin:-4px 0 0">Filter „' + esc(u.q.trim()) + "“: " + d.foreign.length + " von " + foTot + " fremden Netzen · eigene Funkmodule bleiben sichtbar</div>" : "");
      let h = "";
      const nAvg = avg("noise"), pAvg = avg("power"), uAvg = avg("all");
      h += '<div class="facts">' + fact("Ø Auslastung", uAvg != null ? '<span class="dot ' + (uAvg >= 70 ? "c" : uAvg >= 50 ? "w" : "g") + '"></span> ' + Math.round(uAvg) + " %" : "–")
        + fact("Höchste Auslastung", worst ? Math.round(worst.util.all) + " % · " + esc(worst.ap) : "–", worst && worst.apId ? { view: "device", id: worst.apId, title: worst.ap, ui: { band: worst.band } } : null)
        + fact("Funkmodule ≥ 50 %", nf(act.filter((r) => r.util.all >= 50).length))
        + fact("Ø Rauschpegel", nAvg != null ? Math.round(nAvg) + " dBm" : "–") + fact("Ø Sendeleistung", pAvg != null ? Math.round(pAvg) + " dBm" : "–")
        + fact("Kanäle genutzt", nf(cl.length) + (co ? ' · <span style="color:var(--warn)">' + co + " mehrfach</span>" : "")) + fact("Fremde WLANs", d.rogueErr ? "–" : nf(fo.length)) + "</div>";
      // Auslastung nach Ursache (Mittel)
      const ua = UTIL.map((x) => ({ k: x[0], label: x[1], col: x[2], v: avg(x[0]) || 0 }));
      h += '<div class="cols cols12"><div class="card"><h2>Auslastung nach Ursache <span class="sub">Mittel über ' + act.length + " Funkmodule</span></h2>" + (act.length ? ua.map((x) => '<div class="row"><div class="n"><span class="sq" style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + x.col + '"></span> ' + esc(x.label) + "</div>" + bar(x.v, x.col) + '<div class="p num">' + Math.round(x.v) + "%</div></div>").join("") : '<div class="empty">Keine Funkdaten.</div>') + "</div>";
      // Fremde Access Points je Band
      const allB = ["24", "5", "6"].filter((b) => d.radios.some((r) => r.band === b) || d.foreign.some((f) => f.band === b));
      h += '<div class="card"><h2>Fremde Access Points je Band <span class="sub">' + (d.rogueErr ? "nicht verfügbar" : spanTxt() + " · Zeile antippen = Band") + "</span></h2>" + (d.rogueErr ? '<div class="empty">Nicht verfügbar.</div>' : foreignStats(d.radios, d.foreign, bf ? [bf] : allB)) + "</div></div>";
      h += "<!--T:spec-->";
      { const sel = u.tx || "", show = bf ? [bf] : allB.filter((b) => d.radios.some((r) => r.band === b && !r.off) || d.foreign.some((f) => f.band === b)), foA = d.rogueErr ? [] : d.foreign;
        h += '<div class="card"><h2>Spektrum <span class="sub">jeder Sender über seine Kanalbreite' + (co ? " · " + co + " Kanäle mehrfach belegt" : "") + "</span></h2>";
        show.forEach((b) => { const inThis = sel && (sel[0] === "o" ? sel.endsWith(":" + b) : foA[+sel.slice(1)] && foA[+sel.slice(1)].band === b); h += '<div class="sec">' + bandSq(b) + bandTxt(b) + "</div>" + specChart(b, d.radios, foA, inThis ? sel : "") + (inThis ? txDetail(sel, d.radios, foA) : ""); });
        h += (show.length ? specLegend() : '<div class="empty">Keine aktiven Funkmodule.</div>') + "</div>"; }
      h += "<!--T:hist-->";
      // Funk im Zeitverlauf: RRM-Ereignisse aller APs + Kapazität der Site
      { const r = range(), rl = (d.rrm || []).filter(inB), rin = rl.filter((e) => e.t >= r.t0 && e.t <= r.t1);
        const chg = rin.filter((e) => e.pre && e.pre !== e.ch).length, intf = rin.filter((e) => /interference/.test(e.ev)).length, radar = rin.filter((e) => /radar/.test(e.ev)).length;
        h += '<div class="card"><h2>Funk im Zeitverlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + " · RRM-Ereignisse und Kapazität</span></h2>" + rangeBar(lastHourPresets());
        if (d.rrm == null) h += '<div class="empty">RRM-Ereignisse nicht verfügbar.</div>';
        else {
          h += '<div class="facts" style="margin-bottom:10px">' + fact("Kanalwechsel", nf(chg)) + fact("Störungen", nf(intf)) + fact("Radar (DFS)", radar ? '<span style="color:var(--badT)">' + radar + "</span>" : "0") + fact("APs betroffen", nf(new Set(rin.map((e) => e.ap)).size)) + "</div>";
          h += '<div class="sec" style="margin-top:0">RRM-Ereignisse <span style="font-weight:500;text-transform:none;letter-spacing:0">· jeder Punkt ein Ereignis</span></div>' + tsChart({ h: 52, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: [], marks: rl.map((e) => ({ t: e.t, col: rrmCol(e), label: rrmLab(e), sub: [e.ap, bandTxt(e.band), rrmWhat(e)].filter(Boolean).join(" · ") })) })
            + legendOf([["RRM-Optimierung", "var(--acc)"], ["Co-Channel-Interferenz", "var(--warn)"], ["Nicht-WLAN-Störung", "var(--u4)"], ["Radar (DFS)", "var(--crit)"], ["Nachbar-AP", "var(--serious)"]]);
        }
        h += '<div class="sec">Kapazität der Site (SLE)</div>' + capBlock(d.cap, r);
        if (d.rrm) h += '<div class="sec">RRM-Ereignisse im Zeitraum <span style="font-weight:500;text-transform:none;letter-spacing:0">· antippen = Access Point</span></div>' + rrmList(rin, true);
        h += '<div style="padding-top:10px"><button class="chip" onclick="go({view:\'timeline\',title:\'Ereignis-Zeitleiste\',ui:{k:\'rdc\'}})">🕘 Mit Geräte- und Client-Ereignissen vergleichen ›</button></div>';
        h += "</div>"; }
      h += "<!--T:radios-->";
      // Funkmodule
      const sorted = rr.slice().sort((a, b) => (a.off - b.off) || ((b.util.all || 0) - (a.util.all || 0)));
      h += '<div class="card"><h2>Funkmodule <span class="sub">antippen = Access Point</span></h2>' + radioTable(sorted, true) + "</div>";
      h += "<!--T:fo-->";
      // Fremde WLANs
      h += '<div class="card"><h2>Fremde WLANs <span class="sub">' + (d.rogueErr ? "nicht verfügbar" : fo.length + " · " + spanTxt() + " · stärkste zuerst") + "</span></h2>" + (d.rogueErr ? '<div class="empty">Nicht verfügbar.</div>' : fo.length ? fo.slice(0, u.limit || 30).map((x) => '<div class="item tap' + (u.fsel === x.bssid ? " on" : "") + '" onclick="setUi(\'fsel\',\'' + (u.fsel === x.bssid ? "" : esc(x.bssid)) + '\')"><span class="dot ' + rssiCls(x.rssi) + '"></span><div class="tx"><div class="tt">' + esc(x.ssid) + '</div><div class="dd num">' + esc(x.bssid) + " · " + esc(venTxt(x)) + " · " + (x.band ? bandTxt(x.band) + " · " : "") + "Kanal " + esc(x.ch) + " · gehört von " + esc(x.ap) + (x.aps > 1 ? " (+" + (x.aps - 1) + ")" : "") + '</div></div><div class="tm num">' + (x.rssi != null ? x.rssi + " dBm" : "") + "</div></div>" + (u.fsel === x.bssid ? txDetail("f" + d.foreign.indexOf(x), d.radios, d.foreign) : "")).join("") + (fo.length > (u.limit || 30) ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + ((u.limit || 30) + 50) + ')">Weitere anzeigen</button></div>' : "") : '<div class="empty">Keine fremden WLANs (24 h).</div>') + "</div>";
      return chipsH + tabbed(h, v, [["ov", "Übersicht"], ["spec", "Spektrum"], ["hist", "Zeitverlauf"], ["radios", "Funkmodule"], ["fo", "Fremde WLANs" + (d.rogueErr ? "" : " (" + fo.length + ")")]]);
    },
    apps(d, v) {
      const u = v.ui, lim = u.limit || 30;
      v.sub = d.apps.length + " Applikationen erkannt · " + (d.z ? "Ausschnitt" : d.span === "7d" ? "7 Tage" : "24 h"); $("dSub").textContent = v.sub;
      if (!d.apps.length) return rangeBar(lastHourPresets()) + '<div class="card"><div class="empty">Mist meldet für diese Site keine Applikationen. Die Applikationserkennung braucht passende Lizenzen bzw. Geräte, die Apps erkennen.</div></div>';
      const known = (x) => !/^(unknown|unbekannt|nicht erkannt|ohne kategorie)$/i.test(String(x.name || ""));
      const topA = d.apps.find(known) || d.apps[0], topC = d.cats && (d.cats.find(known) || d.cats[0]);
      let h = '<div class="facts">' + fact("Applikationen", nf(d.apps.length)) + fact("Kategorien", d.cats ? nf(d.cats.length) : "–") + fact("Top-Applikation", esc(topA.name), appGo(topA)) + fact("Top-Kategorie", topC ? esc(topC.name) : "–") + "</div>";
      h += appHist(d, (k) => appInfo0(d.apps, k));
      h += '<div class="cols cols21"><div class="card"><h2>Top-Applikationen <span class="sub">antippen = Details</span></h2>' + cntRows(d.apps, appLab, appGo, "var(--acc)", lim)
        + (d.apps.length > lim ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + (lim + 50) + ')">Weitere anzeigen</button></div>' : "") + APPNOTE + "</div>";
      h += '<div class="card"><h2>Kategorien</h2>' + (d.cats ? cntRows(d.cats, (x) => esc(x.name), null, "var(--u3)", 15) : '<div class="empty">Nicht verfügbar.</div>') + "</div></div>";
      h += '<div class="cols"><div class="card"><h2>Nach SSID</h2>' + (d.ssids ? cntRows(d.ssids, (x) => esc(x.ssid), (x) => ({ view: "clients", title: "SSID " + x.ssid, ui: { ssid: x.ssid } }), "var(--u2)") : '<div class="empty">Nicht verfügbar.</div>') + "</div>";
      h += '<div class="card"><h2>Nach Access Point</h2>' + (d.aps ? cntRows(d.aps, (x) => esc(x.name), (x) => (x.id ? { view: "device", id: x.id, title: x.name } : null), "var(--b24)") : '<div class="empty">Nicht verfügbar.</div>') + "</div></div>";
      return h;
    },
    app(d, v) {
      v.sub = d.group || "Applikation"; $("dSub").textContent = v.sub;
      const cl = d.clients || [];
      let h = '<div class="facts">' + fact("Applikation", esc(d.name)) + fact("Gruppe", esc(d.group || "–")) + fact("Anzahl", d.total != null ? nf(d.total) : "–") + fact("Clients", d.clients ? nf(cl.length) : "–") + fact("Access Points", d.aps ? nf(d.aps.length) : "–") + "</div>";
      h += appHist(d, () => d.name);
      h += '<div class="cols cols21"><div class="card"><h2>Clients <span class="sub">antippen = Client</span></h2>' + (d.clients ? cntRows(cl, (x) => esc(x.cname) + (x.os ? "<i>" + esc(x.os) + "</i>" : ""), (x) => ({ view: "client", id: x.mac, title: x.cname }), "var(--acc)", 50) : '<div class="empty">Nicht verfügbar.</div>') + APPNOTE + "</div>";
      h += '<div><div class="card" style="margin-bottom:12px"><h2>Nach Access Point</h2>' + (d.aps ? cntRows(d.aps, (x) => esc(x.name), (x) => (x.id ? { view: "device", id: x.id, title: x.name } : null), "var(--b24)") : '<div class="empty">Nicht verfügbar.</div>') + "</div>";
      h += '<div class="card"><h2>Nach SSID</h2>' + (d.ssids ? cntRows(d.ssids, (x) => esc(x.ssid), null, "var(--u2)") : '<div class="empty">Nicht verfügbar.</div>') + "</div></div></div>";
      return h;
    },
    minis(d, v) {
      const u = v.ui, span = u.span || "1d", cut = Date.now() - (span === "7d" ? 7 : 1) * 864e5;
      const inSpan = d.list.filter((m) => m.t >= cut);
      const l = inSpan.filter((m) => (u.f !== "fail" || m.failed) && (!u.type || m.type === u.type) && (!u.vlan || m.vlan === u.vlan));
      v.sub = inSpan.length + " Tests · " + (span === "7d" ? "7 Tage" : "24 h"); $("dSub").textContent = v.sub;
      const types = [...new Set(inSpan.map((m) => m.type))], vlans = [...new Set(inSpan.map((m) => m.vlan))].sort((a, b) => (+a || 0) - (+b || 0));
      let h = '<div class="chips">' + chip("24 h", span === "1d", "setUi('span','1d')") + chip("7 Tage", span === "7d", "setUi('span','7d')") + '<span style="width:12px"></span>' + chip("Alle", u.f !== "fail", "setUi('f','')") + chip("Fehlgeschlagen (" + inSpan.filter((m) => m.failed).length + ")", u.f === "fail", "setUi('f','fail')")
        + (u.type ? chip(esc((inSpan.find((m) => m.type === u.type) || { label: u.type }).label) + '<span class="x">✕</span>', true, "setUi('type','')") : "") + (u.vlan ? chip("VLAN " + esc(u.vlan) + '<span class="x">✕</span>', true, "setUi('vlan','')") : "")
        + '<button class="btn pri" style="margin-left:auto" onclick="miniTest(\'site\')">▶ Test jetzt ausführen</button></div>' + kCard(d.kn);
      if (!d.list.length) h += '<div class="card"><div class="empty">Keine Marvis-Minis-Ergebnisse in den letzten 7 Tagen. Marvis Minis brauchen eine Marvis-Lizenz und müssen in den Site-Einstellungen aktiv sein.</div></div>';
      // Kacheln je Testart
      h += '<div class="facts" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">' + types.map((t) => {
        const x = inSpan.filter((m) => m.type === t), f = x.filter((m) => m.failed).length, lat = x.filter((m) => m.latency != null), last = x.reduce((a, m) => (m.t > a.t ? m : a), x[0]);
        return '<div class="fact tap" onclick="setUi(\'type\',\'' + (u.type === t ? "" : esc(t)) + '\')" style="' + (u.type === t ? "outline:2px solid var(--acc)" : "") + '"><div class="l">' + esc(x[0].label) + '</div><div class="v"><span class="dot ' + (f ? "c" : "g") + '"></span> ' + (x.length - f) + " / " + x.length + ' ok</div><div class="l" style="font-weight:500;margin-top:2px">' + (lat.length ? "Ø " + nf(Math.round(lat.reduce((a, m) => a + m.latency, 0) / lat.length)) + " ms · " : "") + "zuletzt " + ago(last.t) + "</div></div>";
      }).join("") + "</div>";
      // Matrix VLAN × Testart (jeweils letztes Ergebnis)
      if (types.length && vlans.some(Boolean)) {
        h += '<div class="card"><h2>Letztes Ergebnis je VLAN <span class="sub">antippen = filtern</span></h2><div style="overflow-x:auto"><table class="mx"><thead><tr><th></th>' + types.map((t) => "<th>" + esc(MT(t, inSpan)) + "</th>").join("") + "</tr></thead><tbody>" + vlans.map((vl) => '<tr><td class="c0"><b>' + (vl ? "VLAN " + esc(vl) : "ohne VLAN") + "</b></td>" + types.map((t) => {
          const x = inSpan.filter((m) => m.type === t && m.vlan === vl);
          if (!x.length) return '<td><span class="cell none">–</span></td>';
          const last = x[0], fails = x.filter((m) => m.failed).length;
          return '<td><span class="cell tap ' + (last.failed ? "bad" : "ok") + '" onclick="stack[stack.length-1].ui.type=\'' + esc(t) + '\';setUi(\'vlan\',\'' + esc(vl) + '\')">' + (last.failed ? "✕" : "✓") + (fails ? " " + fails + "/" + x.length : "") + "</span></td>";
        }).join("") + "</tr>").join("") + "</tbody></table></div></div>";
      }
      h += '<div class="cols cols21"><div class="card"><h2>Testläufe <span class="sub">' + l.length + " · antippen für Details</span></h2>" + miniList(l.slice(0, u.limit || 200), "mi", true) + (l.length > (u.limit || 200) ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + ((u.limit || 200) + 300) + ')">Weitere anzeigen</button></div>' : "") + "</div>";
      const c = d.cfg;
      h += '<div class="card"><h2>Konfiguration der Site</h2>' + (c ? kv([["Marvis Minis", c.on ? '<span class="dot g"></span> aktiv' : '<span class="dot n"></span> deaktiviert'], ["Intensität", esc(c.aggr)], ["WAN-Speedtest", esc(c.wan)]]) + (c.nets.length ? '<div class="sec">Getestete Netze</div>' + c.nets.map((x) => '<div class="item"><div class="tx"><div class="tt">' + esc(x.what || "–") + (x.off ? ' <span class="badge">aus</span>' : "") + '</div><div class="dd">' + esc(x.probes || "Standard-Tests") + "</div></div></div>").join("") : "") : '<div class="empty">Site-Einstellungen nicht lesbar.</div>') + "</div></div>";
      return h;
    },
    clients(d, v) {
      const u = v.ui, q = (u.q || "").toLowerCase();
      const conMacs = d.list.map((c) => c.mac), offN = d.fails ? new Set(d.fails.map((e) => e.mac).filter((m) => m && !conMacs.includes(m))).size : null;
      const tabsH = '<div class="chips">' + chip("Verbunden (" + d.list.length + ")", u.tab !== "off", "setUi('tab','')") + chip("Nicht verbunden" + (offN != null ? " (" + offN + ")" : ""), u.tab === "off", "setUi('tab','off')") + "</div>";
      if (u.tab === "off") { v.sub = (offN || 0) + " nicht verbunden · 24 h"; $("dSub").textContent = v.sub; return tabsH + (d.fails ? failClients(d.fails, conMacs, u) : '<div class="card"><div class="empty">Client-Events nicht verfügbar.</div></div>'); }
      let l = d.list.filter((c) => (!u.ssid || c.ssid === u.ssid) && (!u.band || c.band === u.band) && (!u.ap || c.apMac === u.ap) && (!u.os || osFam(c) === u.os) && (!u.sig || rssiCls(c.rssi) === { good: "g", fair: "w", poor: "c" }[u.sig])
        && (!q || [c.name, fmac(c.mac), c.ip, c.mfr, c.os, c.family, c.model, c.user, c.ssid, c.ap].join(" ").toLowerCase().includes(q)));
      const opts = (key, label, vals, cur) => '<select class="sel' + (cur ? " on" : "") + '" onchange="setUi(\'' + key + '\',this.value)"><option value="">' + esc(label) + "</option>" + vals.map(([val, t]) => '<option value="' + esc(val) + '"' + (val === cur ? " selected" : "") + ">" + esc(t) + "</option>").join("") + "</select>";
      const uniq = (f) => [...new Set(d.list.map(f).filter(Boolean))].sort((x, y) => String(x).localeCompare(String(y)));
      const apL = [...new Map(d.list.filter((c) => c.apMac).map((c) => [c.apMac, c.ap])).entries()].sort((x, y) => x[1].localeCompare(y[1]));
      const selH = '<div class="chips">' + opts("ssid", "Alle SSIDs", uniq((c) => c.ssid).map((x) => [x, x]), u.ssid || "") + opts("ap", "Alle Access Points", apL, u.ap || "")
        + opts("os", "Alle Betriebssysteme", uniq(osFam).map((x) => [x, x]), u.os || "") + opts("sig", "Jedes Signal", [["good", "Signal gut"], ["fair", "Signal mittel"], ["poor", "Signal schwach"]], u.sig || "")
        + (u.ssid || u.ap || u.os || u.sig || u.band || u.q ? chip("Filter zurücksetzen", false, "Object.assign(stack[stack.length-1].ui,{ssid:'',ap:'',os:'',sig:'',band:'',q:''});renderTopPub()") : "") + "</div>";
      const sorts = { name: (a, b) => a.name.localeCompare(b.name), rssi: (a, b) => (a.rssi || -200) - (b.rssi || -200), ap: (a, b) => a.ap.localeCompare(b.ap) || a.name.localeCompare(b.name), up: (a, b) => b.up - a.up };
      l.sort(sorts[u.sort || "name"]);
      v.sub = l.length + " von " + d.list.length + " Clients";
      $("dSub").textContent = v.sub;
      const f = [];
      if (u.band) f.push(chip(bandTxt(u.band) + '<span class="x">✕</span>', true, "setUi('band','')"));
      v.after = () => { const i = $("cliQ"); if (i && document.activeElement !== i && u._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } };
      return tabsH + '<div class="chips"><input class="search" id="cliQ" placeholder="Suchen: Name, MAC, IP, Hersteller …" value="' + esc(u.q || "") + '" oninput="stack[stack.length-1].ui.q=this.value;stack[stack.length-1].ui._focus=1;clearTimeout(window._qt);window._qt=setTimeout(()=>renderTopPub(),250)">'
        + ["24", "5", "6"].map((b) => chip(bandTxt(b), u.band === b, "setUi('band','" + (u.band === b ? "" : b) + "')")).join("") + f.join("")
        + '<span style="margin-left:auto;color:var(--t2);font-size:13px">Sortieren:</span>' + [["name", "Name"], ["rssi", "Signal"], ["ap", "AP"], ["up", "Dauer"]].map((s) => chip(s[1], (u.sort || "name") === s[0], "setUi('sort','" + s[0] + "')")).join("") + "</div>" + selH
        + (phone() ? "" : '<div class="card" style="padding-top:8px">' + (l.length ? "<div class='tw'><table><thead><tr><th>Name</th><th>Hersteller / OS</th><th>IP</th><th>SSID</th><th>Band</th><th>Access Point</th><th class='r'>RSSI</th><th class='r'>Verbunden</th></tr></thead><tbody>"
        + l.map((c) => '<tr class="tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><td class="nm">' + esc(c.name) + (c.guest ? ' <span class="badge">Gast</span>' : "") + '</td><td class="nm" style="max-width:200px">' + esc([c.mfr, c.os].filter(Boolean).join(" · ") || "–") + '</td><td class="num">' + esc(c.ip || "–") + '</td><td class="nm" style="max-width:160px">' + esc(c.ssid) + '</td><td><span class="sq" style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + (BAND[c.band] ? BAND[c.band][1] : "var(--t3)") + '"></span> ' + esc(bandTxt(c.band)) + '</td><td class="nm" style="max-width:180px">' + esc(c.ap) + '</td><td class="r num"><span class="dot ' + rssiCls(c.rssi) + '"></span> ' + (c.rssi != null ? c.rssi + " dBm" : "–") + '</td><td class="r">' + dur(c.up) + "</td></tr>").join("") + "</tbody></table></div>" : '<div class="empty">Keine Clients für diese Auswahl.</div>') + "</div>")
        + (phone() ? '<div class="card">' + (l.length ? l.map((c) => '<div class="item tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><span class="dot ' + rssiCls(c.rssi) + '"></span><div class="tx"><div class="tt">' + esc(c.name) + (c.guest ? ' <span class="badge">Gast</span>' : "") + '</div><div class="dd">' + esc([c.mfr || c.os, c.ssid, bandTxt(c.band)].filter(Boolean).join(" · ")) + '</div><div class="dd">' + esc(c.ap) + '</div></div><div class="tm num">' + (c.rssi != null ? c.rssi + " dBm" : "–") + "<br>" + dur(c.up) + "</div></div>").join("") : '<div class="empty">Keine Clients für diese Auswahl.</div>') + "</div>" : "");
    },
    client(d, v) {
      const c = d.c, x = d.extra || {};
      v.sub = d.connected ? "verbunden" + (c.ssid ? " mit " + c.ssid : "") : "derzeit nicht verbunden"; $("dSub").textContent = v.sub;
      // Status mit den Ereignissen abgleichen: Mist-Statistik (fast live) und Ereignisse (oft Minuten verzögert)
      const evs = d.events || [], disc = evs.find((e) => /DISASSOC|DEASSOC|DEAUTH|DISCONNECT/i.test(e.type));
      const assocT = x.assoc || (d.connected && c.up ? (x.now || Date.now()) - c.up * 1000 : 0);
      const seenAgo = x.lastSeen ? Math.max(0, (x.now || Date.now()) - x.lastSeen) : 0;
      const hm = (t) => new Date(t).toLocaleTimeString(LOC, { hour: "2-digit", minute: "2-digit" });
      let stDot = d.connected ? "g" : "n", stTx = d.connected ? "Verbunden" : "Nicht verbunden", stSub = "";
      if (d.connected && disc && assocT && disc.t > assocT + 30000) { stDot = "w"; stTx = "Getrennt?"; stSub = "Trennung um " + hm(disc.t) + ", Mist-Statistik meldet noch verbunden"; }
      else if (d.connected && seenAgo > 180000) { stDot = "w"; stSub = "zuletzt gesehen " + ago(x.lastSeen); }
      else if (d.connected && disc && assocT && disc.t > assocT - 3600000) stSub = "neu verbunden um " + hm(assocT) + " nach Trennung um " + hm(disc.t);
      else if (!d.connected && disc) stSub = "getrennt um " + hm(disc.t);
      const discWhy = disc ? (disc.rc != null && RC80211[disc.rc] ? RC80211[disc.rc] + " (" + disc.rc + ")" : disc.label) : "";
      const upMs = assocT ? (x.now || Date.now()) - assocT : c.up * 1000;
      let h = '<div class="facts">'
        + fact("Status", '<span class="dot ' + stDot + '"></span> ' + esc(stTx) + (stSub ? '<div class="fsub">' + esc(stSub) + "</div>" : ""))
        + fact("Gerät", esc([c.mfr, c.family, c.model].filter(Boolean).join(" ") || "–"))
        + fact("Betriebssystem", esc(c.os || "–"))
        + fact("MAC", '<span class="num">' + esc(fmac(c.mac)) + "</span>")
        + fact("IP-Adresse", esc(c.ip || "–"))
        + fact("Benutzer", esc(c.user || "–"))
        + fact("SSID / VLAN", esc((c.ssid || "–") + (c.vlan ? " · VLAN " + c.vlan : "")))
        + fact("Access Point", esc(c.ap || "–"), c.apId ? { view: "device", id: c.apId, title: c.ap } : null)
        + fact("Band / Kanal", esc(c.band ? bandTxt(c.band) + (c.ch ? " · Kanal " + c.ch : "") + (c.proto ? " · 11" + c.proto : "") : "–"))
        + fact("Signal (RSSI / SNR)", c.rssi != null ? '<span class="dot ' + rssiCls(c.rssi) + '"></span> ' + c.rssi + " dBm" + (c.snr != null ? " / " + c.snr + " dB" : "") : "–")
        + fact("Datenrate TX / RX", x.txRate != null ? Math.round(x.txRate) + " / " + Math.round(x.rxRate || 0) + " Mbit/s" : "–")
        + fact("Verbunden seit", d.connected && (assocT || c.up) ? (assocT ? hm(assocT) + " · " : "") + (upMs < 60000 ? "< 1 min" : dur(upMs / 1000)) : "–")
        + (disc ? fact("Letzte Trennung", hm(disc.t) + " · " + esc(discWhy)) : "")
        + fact("Daten ↑ / ↓", x.tx != null ? bytes(x.tx) + " / " + bytes(x.rx) : "–")
        + fact("Sicherheit", esc(c.key || "–"))
        + "</div>";
      h += '<div class="cols"><div class="card"><h2>Onboarding & Erfahrung <span class="sub">SLE dieses Clients · ' + (d.span === "7d" ? "7 Tage" : "24 h") + "</span></h2>" + sleCards(d.sle) + "</div>";
      // Onboarding-Zusammenfassung aus Events
      const ev = d.events || [];
      const bad = ev.filter((e) => e.tone === "bad"), good = ev.filter((e) => e.tone === "good");
      const lastOk = good[0], lastBad = bad[0];
      h += '<div class="card"><h2>Verbindungsverlauf <span class="sub">' + (d.span === "7d" ? "7 Tage" : "24 h") + "</span></h2>" + (d.events == null ? '<div class="empty">Events nicht verfügbar: ' + esc(d.evErr || "") + "</div>" :
        '<div class="facts" style="grid-template-columns:repeat(3,1fr)">' + fact("Events", nf(ev.length)) + fact("Fehler", bad.length ? '<span style="color:var(--badT)">' + bad.length + "</span>" : "0") + fact("Roamings", nf(ev.filter((e) => /ROAM/i.test(e.type)).length)) + "</div>"
        + kv([["Letzter Erfolg", lastOk ? esc(lastOk.label) + " · " + ago(lastOk.t) : ""], ["Letzter Fehler", lastBad ? '<span style="color:var(--badT)">' + esc(lastBad.label) + "</span> · " + ago(lastBad.t) : "keiner"], ["APs genutzt", esc([...new Set(ev.map((e) => e.ap).filter(Boolean))].join(", "))]]).replace('class="kv"', 'class="kv" style="margin-top:10px"'))
        + "</div></div>";
      const u = v.ui;
      const evl = (d.events || []).filter((e) => !u.bad || e.tone === "bad");
      const lagNote = d.connected && assocT && evs.length && assocT > evs[0].t + 60000 ? '<div class="note">Die Anmeldung um ' + hm(assocT) + " fehlt noch im Protokoll. Mist liefert Ereignisse oft einige Minuten verzögert, der Status oben kommt direkt vom Access Point.</div>" : "";
      if (u.tab === "log") u.tab = "hist";   // früherer Reiter „Protokoll“
      // Verbindungspfad: Client → Funk → Access Point → Switches → Weg ins Internet
      if (d.connected && d.path && d.path.list.length) {
        const P = d.path.list, row = (ico, name, sub, on) => '<div class="cpr"><div class="ti">' + tIco(ico) + '</div><div class="tx"><div class="tt">' + (on != null ? '<span class="dot ' + (on === false ? "c" : on ? "g" : "n") + '"></span> ' : "") + name + '</div><div class="dd">' + sub.filter(Boolean).map(esc).join(" · ") + "</div></div></div>", hop = (t) => '<div class="cph">' + (t || "&nbsp;") + "</div>";
        let r = row("client", esc(c.name), [c.ssid, c.band ? bandTxt(c.band) : "", c.ch ? "Kanal " + c.ch : "", c.rssi != null ? c.rssi + " dBm" : ""]) + hop(esc(["WLAN", c.proto ? "802.11" + c.proto : ""].filter(Boolean).join(" · ")));
        P.forEach((x, i) => { r += row(x.type, x.id ? '<span class="link"' + G({ view: "device", id: x.id, title: x.name }) + ">" + esc(x.name) + " ›</span>" : esc(x.name), [x.type === "um" ? "nicht verwaltet" : x.on === false ? "offline" : typeT[x.type] || ""], x.type === "um" ? null : x.on);
          if (i < P.length - 1) r += hop(esc([x.me, x.ot ? "→ " + x.ot : ""].filter(Boolean).join(" ")) + (x.speed ? ' <span class="muted">· ' + spdTx(x.speed) + "</span>" : "")); });
        r += d.path.end ? hop(d.path.port ? "WAN " + esc(d.path.port) : "") + row("net", "Internet", []) : hop("") + row("um", "?", ["Weg ins Internet nicht erkannt"]);
        h += '<div class="card"><h2>Verbindungspfad <span class="sub">aus LLDP</span><button class="chip tlb"' + G({ view: "topology", title: "Topologie", ui: { sel: P[0].id } }) + '>Topologie ›</button></h2><div class="cp">' + r + "</div></div>";
      }
      // Protokoll direkt in der Übersicht: die neuesten Ereignisse, alles mit Filter im Verlauf
      if (d.events) {
        const OVN = 15, all = d.events;
        h += '<div class="card"><h2>Verbindungsprotokoll <span class="sub">neueste ' + Math.min(OVN, all.length) + " von " + all.length + " · antippen für Details</span></h2>" + lagNote
          + (all.length ? eventList(all.slice(0, OVN), "client", {}, "co") : '<div class="empty">Keine Ereignisse in den letzten 24 Stunden.</div>')
          + (all.length > OVN || all.some((e) => e.tone === "bad") ? '<div style="padding-top:10px"><button class="chip" onclick="setTab(\'hist\');setTimeout(()=>{const e=document.getElementById(\'cliLog\');if(e)e.scrollIntoView({behavior:\'smooth\'})},60)">Alle ' + all.length + " Ereignisse mit Filter im Verlauf ›</button></div>" : "") + "</div>";
      }
      h += "<!--T:hist-->";
      // Verlauf dieses Clients (24 h, per Ziehen zoombar)
      { const { T0, T1, t0, t1, z } = range(), ev = (d.events || []).filter((e) => e.t >= T0);
        const rs = ev.filter((e) => e.rssi != null).map((e) => [e.t, e.rssi]); if (d.connected && c.rssi != null) rs.push([t1, c.rssi]);
        const tl = clientTimeline(ev, t0, t1, d.connected ? c.ap : "");
        const cov = (d.sle || []).find((m) => m.key === "coverage");
        h += '<div class="card"><h2>Verlauf <span class="sub">' + (z ? "Ausschnitt" : spanTxt()) + " · Fadenkreuz zeigt Werte</span></h2>" + rangeBar(lastHourPresets());
        h += '<div class="sec" style="margin-top:0">Datenrate</div>' + (d.rate ? tsChart({ h: 150, t0, t1, zoom: 1, fmt: fmtMb, series: [{ name: "Datenrate", col: "var(--u2)", pts: d.rate, area: true }] }) : '<div class="empty">' + (/\b404\b/.test(d.rateErr || "") ? "Mist liefert für diesen Client keinen Datenraten-Verlauf (404)." : "Nicht verfügbar" + (d.rateErr ? " (Mist: " + esc(d.rateErr) + ")" : "") + ".") + "</div>");
        const rH = d.rssiHist, rsx = rH || rs, lowTr = d.rate && !d.rate.some((q) => q[1] >= 0.01);
        if (lowTr) h += '<div class="muted" style="font-size:12.5px;margin-top:4px">' + (d.rate.some((q) => q[1] > 0) ? "Sehr wenig Datenverkehr (unter 10 kbit/s)." : "Kein Datenverkehr im Zeitraum.") + "</div>";
        if (rsx.length >= 2) h += '<div class="sec">' + (rH ? "Signal (RSSI)" : "Signal (RSSI aus Ereignissen)") + "</div>" + tsChart({ h: 140, t0, t1, zoom: 1, yMin: -90, yMax: -30, fmt: (x) => Math.round(x) + " dBm", refs: [{ v: -67, col: "var(--good)" }, { v: -75, col: "var(--warn)" }], series: [{ name: "RSSI", col: "var(--b24)", pts: rsx, dots: !rH }] });
        else h += '<div class="sec">Signal (RSSI)</div><div class="empty" style="padding:6px 0">' + (d.connected && c.rssi != null ? "Aktuell " + c.rssi + " dBm. " : "") + "Mist liefert für diesen Client keinen Signalverlauf, und die Verbindungsereignisse enthalten keine Signalwerte. Bei stabil verbundenen Geräten entstehen kaum Ereignisse.</div>";
        if (!(rsx.length >= 2) && cov && cov.series && cov.series.length > 1) { h += '<div class="sec">Abdeckung (SLE, stündlich)</div>' + tsChart({ h: 130, t0, t1, zoom: 1, yMin: 0, yMax: 1, fmt: (x) => Math.round(x * 100) + " %", series: [{ name: "Abdeckung", col: "var(--b24)", pts: slePts(cov, cov.series) }] }); }
        h += '<div class="sec">Verbindungen und Access Points</div>' + (ev.length ? tsChart({ h: 74, t0, t1, zoom: 1, tl: true, segs: tl.segs, marks: tl.marks }) + legendOf(tl.legend.concat([["Erfolg", "var(--good)"], ["Roaming", "var(--acc)"], ["Fehler", "var(--crit)"]])) : '<div class="empty">Keine Ereignisse im Zeitraum.</div>');
        if (z) {   // Ereignisse im gewählten Zeitraum
          const inZ = ev.filter((e) => e.t >= t0 && e.t <= t1), bad = inZ.filter((e) => e.tone === "bad");
          h += '<div class="sec">Ereignisse im Zeitraum <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + inZ.length + " · davon " + bad.length + " Fehler</span></div>"
            + '<div class="chips" style="margin-bottom:6px">' + chip("Alle", !v.ui.zbad, "setUi('zbad',0)") + chip("Nur Fehler", !!v.ui.zbad, "setUi('zbad',1)") + "</div>"
            + eventList((v.ui.zbad ? bad : inZ).slice().sort((a, b) => b.t - a.t), "client", {}, "zv");
        }
        h += "</div>"; }
      h += '<div class="card" id="cliLog"><h2>Verbindungsprotokoll <span class="sub">Antippen für Details</span></h2><div class="chips" style="margin-bottom:6px">' + chip("Alle (" + (d.events || []).length + ")", !u.bad, "setUi('bad',0)") + chip("Nur Fehler (" + (d.events || []).filter((e) => e.tone === "bad").length + ")", !!u.bad, "setUi('bad',1)") + "</div>" + lagNote + (d.events == null ? '<div class="empty">Events nicht verfügbar.</div>' : eventList(evl, "client", u, "ce")) + "</div>";
      h += "<!--T:apps-->";
      if (d.apps) h += '<div class="card"><h2>Genutzte Applikationen <span class="sub">antippen = Details</span></h2>' + (d.apps.length ? cntRows(d.apps, appLab, appGo, "var(--acc)", 10) : '<div class="empty">Keine Applikationen erkannt.</div>') + "</div>";
      return tabbed(h, v, [["ov", "Übersicht"], ["hist", "Verlauf"], ["apps", "Applikationen"]]);
    },
    switches(d, v) {
      const u = v.ui, L = d.list, on = L.filter((x) => x.on);
      const pmax = on.reduce((s, x) => s + ((x.poe && x.poe.max) || 0), 0), pdraw = on.reduce((s, x) => s + ((x.poe && x.poe.draw) || 0), 0);
      const pcol = (p) => (p >= 90 ? "var(--crit)" : p >= 75 ? "var(--warn)" : "var(--good)"), pdot = (p) => (p >= 90 ? "c" : p >= 75 ? "w" : "g");
      const W = (x) => (Math.round(x * 10) / 10).toLocaleString(LOC) + " W";
      const pg = (p) => G({ view: "port", id: p.swId + "|" + p.id, title: "Port " + p.id });
      const errN = (p) => p.rxErr + p.txErr;
      const bad = d.ports.filter((p) => errN(p) > 0 || p.flaps > 0 || (p.up && p.duplex === false));
      const score = (p) => errN(p) + p.flaps * 1000 + (p.up && p.duplex === false ? 500 : 0);
      const totErr = d.ports.filter((p) => errN(p) > 0).length, totFlap = d.ports.reduce((s, p) => s + p.flaps, 0);
      v.sub = on.length + " von " + L.length + " online" + (pmax ? " · PoE " + Math.round((pdraw / pmax) * 100) + " % belegt" : ""); $("dSub").textContent = v.sub;
      if (!L.length) return '<div class="card"><div class="empty">An dieser Site gibt es keine Switches.</div></div>';
      const swChips = (key) => (L.length > 1 ? '<div class="chips">' + chip("Alle Switches", !u.sw, "setUi('sw','')") + L.map((x) => chip(esc(x.name), u.sw === x.id, "setUi('sw','" + (u.sw === x.id ? "" : x.id) + "')")).join("") + "</div>" : "");
      const badTxt = (p) => [errN(p) ? nf(errN(p)) + " Fehler" : "", p.flaps ? p.flaps + "× Link-Abbruch (24 h)" : "", p.up && p.duplex === false ? "Halbduplex" : ""].filter(Boolean).join(" · ");
      // Übersicht
      let h = '<div class="facts">' + fact("Switches", '<span class="dot ' + (on.length === L.length ? "g" : on.length ? "w" : "c") + '"></span> ' + on.length + " / " + L.length)
        + fact("PoE gesamt", pmax ? '<span class="dot ' + pdot((pdraw / pmax) * 100) + '"></span> ' + W(pdraw) + '<div class="fsub">von ' + W(pmax) + " · " + Math.round((pdraw / pmax) * 100) + " %</div>" : pdraw ? W(pdraw) : "–")
        + fact("Ports aktiv", d.portErr ? "–" : nf(d.ports.filter((p) => p.up).length) + " / " + nf(d.ports.length))
        + fact("Ports mit Fehlern", d.portErr ? "–" : '<span class="dot ' + (totErr ? "w" : "g") + '"></span> ' + nf(totErr))
        + fact("Link-Abbrüche · 24 h", d.flapErr ? "–" : '<span class="dot ' + (totFlap ? "w" : "g") + '"></span> ' + nf(totFlap)) + "</div>";
      h = h.replace('<div class="fact"><div class="l">PoE gesamt', '<div class="fact tap" onclick="setTab(\'poe\')"><div class="l">PoE gesamt');
      h += '<div class="cols"><div class="card"><h2>PoE-Budget je Switch <span class="sub">antippen = Ports</span></h2>' + (L.some((x) => x.poe) ? L.filter((x) => x.poe).map((x) => {
        const pc = x.poe.max ? (x.poe.draw / x.poe.max) * 100 : 0;
        return '<div class="lrow tap"' + G({ view: "device", id: x.id, title: x.name, ui: { tab: "ports" } }) + '><div class="nm"><b><span class="dot ' + (!x.on ? "c" : x.poe.max ? pdot(pc) : "n") + '"></span> ' + esc(x.name) + "</b><small>" + esc(x.model) + " · " + x.poePorts + " PoE-Ports" + (x.poe.max ? " · " + Math.round(pc) + " % belegt" : "") + (x.on ? "" : " · offline") + "</small></div>"
          + (x.poe.max ? bar(pc, pcol(pc)) : '<div class="muted" style="font-size:12px">Budget unbekannt</div>') + '<div class="p num">' + W(x.poe.draw) + (x.poe.max ? '<small style="display:block;color:var(--t2);font-weight:500">von ' + W(x.poe.max) + "</small>" : "") + "</div></div>";
      }).join("") : '<div class="empty">Kein Switch meldet PoE.</div>') + "</div>";
      const top = bad.slice().sort((a, b) => score(b) - score(a)).slice(0, 6);
      h += '<div class="card"><h2>Auffällige Ports <span class="sub">antippen = Verlauf</span></h2>' + (d.portErr ? '<div class="empty">Ports nicht verfügbar.</div>' : top.length ? top.map((p) => '<div class="item tap"' + pg(p) + '><span class="dot ' + (p.flaps || errN(p) >= 1000 ? "c" : "w") + '"></span><div class="tx"><div class="tt">' + esc(p.sw) + " · " + esc(p.id) + '</div><div class="dd">' + esc(badTxt(p) + (p.nb ? " · " + p.nb : "")) + '</div></div>' + kI(p.kn) + '<span class="chev"></span></div>').join("")
        + (bad.length > top.length ? '<div class="item tap" onclick="setTab(\'err\')"><div class="tx"><div class="tt link">Alle ' + bad.length + " auffälligen Ports ›</div></div></div>" : "") : '<div class="empty">Keine Port-Fehler und keine Link-Abbrüche.</div>') + "</div></div>";
      h += '<div class="card"><h2>Switches <span class="sub">antippen = Details</span></h2>' + L.map((x) => '<div class="item tap' + (x.on ? "" : " dim") + '"' + G({ view: "device", id: x.id, title: x.name }) + '><span class="dot ' + (x.on ? (x.errPorts || x.flaps ? "w" : "g") : "c") + '"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + esc([x.model, x.ip, x.ver, x.on ? x.portsUp + " / " + x.ports + " Ports aktiv" : "offline · zuletzt " + ago(x.seen), x.errPorts ? x.errPorts + " mit Fehlern" : "", x.hd ? x.hd + "× Halbduplex" : ""].filter(Boolean).join(" · ")) + '</div></div>' + kI(x.kn) + '<span class="chev"></span></div>').join("") + "</div>";
      // PoE
      const pp = d.ports.filter((p) => p.poe != null && (!u.sw || p.swId === u.sw)).sort((a, b) => b.poe - a.poe), pm = Math.max(1, ...pp.map((p) => p.poe));
      h += "<!--T:poe-->" + swChips() + '<div class="card"><h2>PoE-Verbraucher <span class="sub">' + pp.length + " Ports · " + W(pp.reduce((s, p) => s + p.poe, 0)) + "</span></h2>"
        + (!pp.length ? '<div class="empty">Keine PoE-Ports aktiv.</div>' : pp.map((p) => '<div class="lrow tap"' + pg(p) + '><div class="nm"><b>' + esc(p.nb || p.id) + "</b><small>" + esc((L.length > 1 ? p.sw + " · " : "") + p.id + (p.usage ? " · " + p.usage : "") + (p.up ? "" : " · inaktiv")) + "</small></div>" + bar((p.poe / pm) * 100, "var(--acc)") + '<div class="p num">' + W(p.poe) + "</div></div>").join("")) + "</div>";
      // Port-Fehler
      const bl = bad.filter((p) => !u.sw || p.swId === u.sw).sort((a, b) => score(b) - score(a));
      h += "<!--T:err-->" + swChips() + '<div class="card"><h2>Auffällige Ports <span class="sub">Fehlerzähler seit letztem Zurücksetzen · Link-Abbrüche 24 h</span></h2>'
        + (d.portErr ? '<div class="empty">Ports nicht verfügbar.</div>' : !bl.length ? '<div class="empty">Keine Port-Fehler und keine Link-Abbrüche.</div>' : phone()
          ? bl.map((p) => '<div class="item tap"' + pg(p) + '><span class="dot ' + (p.flaps || errN(p) >= 1000 ? "c" : "w") + '"></span><div class="tx"><div class="tt">' + esc(p.sw) + " · " + esc(p.id) + '</div><div class="dd">' + esc(badTxt(p) + (p.nb ? " · " + p.nb : "")) + '</div></div>' + kI(p.kn) + '<span class="chev"></span></div>').join("")
          : "<div class='tw'><table><thead><tr><th>Switch</th><th>Port</th><th>Status</th><th>Nachbar / Profil</th><th class='r'>RX-Fehler</th><th class='r'>TX-Fehler</th><th class='r'>Link-Abbrüche</th><th class='r'>zuletzt geflappt</th></tr></thead><tbody>"
            + bl.map((p) => '<tr class="tap"' + pg(p) + '><td class="nm">' + esc(p.sw) + '</td><td class="num"><b>' + esc(p.id) + "</b>" + kI(p.kn) + (p.uplink ? ' <span class="badge">Uplink</span>' : "") + '</td><td><span class="dot ' + (p.disabled ? "n" : p.up ? "g" : "n") + '"></span> ' + (p.disabled ? "deaktiviert" : p.up ? (p.speed ? (p.speed >= 1000 ? p.speed / 1000 + " G" : p.speed + " M") : "aktiv") + (p.duplex === false ? ' <span class="badge">Halbduplex</span>' : "") : "inaktiv") + '</td><td class="nm" style="max-width:220px">' + esc(p.nb || p.usage || "–") + '</td><td class="r num"' + (p.rxErr ? ' style="color:var(--badT)"' : "") + ">" + nf(p.rxErr) + '</td><td class="r num"' + (p.txErr ? ' style="color:var(--badT)"' : "") + ">" + nf(p.txErr) + '</td><td class="r num"' + (p.flaps ? ' style="color:var(--badT)"' : "") + ">" + nf(p.flaps) + '</td><td class="r">' + (p.flapped ? ago(p.flapped) : "–") + "</td></tr>").join("") + "</tbody></table></div>")
        + '<div class="muted" style="font-size:12.5px;margin-top:8px">Mist zählt RX-/TX-Fehler fortlaufend, bis der Zähler zurückgesetzt wird (z. B. Neustart). Port antippen zeigt den Verlauf.' + (d.truncated ? " Es wurden nur die ersten 1.000 Ports geladen." : "") + "</div></div>";
      return tabbed(h, v, [["ov", "Übersicht"], ["poe", "PoE (" + d.ports.filter((p) => p.poe != null).length + ")"], ["err", "Port-Fehler (" + bad.length + ")"]]);
    },
    devices(d, v) {
      const u = v.ui, t = u.type || "ap";
      const q = (u.q || "").toLowerCase(), MANY = 20, HOT = 50;
      const all = d.list.filter((x) => x.type === t);
      const l = all.filter((x) => (!q || [x.name, x.model, x.ip, x.serial, x.ver, fmac(x.mac)].join(" ").toLowerCase().includes(q)) && (!u.st || (u.st === "on" ? x.on : !x.on))
        && (!u.hot || (x.on && x.umax >= HOT)) && (!u.many || (x.on && (x.clients || 0) >= MANY))).sort((a, b) => (a.on - b.on) || a.name.localeCompare(b.name));
      v.after = () => { const i = $("devQ"); if (i && document.activeElement !== i && u._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } };
      const fH = '<div class="chips"><input class="search" id="devQ" placeholder="Suchen: Name, Modell, IP, Seriennummer …" value="' + esc(u.q || "") + '" oninput="stack[stack.length-1].ui.q=this.value;stack[stack.length-1].ui._focus=1;clearTimeout(window._qt);window._qt=setTimeout(()=>renderTopPub(),250)">'
        + chip("Online (" + all.filter((x) => x.on).length + ")", u.st === "on", "setUi('st','" + (u.st === "on" ? "" : "on") + "')") + chip("Offline (" + all.filter((x) => !x.on).length + ")", u.st === "off", "setUi('st','" + (u.st === "off" ? "" : "off") + "')")
        + (t === "ap" ? chip("Auslastung ≥ " + HOT + " % (" + all.filter((x) => x.on && x.umax >= HOT).length + ")", !!u.hot, "setUi('hot'," + (u.hot ? 0 : 1) + ")") + chip("≥ " + MANY + " Clients (" + all.filter((x) => (x.clients || 0) >= MANY).length + ")", !!u.many, "setUi('many'," + (u.many ? 0 : 1) + ")") : "") + "</div>";
      v.title = typeT[t] ? (t === "ap" ? "Access Points" : t === "switch" ? "Switches" : "Gateways") : t; $("dTitle").textContent = v.title;
      v.sub = l.length === all.length ? all.filter((x) => x.on).length + " von " + all.length + " online" : l.length + " von " + all.length + " " + (t === "ap" ? "Access Points" : t === "switch" ? "Switches" : "Gateways"); $("dSub").textContent = v.sub;
      return '<div class="chips">' + [["ap", "Access Points"], ["switch", "Switches"], ["gateway", "Gateways"]].map((x) => chip(x[1] + " (" + d.list.filter((y) => y.type === x[0]).length + ")", t === x[0], "setUi('type','" + x[0] + "')")).join("") + (t === "ap" && all.length ? '<button class="chip"' + G({ view: "ssidmap", title: "SSIDs je Access Point" }) + ">SSIDs je Access Point ›</button>" : "") + '<button class="chip"' + G({ view: "firmware", title: "Firmware", ui: { type: t } }) + ">" + fwChip(D && D.fw && D.fw.t ? D.fw.t[t] : null) + "</button>" + (t === "switch" && all.length ? '<button class="chip"' + G({ view: "switches", title: "Switches" }) + ">PoE & Port-Fehler ›</button>" : "") + "</div>" + fH
        + (phone() ? "" : '<div class="card" style="padding-top:8px">' + (l.length ? "<div class='tw'><table><thead><tr><th>Name</th><th>Modell</th><th>IP</th><th>Firmware</th>" + (t === "ap" ? "<th class='r'>Clients</th><th class='r'>max. Auslastung</th>" : "") + "<th class='r'>Laufzeit / zuletzt</th></tr></thead><tbody>"
        + l.map((x) => '<tr class="tap' + (x.on ? "" : " muted") + '"' + G({ view: "device", id: x.id, title: x.name }) + '><td class="nm"><span class="dot ' + (x.on ? "g" : "c") + '"></span> ' + esc(x.name) + kI(x.kn) + "</td><td>" + esc(x.model) + '</td><td class="num">' + esc(x.ip || "–") + "</td><td>" + esc(x.ver || "–") + "</td>" + (t === "ap" ? '<td class="r num">' + (x.on ? nf(x.clients) : "–") + "</td>" + '<td class="r num">' + (x.on && x.umax >= 0 ? '<span style="color:' + (x.umax >= 50 ? "var(--warn)" : "var(--t2)") + '">' + x.umax + " %</span>" : "–") + "</td>" : "") + '<td class="r">' + (x.on ? dur(x.up) : x.seen ? ago(x.seen) : esc(x.status)) + "</td></tr>").join("") + "</tbody></table></div>" : '<div class="empty">Keine Geräte dieses Typs an der Site.</div>') + "</div>")
        + (phone() ? '<div class="card">' + (l.length ? l.map((x) => '<div class="item tap' + (x.on ? "" : " dim") + '"' + G({ view: "device", id: x.id, title: x.name }) + '><span class="dot ' + (x.on ? "g" : "c") + '"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + esc([x.model, x.ip, x.ver, x.type === "ap" && x.on && x.umax >= 0 ? "Auslastung " + x.umax + " %" : ""].filter(Boolean).join(" · ")) + '</div></div>' + kI(x.kn) + '<div class="tm num">' + (t === "ap" && x.on ? nf(x.clients) + " Clients<br>" : "") + (x.on ? dur(x.up) : x.seen ? ago(x.seen) : esc(x.status)) + "</div></div>").join("") : '<div class="empty">Keine Geräte dieses Typs an der Site.</div>') + "</div>" : "");
    },
    port(d, v) {
      const r = range(), c = d.cur;
      v.sub = d.dev.name; $("dSub").textContent = v.sub;
      const ev = (d.events || []).filter((e) => e.t >= r.T0), tl = portTl(ev, r.T1), inZ = ev.filter((e) => e.t >= r.t0 && e.t <= r.t1);
      const inR = (pts) => (pts || []).filter((x) => x[0] >= r.t0 && x[0] <= r.t1 && x[1] != null).map((x) => x[1]);
      const rxV = inR(d.rx), txV = inR(d.tx), avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null), mx = (a) => (a.length ? Math.max(...a) : null);
      const downMs = tl.segs.reduce((s, x) => s + Math.max(0, Math.min(r.t1, x.t1) - Math.max(r.t0, x.t0)), 0);
      const spd = (m) => (m >= 1000 ? m / 1000 + " Gbit/s" : m + " Mbit/s");
      const pair = (x, y) => (x < 1000 && y < 1000 ? fmtMb(x).replace(/ Mbit\/s$/, "") + " / " + fmtMb(y) : fmtMb(x) + " / " + fmtMb(y));
      let h = '<div class="facts">' + fact("Status", c ? '<span class="dot ' + (c.disabled ? "n" : c.up ? "g" : "c") + '"></span> ' + (c.disabled ? "deaktiviert" : c.up ? "aktiv" + (c.speed ? " · " + spd(c.speed) : "") : "inaktiv") : "–")
        + fact("Switch", esc(d.dev.name), { view: "device", id: d.dev.id, title: d.dev.name, ui: { tab: "ports", port: d.port } })
        + (c && c.usage ? fact("Profil (Usage)", esc(c.usage)) : "") + (c && c.nb ? fact("LLDP-Nachbar", esc(c.nb)) : "")
        + (c ? fact("RX- / TX-Fehler", nf(c.rxErr) + " / " + nf(c.txErr)) : "") + (c && c.flapped ? fact("Zuletzt geflappt", ago(c.flapped)) : "") + "</div>" + kCard(d.kn);
      h += '<div class="card"><h2>Port-Verlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>" + rangeBar(lastHourPresets());
      h += '<div class="facts" style="margin-bottom:10px">' + fact("Link-Abbrüche", d.events ? nf(inZ.filter(portDown).length) : "–") + fact("Down-Zeit", downMs ? dur(Math.round(downMs / 1000)) : "0")
        + fact("Ø Durchsatz ↓ / ↑", rxV.length || txV.length ? pair(avg(rxV) || 0, avg(txV) || 0) : "–") + fact("Spitze ↓ / ↑", rxV.length || txV.length ? pair(mx(rxV) || 0, mx(txV) || 0) : "–") + "</div>";
      h += '<div class="sec" style="margin-top:0">Link (Up / Down)</div>' + (d.events == null ? '<div class="empty">Events nicht verfügbar.</div>' : tsChart({ h: tl.segs.length ? 74 : 52, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: tl.segs, marks: tl.marks }) + legendOf([["Down", "var(--crit)"], ["Up", "var(--good)"], ["Sonstiges", "#9c9c9c"]]));
      h += '<div class="sec">Durchsatz</div>' + (d.rx || d.tx ? tsChart({ h: 160, t0: r.t0, t1: r.t1, zoom: 1, fmt: fmtMb, series: [{ name: "↓ Empfang", col: "var(--b24)", pts: d.rx, area: true }, { name: "↑ Senden", col: "var(--u2)", pts: d.tx }].filter((x) => x.pts) }) + legendOf([["↓ Empfang (RX)", "var(--b24)"], ["↑ Senden (TX)", "var(--u2)"]]) : '<div class="empty">Mist liefert für diesen Port keinen Durchsatz-Verlauf.</div>');
      h += '<div class="sec">Fehler</div>' + (d.rxe || d.txe ? tsChart({ h: 120, t0: r.t0, t1: r.t1, pl: 40, zoom: 1, yMin: 0, fmt: fmtNum, series: [{ name: "RX-Fehler", col: "var(--crit)", pts: d.rxe }, { name: "TX-Fehler", col: "var(--serious)", pts: d.txe }].filter((x) => x.pts) }) + legendOf([["RX-Fehler", "var(--crit)"], ["TX-Fehler", "var(--serious)"]]) : '<div class="empty">Kein Fehler-Verlauf verfügbar. Die Summen seit dem letzten Zähler-Reset stehen oben.</div>');
      h += '<div class="sec">Port-Ereignisse im Zeitraum <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + inZ.length + "</span></div>" + (inZ.length ? eventList(inZ, "dev", {}, "pz") : '<div class="empty">Keine Events im Zeitraum.</div>');
      return h + "</div>";
    },
    device(d, v) {
      const n = d.d, u = v.ui;
      v.sub = (typeT[n.type] || n.type) + " · " + n.model; $("dSub").textContent = v.sub;
      let h = '<div class="facts">'
        + fact("Status", '<span class="dot ' + (n.on ? "g" : "c") + '"></span> ' + (n.on ? "Online" : "Offline" + (n.seen ? " · " + ago(n.seen) : "")))
        + fact("Modell", esc(n.model)) + fact("IP-Adresse", esc(n.ip || "–")) + fact("MAC", '<span class="num">' + esc(fmac(n.mac)) + "</span>")
        + fact("Seriennummer", esc(n.serial || "–")) + fact("Firmware", esc(n.ver || "–")) + fact("Laufzeit", n.on ? dur(n.up) : "–")
        + (n.type === "ap" ? fact("Clients", nf(n.clients)) : "")
        + (d.cpu != null ? fact("CPU / Speicher", d.cpu + " % / " + (d.mem != null ? d.mem + " %" : "–")) : d.mem != null ? fact("Speicher", d.mem + " %") : "")
        + (d.power ? fact("Stromversorgung", esc(d.power)) : "")
        + (d.uplink && d.uplink.sw ? fact("Uplink (LLDP)", esc(d.uplink.sw + (d.uplink.port ? " · " + d.uplink.port : "")), d.uplink.swId ? { view: "device", id: d.uplink.swId, title: d.uplink.sw } : null) : "")
        + (d.uplink && d.uplink.speed ? fact("Uplink-Port", d.uplink.speed + " Mbit/s" + (d.uplink.duplex === false ? " · Halbduplex" : "") ) : "") + (d.uplink && d.uplink.poe != null ? fact("PoE-Verbrauch", d.uplink.poe.toLocaleString(LOC) + " W") : "")
        + "</div>" + kCard(d.kn);
      if (n.type === "ap") h += apBody(d, u);
      else if (d.ports) h += "<!--T:ports-->" + switchBody(d, u) + "<!--T:hist-->" + swHist(d);
      h += "<!--T:ev-->";
      if (d.minis) {
        const vl = [...new Set(d.minis.map((m) => m.vlan).filter(Boolean))];
        h += '<div class="card"><h2>Marvis Minis <span class="sub">' + (d.minis.length ? d.minis.filter((m) => m.failed).length + " von " + d.minis.length + " Tests fehlgeschlagen · 7 Tage" : "keine Tests in 7 Tagen") + '</span><button class="btn pri" style="min-height:36px;padding:6px 12px;font-size:14px" onclick=\'miniTest("device","' + esc(n.id) + '",' + esc(JSON.stringify(vl)) + ')\'>▶ Test jetzt ausführen</button></h2>' + (d.minis.length ? '<div style="max-height:420px;overflow-y:auto">' + miniList(d.minis.slice(0, 30), "dm", false) + "</div>" : "") + "</div>";
      }
      h += '<div class="card"><h2>Geräte-Events <span class="sub">' + (d.span === "7d" ? "7 Tage" : "24 h") + " · Antippen für Details</span></h2>" + (d.events == null ? '<div class="empty">Events nicht verfügbar.</div>' : eventList(d.events, "dev", u, "de")) + "</div>";
      return tabbed(h, v, n.type === "ap" ? [["ov", "Übersicht"], ["rf", "Funk"], ["cli", "SSIDs & Clients"], ["ev", "Events & Tests"]] : [["ov", "Übersicht"], ["ports", "Ports"], ["hist", "Verlauf"], ["ev", "Events & Tests"]]);
    },
    sle(d) {
      return '<div class="card">' + (d.list.length ? d.list.map((m) => '<div class="item tap sleBig"' + G({ view: "slemetric", id: m.key, title: m.label }) + ' style="gap:18px"><div class="tx"><div class="tt">' + esc(m.label) + '</div><div class="dd">' + esc(m.desc) + (m.cls[0] && m.value < 0.995 ? " · Hauptursache: " + esc(m.cls[0].name) : "") + "</div></div>" + kI(m.kn) + spark(m.series, 240, 34, sleCol(m.value)) + '<div style="width:80px;text-align:right;font-size:22px;font-weight:700;color:' + sleCol(m.value) + '" class="num">' + pct(m.value, 0).replace(" %", "%") + '</div><span class="chev"></span></div>').join("") : '<div class="empty">Keine SLE-Daten.</div>') + "</div>";
    },
    slemetric(d) {
      const s = d.s;
      if (!s) return '<div class="card"><div class="empty">Keine Daten für diese Kennzahl.</div></div>';
      let h = '<div class="card"><div class="hero"><div class="big num" style="color:' + sleCol(s.value) + '">' + pct(s.value, 1) + '</div><div style="flex:1"><div style="color:var(--t2);font-size:14px;margin-bottom:6px">' + esc(d.desc) + " · letzte 24 h (Ziel erfüllt)</div>" + spark(s.series, 600, 60, sleCol(s.value)) + '<div style="display:flex;justify-content:space-between;color:var(--t3);font-size:11px;max-width:600px"><span>' + (s.start ? hm(s.start * 1000) : "") + "</span><span>" + (s.end ? hm(s.end * 1000) : "") + "</span></div></div></div></div>";
      h += kCard(d.kn) + '<div class="cols"><div class="card"><h2>Ursachen <span class="sub">Anteil an den Verfehlungen</span></h2>' + (s.cls.length ? s.cls.map((c) => '<div class="row" style="grid-template-columns:minmax(0,1fr) 160px 56px"><div class="n">' + esc(c.name) + "</div>" + bar(c.share * 100, "var(--serious)") + '<div class="p num">' + pct(c.share, 0).replace(" %", "%") + "</div></div>").join("") : '<div class="empty">Keine Verfehlungen – alles im Ziel.</div>') + "</div>";
      h += '<div class="card"><h2>Betroffene Clients <span class="sub">' + d.users.length + "</span></h2>" + (d.usersErr ? '<div class="empty">Nicht verfügbar für diese Kennzahl.</div>' : d.users.length ? d.users.slice(0, 200).map((x) => '<div class="item tap"' + G({ view: "client", id: x.mac, title: x.name }) + '><div class="tx"><div class="tt">' + esc(x.name) + '</div><div class="dd">' + esc([x.os, x.ap, x.ssid].filter(Boolean).join(" · ")) + '</div></div><div class="tm num">' + (x.share != null ? pct(x.share, 0) + " verfehlt" : "") + '</div><span class="chev"></span></div>').join("") : '<div class="empty">Keine betroffenen Clients.</div>') + "</div></div>";
      return h;
    },
    interview(d, v) { return ivView(d, v); },
    known(d, v) { return ivView(d, v); },
    alarms(d, v) {
      const u = v.ui, f = u.f || "open";
      const l = d.list.filter((a) => f === "all" || (f === "open" ? !a.acked : f === "hand" ? a.note || a.user : a.sev === f)), nH = d.list.filter((a) => a.note || a.user).length;
      v.sub = l.length + " Alarme · 7 Tage"; $("dSub").textContent = v.sub;
      if (u.open && !u._did) { u._did = 1; v.after = () => { const el = document.getElementById("al_" + u.open); if (el) { el.classList.add("open"); el.previousElementSibling.scrollIntoView({ block: "center" }); } }; } else v.after = null;
      return '<div class="chips">' + [["open", "Offen"], ["critical", "Kritisch"], ["warn", "Warnung"], ["info", "Info"], ["all", "Alle"]].concat(nH || f === "hand" ? [["hand", "In Mist bearbeitet"]] : []).map((x) => chip(x[1] + " (" + d.list.filter((a) => x[0] === "all" || (x[0] === "open" ? !a.acked : x[0] === "hand" ? a.note || a.user : a.sev === x[0])).length + ")", f === x[0], "setUi('f','" + x[0] + "')")).join("") + "</div>"
        + '<div class="card">' + (l.length ? l.map((a) => '<div class="item tap' + (a.acked ? " dim" : "") + '" data-exp="al_' + esc(a.id) + '"><span class="dot ' + sevC[a.sev] + '"></span><div class="tx"><div class="tt">' + esc(a.title) + (a.count > 1 ? ' <span class="badge">' + a.count + "×</span>" : "") + (a.acked ? ' <span class="badge">bestätigt</span>' : "") + '</div><div class="dd">' + sevT[a.sev] + (a.group ? " · " + esc(a.group) : "") + (a.devs.length ? " · " + esc(a.devs.map((x) => x.name).slice(0, 4).join(", ")) : "") + "</div></div>" + kI(a.kn) + '<div class="tm">' + dt(a.t) + "<br>" + ago(a.t) + "</div></div>"
          + '<div class="exp" id="al_' + esc(a.id) + '">' + kv([["Typ", "<code>" + esc(a.type) + "</code>"], ["Schwere", sevT[a.sev]], ["Gruppe", esc(a.group)], ["Anzahl", nf(a.count)], ["Erstmals", dt(a.first)], ["Zuletzt", dt(a.t)], ["Geräte", a.devs.map((x) => (x.id ? '<span class="link"' + G({ view: "device", id: x.id, title: x.name }) + ">" + esc(x.name) + " ›</span>" : esc(x.name))).join(", ")], ["Gründe", esc(a.reasons)], ["SSIDs", esc(a.ssids)], ["BSSIDs", esc(a.bssids)], ["Bestätigt von", esc(a.user)], ["Bestätigt am", a.ackT ? dt(a.ackT) : ""], ["Notiz", esc(a.note)]]) + "</div>").join("") : '<div class="empty">Keine Alarme für diesen Filter.</div>') + "</div>";
    },
    ssidmap(d, v) {   // Access Points in Zeilen, SSIDs in Spalten. Die Spalte Radio nennt je Band die Sendeleistung, die SSID-Spalten nur Punkt und Herkunft. Bänder je SSID und Clients stehen auf der Seite des Access Points
      const cnt = (n, t) => n + " " + t + (n === 1 ? "" : "s"), cfgDot = (c) => '<i class="cfgm ' + c + '"></i>', u = v.ui, ph = phone(), bs = d.bands, q = (u.q || "").toLowerCase(), cmp = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }), gs = [...new Set(d.list.map((x) => x.sg).filter(Boolean))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })), G0 = gs.length > 0, so = u.sort || (G0 ? "g" : "name"), MAX = u.limit || 200;
      const l = d.list.filter((x) => (!q || (x.name + " " + x.sg).toLowerCase().includes(q)) && (!u.g || x.sg === u.g)).sort((a, b) => (so === "g" ? !a.sg - !b.sg || a.sg.localeCompare(b.sg, undefined, { numeric: true }) : 0) || cmp(a, b));
      // Geräteprofile einklappen: u.cl nennt die geschlossenen. Beim Suchen und bei einem gewählten Profil bleibt alles offen, sonst wären Treffer versteckt
      const gk = [...new Set(d.list.map((x) => x.sg))], fold = so === "g" && G0 && !q && !u.g, cl = u.cl || {}, shut = (g) => fold && !!cl[g], vis = l.filter((x) => !shut(x.sg));
      v.sm = gk; v.sub = cnt(d.list.length, "Access Point") + (d.err ? "" : " · " + cnt(d.cols.length, "SSID")); $("dSub").textContent = v.sub;
      if (!d.list.length) return '<div class="card"><div class="empty">Keine Geräte dieses Typs an der Site.</div></div>';
      v.after = () => { const i = $("smQ"); if (i && document.activeElement !== i && u._focus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } };
      const bN = (b) => (b === "24" ? (2.4).toLocaleString(LOC) : b), rad = (x) => (!x.on ? "–" : bs.map((b) => { const r = x.pw.find((y) => y.b === b); return !r ? "" : "<small>" + (ph ? bN(b) : "<span>" + bandTxt(b) + "</span>") + " (<span>" + (r.off ? "aus" : r.p == null ? "–" : nf(r.p) + (ph ? "" : " dBm")) + "</span>)</small>"; }).join("") || "–");
      const LV = ["", "Org-Template", "Site", "Site + Org-Template"], src = (c) => (LV[c[2]] ? '<small class="src">' + LV[c[2]] + "</small>" : ""), cell = (x, i) => { const c = x.c.find((y) => y[0] === i); return d.err ? "–" : !c ? cfgDot("") : (c[1] ? cfgDot(c[1] === 2 ? "s" : "d") : '<b class="smq">?</b>') + src(c); };
      const top = '<div class="chips"><input class="search" id="smQ" placeholder="Suchen: Name, Profil …" value="' + esc(u.q || "") + '" oninput="stack[stack.length-1].ui.q=this.value;stack[stack.length-1].ui._focus=1;clearTimeout(window._qt);window._qt=setTimeout(()=>renderTopPub(),250)">'
        + (gs.length > 1 ? '<select class="sel' + (u.g ? " on" : "") + '" onchange="setUi(\'g\',this.value)"><option value="">Alle Profile</option>' + gs.map((g) => '<option value="' + esc(g) + '"' + (g === u.g ? " selected" : "") + ">" + esc(g) + "</option>").join("") + "</select>" : "")
        + (fold && gk.length > 1 ? (gk.every((g) => cl[g]) ? chip("Alle ausklappen", false, "smAll(0)") : chip("Alle einklappen", false, "smAll(1)")) : "") + (!G0 ? "" : '<span style="margin-left:auto;color:var(--t2);font-size:13px">Sortieren:</span>' + [["g", "Profil"], ["name", "Name"]].map((s) => chip(s[1], so === s[0], "setUi('sort','" + s[0] + "')")).join("")) + "</div>";
      const W = [ph ? 114 : 180].concat(bs.length ? [ph ? 58 : 110] : [], d.cols.map(() => (ph ? 60 : 88))), st = ' style="min-width:' + W.reduce((s, x) => s + x, 0) + 'px"', cg = "<colgroup>" + W.map((w) => '<col style="width:' + w + 'px">').join("") + "</colgroup>";
      const hd = "<tr><th>Access Point</th>" + (bs.length ? "<th><b>Radio</b>" + (ph ? "<small>GHz (dBm)</small>" : "") + "</th>" : "") + d.cols.map((c) => "<th><b>" + esc(c.ssid) + "</b><small>" + c.n + " / " + d.list.length + "</small>" + (c.plan ? "<small>Zeitplan</small>" : "") + "</th>").join("") + "</tr>";
      // Profilzeile. Eingeklappt nennt sie je SSID, wie viele Access Points des Profils sie ausstrahlen, und Ausfälle
      const gRow = (g) => { const m = l.filter((x) => x.sg === g), c = shut(g), off = m.filter((x) => !x.on).length; return '<tr class="cfgh' + (fold ? " tap" + (c ? "" : " on") + '" onclick="smTog(' + gk.indexOf(g) + ")" : "") + '"><td>' + (fold ? '<i class="smo"></i>' : "") + (g ? esc(g) : "<span>Ohne Profil</span>") + ' <span class="smn">' + m.length + "</span>" + (c && off ? '<small class="smx">' + off + " offline</small>" : "") + "</td>"
        + (bs.length ? "<td></td>" : "") + d.cols.map((_, j) => (c ? '<td class="c num">' + m.filter((x) => x.c.some((y) => y[0] === j && y[1] === 2)).length + " / " + m.length + "</td>" : "<td></td>")).join("") + "</tr>"; };
      let nR = 0; const body = l.map((x, i) => { if (nR >= MAX) return ""; const h = so === "g" && G0 && (!i || l[i - 1].sg !== x.sg) ? gRow(x.sg) : ""; if (shut(x.sg)) return h; nR++; return h
        + '<tr class="tap' + (x.on ? "" : " muted") + '"' + G({ view: "device", id: x.id, title: x.name }) + '><td class="nm"><span class="dot ' + (x.on ? "g" : "c") + '"></span> ' + esc(x.name) + kI(x.kn)
        + "</td>" + (bs.length ? '<td class="c num">' + rad(x) + "</td>" : "")
        + d.cols.map((c, j) => '<td class="c">' + cell(x, j) + "</td>").join("") + "</tr>"; }).join("");
      const has = (f) => d.list.some((x) => x.c.some(f)), open = has((c) => !c[1]), lg = (c, t) => "<span>" + (c === "?" ? '<b class="smq">?</b>' : cfgDot(c)) + "<span>" + t + "</span></span>", note = (t) => '<div class="note">' + t + "</div>";
      return top + '<div class="card">' + (l.length ? '<div class="cfgt smt"><div class="cfgth"><table' + st + ">" + cg + "<thead>" + hd + '</thead></table></div><div class="tw" onscroll="this.previousElementSibling.scrollLeft=this.scrollLeft"><table' + st + ">" + cg + "<tbody>" + body + "</tbody></table></div></div>" : '<div class="empty">Keine Access Points für diese Auswahl.</div>')
        + (vis.length > MAX ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + (MAX + 300) + ')">Weitere anzeigen</button></div>' : "") + (d.cols.length ? '<div class="legend cfgl">' + lg("s", "strahlt aus") + lg("d", "eingerichtet, sendet gerade nicht") + lg("", "nicht vorhanden") + (open ? lg("?", "nicht auflösbar") : "") + "</div>" : "") + "</div>"
        + (d.err ? note("<span>SSIDs nicht abrufbar:</span> <span>" + esc(d.err) + "</span>") : !d.cols.length ? note("Mist nennt für diese Site keine aktiven SSIDs.") : note("Unter „Radio“ steht je Band die Sendeleistung. Die Zahl unter der SSID nennt, wie viele Access Points sie ausstrahlen."))
        + (has((c) => c[2]) ? note("Herkunft unter dem Punkt: „Site“ heißt, die SSID ist auf der Site angelegt. „Org-Template“ heißt, sie ist der Site per Org-Template zugewiesen.") : "")
        + (d.terr ? note("<span>Org-Templates nicht abrufbar:</span> <span>" + esc(d.terr) + "</span>") + note("Ist ein Org-Template auf Geräteprofile beschränkt, können hier zu viele Punkte stehen.") : "")
        + (d.perr ? note("<span>Geräteprofile nicht abrufbar:</span> <span>" + esc(d.perr) + "</span>") : "")
        + (d.cols.some((c) => c.plan) ? note("„Zeitplan“: Die SSID sendet nur zu bestimmten Zeiten. Ob sie gerade sendet, nennt Mist nicht.") : "")
        + (open ? note("„?“: Die Zuordnung zu diesem Access Point ließ sich nicht auflösen.") : "")
        + (d.off ? note("<span>Abgeschaltete SSIDs, hier nicht gezeigt:</span> <span>" + d.off + "</span>") : "");
    },
    timeline(d, v) {
      const TEST_EV_RX = /MINIS?_|MARVIS[ _-]?MINI|\bMINIS\b|SYNTHETIC|CONNECTIVITY[ _-]?TEST|SPEED[ _-]?TEST|Konnektivitätstest/i;
      const u = v.ui, r = range(), K = u.k != null ? u.k : "acdr", ap = u.ap || "", apN = ap ? (d.aps.find((x) => x.id === ap) || {}).name || "" : "";
      const KINDS = [["a", "Alarme", "var(--crit)"], ["r", "Funk (RRM)", "var(--u3)"], ["d", "Geräte", "var(--warn)"], ["c", "Clients", "var(--good)"]];
      // alles in ein Format bringen
      const all = [];
      (d.alarms || []).forEach((a) => { if (ap && !a.devs.some((x) => x.id === ap)) return; all.push({ src: a, k: "a", t: a.t, label: a.title, sub: [a.devs.map((x) => x.name).join(", "), a.count > 1 ? a.count + "×" : "", a.reasons].filter(Boolean).join(" · "), col: a.sev === "critical" ? "var(--crit)" : a.sev === "warn" ? "var(--warn)" : "#9c9c9c", go: { view: "alarms", title: "Alarme", ui: { open: a.id, f: "all" } } }); });
      (d.rrm || []).forEach((e) => { if (ap && e.apId !== ap) return; all.push({ src: e, k: "r", t: e.t, label: rrmLab(e), sub: [e.ap, bandTxt(e.band), rrmWhat(e)].filter(Boolean).join(" · "), col: rrmCol(e), go: e.apId ? { view: "device", id: e.apId, title: e.ap, ui: { tab: "rf", band: e.band } } : null }); });
      (d.dev || []).forEach((e) => { if (ap && e.devId !== ap) return; if (d.rrm && e.type === "AP_RRM_ACTION") return; all.push({ src: e, k: "d", t: e.t, label: e.label, sub: [e.dev, e.port, e.ch ? "Kanal " + e.ch : "", e.power, e.text].filter(Boolean).join(" · "), col: e.tone === "bad" ? "var(--crit)" : e.tone === "good" ? "var(--good)" : "var(--warn)", go: e.devId ? { view: "device", id: e.devId, title: e.dev } : null }); });
      (d.cli || []).forEach((e) => { if (ap && e.apId !== ap) return; if (u.cbad && e.tone !== "bad") return; all.push({ src: e, k: "c", t: e.t, label: e.label, sub: [e.cname, e.ap, e.ssid, e.rssi != null ? e.rssi + " dBm" : "", e.tone === "bad" ? e.text : ""].filter(Boolean).join(" · "), col: e.tone === "bad" ? "var(--crit)" : /ROAM/i.test(e.type) ? "var(--acc)" : e.tone === "good" ? "var(--good)" : "#9c9c9c", bad: e.tone === "bad", go: e.mac ? { view: "client", id: e.mac, title: e.cname } : null }); });
      // Marvis-Minis- und Connectivity-Tests (Geräte-/Client-Events) ausblendbar, Standard: ausgeblendet
      const hideT = u.tests == null ? 1 : u.tests, isT = (e) => (e.k === "d" || e.k === "c") && TEST_EV_RX.test([e.src.type, e.label, e.src.text].join(" "));
      const nT = all.filter((e) => e.t >= r.t0 && e.t <= r.t1 && isT(e)).length;
      if (hideT) for (let i = all.length - 1; i >= 0; i--) if (isT(all[i])) all.splice(i, 1);
      const inT = all.filter((e) => e.t >= r.T0), inZ = inT.filter((e) => e.t >= r.t0 && e.t <= r.t1), cnt = (k) => inZ.filter((e) => e.k === k).length;
      v.sub = (r.z ? "Ausschnitt" : spanTxt()) + " · " + nf(inZ.length) + " Ereignisse" + (apN ? " · " + apN : ""); $("dSub").textContent = v.sub;
      let h = rangeBar(lastHourPresets());
      h += '<div class="facts">' + fact("Alarme", nf(cnt("a"))) + fact("Funk (RRM)", nf(cnt("r"))) + fact("Geräte-Events", nf(cnt("d"))) + fact("Client-Events", nf(cnt("c"))) + fact("davon Client-Fehler", '<span style="color:' + (inZ.some((e) => e.bad) ? "#ff8a8b" : "inherit") + '">' + nf(inZ.filter((e) => e.bad).length) + "</span>") + "</div>";
      // Filter
      const tog = (k) => "setUi('k','" + (K.includes(k) ? K.replace(k, "") : K + k) + "')";
      h += '<div class="chips" style="margin:2px 0 8px;align-items:center">' + KINDS.map((x) => chip('<span class="sq" style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + x[2] + '"></span> ' + x[1], K.includes(x[0]), tog(x[0]))).join("")
        + chip("Nur Client-Fehler", !!u.cbad, "setUi('cbad'," + (u.cbad ? 0 : 1) + ")")
        + chip((hideT ? "Tests ausgeblendet" : "Tests ausblenden") + " (" + nf(nT) + ")", !!hideT, "setUi('tests'," + (hideT ? 0 : 1) + ")")
        + '<select class="sel" onchange="setUi(\'ap\',this.value)"><option value="">Alle Access Points</option>' + d.aps.map((x) => '<option value="' + esc(x.id) + '"' + (x.id === ap ? " selected" : "") + ">" + esc(x.name) + "</option>").join("") + "</select></div>";
      if (d.cli == null && d.dev == null && d.alarms == null) return h + '<div class="card"><div class="empty">Ereignisse nicht verfügbar.</div></div>';
      // Spuren je Art
      if (d.rrmDev && K.includes("r")) h += '<div class="muted" style="font-size:12.5px;margin:-2px 0 8px">Funk (RRM): Mist liefert die RRM-Ereignisliste nicht' + (d.rrmErr ? " (" + esc(d.rrmErr) + ")" : "") + '. Gezeigt werden die RRM-Aktionen aus den Geräte-Events (Kanal- und Leistungswechsel).</div>';
      h += '<div class="card"><h2>Zeitleiste <span class="sub">jede Spur eine Art · Punkt antippen/halten zeigt Details · waagerecht ziehen = zoomen</span></h2>';
      KINDS.filter((x) => K.includes(x[0])).forEach((x) => {
        const l = inT.filter((e) => e.k === x[0]);
        h += '<div class="sec" style="margin-top:6px">' + x[1] + ' <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + nf(l.filter((e) => e.t >= r.t0 && e.t <= r.t1).length) + "</span></div>"
          + (x[0] === "a" && d.alarms == null || x[0] === "r" && d.rrm == null || x[0] === "d" && d.dev == null || x[0] === "c" && d.cli == null ? '<div class="empty">Nicht verfügbar' + (x[0] === "r" && d.rrmErr ? " (Mist: " + esc(d.rrmErr) + ")" : "") + '.</div>' : tsChart({ h: 44, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: [], marks: l.map((e) => ({ t: e.t, col: e.col, label: e.label, sub: e.sub })) }));
      });
      h += "</div>";
      // Liste
      const lim = u.limit || 150, list = inZ.filter((e) => K.includes(e.k)).sort((a, b) => b.t - a.t);
      const kc = { a: "var(--crit)", r: "var(--u3)", d: "var(--warn)", c: "var(--good)" }, kn = { a: "Alarm", r: "Funk", d: "Gerät", c: "Client" };
      h += '<div class="card"><h2>Ereignisse ' + (r.z ? "im Zeitraum" : "") + ' <span class="sub">' + nf(list.length) + " · neueste zuerst · antippen = Details mit Links zu Client, AP und Gerät</span></h2>"
        + (list.length ? list.slice(0, lim).map((e, i) => { const id = "tl" + i, sc = e.src;
            const det = (e.k === "c" ? evDet(sc, "client", d.cli || []) : e.k === "d" ? evDet(sc, "dev", []) : e.k === "a"
              ? kv([["Alarm", esc(sc.title)], ["Typ", "<code>" + esc(sc.type) + "</code>"], ["Schwere", esc(sc.sev)], ["Anzahl", nf(sc.count)], ["Erstmals", dt(sc.first)], ["Zuletzt", dt(sc.t)], ["Geräte", sc.devs.map((x) => (x.id ? '<span class="link"' + G({ view: "device", id: x.id, title: x.name }) + ">" + esc(x.name) + " ›</span>" : esc(x.name))).join(", ")], ["Gründe", esc(sc.reasons)], ["SSIDs", esc(sc.ssids)], ["Bestätigt von", esc(sc.user)], ["Notiz", esc(sc.note)]])
              : kv([["Zeit", dt(sc.t)], ["Ereignis", esc(rrmLab(sc))], ["Typ", "<code>" + esc(sc.ev) + "</code>"], ["Access Point", sc.apId ? '<span class="link"' + G({ view: "device", id: sc.apId, title: sc.ap, ui: { tab: "rf", band: sc.band } }) + ">" + esc(sc.ap) + " ›</span>" : esc(sc.ap)], ["Band", esc(bandTxt(sc.band))], ["Kanal", esc(sc.pre && sc.pre !== sc.ch ? sc.pre + " → " + sc.ch : sc.ch)], ["Kanalbreite", esc(sc.preW && sc.preW !== sc.width ? sc.preW + " → " + sc.width + " MHz" : sc.width ? sc.width + " MHz" : "")], ["Sendeleistung", esc(sc.prePower && sc.prePower !== sc.power ? sc.prePower + " → " + sc.power + " dBm" : sc.power != null ? sc.power + " dBm" : "")]]))
              + '<div style="padding-top:10px;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><button class="chip" onclick="setZoom(' + (e.t - 9e5) + "," + (e.t + 9e5) + ')">🔍 ±15 min um dieses Ereignis zeigen</button><span class="muted" style="font-size:12.5px">zoomt alle Spuren, um zu sehen, was gleichzeitig passiert ist</span></div>';
            return '<div class="item tli tap" data-exp="' + id + '"><span class="kb" style="background:' + kc[e.k] + '">' + kn[e.k] + '</span><span class="dot" style="background:' + e.col + '"></span><div class="tx"><div class="tt">' + esc(e.label) + '</div><div class="dd">' + esc(e.sub) + '</div></div><div class="tm">' + tsFull(e.t, spanMs()) + "<br>" + ago(e.t) + '</div></div><div class="exp" id="' + id + '">' + det + "</div>"; }).join("")
          + (list.length > lim ? '<div style="padding:10px 0"><button class="chip" onclick="setUi(\'limit\',' + (lim + 150) + ')">Weitere anzeigen</button></div>' : "") : '<div class="empty">Keine Ereignisse im Zeitraum.</div>') + "</div>";
      return h;
    },
    events(d, v) {
      const u = v.ui, tab = u.tab && u.tab !== "fcli" ? u.tab : "fail";
      const cli = d.cli || [], fails = cli.filter((e) => e.tone === "bad");
      let h = '<div class="chips">' + chip("🕘 Zeitleiste aller Ereignisse ›", false, "go({view:'timeline',title:'Ereignis-Zeitleiste'})") + '<span style="width:8px"></span>' + chip("Onboarding-Fehler (" + fails.length + ")", tab === "fail", "setUi('tab','fail')") + chip("Nicht verbundene Clients ›", false, "go({view:'clients',title:'WLAN-Clients',ui:{tab:'off'}})") + chip("Alle Client-Events (" + (d.cliTotal != null ? nf(d.cliTotal) : cli.length) + ")", tab === "cli", "setUi('tab','cli')") + chip("Geräte-Events (" + (d.devTotal != null ? nf(d.devTotal) : (d.dev || []).length) + ")", tab === "dev", "setUi('tab','dev')")
        + (u.type ? chip(esc((cli.find((e) => e.type === u.type) || (d.dev || []).find((e) => e.type === u.type) || { label: u.type }).label) + '<span class="x">✕</span>', true, "setUi('type','')") : "") + "</div>";
      v.sub = "letzte 24 h"; $("dSub").textContent = v.sub;
      if (tab === "dev") {
        if (!d.dev) return h + '<div class="card"><div class="empty">Geräte-Events nicht verfügbar.</div></div>';
        const l = d.dev.filter((e) => !u.type || e.type === u.type);
        return h + '<div class="cols3 cols12">' + typeSummary(d.dev, u, "Häufigste Geräte-Events") + '<div class="card">' + eventList(l, "dev", u, "ev", true) + "</div></div>";
      }
      if (!d.cli) return h + '<div class="card"><div class="empty">Client-Events nicht verfügbar.</div></div>';
      const base = tab === "fail" ? fails : cli;
      const l = base.filter((e) => !u.type || e.type === u.type);
      // betroffene Clients
      const byC = {}; fails.forEach((e) => { if (!e.mac) return; byC[e.mac] = byC[e.mac] || { mac: e.mac, name: e.cname, n: 0, last: 0, types: {} }; byC[e.mac].n++; byC[e.mac].last = Math.max(byC[e.mac].last, e.t); byC[e.mac].types[e.label] = 1; });
      const top = Object.values(byC).sort((a, b) => b.n - a.n).slice(0, 12);
      return h + '<div class="cols3 cols12"><div style="display:flex;flex-direction:column;gap:12px">' + typeSummary(base, u, tab === "fail" ? "Fehlerarten" : "Event-Typen")
        + (tab === "fail" ? '<div class="card"><h2>Clients mit den meisten Fehlern</h2>' + (top.length ? top.map((c) => '<div class="item tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><div class="tx"><div class="tt">' + esc(c.name) + '</div><div class="dd">' + esc(Object.keys(c.types).join(", ")) + '</div></div><div class="tm"><b class="num">' + c.n + "</b><br>" + ago(c.last) + '</div><span class="chev"></span></div>').join("") : '<div class="empty">Keine.</div>') + "</div>" : "")
        + '</div><div class="card">' + eventList(l, "site", u, "ev") + "</div></div>";
    },
  };
  function miniList(list, idp, devLink) {
    if (!list.length) return '<div class="empty">Keine Tests für diese Auswahl.</div>';
    return list.map((m, i) => {
      const id = idp + i;
      const val = m.type === "speedtest" && (m.rx != null || m.tx != null) ? "↓ " + nf(m.rx) + " / ↑ " + nf(m.tx) + " Mbit/s" : m.latency != null ? nf(m.latency) + " ms" : "";
      return '<div class="item tap" data-exp="' + id + '"><span class="dot ' + (m.failed ? "c" : "g") + '"></span><div class="tx"><div class="tt">' + esc(m.label) + (m.vlan ? ' <span class="badge">VLAN ' + esc(m.vlan) + "</span>" : "") + (m.failed ? ' <span class="badge bad">fehlgeschlagen</span>' : "") + '</div><div class="dd">' + esc([m.dev, m.port ? "Port " + m.port : "", m.reason].filter(Boolean).join(" · ")) + '</div></div><div class="tm num">' + val + "<br>" + ago(m.t) + "</div></div>"
        + '<div class="exp" id="' + id + '">' + kv([["Zeit", dt(m.t)], ["Test", esc(m.label) + " <code>" + esc(m.type) + "</code>"], ["Ergebnis", m.failed ? '<span style="color:var(--badT)">fehlgeschlagen</span>' : "erfolgreich"], ["Status", esc(m.status)], ["Grund", esc(m.reason)], ["Gerät", devLink && m.devId ? '<span class="link"' + G({ view: "device", id: m.devId, title: m.dev }) + ">" + esc(m.dev) + " ›</span>" : esc(m.dev)], ["VLAN", esc(m.vlan)], ["Port", esc(m.port)], ["Latenz", m.latency != null ? nf(m.latency) + " ms" : ""], ["Speedtest", m.rx != null || m.tx != null ? "↓ " + nf(m.rx) + " Mbit/s · ↑ " + nf(m.tx) + " Mbit/s" : ""], ["Ausgelöst von", esc(m.by)]]) + "</div>";
    }).join("");
  }
  function MT(t, list) { const x = list.find((m) => m.type === t); return x ? x.label : t; }
  function typeSummary(list, u, title) {
    const m = {}; list.forEach((e) => { m[e.type] = m[e.type] || { type: e.type, label: e.label, n: 0, tone: e.tone }; m[e.type].n++; });
    const l = Object.values(m).sort((a, b) => b.n - a.n).slice(0, 15), mx = Math.max(1, ...l.map((x) => x.n));
    return '<div class="card"><h2>' + title + ' <span class="sub">antippen = filtern</span></h2>' + (l.length ? l.map((x) => '<div class="row tap" onclick="setUi(\'type\',\'' + (u.type === x.type ? "" : esc(x.type)) + '\')" style="' + (u.type === x.type ? "background:var(--hov);border-radius:8px;" : "") + '"><div class="n"><span class="dot ' + toneDot(x.tone) + '"></span> ' + esc(x.label) + "</div>" + bar((x.n / mx) * 100, x.tone === "bad" ? "var(--serious)" : "var(--acc)") + '<div class="p num">' + x.n + "</div></div>").join("") : '<div class="empty">Keine Events.</div>') + "</div>";
  }
  function apBody(d, u) {
    let h = "";
    // Funkumgebung (Band-Filter wirkt auf Funkmodule, Nachbarn, fremde WLANs und Clients)
    const bf = u.band || "", inB = (x) => !bf || x.band === bf;
    h += "<!--T:rf-->";
    h += '<div class="card"><h2>Funkumgebung <span class="sub">Kanalauslastung nach Ursache</span></h2>' + bandChips(d.radios.map((r) => r.band), bf);
    h += radioTable(d.radios.filter(inB), false);
    h += "</div>";
    const r = range(), rrm = d.rrm || [], rrmIn = rrm.filter((e) => e.t >= r.t0 && e.t <= r.t1 && inB(e));
    { // Funk im Zeitverlauf: Kanalverlauf je Band, RRM-Ereignisse, Kapazität
      h += '<div class="card"><h2>Funk im Zeitverlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + " · Kanalwechsel, Störungen, Kapazität</span></h2>" + rangeBar(lastHourPresets());
      const rb = d.radios.filter((x) => !x.off && inB(x));
      if (d.rrm == null) h += '<div class="empty">RRM-Ereignisse nicht verfügbar.</div>';
      else {
        rb.forEach((x) => { h += '<div class="sec">Kanalverlauf ' + bandTxt(x.band) + "</div>" + tsChart({ h: 48, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: chanSegs(rrm, x.band, x.ch, r.T0, r.T1), marks: [] }); });
        h += '<div class="sec">RRM-Ereignisse <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + rrmIn.length + "</span></div>" + tsChart({ h: 52, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: [], marks: rrm.filter(inB).map((e) => ({ t: e.t, col: rrmCol(e), label: rrmLab(e), sub: [bandTxt(e.band), rrmWhat(e)].filter(Boolean).join(" · ") })) });
      }
      const cap = (d.sle || []).find((m) => m.key === "capacity");
      h += '<div class="sec">Kapazität (SLE)</div>' + capBlock(cap, r);
      if (r.z || rrmIn.length) h += '<div class="sec">RRM-Ereignisse im Zeitraum</div>' + rrmList(rrmIn.slice().sort((a, b) => b.t - a.t), false);
      h += "</div>";
    }
    h += "<!--T:ov-->";
    { // AP-Zustand im Zeitverlauf: Neustarts, Abbrüche, Clients, Datenrate, CPU
      const ev = (d.events || []).filter((e) => e.t >= r.T0), hl = healthTl(ev, r.T0, r.T1), inZ = ev.filter((e) => e.t >= r.t0 && e.t <= r.t1);
      const ch = rrm.filter((e) => e.t >= r.t0 && e.t <= r.t1 && e.pre && e.pre !== e.ch).length;
      const offMs = hl.segs.reduce((s, x) => s + Math.max(0, Math.min(r.t1, x.t1) - Math.max(r.t0, x.t0)), 0);
      const ah = (d.sle || []).find((m) => m.key === "ap-health");
      h += '<div class="card"><h2>AP-Zustand im Zeitverlauf <span class="sub">' + (r.z ? "Ausschnitt" : spanTxt()) + "</span></h2>" + rangeBar(lastHourPresets());
      h += '<div class="facts" style="margin-bottom:10px">' + fact("Neustarts", nf(inZ.filter(isRestart).length)) + fact("Verbindungsabbrüche", nf(inZ.filter(isDown).length)) + fact("Offline-Zeit", offMs ? dur(Math.round(offMs / 1000)) : "0") + fact("Kanalwechsel", d.rrm ? nf(ch) : "–") + "</div>";
      h += '<div class="sec" style="margin-top:0">Neustarts und Verbindung</div>' + (d.events == null ? '<div class="empty">Events nicht verfügbar.</div>' : tsChart({ h: hl.segs.length ? 74 : 52, t0: r.t0, t1: r.t1, zoom: 1, tl: true, segs: hl.segs, marks: hl.marks }) + legendOf([["Neustart", "var(--serious)"], ["Getrennt / offline", "var(--crit)"], ["Verbunden", "var(--good)"], ["Konfiguration", "#9c9c9c"]]));
      if (d.hist) h += '<div class="sec">Clients an diesem AP</div>' + tsChart({ h: 140, t0: r.t0, t1: r.t1, pl: 40, zoom: 1, fmt: fmtNum, series: [{ name: "Clients", col: "var(--b24)", pts: d.hist.cli, area: true }] })
        + '<div class="sec">Datenrate</div>' + tsChart({ h: 140, t0: r.t0, t1: r.t1, zoom: 1, fmt: fmtMb, series: [{ name: "Datenrate", col: "var(--u2)", pts: d.hist.rate, area: true }] });
      if (d.cpuHist) h += '<div class="sec">CPU-Last</div>' + tsChart({ h: 120, t0: r.t0, t1: r.t1, pl: 40, zoom: 1, yMin: 0, yMax: 100, fmt: (x) => Math.round(x) + " %", refs: [{ v: 80, col: "var(--warn)" }], series: [{ name: "CPU", col: "var(--u3)", pts: d.cpuHist, area: true }] });
      if (ah && ah.series) h += '<div class="sec">AP-Zustand (SLE)</div>' + tsChart({ h: 110, t0: r.t0, t1: r.t1, zoom: 1, yMin: 0, yMax: 1, fmt: (x) => Math.round(x * 100) + " %", series: [{ name: "AP-Zustand", col: "var(--good)", pts: slePts(ah, ah.series), area: true }] });
      if (r.z) h += '<div class="sec">Geräte-Events im Zeitraum <span style="font-weight:500;text-transform:none;letter-spacing:0">· ' + inZ.length + "</span></div>" + (inZ.length ? eventList(inZ.slice().sort((a, b) => b.t - a.t), "dev", {}, "az") : '<div class="empty">Keine Events im Zeitraum.</div>');
      h += "</div>";
    }
    // Band-Filter nur für die Funk-Ansicht – „SSIDs & Clients“ zeigt immer alle Clients
    d = Object.assign({}, d, { foreign: (d.foreign || []).filter(inB), radios: d.radios.filter(inB) });
    // SSIDs + Clients
    h += "<!--T:cli-->";
    h += '<div class="cols"><div class="card"><h2>Ausgestrahlte SSIDs</h2>' + (d.ssids == null ? '<div class="empty">WLAN-Konfiguration nicht lesbar (Rechte?).</div>' : d.ssids.length ? "<div class='tw'><table><thead><tr><th>SSID</th><th>Bänder</th><th>Sicherheit</th><th>VLAN</th><th class='r'>Clients</th></tr></thead><tbody>" + d.ssids.map((s) => '<tr class="tap"' + G({ view: "clients", title: s.ssid + " auf diesem AP", ui: { ssid: s.ssid, ap: d.d.mac } }) + '><td class="nm">' + esc(s.ssid) + (s.hidden ? ' <span class="badge">versteckt</span>' : "") + (s.maybe ? ' <span class="badge">Zuordnung offen</span>' : "") + "</td><td>" + (s.bands.length ? s.bands.map((b) => '<span class="sq" style="display:inline-block;width:9px;height:9px;border-radius:2px;background:' + BAND[b][1] + '"></span> ' + bandTxt(b)).join("&nbsp; ") : "–") + "</td><td>" + esc(s.auth || "–") + "</td><td>" + esc(s.vlan || "–") + '</td><td class="r num">' + s.clients + "</td></tr>").join("") + "</tbody></table></div>" : '<div class="empty">Keine SSIDs.</div>') + "</div>";
    h += '<div class="card"><h2' + (d.clients.length ? ' class="tap"' + G({ view: "clients", title: "Clients an " + d.d.name, ui: { ap: d.d.mac } }) : "") + ">Verbundene Clients <span class='sub'>" + d.clients.length + "</span></h2>" + (d.clients.length ? '<div style="max-height:340px;overflow-y:auto">' + d.clients.sort((a, b) => (a.rssi || -200) - (b.rssi || -200)).map((c) => '<div class="item tap"' + G({ view: "client", id: c.mac, title: c.name }) + '><span class="dot ' + rssiCls(c.rssi) + '"></span><div class="tx"><div class="tt">' + esc(c.name) + '</div><div class="dd">' + esc([c.ssid, bandTxt(c.band), c.os || c.mfr].filter(Boolean).join(" · ")) + '</div></div><div class="tm num">' + (c.rssi != null ? c.rssi + " dBm" : "") + '</div><span class="chev"></span></div>').join("") + "</div>" : '<div class="empty">Keine Clients verbunden.</div>') + "</div></div>";
    // Nachbarn + SLE
    h += "<!--T:rf-->";
    const nb = d.radios.filter((r) => r.neighbors && r.neighbors.length);
    h += '<div class="cols"><div class="card"><h2>Eigene Nachbar-APs <span class="sub">RRM, wie gut sie sich hören</span></h2>' + (nb.length ? nb.map((r) => '<div class="sec">' + bandTxt(r.band) + "</div>" + r.neighbors.slice(0, 8).map((x) => '<div class="item' + (x.id ? " tap" : "") + '"' + (x.id ? G({ view: "device", id: x.id, title: x.name }) : "") + '><span class="dot ' + rssiCls(x.rssi) + '"></span><div class="tx"><div class="tt">' + esc(x.name) + '</div></div><div class="tm num">' + x.rssi + " dBm</div></div>").join("")).join("") : '<div class="empty">Keine RRM-Nachbarn gemeldet.</div>')
      + '<div class="sec">Fremde WLANs, am stärksten von diesem AP gehört</div>' + (d.rogueErr ? '<div class="empty">Nicht verfügbar.</div>' : d.foreign.length ? d.foreign.slice(0, 15).map((x) => '<div class="item"><span class="dot ' + rssiCls(x.rssi) + '"></span><div class="tx"><div class="tt">' + esc(x.ssid) + '</div><div class="dd num">' + esc(x.bssid) + " · " + esc(venTxt(x)) + " · Kanal " + esc(x.ch) + (x.aps > 1 ? " · von " + x.aps + " APs gehört" : "") + '</div></div><div class="tm num">' + (x.rssi != null ? x.rssi + " dBm" : "") + "</div></div>").join("") + (d.foreign.length > 15 ? '<div class="muted" style="font-size:13px;padding-top:6px">… und ' + (d.foreign.length - 15) + " weitere</div>" : "") : '<div class="empty">Keine fremden WLANs (24 h).</div>') + "</div>";
    h += '<div class="card"><h2>Erfahrung an diesem AP <span class="sub">SLE · ' + spanTxt() + "</span></h2>" + sleCards(d.sle) + "</div></div>";
    return h;
  }
  // Erklärungen zu einem Problem: aus den bekannten Themen (src k) oder in Mist am Alarm hinterlegt (src c). kI = Symbol zum Antippen, kCard = ausgeschrieben
  const kRow = (x) => { const S = { clr: "in Mist bestätigt" }, day = (t) => new Date(t).toLocaleString(LOC, { dateStyle: "short", timeStyle: "short" });
    return '<div class="kne"><b>' + esc(x.t) + "</b>" + (x.src === "c"
      ? (x.note ? "<p>" + esc(x.note) + "</p>" : "") + '<div class="fsub">' + [x.st ? "<span>" + S[x.st] + "</span>" + " " + day(x.at) : "<span>Notiz aus Mist</span>", x.user ? "<span>bestätigt von</span> " + esc(x.user) : ""].filter(Boolean).join(" · ") + "</div>"
      : "<p>" + (x.c ? esc(x.c) : "<span>Bekannt, ohne Kommentar</span>") + '</p><div class="fsub">' + (x.st === "due" ? '<span class="ivw">Review fällig seit</span> ' : "<span>Review am</span> ") + ivDay(x.r) + (x.st === "more" ? ' · <span class="ivw">' + esc(x.why) + "</span>" : "") + "</div>") + "</div>"; };
  const kL = (l) => [].concat(l || []).filter(Boolean);
  const kI = (l) => { l = kL(l); return l.length ? '<button class="kni' + (l.some((x) => /due|more/.test(x.st)) ? " due" : "") + '" aria-label="Erklärung anzeigen" data-kn="' + esc(JSON.stringify(l)) + '" onclick="event.stopPropagation();kPop(this)">i</button>' : ""; };
  const kCard = (l) => (kL(l).length ? '<div class="card"><h2>Erklärung</h2>' + kL(l).map(kRow).join("") + "</div>" : "");
  window.kPop = (e) => { const p = $("knP"); p.innerHTML = '<div class="knb" onclick="event.stopPropagation()">' + JSON.parse(e.dataset.kn).map(kRow).join("") + '<button class="btn" onclick="document.getElementById(\'knP\').classList.remove(\'on\')">Schließen</button></div>'; p.classList.add("on"); };
  // Bekannte Themen: Fragen vor dem PDF-Bericht und Verwaltung in den Einstellungen. Eingaben stehen in v.ui.e, bis der Knopf unten sie abschickt
  const ivTop = () => stack[stack.length - 1], ivE = (v, x) => (v.ui.e || (v.ui.e = {}))[x.i] || { on: x.st === "ok" || !v.data.ask, c: x.c || "", r: !x.r || (x.st === "due" && v.data.ask) ? v.data.def : x.r };
  // i = ein Thema oder "g…" = alle Switches einer Gruppe
  const ivIds = (i) => (typeof i === "string" ? ivTop().ui.gi[i] : [i]), ivPut = (i, o) => { const v = ivTop(); v.ui.e = v.ui.e || {}; ivIds(i).forEach((n) => { v.ui.e[n] = Object.assign({}, ivE(v, v.data.list[n]), { ch: 1 }, o); }); return v; };
  window.ivOn = (i, on) => { const v = ivTop(), ids = ivIds(i), dif = ids.filter((n) => ivE(v, v.data.list[n]).on !== !!on); if (!dif.length) return on ? ivOpen(i) : undefined; dif.forEach((n) => { ivPut(n, { on: !!on }); if (!on && v.data.ask && v.data.list[n].st !== "ok") v.ui.e[n].ch = 0; }); if (on) v.ui.op = i; renderTop(); };
  window.ivOpen = (i) => { const v = ivTop(); v.ui.op = v.ui.op === i ? null : i; renderTop(); };
  window.ivMore = (i, on) => { const u = ivTop().ui; u.gx = Object.assign({}, u.gx, { [i]: !!on }); renderTop(); };
  window.ivC = (i, t) => { ivPut(i, { c: t, cd: 1 }); ivTop().ui.last = ivIds(i)[0]; };
  window.ivR = (i, r, draw) => { ivPut(i, { r }); if (draw) renderTop(); };
  window.ivSame = (i) => { const v = ivTop(), l = v.ui.e[v.ui.last]; ivPut(i, { c: l.c, cd: 1, r: l.r }); renderTop(); };
  window.ivGo = () => { const v = ivTop(), e = v.ui.e || {}; if (v.ui.busy) return; v.ui.busy = 1; renderTop(); send("known", { ask: v.data.ask, l: Object.keys(e).filter((i) => e[i].ch).map((i) => ({ i: +i, on: e[i].on, c: e[i].cd ? e[i].c : null, r: e[i].r })) }); };
  window.ivDone = () => { const v = ivTop(); if (v && (v.view === "interview" || v.view === "known")) { v.ui.busy = 0; if (v.view === "interview") back(); else { v.ui.e = {}; v.ui.op = null; reloadTop(); } } };
  window.ivFail = () => { const v = ivTop(); if (v && v.ui.busy) { v.ui.busy = 0; renderTop(); } };
  const ivDay = (r) => { const p = String(r).split("-"); return p.length === 3 ? new Date(+p[0], p[1] - 1, +p[2], 12).toLocaleDateString(LOC, { day: "2-digit", month: "2-digit", year: "numeric" }) : "–"; };
  // Einzelheiten zu einem Thema: drei Zeilen, der Rest auf Wunsch. Antippen öffnet Port, Gerät oder Alarm, die Antworten bleiben stehen
  const ivDet = (v, x) => { const l = x.l || [], al = (v.ui.dx || {})[x.i]; return l.length ? '<div class="ivd">' + l.slice(0, al ? l.length : 3).map((p) => '<div class="ivp' + (p.v ? " tap\"" + G(p.v === "alarms" ? { view: "alarms", title: "Alarme", ui: { open: p.id } } : { view: p.v, id: p.id, title: p.t }) : '"') + '><div class="tx"><b>' + esc(p.t) + "</b>" + (p.err ? ' <span class="ive">' + esc(p.err) + "</span>" : "") + '<div class="fsub">' + [p.nb ? "<span>" + esc(p.nb) + "</span>" : "", p.desc ? "<span>" + esc(p.desc) + "</span>" : ""].concat((p.x || []).map((y) => "<span>" + esc(y) + "</span>")).filter(Boolean).join(" · ") + "</div></div>" + (p.v ? '<span class="chev"></span>' : "") + "</div>").join("") + (l.length > 3 ? chip(al ? "Weniger zeigen" : "Alle " + l.length + " zeigen", false, "ivAll(" + x.i + ")") : "") + "</div>" : ""; };
  window.ivAll = (i) => { const u = ivTop().ui; u.dx = Object.assign({}, u.dx, { [i]: !(u.dx || {})[i] }); renderTop(); };
  const ivRow = (v, x, sub) => {
    const d = v.data, e = ivE(v, x), i = x.i, op = e.on && v.ui.op === i;
    const was = x.st === "due" ? "<span>Review fällig seit</span> " + ivDay(x.r) : x.st === "more" ? "<span>" + esc(x.why) + "</span>" : "";
    return '<div class="ivr"><div class="ivh"><span class="dot ' + x.tone + '"></span><div class="tx"><div class="tt">' + (sub && x.sw ? esc(x.sw) + " · <span>" + fwCnt(x.n, "Port", "Ports") + "</span>" : esc(x.t)) + "</div>" + (x.d && x.l.length > 3 ? '<div class="fsub num">' + esc(x.d) + "</div>" : "") + (was ? '<div class="fsub ivw">' + was + "</div>" : "")
      + (e.on && !op ? '<div class="fsub tap" onclick="ivOpen(' + i + ')"><span class="ivc">' + (e.c ? esc(e.c) : "<span>ohne Kommentar</span>") + "</span> · <span>Review</span> " + ivDay(e.r) + " · <span>ändern</span></div>" : !e.on && x.c && x.st !== "ok" ? '<div class="fsub"><span>Bisheriger Kommentar:</span> <span class="ivc">' + esc(x.c) + "</span></div>" : "")
      + '</div><div class="seg ivs"><button class="' + (e.on ? "" : "on") + '" onclick="ivOn(' + i + ',0)">' + (d.ask ? "Offen" : "Löschen") + '</button><button class="' + (e.on ? "on" : "") + '" onclick="ivOn(' + i + ',1)">' + (d.ask ? "Bekannt" : "Behalten") + "</button></div></div>"
      + ivDet(v, x) + (op ? ivForm(v, i, e) : "") + "</div>";
  };
  const ivForm = (v, i, e) => { const d = v.data, q1 = typeof i === "string" ? "'" + i + "'" : i, last = v.ui.last != null && !ivIds(i).includes(v.ui.last) && (v.ui.e || {})[v.ui.last];
    return '<div class="ivf"><textarea rows="2" maxlength="500" placeholder="Kommentar, z. B. Update ist für das nächste Wartungsfenster geplant" oninput="ivC(' + q1 + ',this.value)">' + esc(e.c) + '</textarea><div class="chips"><span class="ivl">Review</span><input type="date" min="' + d.min + '" value="' + esc(e.r) + '" onchange="ivR(' + q1 + ',this.value,1)">'
      + d.q.map((q) => chip(q[0] === 12 ? "1 Jahr" : q[0] === 1 ? "1 Monat" : q[0] + " Monate", e.r === q[1], "ivR(" + q1 + ",'" + q[1] + "',1)")).join("") + (last && last.on && last.c && (last.c !== e.c || last.r !== e.r) ? chip("Kommentar von eben", false, "ivSame(" + q1 + ")") : "") + "</div></div>"; };
  // Dasselbe Thema an mehreren Switches: eine Antwort für alle oder, aufgeklappt, je Switch
  const ivGrp = (v, l, no) => {
    const d = v.data, g = "g" + l[0].g + no, E = l.map((x) => ivE(v, x)), on = E.filter((e) => e.on).length, al = on === l.length, op = al && v.ui.op === g, mo = (v.ui.gx || {})[g] == null ? !!d.ask && !no && l.length <= 3 : v.ui.gx[g], sm = (k) => (E.every((e) => e[k] === E[0][k]) ? E[0][k] : ""), n = l[0].n == null ? null : l.reduce((s, x) => s + x.n, 0), gt = l[0].gt[0], e = { c: sm("c"), r: sm("r") };
    (v.ui.gi = v.ui.gi || {})[g] = l.map((x) => x.i);
    return '<div class="ivr"><div class="ivh"><span class="dot ' + l[0].tone + '"></span><div class="tx"><div class="tt">' + esc(n == null ? gt[0].toUpperCase() + gt.slice(1) : nf(n) + " " + gt) + '</div><div class="fsub"><span>' + l.length + " Switches</span>" + (on && !al ? " · <span>" + on + (d.ask ? " bekannt" : " behalten") + "</span>" : "") + (al && !op ? ' · <span class="tap" onclick="ivOpen(\'' + g + '\')">' + (e.c ? '<span class="ivc">' + esc(e.c) + "</span>" : E.some((x) => x.c) ? "<span>verschiedene Kommentare</span>" : "<span>ohne Kommentar</span>") + (e.r ? " · <span>Review</span> " + ivDay(e.r) : "") + " · <span>ändern</span></span>" : "") + "</div>"
      + '</div><div class="seg ivs"><button class="' + (on ? "" : "on") + '" onclick="ivOn(\'' + g + '\',0)">' + (d.ask ? "Alle offen" : "Alle löschen") + '</button><button class="' + (al ? "on" : "") + '" onclick="ivOn(\'' + g + '\',1)">' + (d.ask ? "Alle bekannt" : "Alle behalten") + "</button></div></div>" + (op ? ivForm(v, g, e) : "")
      + '<div class="ivgb">' + chip(mo ? "Switches ausblenden" : "Je Switch antworten", !!mo, "ivMore('" + g + "'," + (mo ? 0 : 1) + ")") + "</div>" + (mo ? '<div class="ivg">' + l.map((x) => ivRow(v, x, 1)).join("") + "</div>" : "") + "</div>";
  };
  const ivView = (d, v) => {
    const card = (t, l, s) => (l.length ? '<div class="card"><h2>' + t + ' <span class="sub">' + (s || "") + "</span></h2>" + ivRows(l, t) + "</div>" : ""), ivRows = (l, t) => l.map((x) => { const m = x.g ? l.filter((y) => y.g === x.g) : [x]; return m.length < 2 ? ivRow(v, x) : m[0] === x ? ivGrp(v, m, x.st === "ok" ? 1 : 0) : ""; }).join(""), nw = d.list.filter((x) => x.st !== "ok"), ok = d.list.filter((x) => x.st === "ok");
    const go = (t) => '<div class="ivb"><button class="btn pri"' + (v.ui.busy ? " disabled" : "") + ' onclick="ivGo()">' + (v.ui.busy ? "Einen Moment …" : t) + "</button></div>";
    const cl = d.cl === "off" ? '<div class="note">iCloud ist für Scriptable nicht verfügbar. Die Antworten liegen nur auf diesem Gerät.</div>' : d.cl === "part" ? '<div class="note">Antworten von einem anderen Gerät sind noch nicht aus iCloud geladen. Bitte gleich noch einmal öffnen.</div>' : d.cl === "ok" && !d.ask ? '<div class="note">Gespeichert in iCloud, im Scriptable-Ordner „Mist Dashboard“. Deine anderen Geräte übernehmen die Antworten von dort.</div>' : "";
    if (!d.ask) return d.list.length ? '<div class="ltx">Diese Themen gelten bis zum Review-Datum als bekannt. Ihr Kommentar steht in jedem neuen Bericht dieser Site.</div>' + card("Review fällig", nw) + card("Bekannt", ok) + cl + go("Speichern") : '<div class="card"><div class="empty">Noch keine bekannten Themen. Beim Erstellen eines PDF-Berichts fragt das Dashboard danach.</div></div>' + cl;
    return '<div class="ltx">Welche Themen sind dir schon bewusst? Bekannte Themen bekommen einen Kommentar und ein Review-Datum. Bis dahin steht der Kommentar in jedem neuen Bericht, ohne dass du erneut gefragt wirst.</div>'
      + card("Punkte im Bericht", nw) + card("Schon bekannt", ok, "keine Antwort nötig") + cl + go("PDF-Bericht erstellen");
  };
  function switchBody(d, u) {
    const ports = d.ports;
    if (d.portErr) return '<div class="card"><div class="empty">Port-Statistik nicht verfügbar.</div></div>';
    const up = ports.filter((p) => p.up).length, sel = u.port;
    let h = '<div class="card"><h2>Ports <span class="sub">' + up + " von " + ports.length + " aktiv" + (d.poeTotal ? " · PoE " + d.poeTotal.toLocaleString(LOC, { maximumFractionDigits: 1 }) + " W" : "") + "</span></h2>";
    h += faceplate(ports, sel, d.d && d.d.model);
    h += '<div class="legend"><span><i class="fled g"></i>Link aktiv</span><span><i class="fled w"></i>Link aktiv, Fehler</span><span><i class="fled"></i>inaktiv</span><span><i class="fled d"></i>deaktiviert</span><span>⚡ PoE</span><span class="muted">Port antippen = Details</span></div>';
    const show = sel ? ports.filter((p) => p.id === sel) : ports;
    h += "<div class='tw'><table><thead><tr><th>Port</th><th>Status</th><th>Profil / Konfiguration</th><th>Beschreibung</th><th>LLDP-Nachbar</th><th class='r'>PoE</th><th>STP</th><th class='r'>Fehler</th><th class='r'>Durchsatz ↓ / ↑</th></tr></thead><tbody>"
      + show.map((p) => '<tr' + (p.nbId ? ' class="tap"' + G({ view: "device", id: p.nbId, title: p.nbName }) : "") + '><td class="num"><b>' + esc(p.id) + "</b>" + kI(p.kn) + (p.uplink ? ' <span class="badge">Uplink</span>' : "") + '</td><td><span class="dot ' + (p.disabled ? "n" : p.up ? "g" : "n") + '"></span> ' + (p.disabled ? "deaktiviert" : p.up ? (p.speed ? (p.speed >= 1000 ? p.speed / 1000 + " G" : p.speed + " M") : "aktiv") + (p.duplex === false ? " HD" : "") : "inaktiv") + "</td><td>" + esc(p.usage || "–") + (p.cfgSrc === "Gerät" ? ' <span class="badge">Geräte-Override</span>' : "") + '</td><td class="nm" style="max-width:160px">' + esc(p.desc || "–") + '</td><td class="nm" style="max-width:240px">' + (p.nbName ? (p.nbId ? '<span class="link">' : "") + esc(p.nbName) + (p.nbId ? " ›</span>" : "") + '<br><span class="muted" style="font-size:12px">' + esc(p.nbPort || p.nbMac) + "</span>" : p.wired ? p.wired + " Client" + (p.wired > 1 ? "s" : "") : p.macs ? p.macs + " MAC" + (p.macs > 1 ? "s" : "") : "–") + '</td><td class="r num">' + (p.poe != null ? p.poe.toLocaleString(LOC) + " W" : "–") + "</td><td>" + esc(p.stp || "–") + '</td><td class="r num"' + (p.rxErr + p.txErr ? ' style="color:var(--badT)"' : "") + ">" + nf(p.rxErr + p.txErr) + '</td><td class="r num">' + (p.up ? bps(p.rxBps) + " / " + bps(p.txBps) : "–") + "</td></tr>"
        + (sel ? '<tr><td colspan="9">' + kv([["Profil (Usage)", esc(p.usage)], ["Konfiguriert über", esc(p.cfgSrc)], ["PoE-Modus", esc(p.poeMode)], ["802.1X-Status", esc(p.auth)], ["Gelernte MACs", nf(p.macs)], ["LAN-Clients (1 h)", nf(p.wired)], ["Nachbar-MAC", esc(p.nbMac)], ["Transceiver", esc(p.xcvr)], ["Zuletzt geflappt", p.flapped ? dt(p.flapped) + " · " + ago(p.flapped) : ""], ["RX- / TX-Fehler", nf(p.rxErr) + " / " + nf(p.txErr)]]) + '<div style="margin-top:8px"><button class="chip"' + G({ view: "port", id: d.d.id + "|" + p.id, title: "Port " + p.id }) + ">📈 Port-Verlauf ›</button></div></td></tr>" : "")).join("") + "</tbody></table></div></div>";
    return h;
  }
  window.renderTopPub = renderTop;
  // Favoriten: Stern oben rechts in Gerät und Client
  window.FAVK = new Set();
  const favKey = (v) => (v && v.view === "device" ? "d:" + v.id : v && v.view === "client" ? "c:" + v.id : null);
  function updFav() {
    const v = stack[stack.length - 1], k = favKey(v), b = $("dFav"); if (!b) return;
    b.style.display = k ? "" : "none"; if (!k) return;
    const on = FAVK.has(k); b.classList.toggle("on", on); $("dFavT").textContent = on ? "Favorit ✓" : "Favorit";
  }
  window.updFav = updFav;
  window.favTap = () => {
    const v = stack[stack.length - 1], k = favKey(v); if (!k) return;
    const on = !FAVK.has(k); if (on) FAVK.add(k); else FAVK.delete(k); updFav();
    send("fav", { k: k[0], id: v.id, on });
    toast(on ? "Als Favorit angepinnt – erscheint in der Übersicht" : "Favorit entfernt", "ok");
  };

  // ---------- Geführte Tour (Demo) ----------
  const TOUR = [
    [null, "Übersicht", "Willkommen im Mist-Dashboard! Die Übersicht zeigt den Zustand einer Site auf einen Blick: Geräte, Clients, Service Levels, Events, Funk und Applikationen. Jede Kachel und jede Karte lässt sich antippen."],
    [{ view: "sites", title: "Alle Sites" }, "Alle Sites", "Über den Knopf „Site“ siehst du alle Sites der Organisation nebeneinander. Sites mit Problemen stehen vorne und nennen den Grund. Antippen öffnet das Dashboard der Site."],
    [{ view: "sle", title: "Service Levels" }, "Service Levels", "Die Service Levels von Mist zeigen, wie gut das WLAN für die Nutzer funktioniert, z. B. Verbindungsaufbau, Abdeckung und Durchsatz, jeweils mit den Ursachen."],
    [{ view: "clients", title: "WLAN-Clients" }, "WLAN-Clients", "Alle verbundenen Clients mit Signal, Band, SSID und Access Point. Suchen, filtern und sortieren geht direkt in der Liste."],
    [{ view: "client", id: "aa0000000002", title: "Client", ui: { tab: "hist" } }, "Ein einzelner Client", "Der Verlauf eines Clients: Datenrate, Signalstärke und an welchen Access Points er wann verbunden war. Im Diagramm waagerecht ziehen zoomt in den Zeitraum."],
    [{ view: "events", title: "Events", ui: { tab: "fail" } }, "Events & Onboarding", "Fehlgeschlagene Verbindungen nach Art: falsches Passwort, DHCP, DNS oder Band Steering. Jedes Ereignis hat eine Erklärung in Klartext."],
    [{ view: "timeline", title: "Ereignis-Zeitleiste" }, "Ereignis-Zeitleiste", "Alarme, Funkereignisse, Geräte- und Client-Events auf einer Zeitachse. So siehst du, was gleichzeitig passiert ist."],
    [{ view: "device", id: "ap1", title: "Access Point", ui: { tab: "rf" } }, "Access Point", "Jeder Access Point zeigt seine Funkmodule, die Kanalauslastung nach Ursache, Kanalwechsel und seinen Zustand im Zeitverlauf."],
    [{ view: "rf", title: "Funkumgebung", ui: { tab: "spec" } }, "Funkumgebung: Spektrum", "Das Spektrum zeigt jeden Sender über seine Kanalbreite: eigene Funkmodule unten, fremde Netze als Flächen. Ein Filter für SSIDs hilft bei der Suche."],
    [{ view: "apps", title: "Applikationen" }, "Applikationen", "Welche Applikationen im Netz genutzt werden, nach Kategorie, Access Point, SSID und Client."],
    [{ view: "device", id: "sw1", title: "Switch", ui: { tab: "ports" } }, "Switch und Ports", "Switches zeigen jeden Port mit Status, PoE, Profil und LLDP-Nachbar. Ein Port lässt sich für Details antippen."],
    [{ view: "port", id: "sw1|ge-0/0/5", title: "Port ge-0/0/5" }, "Port-Verlauf", "Für jeden Port: Link-Abbrüche, Durchsatz und Fehler im Zeitverlauf."],
    [{ view: "minis", title: "Marvis Minis" }, "Marvis Minis", "Die automatischen Tests von Marvis Minis (DHCP, DNS, Gateway, Anwendungen) mit Ergebnissen je VLAN. Tests lassen sich auch direkt starten."],
    [null, "Fertig!", "Das war die Tour. Im Demo-Modus kannst du jetzt alles selbst antippen. Unter Einstellungen → Demo & Tour startest du die Tour erneut oder verbindest dich mit deinem Mist-Konto."],
  ];
  const TOUR_MS = 10000; let tourI = -1, tourT = null, tourPaused = false;
  function tourShow(nav) {
    const s = TOUR[tourI], el = $("tour");
    if (nav) { if (s[0]) { stack.length = 0; go(JSON.parse(JSON.stringify(s[0]))); } else home(); }
    el.innerHTML = '<div class="tt"><b>' + esc(s[1]) + '</b><span class="muted num" style="font-size:12.5px">' + (tourI + 1) + " / " + TOUR.length + '</span></div><div class="tx">' + esc(s[2]) + "</div>"
      + '<div class="tb"><button class="chip" onclick="tourGo(-1)"' + (tourI ? "" : " disabled") + '>◀</button><button class="chip on" onclick="tourPause()">' + (tourPaused ? "▶ Weiter" : "⏸ Pause") + '</button><button class="chip" onclick="tourGo(1)">' + (tourI === TOUR.length - 1 ? "Ende" : "▶") + '</button><span style="flex:1"></span><button class="chip" onclick="tourEnd()">✕ Beenden</button></div>'
      + '<div class="tp"><i style="animation-duration:' + TOUR_MS + 'ms"></i></div>';
    el.style.display = "block"; el.classList.toggle("paused", tourPaused);
    clearTimeout(tourT); if (!tourPaused) tourT = setTimeout(() => tourGo(1), TOUR_MS);
  }
  window.startTour = () => { tourI = 0; tourPaused = false; tourShow(true); };
  window.tourGo = (d) => { const n = tourI + d; if (n >= TOUR.length) return tourEnd(); if (n < 0) return; tourI = n; tourPaused = false; tourShow(true); };
  window.tourPause = () => { tourPaused = !tourPaused; tourShow(false); };
  window.tourEnd = () => { clearTimeout(tourT); tourI = -1; $("tour").style.display = "none"; };
  // Antippen außerhalb der Tour-Karte pausiert die Tour
  document.addEventListener("click", (e) => { if (tourI >= 0 && !tourPaused && !e.target.closest("#tour") && !e.target.closest(".demoBadge")) { tourPaused = true; tourShow(false); } }, true);

  // ---------- Englische Oberfläche: Texte beim Einfügen übersetzen ----------
  if (window.LANG === "en") {
    const D = window.I18N.dict, RX = window.I18N.rx.map(([a, f, b]) => [new RegExp(a, f), b]);
    const seg = (t) => { const k = t.trim(); if (!k) return t; if (D[k] != null) return t.replace(k, D[k]); for (const [re, rep] of RX) { re.lastIndex = 0; if (re.test(k)) { re.lastIndex = 0; return t.replace(k, k.replace(re, rep).replace(/§([^§]*)§/g, (m, x) => (D[x] != null ? D[x] : x))); } } return t; };
    const text = (t) => { if (!t || !/[A-Za-zÄÖÜäöüß]/.test(t)) return t; const w = seg(t); if (w !== t) return w; return t.indexOf(" · ") >= 0 ? t.split(" · ").map(seg).join(" · ") : t; };
    const node = (n) => {
      if (n.nodeType === 3) { const v = text(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; }
      if (n.nodeType !== 1 || n.tagName === "SCRIPT" || n.tagName === "STYLE" || n.tagName === "CODE") return;
      ["placeholder", "title", "aria-label"].forEach((a) => { if (n.hasAttribute(a)) { const v = text(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v); } });
      n.childNodes.forEach(node);
    };
    new MutationObserver((ms) => ms.forEach((m) => { if (m.type === "characterData") node(m.target); else m.addedNodes.forEach(node); })).observe(document.body, { childList: true, subtree: true, characterData: true });
    node(document.body);
    window.trDebug = () => { const out = new Set(); const walk = (n) => { if (n.nodeType === 3) { const t = n.nodeValue.trim(); if (t) out.add(t); } else if (n.nodeType === 1 && n.tagName !== "SCRIPT" && n.tagName !== "STYLE") { if (n.getAttribute("placeholder")) out.add(n.getAttribute("placeholder")); n.childNodes.forEach(walk); } }; walk(document.body); return [...out]; };
  }

  // ---------- Nach rechts wischen = zurück (folgt dem Finger wie bei iOS) ----------
  (function swipeBack() {
    const el = $("detail");
    let sx = 0, sy = 0, dx = 0, t0 = 0, decided = false, active = false, blocked = false;
    const reset = () => { el.style.transition = ""; el.style.transform = ""; el.style.boxShadow = ""; };
    el.addEventListener("touchstart", (e) => {
      if (!stack.length || e.touches.length > 1) { blocked = true; return; }
      const t = e.touches[0]; sx = t.clientX; sy = t.clientY; dx = 0; t0 = Date.now(); decided = false; active = false;
      // in seitlich scrollbaren Tabellen nur vom linken Rand aus wischen
      const sc = e.target.closest(".tw,[style*='overflow-x']");
      blocked = !!(sc && sc.scrollWidth > sc.clientWidth + 2 && sx > 30) || !!e.target.closest("input") || (!!e.target.closest(".ts") && sx > 30);
    }, { passive: true });
    el.addEventListener("touchmove", (e) => {
      if (blocked || !stack.length) return;
      const t = e.touches[0], x = t.clientX - sx, y = t.clientY - sy;
      if (!decided) { if (Math.abs(x) < 10 && Math.abs(y) < 10) return; decided = true; active = x > 0 && Math.abs(x) > Math.abs(y) * 1.3; if (active) el.style.transition = "none"; }
      if (!active) return;
      e.preventDefault();
      dx = Math.max(0, x);
      el.style.transform = "translateX(" + dx + "px)";
      el.style.boxShadow = "-12px 0 30px rgba(0,0,0,.45)";
    }, { passive: false });
    const end = () => {
      if (!active) return; active = false;
      const fast = dx / Math.max(1, Date.now() - t0) > 0.5 && dx > 40;
      el.style.transition = "transform .25s cubic-bezier(.2,.8,.2,1)";
      if (dx > el.clientWidth * 0.3 || fast) {
        el.style.transform = "translateX(100%)";
        setTimeout(() => {
          el.style.transition = "none";
          const more = stack.length > 1;
          back();
          if (more) { el.style.transform = "translateX(0)"; void el.offsetWidth; }
          reset();
        }, 250);
      } else { el.style.transform = "translateX(0)"; setTimeout(reset, 260); }
    };
    el.addEventListener("touchend", end);
    el.addEventListener("touchcancel", end);
  })();
  // ---------- Lange drücken = kopieren ----------
  // Eine Angabe wird sofort kopiert, bei mehreren (Zeile einer Liste, Gerät der Topologie) erscheint eine Auswahl. Kopiert wird, was die Oberfläche kennt, im anonymen Modus also der Platzhalter
  (function pressCopy() {
    const MS = 500, isMac = (t) => /^([0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i.test(t), isIp = (t) => /^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/.test(t) || (/^[0-9a-f:]+(\/\d{1,3})?$/i.test(t) && (/::/.test(t) || t.split(":").length === 8) && t.length > 3);
    // Sichtbarer Text ohne Zusatzzeile, Statuspunkt und Pfeil eines Verweises
    const plain = (el) => { const c = el.cloneNode(true); c.querySelectorAll(".fsub,.kni,svg,button,.badge,.sbd").forEach((x) => x.remove()); c.querySelectorAll("br").forEach((x) => x.replaceWith("\n")); return c.textContent.replace(/\s*[›↗]\s*$/, "").replace(/[ \t]+/g, " ").trim(); };
    const words = (el) => { const o = []; (function w(n) { if (n.nodeType === 3) o.push(...n.nodeValue.split(/[\s·,;()„“|→]+/)); else n.childNodes.forEach(w); })(el); return o; };
    function values(t) {
      const out = [], add = (l, x) => { x = String(x == null ? "" : x).trim(); if (isMac(x)) l = "MAC-Adresse"; if (x && x !== "–" && !out.some((o) => o[1].toLowerCase() === x.toLowerCase())) out.push([l, x]); };
      const v = stack[stack.length - 1], d = (v && v.data) || {};
      const full = (x) => { add("Name", x.name || x.nb); add("IP-Adresse", x.ip); if (x.mac) add("MAC-Adresse", /^[0-9a-f]{12}$/i.test(x.mac) ? fmac(x.mac) : x.mac); add("Seriennummer", x.serial); };
      if (t.closest("input,select,textarea,button,.ts,.seg,.sw,.srow,#tour,#knP,.rj,th")) return out;
      if (t.closest("#dTitle")) { if (v && /^(client|device)$/.test(v.view)) add("Name", v.title); return out; }
      const f = t.closest(".fact"); if (f) { add(plain(f.querySelector(".l")), plain(f.querySelector(".v"))); return out; }
      const k = t.closest(".kv>div"); if (k) { const i = [...k.parentNode.children].indexOf(k), q = k.parentNode.children; add(plain(q[i - (i % 2)]), plain(q[i - (i % 2) + 1])); return out; }
      const n = t.closest(".tn[data-i]"); if (n) { const x = !n.classList.contains("tg") && (d.nodes || [])[n.dataset.i]; if (x) full(x); return out; }
      // Zeile: Name und Kennung aus dem Verweis, der Rest aus den Daten der Ansicht oder aus dem Text
      const row = t.closest("tr,.item,.dvr"), g = t.closest("[data-go]") || (row && row.querySelector("[data-go]")); let o = null; if (g) try { o = JSON.parse(g.dataset.go); } catch (e) {}
      const known = o && /^(client|device)$/.test(o.view) && o.id;
      if (known) {
        const x = ["list", "wired"].reduce((a, key) => a || (Array.isArray(d[key]) && d[key].find((y) => y && (o.view === "client" ? y.mac === o.id && !y.type : y.id === o.id && y.type))), null);
        add("Name", o.title); if (x) full(x); else if (o.view === "client" && /^[0-9a-f]{12}$/i.test(o.id)) add("MAC-Adresse", fmac(o.id));
      }
      const box = row || g || t; if (!v || v.view !== "firmware") words(box).forEach((x) => { if (isMac(x)) add("MAC-Adresse", x); else if (isIp(x) && !(known && o.view === "device")) add("IP-Adresse", x); });
      if (!out.length && row) { const c = t.closest("td,.tt,.dd,.tm"); if (c) add("", plain(c).split("\n")[0]); }
      return out;
    }
    const copy = (x) => send("copy", { t: x }), hide = () => $("knP").classList.remove("on");
    let L = [], T = 0, x0 = 0, y0 = 0, eat = false;
    window.cpTap = (i) => { hide(); if (L[i]) copy(L[i][1]); };
    const stop = () => { clearTimeout(T); T = 0; };
    document.addEventListener("pointerdown", (e) => {
      stop(); eat = false; if (!e.isPrimary || e.button) return;   // zweiter Finger = Zoom
      let t = e.target; x0 = e.clientX; y0 = e.clientY;
      T = setTimeout(() => {
        T = 0; if (!t.isConnected) t = document.elementFromPoint(x0, y0);   // inzwischen neu gezeichnet
        if (!t) return; const l = values(t); if (!l.length) return; eat = true;
        const m = t.closest(".fact,.kv>div,.tn,tr,.item,.dvr") || t; m.classList.add("cpf"); setTimeout(() => m.classList.remove("cpf"), 450);
        if (l.length === 1) return copy(l[0][1]);
        L = l; const p = $("knP"); p.innerHTML = '<div class="knb" onclick="event.stopPropagation()"><div class="dcT">Kopieren</div><div class="dcL">' + l.map((x, i) => '<div class="srow tap" onclick="cpTap(' + i + ')"><span class="lb"><b>' + esc(x[1]) + "</b><small>" + esc(x[0]) + "</small></span></div>").join("") + '</div><button class="btn" onclick="document.getElementById(\'knP\').classList.remove(\'on\')">Abbrechen</button></div>'; p.classList.add("on");
      }, MS);
    }, true);
    document.addEventListener("pointermove", (e) => { if (T && Math.hypot(e.clientX - x0, e.clientY - y0) > 10) stop(); }, true);
    ["pointerup", "pointercancel"].forEach((k) => document.addEventListener(k, stop, true));   // Blättern meldet iOS als pointercancel
    // Nach dem Kopieren darf das Loslassen nichts öffnen
    document.addEventListener("click", (e) => { if (eat) { eat = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    document.addEventListener("contextmenu", (e) => { if (eat) e.preventDefault(); });
  })();
  window.stack = stack;
}

// ------------------------- Topologie ---------------------------------
// Aus LLDP: Nachbarn der Switch- und Gateway-Ports (stats/ports/search) und der LLDP-Nachbar jedes Access Points (lldp_stat).
// Der Weg ins Internet: Gateway der Site, sonst ein Router am Uplink-Port, sonst von Hand festgelegt.
const TOPO_ROUTER_RX = /router|gateway|firewall|fritz|modem|speedport|opnsense|pfsense|fortigate|palo|pa-\d|unifi.?(gw|dream)|\bsrx|\bssr|\bisr\d|\basr\d/i;
const topoC = { key: "", t: 0, v: null };
const rootKC = () => `${KCP}_root_${DEMO ? "demo" : CONFIG.SITE_ID}`;
function topoBuild(devs, ports) {
  const nodes = [], by = {}, mx = {}, nm = {}, links = [], lk = {};
  devs.filter((d) => ["ap", "switch", "gateway"].includes(d.type)).forEach((d) => {
    const n = devN(d), o = { id: n.id, type: n.type, name: n.name, model: n.model, ip: n.ip, mac: n.mac, on: n.on, dev: 1 };
    nodes.push(o); by[o.id] = o; if (n.mac) mx[n.mac] = o.id; [d.name, d.hostname].filter(Boolean).forEach((x) => (nm[String(x).toLowerCase()] = o.id));
  });
  const nodeFor = (mac, name) => {
    const m = rawMac(mac || ""), k = String(name || "").toLowerCase();
    if (m && mx[m]) return mx[m]; if (k && nm[k]) return nm[k];
    const id = "um|" + (m || k); if (!by[id]) { const o = { id, type: "um", nb: name || "", mac: m, on: null }; nodes.push(o); by[id] = o; if (m) mx[m] = id; if (k) nm[k] = id; }
    return id;
  };
  const add = (a, ap, b, bp, x) => {
    if (!a || !b || a === b) return;
    const key = a < b ? a + "|" + b : b + "|" + a; let l = lk[key];
    if (!l) { l = lk[key] = { a, b, ap: [], bp: [], speed: 0, h: "" }; links.push(l); }
    const mine = l.a === a, A = mine ? l.ap : l.bp, B = mine ? l.bp : l.ap;
    if (ap && !A.includes(ap)) A.push(ap); if (bp && !B.includes(bp)) B.push(bp);
    if (x.speed) l.speed = Math.max(l.speed, x.speed); if (x.h === "w" && !l.h) l.h = "w"; if (x.wan) l.wan = 1; if (x.upl) l.upl = mine ? a : b;
  };
  (ports || []).forEach((p) => {
    if (p.up === false || !(p.neighbor_mac || p.neighbor_system_name)) return;
    const a = mx[rawMac(p.mac || "")]; if (!a) return;
    add(a, p.port_id || "", nodeFor(p.neighbor_mac, p.neighbor_system_name), p.neighbor_port_desc || "", { speed: p.speed, h: (p.rx_errors || 0) + (p.tx_errors || 0) > 0 ? "w" : "", wan: /wan/i.test(p.port_usage || "") || (by[a] && by[a].type === "gateway" && /wan/i.test(p.port_id + " " + (p.port_desc || ""))), upl: !!p.uplink });
  });
  devs.filter((d) => d.type === "ap" && d.lldp_stat && (d.lldp_stat.system_name || d.lldp_stat.chassis_id)).forEach((d) => {
    const L = d.lldp_stat, e = (d.port_stat || {}).eth0 || {};
    add(d.id, "eth0", nodeFor(L.chassis_id, L.system_name), L.port_id || "", { speed: e.speed || 0 });
  });
  // Weg ins Internet
  let root = null; const pin = Keychain.contains(rootKC()) ? Keychain.get(rootKC()) : "";
  if (pin && by[pin]) root = { id: pin, how: "pin" };
  const gws = nodes.filter((n) => n.type === "gateway");
  if (!root && gws.length) { const g = gws.find((x) => x.on) || gws[0], w = links.find((l) => l.wan && (l.a === g.id || l.b === g.id)); root = { id: g.id, how: "gw", port: w ? (w.a === g.id ? w.ap : w.bp).join(", ") : "" }; if (w) { const o = by[w.a === g.id ? w.b : w.a]; if (o && o.type === "um") root = { id: o.id, how: "router" }; } }
  if (!root) { const u = links.find((l) => l.upl && by[l.upl === l.a ? l.b : l.a].type === "um"); if (u) root = { id: u.upl === u.a ? u.b : u.a, how: "port" }; }
  if (!root) { const r = nodes.find((n) => n.type === "um" && TOPO_ROUTER_RX.test(n.nb)); if (r && links.some((l) => l.a === r.id || l.b === r.id)) root = { id: r.id, how: "router" }; }
  if (!root) { const cnt = {}; links.forEach((l) => { cnt[l.a] = (cnt[l.a] || 0) + 1; cnt[l.b] = (cnt[l.b] || 0) + 1; }); const s = nodes.filter((n) => n.type === "switch").sort((a, b) => (cnt[b.id] || 0) - (cnt[a.id] || 0))[0]; if (s) root = { id: s.id, how: "none" }; }
  // Baum: Breitensuche vom Weg ins Internet, Access Points zuletzt, damit Switches nicht unter einem AP landen
  if (root) {
    const seen = new Set([root.id]); let q = [root.id];
    while (q.length) { const nx = []; q.forEach((id) => links.forEach((l, i) => { const o = l.a === id ? l.b : l.b === id ? l.a : null; if (!o || seen.has(o) || (by[id].type === "ap" && by[o].type !== "um")) return; seen.add(o); by[o].p = id; by[o].l = i; nx.push(o); })); q = nx; }
  }
  return { nodes, links, root, unk: 0 };
}
async function topoGet(tok, fresh) {
  const k = gKey() + CONFIG.SITE_ID + (Keychain.contains(rootKC()) ? Keychain.get(rootKC()) : "");
  if (!fresh && topoC.key === k && topoC.v && Date.now() - topoC.t < 300e3) return topoC.v;
  const [dv, pt] = await Promise.all([mist(tok, `${site()}/stats/devices?type=all&limit=1000`), mist(tok, `${site()}/stats/ports/search?limit=1000`).catch((e) => ({ _err: e.message }))]);
  if (Array.isArray(dv)) cache.devs = dv;
  const v = topoBuild(cache.devs, pt && pt._err ? [] : rows(pt)); v.portErr = pt && pt._err ? pt._err : "";
  Object.assign(topoC, { key: k, t: Date.now(), v }); return v;
}
// Weg vom Gerät ins Internet: [{id, name, type, me (eigener Port), ot (Port am oberen Gerät), speed}]
function topoPath(v, id) {
  const by = {}; v.nodes.forEach((n) => (by[n.id] = n)); const out = []; let n = by[id], g = 0, last = null;
  while (n && g++ < 40) { const l = n.p ? v.links[n.l] : null; last = n.id; out.push({ id: n.dev ? n.id : null, name: n.name || n.nb || (n.mac ? fmtMac(n.mac) : "Fremdgerät"), type: n.type, on: n.on, me: l ? (l.a === n.id ? l.ap : l.bp).join(", ") : "", ot: l ? (l.a === n.id ? l.bp : l.ap).join(", ") : "", speed: l ? l.speed : 0 }); n = by[n.p]; }
  return { list: out, end: !!(v.root && last === v.root.id), how: v.root ? v.root.how : "", port: v.root && v.root.port || "" };
}

// ------------------------- Suche über alle Sites ---------------------
// Verzeichnis aus den Listen der ganzen Organisation (Sites, Geräte, Clients der letzten 24 h), 5 Minuten gemerkt.
// Gesucht wird darin ohne weitere Abfrage; die gewählte Site kommt immer frisch aus der Übersicht.
const gIdx = { key: "", t: 0, raw: null, sites: 0, part: "", busy: null, push: false };
let gQ = "";
const gKey = () => (DEMO ? "demo" : CONFIG.API_HOST + CONFIG.ORG_ID);
const gFirst = (v) => (Array.isArray(v) ? v[0] : v) || "";
async function gLoad(tok) {
  const k = gKey(); if (gIdx.key === k && gIdx.raw && Date.now() - gIdx.t < 300e3) return;
  if (gIdx.busy === k) return; gIdx.busy = k; let part = "";
  const miss = (n) => (e) => { part = part ? part + ", " + n : n; console.log("Suche, " + n + ": " + e.message); return null; };
  try {
    const O = `/api/v1/orgs/${CONFIG.ORG_ID}`;
    const [st, dv, cl] = await Promise.all([mist(tok, `${O}/stats/sites?limit=1000`).catch(miss("Sites")), mist(tok, `${O}/stats/devices?type=all&limit=1000`).catch(miss("Geräte")), mist(tok, `${O}/clients/search?duration=1d&limit=1000`).catch(miss("Clients"))]);
    if (gKey() !== k) return;
    gIdx.raw = { sites: rows(st), devs: rows(dv), cli: rows(cl) };
    Object.assign(gIdx, { key: k, t: Date.now(), sites: gIdx.raw.sites.length, part });
  } catch (e) { console.log("Suche: " + e.message); gIdx.part = e.message; }
  finally { if (gIdx.busy === k) gIdx.busy = null; gIdx.push = true; }
}
function gDevI(d, sn) {
  const n = devN(d), sid = d.site_id || CONFIG.SITE_ID;
  return { k: ["ap", "switch", "gateway"].includes(n.type) ? n.type : "gateway", id: n.id, name: n.name, model: n.model, ip: n.ip, mac: n.mac, serial: n.serial, sid, site: sn[sid] || "", on: n.on };
}
function gCliI(c, sn) {   // Eintrag aus orgs/{org}/clients/search
  const mac = rawMac(c.mac), sid = c.site_id || gFirst(c.site_ids), mfg = c.mfg && c.mfg !== "Unknown" ? c.mfg : "";
  const name = c.last_hostname || gFirst(c.hostname) || c.last_username || gFirst(c.username) || (mfg ? mfg + " " + fmtMac(mac).slice(-8) : fmtMac(mac));
  return { k: "client", id: mac, name, model: [c.last_os || gFirst(c.os), mfg].filter(Boolean).join(" · "), ip: c.last_ip || gFirst(c.ip), mac, serial: "", sid, site: sn[sid] || "", on: null, ssid: c.last_ssid || gFirst(c.ssid), user: c.last_username || gFirst(c.username), ap: c.last_ap ? apName(c.last_ap) : "", seen: c.timestamp ? c.timestamp * 1000 : 0 };
}
function gList() {
  const S = CONFIG.SITE_ID, R = gIdx.key === gKey() && gIdx.raw ? gIdx.raw : { sites: [], devs: [], cli: [] }, sn = { [S]: siteInfo.name || "" };
  R.sites.forEach((s) => (sn[s.id] = s.name || s.id));
  const hasD = cache.devs.length > 0, here = new Set(cache.clients.map((c) => rawMac(c.mac)));
  return R.sites.map((s) => ({ k: "site", id: s.id, name: s.name || s.id, note: s.address || "", sid: s.id, site: s.name || "", on: null, devs: (s.num_ap || 0) + (s.num_switch || 0) + (s.num_gateway || 0), clients: s.num_clients }))
    .concat(cache.devs.map((d) => gDevI(Object.assign({}, d, { site_id: S }), sn)), R.devs.filter((d) => !hasD || d.site_id !== S).map((d) => gDevI(d, sn)))
    .concat(cache.clients.map((c) => { const n = cliN(c); return { k: "client", id: n.mac, name: n.name, model: [n.os, n.mfr].filter(Boolean).join(" · "), ip: n.ip, mac: n.mac, serial: "", sid: S, site: sn[S], on: true, ssid: n.ssid, user: n.user, ap: n.ap }; }))
    .concat(R.cli.filter((c) => c.mac && !here.has(rawMac(c.mac))).map((c) => { const x = gCliI(c, sn); if (x.sid === S) x.on = false; return x; }));
}
// Solange das Verzeichnis lädt, wird schon an der gewählten Site gesucht
function gFind(q) {
  const ready = !!(gIdx.key === gKey() && gIdx.raw), w = String(q).toLowerCase().split(/\s+/).filter(Boolean), n = {}, out = [], CAP = 60, S = CONFIG.SITE_ID;
  const base = { q, ready, hits: out, n, sites: gIdx.sites, part: gIdx.busy ? "" : gIdx.part, fail: !ready && !gIdx.busy };
  if (!w.length) return base;
  let l = gList();
  // Anonymer Modus: Es zählen die Ersatznamen, echte Namen führen zu keinem Treffer
  if (ANON) { aLearn(); l = l.map((x) => { aPseudo(x.k === "site" ? "site" : x.k === "client" ? "client" : "infra:" + x.k, x.name); if (x.site) aPseudo("site", x.site); if (x.serial) aPseudo("sn", x.serial); if (x.ssid) aPseudo("ssid", x.ssid); if (x.user) aPseudo(/@/.test(x.user) ? "mail" : "user", x.user); const y = toUI(x); y._id = x.id; y._mac = rawMac(y.mac || ""); return y; }); }
  const hex = (s) => s.replace(/[^0-9a-f]/g, ""), mx = w.map((s) => (/^[0-9a-f:.-]{4,}$/.test(s) && hex(s).length >= 4 ? hex(s) : ""));
  const fit = (x) => {
    const t = [x.name, x.model, x.ip, x.serial, x.ssid, x.user, x.k === "site" ? x.note : x.site].filter(Boolean).join(" ").toLowerCase(), m = ANON ? x._mac : x.mac;
    if (!w.every((s, i) => t.includes(s) || (mx[i] && m && m.includes(mx[i])))) return -1;
    return t.startsWith(w[0]) ? 0 : t.split(" ")[0].includes(w[0]) ? 1 : 2;
  };
  const kr = { site: 0, ap: 1, switch: 1, gateway: 1, client: 2 }, r = [];
  l.forEach((x) => { const s = fit(x); if (s >= 0) { n[x.k] = (n[x.k] || 0) + 1; r.push([kr[x.k], (x.sid === S ? 0 : 1) + s * 2 + (x.on === false ? 1 : 0), x]); } });
  r.sort((a, b) => a[0] - b[0] || a[1] - b[1] || String(a[2].name).localeCompare(String(b[2].name), undefined, { numeric: true }));
  const c = {}; r.forEach(([, , x]) => { if ((c[x.k] = (c[x.k] || 0) + 1) <= CAP) out.push(Object.assign({}, x, { cur: !x.sid || x.sid === S, mac: x.mac ? (ANON ? x.mac : fmtMac(x.mac)) : "" })); });
  return base;
}
const gHits = () => Object.assign(ANON ? gFind(gQ) : toUI(gFind(gQ)), { q: gQ });   // der Suchtext selbst bleibt, wie er getippt wurde

// ------------------------- Was hat sich geändert ---------------------
// Vergleicht den Stand der Geräte mit dem letzten Besuch dieser Site. Nutzt nur die Geräteliste, die die Übersicht ohnehin lädt.
// base = Stand des letzten Besuchs, cur = zuletzt gesehener Stand. Nach 30 Minuten Pause wird cur zur neuen Vergleichsbasis.
const CHG_GAP = 1800e3, chgC = { path: "", F: null, sum: null, list: [] };
const chgPath = () => fm.joinPath(fm.documentsDirectory(), `${KCP}_changes_${CONFIG.SITE_ID}.json`);
function chgSave() { if (DEMO) return; try { fm.writeString(chgC.path, JSON.stringify(chgC.F)); } catch (e) { console.log("Änderungen: " + e.message); } }
function chgDiff(A, B) {
  const out = [], gone = [], neu = [], add = (k, id, d, x) => out.push(Object.assign({ k, id, nb: d.n, type: d.t, model: d.m }, x || {}));
  Object.keys(A.d).forEach((id) => { if (!B.d[id]) gone.push(id); });
  Object.keys(B.d).forEach((id) => { if (!A.d[id]) neu.push(id); });
  // gleicher Name und Typ, andere Kennung: Gerät getauscht
  neu.slice().forEach((id) => { const b = B.d[id], g = gone.filter((x) => A.d[x].n === b.n && A.d[x].t === b.t); if (g.length !== 1) return; gone.splice(gone.indexOf(g[0]), 1); neu.splice(neu.indexOf(id), 1); add("ser", id, b, { s0: { serial: A.d[g[0]].sn || "" }, s1: { serial: b.sn || "" } }); });
  gone.forEach((id) => add("gone", "", A.d[id])); neu.forEach((id) => add("neu", id, B.d[id], { on: B.d[id].on }));
  Object.keys(B.d).forEach((id) => {
    const a = A.d[id], b = B.d[id]; if (!a) return; let fw = false;
    if (a.on && !b.on) add("off", id, b, { t: b.s || 0 }); if (!a.on && b.on) add("on", id, b);
    if (a.v && b.v && a.v !== b.v) { fw = true; add("ver", id, b, { v0: { ver: a.v }, v1: { ver: b.v } }); }
    if (a.n !== b.n) add("name", id, b, { n0: { nb: a.n } });
    if (!fw && a.on && b.on && b.b && b.b > A.t + 12e4 && (!a.b || b.b - a.b > 6e5)) add("boot", id, b, { t: b.b });
    const p = a.u, q = b.u; if (p && q && (p[0] !== q[0] || p[1] !== q[1])) add("upl", id, b, { u0: { nb: p[0], port: p[1] }, u1: { nb: q[0], port: q[1] } });
  });
  const r = ["off", "gone", "on", "neu", "upl", "ver", "boot", "ser", "name"];
  return out.sort((x, y) => r.indexOf(x.k) - r.indexOf(y.k) || String(x.nb).localeCompare(String(y.nb), undefined, { numeric: true }));
}
function chgRun() {
  if (!cache.devs.length) return chgC.sum;
  const now = Date.now(), path = DEMO ? "demo" + CONFIG.SITE_ID : chgPath();
  if (chgC.path !== path) { chgC.path = path; chgC.F = null; chgC.sum = null; chgC.list = []; if (!DEMO) try { if (fm.fileExists(path)) chgC.F = JSON.parse(fm.readString(path)); } catch (e) {} }
  let F = chgC.F; if (F && !(F.v === 1 && F.cur && F.cur.d && F.base && F.base.d)) F = null;
  const d = {};
  cache.devs.forEach((x) => { const n = devN(x), l = x.type === "ap" && x.lldp_stat && x.lldp_stat.system_name ? [x.lldp_stat.system_name, x.lldp_stat.port_id || ""] : null;
    d[n.id] = { n: n.name, t: n.type, m: n.model, v: n.ver, sn: n.serial, on: n.on, b: n.on && n.up ? now - n.up * 1000 : 0, s: n.on ? 0 : n.seen || 0, u: l }; });
  if (F && now - F.cur.t > CHG_GAP) F.base = F.cur;
  const cur = { t: now, d };
  if (!F) { F = { v: 1, base: cur, cur }; if (DEMO) F.base = chgDemo(cur); }
  F.cur = cur; chgC.F = F; chgSave();
  const l = (chgC.list = chgDiff(F.base, cur)), n = {}; l.forEach((x) => (n[x.k] = (n[x.k] || 0) + 1));
  return (chgC.sum = l.length ? { t: F.base.t, n } : null);
}
function chgDemo(cur) {   // Demo-Modus: erfundener Stand von gestern
  const d = JSON.parse(JSON.stringify(cur.d)), id = Object.keys(d), ap = id.filter((x) => d[x].t === "ap"), sw = id.filter((x) => d[x].t === "switch");
  if (ap[2]) delete d[ap[2]]; ap.forEach((x) => { if (d[x]) d[x].on = true; }); if (sw[1]) d[sw[1]].v = "22.2R3"; if (ap[4]) d[ap[4]].n = "AP-Neu-5"; if (ap[0] && d[ap[0]].u) d[ap[0]].u = [d[ap[0]].u[0], "ge-0/0/20"];
  return { t: Date.now() - 864e5, d };
}
function chgSeen() { if (chgC.F) { chgC.F.base = chgC.F.cur; chgC.sum = null; chgC.list = []; chgSave(); } }
function viewChanges() { return { t: chgC.F ? chgC.F.base.t : 0, list: chgC.list }; }

// ------------------------- Firmware ----------------------------------
// Mist nennt je Modell die verfügbaren Versionen und markiert eine als „suggested“ (orgs/{org}/devices/versions?type=…).
// Einen Grund für das Update liefert Mist nicht. Laufende oder fehlgeschlagene Updates stehen in stats/devices → fwupdate.
let fwC = { key: "", t: 0, rec: null, err: "" };
const fwNums = (v) => (String(v || "").match(/\d+/g) || []).map(Number);
function fwCmp(a, b) {   // < 0: a ist älter; null: nicht vergleichbar
  const x = fwNums(a), y = fwNums(b); if (!x.length || !y.length) return null;
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i];
  return x.length - y.length;
}
const fwKey = () => (DEMO ? "demo" : CONFIG.API_BASE + CONFIG.ORG_ID);
async function fwLoad(tok, force) {
  const k = fwKey(); if (!force && fwC.key === k && fwC.rec && Date.now() - fwC.t < 1800e3) return;
  const O = `/api/v1/orgs/${CONFIG.ORG_ID}`, rec = {}, all = {}; let err = "";
  await Promise.all(["ap", "switch", "gateway"].map((t) => mist(tok, `${O}/devices/versions?type=${t}`).then((l) => {
    rows(l).forEach((x) => { const m = String(x.model || ""); if (!m) return; const key = t + "|" + m; (all[key] = all[key] || []).push(String(x.version || ""));
      if (/suggest|recommend/i.test(x.tag || "") && (!rec[key] || fwCmp(x.version, rec[key]) > 0)) rec[key] = String(x.version); });
  }).catch((e) => { err = err || e.message; })));
  fwC = { key: k, t: Date.now(), rec, all, err };
}
// Mist lässt „failed“ in fwupdate stehen, auch wenn die Version inzwischen installiert ist. Es zählt nur, solange die vorgeschlagene Version noch aussteht;
// ein abgebrochenes Update ist kein Fehlschlag
const FW_FAIL = /fail|error/i;
function fwKind(d, rec) {
  const u = d.fwupdate || {}, s = String(u.status || ""), c = rec ? fwCmp(d.version, rec) : null;
  if (FW_FAIL.test(s) && (!u.timestamp || Date.now() / 1000 - u.timestamp < 7 * 86400) && !(c != null && c >= 0) && rec) return "fail";
  if (/progress|download|upgrading|scheduled|queued|reboot/i.test(s) && !(c != null && c >= 0)) return "run";
  if (!rec) return "na";
  return c == null ? "na" : c < 0 ? "upd" : "ok";
}
const fwType = (t) => (t === "switch" ? "switch" : t === "gateway" ? "gateway" : t === "ap" ? "ap" : "");
function fwRow(d, sid, siteName) {
  const t = fwType(d.type), rec = (fwC.rec || {})[t + "|" + (d.model || "")] || "", kind = fwKind(d, rec);
  return { id: d.id, name: d.name || fmtMac(d.mac) || d.id, type: t, model: d.model || "", ver: String(d.version || ""), rec, kind, here: sid === CONFIG.SITE_ID, site: siteName || "", on: d.status === "connected",
    st: kind === "run" || kind === "fail" ? String((d.fwupdate || {}).status || "") : "", old: kind !== "fail" && FW_FAIL.test(String((d.fwupdate || {}).status || "")), prog: (d.fwupdate || {}).progress, newer: !!rec && fwCmp(d.version, rec) > 0 };
}
// Kurzfassung für die Übersicht und Liste dieser Site (ohne zusätzliche Aufrufe außer den Versionen, alle 30 min)
async function fwSum(tok) {
  await fwLoad(tok).catch(() => {}); if (!fwC.rec || (fwC.err && !Object.keys(fwC.rec).length)) return null;
  const l = (cache.devs || []).filter((d) => fwType(d.type)).map((d) => fwRow(d, CONFIG.SITE_ID)), sum = (L) => { const c = (k) => L.filter((x) => x.kind === k).length; return { upd: c("upd"), run: c("run"), fail: c("fail"), ok: c("ok"), na: c("na") }; };
  return Object.assign(sum(l), { t: { ap: sum(l.filter((x) => x.type === "ap")), switch: sum(l.filter((x) => x.type === "switch")), gateway: sum(l.filter((x) => x.type === "gateway")) } });
}
async function viewFirmware(tok) {
  await fwLoad(tok, true).catch(() => {});
  await gLoad(tok).catch(() => {});
  const names = {}; ((gIdx.raw && gIdx.raw.sites) || []).forEach((s) => { names[s.id] = s.name; });
  let l = gIdx.raw && gIdx.raw.devs && gIdx.raw.devs.length ? gIdx.raw.devs.filter((d) => fwType(d.type) && d.site_id).map((d) => fwRow(d, d.site_id, names[d.site_id])) : [];
  // Diese Site immer aus den eigenen, frischeren Daten
  l = l.filter((x) => !x.here).concat((cache.devs || []).filter((d) => fwType(d.type)).map((d) => fwRow(d, CONFIG.SITE_ID, siteInfo.name)));
  if (ANON) l.forEach((x) => { if (x.site) aPseudo("site", x.site); if (x.name && x.name !== x.id) aPseudo("infra:" + x.type, x.name); });
  const noRec = !Object.keys(fwC.rec || {}).length;
  return { list: l, err: noRec ? fwC.err : "", part: noRec ? "x" : "", t: fwC.t };
}
// Firmware im PDF-Bericht: Geräte dieser Site, null = keine Geräte
async function fwReport(tok) { const r = await viewFirmware(tok), l = r.list.filter((x) => x.here); return l.length ? { list: l, part: !!r.part } : null; }
const FW_RANK = { fail: 0, upd: 1, run: 2, na: 3, ok: 4 };
const FW_WHY = { fail: "Update fehlgeschlagen", upd: "Update empfohlen", run: "Update läuft", na: "keine Empfehlung", ok: "aktuell" };
function fwGroups(l) {   // gleiches Modell, gleiche Versionen, gleicher Befund = eine Gruppe, das Dringendste zuerst
  const g = new Map(); l.forEach((x) => { const k = [x.type, x.model, x.ver, x.rec, x.kind].join("|"); if (!g.has(k)) g.set(k, []); g.get(k).push(x); });
  return [...g.values()].sort((a, b) => FW_RANK[a[0].kind] - FW_RANK[b[0].kind] || b.length - a.length || String(a[0].model).localeCompare(String(b[0].model), undefined, { numeric: true }));
}

function bootHtml() {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;height:100%;background:#0e0e10;color:#efefef;font:16px -apple-system,system-ui,sans-serif}@media (prefers-color-scheme: light){html,body{background:#f2f2f7;color:#1d1d1f}}
.b{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:0 30px;box-sizing:border-box}
.s{width:28px;height:28px;border:3px solid rgba(128,128,128,.3);border-top-color:#338ced;border-radius:50%;animation:r 1s linear infinite}@keyframes r{to{transform:rotate(360deg)}}
h1{font-size:20px;margin:0}#m{color:#9c9c9c;font-size:14px;max-width:520px}</style></head>
<body><div class="b"><div class="s"></div><h1>Mist Dashboard</h1><div id="m">${tr("Wird gestartet …")}</div><div style="color:#6e6e73;font-size:12px">${VERSION}</div></div>
<script>window.bm=function(t){document.getElementById("m").textContent=t}</script></body></html>`;
}
function buildHtml() {
  const back = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>`;
  const rf = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg>`;
  const gear = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/> <circle cx="12" cy="12" r="3"/></svg>`;   // Lucide „settings“ (ISC)
  const rep = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /> <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M12 18v-6" /> <path d="m9 15 3 3 3-3" /></svg>`;
  const pin = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>`;
  return `<!DOCTYPE html><html lang="${LANG}" data-theme="${THEME}" data-cvd="${CVD ? 1 : 0}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<style>${CSS}</style></head><body class="${[ANON ? "anon" : "", DEMO ? "demo" : ""].join(" ")}">
<div class="page" id="overview">
  <header>
    <div style="min-width:0;display:flex;align-items:center;gap:10px"><h1 id="site">${CONFIG.TITLE}</h1><span class="anonBadge" onclick="openSettings()">ANONYM</span><span class="demoBadge" onclick="startTour()">DEMO · ▶ Tour</span><div class="org" id="org"></div></div>
    <div class="sp"></div>
    <div class="stamp num" id="stamp"></div>
    <button class="btn gsb" onclick="openSearch()" aria-label="Suchen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg></button>
    <button class="btn" onclick="go({view:'topology',title:'Topologie'})" aria-label="Topologie"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/></svg><span class="txt">Topologie</span></button>
    <button class="btn" onclick="go({view:'sites',title:'Alle Sites'})">${pin}<span class="txt">Site</span></button>
    <button class="btn" onclick="send('report')" aria-label="PDF-Bericht">${rep}<span class="txt">Bericht</span></button>
    <button class="btn rf" onclick="send('refresh')">${rf}<span class="txt">Aktualisieren</span></button>
    <button class="btn" onclick="openSettings()" aria-label="Einstellungen">${gear}</button>
  </header>
  <div class="offbar" id="offbar"></div>
  <div class="warnbar" id="warn"></div>
  <div class="licbar" id="licbar" onclick="go({view:'subs',title:'Subscriptions'})"></div>
  <div class="loading" id="oLoading">Daten werden geladen …</div>
  <div id="oMain" style="display:none;flex:1;min-height:0;flex-direction:column;gap:12px;display:none">
    <div class="chgbar" id="chg"></div>
    <section class="kpis" id="kpis"></section>
    <section class="favs" id="favs"></section>
    <div class="grid">
      <div class="card"><h2 class="tap" data-go='{"view":"sle","title":"Service Levels"}'>Service Levels <span class="sub">Wi-Fi · 24 h</span></h2><div class="scroll" id="oSle"></div></div>
      <div class="card"><h2 class="tap" data-go='{"view":"clients","title":"WLAN-Clients"}'>WLAN-Clients <span class="sub" id="oCliSub"></span></h2><div class="scroll" id="oCli"></div></div>
      <div class="card"><h2 class="tap" data-go='{"view":"events","title":"Events","ui":{"tab":"fail"}}'><span style="white-space:nowrap">Events &amp; Onboarding</span> <span class="sub">24 h</span><button class="chip tlb" data-go='{"view":"timeline","title":"Ereignis-Zeitleiste"}'>🕘 Zeitleiste ›</button></h2><div class="scroll" id="oOnb"></div></div>
      <div class="card"><h2 class="tap" data-go='{"view":"devices","title":"Access Points","ui":{"type":"ap"}}'>Access Points <span class="sub" id="oApSub"></span><button class="chip tlb" id="oFw" data-go='{"view":"firmware","title":"Firmware"}'>Firmware ›</button><button class="chip tlb" data-go='{"view":"topology","title":"Topologie"}'>Topologie ›</button></h2><div class="scroll" id="oAps"></div></div>
      <div class="card"><h2 class="tap" data-go='{"view":"rf","title":"Funkumgebung"}'>Funkumgebung <span class="sub">jetzt</span></h2><div class="scroll" id="oRf"></div></div>
      <div class="card"><h2 class="tap" data-go='{"view":"apps","title":"Applikationen"}'>Applikationen <span class="sub" id="oAppSub"></span></h2><div class="scroll" id="oApps"></div></div>
    </div>
  </div>
</div>
<div class="gback" id="gBack" onclick="closeSearch()"></div>
<div class="gbox" id="gBox"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg><input class="search" id="gQ" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="Name, MAC, IP, Seriennummer …" oninput="gType(this.value)" onkeydown="if(event.key==='Enter')gEnter();else if(event.key==='Escape')closeSearch()"><button onclick="gClear()" aria-label="Suche schließen">✕</button></div>
<div class="gpan" id="gPan"><div id="gRes"></div></div>
<div class="page" id="detail">
  <header>
    <button class="btn back" id="dBack" onclick="back()">${back}Übersicht</button>
    <div style="min-width:0;flex:1;text-align:center"><h1 id="dTitle" style="font-size:20px"></h1><div class="org" id="dSub" style="font-size:13px"></div></div>
    <button class="btn" id="dHome" onclick="home()" style="display:none">Übersicht</button>
    <button class="btn fav" id="dFav" onclick="favTap()" style="display:none" aria-label="Favorit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /></svg><span class="txt" id="dFavT">Favorit</span></button>
    <button class="btn rf" onclick="reloadTop()">${rf}</button>
  </header>
  <div class="dbody" id="dBody"></div>
</div>
<div class="knp" id="knP" onclick="this.classList.remove('on')"></div>
<div class="toast" id="toast"></div>
<div class="tour" id="tour"></div>
<div class="err" id="err"><div><h3>Laden fehlgeschlagen</h3><p id="errMsg"></p><button class="btn" onclick="hideErr();send('refresh')">Erneut versuchen</button> <button class="btn" onclick="hideErr();openSettings()">Einstellungen</button></div></div>
<script>window.onerror=function(m,s,l){var e=document.getElementById("err");if(e){document.getElementById("errMsg").textContent="Fehler in der Oberfläche: "+m+" (Zeile "+l+")";e.style.display="flex";}};</script>
<script>window.LANG=${JSON.stringify(LANG)};window.I18N=${JSON.stringify(I18N)};</script>
<script>(${UI.toString()})();</script>
</body></html>`;
}

// ------------------------- Ablauf ------------------------------------
function cloudName() { const c = M_CLOUDS.find((x) => x.url === CONFIG.API_HOST); return c ? c.name : ""; }
// Org-Angaben, die z. B. der Juniper-SE für neue Subscriptions braucht
function orgInfoText(k) {
  const host = CONFIG.API_HOST.replace("https://", ""), cl = cloudName(), en = LANG === "en";
  const inst = (cl ? cl + " · " : "") + host.replace(/^api\./, "manage.") + " (API: " + host + ")";
  if (k === "id") return CONFIG.ORG_ID; if (k === "name") return siteInfo.org || ""; if (k === "cloud") return inst;
  return (en ? "Org name: " : "Org-Name: ") + (siteInfo.org || "–") + "\n" + "Org ID: " + CONFIG.ORG_ID + "\n" + (en ? "Instance/cluster: " : "Instanz/Cluster: ") + inst;
}
// Einstellungen: eigene Seite im Dashboard (Ansicht „settings“); Aktionen kommen als Event „setact“
function settingsState() {
  return { version: VERSION, apiCalls, theme: THEME, lang: LANG, cvd: CVD, anon: ANON, notify: NOTIFY.slice(), demo: DEMO,
    host: CONFIG.API_HOST.replace("https://", ""), org: siteInfo.org || "", site: siteInfo.name || "", orgId: CONFIG.ORG_ID || "", cloud: cloudName(), lic: licCache.d ? { n: licCache.d.subs.filter((x) => !x.exp).length, iss: licCache.d.issues.length } : null };
}
async function settingsAct(tok, a) {
  const R = (o) => Object.assign({ tok, changed: false }, o || {});
  if (a.startsWith("theme:")) { const t = a.slice(6); if (!["auto", "light", "dark"].includes(t) || t === THEME) return R(); THEME = t; Keychain.set(KC_THEME, THEME); return R({ changed: true, theme: true }); }
  if (a.startsWith("lang:")) { const l = a.slice(5) === "en" ? "en" : "de"; if (l === LANG) return R(); LANG = l; Keychain.set(KC_LANG, LANG); RXC = null; return R({ changed: true, lang: true }); }
  if (a === "cvd") { CVD = !CVD; Keychain.set(KC_CVD, CVD ? "1" : "0"); return R({ changed: true, cvd: true }); }
  if (a === "anon") { ANON = !ANON; Keychain.set(KC_ANON, ANON ? "1" : "0"); return R({ changed: true, anon: true }); }
  if (a === "notify:fav") { NOTIFY = NOTIFY.includes("nofav") ? NOTIFY.filter((x) => x !== "nofav") : NOTIFY.concat("nofav"); Keychain.set(KC_NOTIFY, NOTIFY.join(",")); return R(); }
  if (a === "notify:dev" || a === "notify:cli") { const k = a.slice(7); NOTIFY = NOTIFY.includes(k) ? NOTIFY.filter((x) => x !== k) : NOTIFY.concat(k); Keychain.set(KC_NOTIFY, NOTIFY.join(",")); return R(); }
  if (a.startsWith("copy:")) { Pasteboard.copyString(orgInfoText(a.slice(5))); return R({ toast: a === "copy:all" ? "Org-Angaben kopiert" : "Kopiert" }); }
  if (a === "notetest") { await sendNote(LANG === "en" ? "🔔 Mist Dashboard" : "🔔 Mist-Dashboard", LANG === "en" ? "Notifications are working." : "Benachrichtigungen funktionieren.", URLScheme.forRunningScript()); return R({ toast: "Testbenachrichtigung gesendet" }); }
  if (a === "clearhist") {
    if (!(await ask("Client-Verlauf löschen?", "Der lokal aufgezeichnete Verlauf dieser Site wird gelöscht. Daten in Mist bleiben unberührt.", "Löschen"))) return R();
    if (fm.fileExists(histPath())) fm.remove(histPath());
    return R({ changed: true, toast: "Verlauf gelöscht" });
  }
  if (["org", "token", "cloud"].includes(a) && DEMO) { await info("Verwaltung", "Im Demo-Modus nicht verfügbar. Beende zuerst den Demo-Modus unter „Demo & Tour“."); return R(); }
  if (a === "org") { await pickOrg(tok, true); await pickSite(tok, !CONFIG.SITE_ID); siteInfo.id = null; cache.devs = []; cache.clients = []; return R({ changed: true, site: true }); }
  if (a === "token") { tok = await getToken(true); return R({ changed: true }); }
  if (a === "cloud") { await pickCloud(true); tok = await getToken(true); CONFIG.ORG_ID = ""; CONFIG.SITE_ID = ""; await pickOrg(tok, true); await pickSite(tok, true); siteInfo.id = null; cache.devs = []; cache.clients = []; return R({ changed: true, site: true }); }
  if ((a === "demo:tour" || a === "demo:plain") && !DEMO) { DEMO = true; Keychain.set(KC_DEMO, "1"); demoUse(); return R({ changed: true, demo: true, tour: a === "demo:tour" }); }
  if (a === "demoend" && DEMO) {
    DEMO = false; Keychain.set(KC_DEMO, "0"); demoLeave();
    try { await pickCloud(false); tok = await getToken(false); await pickOrg(tok, false); await pickSite(tok, false); }
    catch (e) { DEMO = true; Keychain.set(KC_DEMO, "1"); demoUse(); await info("Demo-Modus bleibt aktiv", e.message); return R(); }
    return R({ tok, changed: true, demo: true });
  }
  return R();
}

// ------------------------- iOS-Widget --------------------------------
// Größen: klein, mittel, groß und extra groß (iPad) sowie Sperrbildschirm. Antippen öffnet das Dashboard,
// die Kacheln springen direkt in die passende Ansicht.
const WCL = { bg: "#f2f2f7", card: "#ffffff", line: "#e3e3e8", t1: "#1c1c1e", t2: "#5e5e63", t3: "#8a8a8f", good: "#1fa34a", warn: "#d99a00", crit: "#e0352b", acc: "#2f7fd8", lan: "#e06010" };
const WC = { bg: "#0e0e10", card: "#1a1a1d", line: "#2c2c30", t1: "#efefef", t2: "#9c9c9c", t3: "#6e6e73", good: "#30d158", warn: "#fbb315", crit: "#ff453a", acc: "#338ced", lan: "#e76624" };
// Widget-Farben: bei „Automatisch“ dynamisch (hell/dunkel nach iOS), sonst fest
if (CVD) { WC.good = "#3d8ee8"; WC.crit = "#e0405e"; WCL.good = "#1f6fd1"; WCL.crit = "#b3263f"; }
function wC(hex, alpha) {
  const k = Object.keys(WC).find((x) => WC[x] === hex);
  if (!k) return new Color(hex, alpha);
  const L = new Color(WCL[k], alpha), Dk = new Color(hex, alpha);
  return THEME === "light" ? L : THEME === "dark" ? Dk : Color.dynamic(L, Dk);
}
const wNf = (v) => (v == null ? "–" : Number(v).toLocaleString(LANG === "en" ? "en-GB" : "de-DE"));
const wPct = (v, d) => (v == null ? "–" : (v * 100).toLocaleString(LANG === "en" ? "en-GB" : "de-DE", { maximumFractionDigits: d == null ? 1 : d }) + " %");
const wSleCol = (v) => (v == null ? WC.t3 : v >= 0.9 ? WC.good : v >= 0.75 ? WC.warn : WC.crit);
const wTime = (t) => new Date(t).toLocaleTimeString(LANG === "en" ? "en-GB" : "de-DE", { hour: "2-digit", minute: "2-digit" });
function wAgo(t) { if (!t) return ""; const s = (Date.now() - t) / 1000; return tr(s < 90 ? "gerade eben" : s < 3600 ? "vor " + Math.round(s / 60) + " min" : s < 86400 ? "vor " + Math.round(s / 3600) + " h" : "vor " + Math.round(s / 86400) + " d"); }
function wLink(view, title, ui, id) { return URLScheme.forRunningScript() + "?view=" + encodeURIComponent(view) + (id ? "&id=" + encodeURIComponent(id) : "") + "&title=" + encodeURIComponent(title) + (ui ? "&ui=" + encodeURIComponent(JSON.stringify(ui)) : ""); }
function wTx(st, text, size, color, weight, rounded) {
  const t = st.addText(String(text == null ? "–" : text));
  const f = { bold: rounded ? Font.boldRoundedSystemFont : Font.boldSystemFont, semibold: rounded ? Font.semiboldRoundedSystemFont : Font.semiboldSystemFont, medium: rounded ? Font.mediumRoundedSystemFont : Font.mediumSystemFont }[weight];
  t.font = f ? f(size) : Font.systemFont(size);
  t.textColor = wC(color || WC.t1); t.lineLimit = 1; t.minimumScaleFactor = 0.6;
  return t;
}
const W_SYM = { good: "checkmark.circle.fill", warn: "exclamationmark.triangle.fill", crit: "xmark.circle.fill" };
function wDot(st, color, size) {
  const k = Object.keys(W_SYM).find((x) => WC[x] === color);
  if (k && typeof SFSymbol !== "undefined") { const sz = (size || 7) + 3, im = st.addImage(SFSymbol.named(W_SYM[k]).image); im.imageSize = new Size(sz, sz); im.tintColor = wC(color); return im; }
  const d = st.addStack(); d.size = new Size(size || 7, size || 7); d.cornerRadius = (size || 7) / 2; d.backgroundColor = wC(color); return d; }
function wBar(st, v, color, w, h) {   // Balken 0..1
  const tr0 = st.addStack(); tr0.size = new Size(w, h || 6); tr0.cornerRadius = (h || 6) / 2; tr0.backgroundColor = wC(WC.line);
  const fill = Math.max(2, Math.min(w, Math.round(w * (v || 0))));
  const b = tr0.addStack(); b.size = new Size(fill, h || 6); b.cornerRadius = (h || 6) / 2; b.backgroundColor = wC(color); tr0.addSpacer();
}
// Kachel: Beschriftung, Wert, Unterzeile mit Status-Punkt
function wTile(row, o, s) {
  const t = row.addStack(); t.layoutHorizontally(); t.backgroundColor = wC(WC.card); t.cornerRadius = s.r; t.setPadding(s.p, s.p + 2, s.p, s.p);
  if (o.url) t.url = o.url;
  const c = t.addStack(); c.layoutVertically();
  wTx(c, tr(o.label), s.l, WC.t2, "semibold");
  c.addSpacer(s.g);
  const v = c.addStack(); v.bottomAlignContent();
  wTx(v, o.value, s.v, WC.t1, "bold", true);
  if (o.of != null) { v.addSpacer(2); wTx(v, "/ " + o.of, s.v * 0.6, WC.t2, "semibold", true); }
  if (s.sub && o.sub != null) {
    c.addSpacer(s.g);
    const sb = c.addStack(); sb.centerAlignContent();
    if (o.dot) { wDot(sb, o.dot, 6); sb.addSpacer(4); }
    wTx(sb, tr(o.sub), s.sub, WC.t2);
  } else if (o.dot && !s.sub) { v.addSpacer(); wDot(v, o.dot, 7); }
  t.addSpacer();
  return t;
}
function wTiles(d) {
  const k = d.kpi, dev = (o) => (!o || !o.total ? { value: "–", sub: "keine Geräte", dot: WC.t3 } : { value: o.on, of: o.total, sub: o.on === o.total ? "alle online" : o.total - o.on + " offline", dot: o.on === o.total ? WC.good : o.on ? WC.warn : WC.crit });
  const m = k.minis;
  return {
    clients: { label: "Clients", value: wNf(k.wifi), sub: "WLAN" + (k.wired != null ? " · " + wNf(k.wired) + " LAN" : ""), url: wLink("clients", tr("WLAN-Clients")) },
    ap: { label: "Access Points", ...dev(k.ap), url: wLink("devices", "Access Points", { type: "ap" }) },
    sw: { label: "Switches", ...dev(k.sw), url: k.sw.total ? wLink("switches", "Switches") : wLink("devices", "Switches", { type: "switch" }) },
    gw: { label: "Gateways", ...dev(k.gw), url: wLink("devices", "Gateways", { type: "gateway" }) },
    sle: { label: "Wi-Fi SLE", value: k.sle == null ? "–" : wPct(k.sle), sub: k.sle == null ? "keine Daten" : "Mittel · 24 h", dot: wSleCol(k.sle), url: wLink("sle", "Service Levels") },
    alarms: { label: "Offene Alarme", value: wNf(k.alarms), sub: k.alarms == null ? "nicht verfügbar" : k.crit ? k.crit + " kritisch" : k.alarms ? "keine kritischen" : "alles ruhig", dot: k.alarms == null ? WC.t3 : k.crit ? WC.crit : k.alarms ? WC.warn : WC.good, url: wLink("alarms", tr("Alarme")) },
    onb: { label: "Events", value: wNf(k.fails), sub: d.onboarding.total == null ? "nicht verfügbar" : "bei " + d.onboarding.clients + " Clients", dot: d.onboarding.total == null ? WC.t3 : k.fails ? WC.warn : WC.good, url: wLink("events", "Events", { tab: "fail" }) },
    minis: { label: "Marvis Minis", value: m && m.total ? wNf(m.total - m.failed) : "–", of: m && m.total ? wNf(m.total) : null, sub: !m ? "nicht verfügbar" : !m.total ? "keine Tests · 24 h" : m.failed ? m.failed + " fehlgeschlagen" : "alle Tests ok · 24 h", dot: !m || !m.total ? WC.t3 : m.failed ? WC.crit : WC.good, url: wLink("minis", "Marvis Minis") },
    rf: { label: "Funkumgebung", value: k.rf ? k.rf.avg + " %" : "–", sub: k.rf ? "Ø · max " + k.rf.max + " %" : "keine Daten", dot: !k.rf ? WC.t3 : k.rf.max >= 70 ? WC.crit : k.rf.max >= 50 ? WC.warn : WC.good, url: wLink("rf", tr("Funkumgebung")) },
    apps: { label: "Applikationen", value: k.apps && k.apps.n ? wNf(k.apps.n) : "–", sub: !k.apps ? "nicht verfügbar" : k.apps.n ? k.apps.top : "keine erkannt", url: wLink("apps", tr("Applikationen")) },
  };
}
function wGrid(w, tiles, cols, s) {
  for (let i = 0; i < tiles.length; i += cols) {
    if (i) w.addSpacer(s.gap);
    const row = w.addStack();
    tiles.slice(i, i + cols).forEach((t, j) => { if (j) row.addSpacer(s.gap); wTile(row, t, s); });
  }
}
function wSection(st, title, sub) {
  const h = st.addStack(); h.centerAlignContent();
  wTx(h, tr(title).toUpperCase(), 9.5, WC.t3, "semibold");
  if (sub) { h.addSpacer(); wTx(h, tr(sub), 9.5, WC.t3); }
}
function wSleList(st, list, n, barW, rowGap, fs) {
  fs = fs || 11.5;
  if (!list.length) { wTx(st, tr("Keine SLE-Daten."), 11, WC.t3); return; }
  list.slice(0, n).forEach((m, i) => {
    if (i) st.addSpacer(rowGap);
    const r = st.addStack(); r.centerAlignContent();
    wTx(r, tr(m.label), fs, WC.t1); r.addSpacer();
    wBar(r, m.value, wSleCol(m.value), barW, 5); r.addSpacer(8);
    const p = wTx(r, wPct(m.value, 0), fs, WC.t1, "semibold", true); p.rightAlignText();
  });
}
function wAlarmList(st, d, n, rowGap) {
  const al = d.alarms.filter((a) => !a.acked);
  if (!al.length) { const r = st.addStack(); r.centerAlignContent(); wDot(r, WC.good, 7); r.addSpacer(6); wTx(r, tr("Keine offenen Alarme."), 11.5, WC.t2); return 0; }
  al.slice(0, n).forEach((a, i) => {
    if (i) st.addSpacer(rowGap);
    const r = st.addStack(); r.centerAlignContent(); r.url = wLink("alarms", tr("Alarme"), { open: a.id });
    wDot(r, a.sev === "critical" ? WC.crit : a.sev === "warn" ? WC.warn : WC.t3, 7); r.addSpacer(7);
    const c = r.addStack(); c.layoutVertically();
    wTx(c, tr(a.title) + (a.count > 1 ? " (" + a.count + "×)" : ""), 11.5, WC.t1, "semibold");
    wTx(c, [tr({ critical: "Kritisch", warn: "Warnung", info: "Info" }[a.sev]), a.devs.map((x) => x.name).slice(0, 2).join(", ")].filter(Boolean).join(" · "), 10, WC.t2);
    r.addSpacer(); wTx(r, wAgo(a.t), 10, WC.t3);
  });
  return Math.min(n, al.length);
}
function wChart(d, W, H) {   // Clients im Verlauf als Bild
  const h = d.hist || [], dc = new DrawContext(); dc.size = new Size(W * 2, H * 2); dc.opaque = false; dc.respectScreenScale = false;
  const pl = 0, pt = 6, pb = 4, w = W * 2, hh = H * 2;
  dc.setStrokeColor(THEME === "auto" ? new Color("#8e8e93", 0.35) : wC(WC.line)); dc.setLineWidth(1);
  [0, 0.5, 1].forEach((f) => { const p = new Path(); const y = pt + (hh - pt - pb) * f; p.move(new Point(pl, y)); p.addLine(new Point(w, y)); dc.addPath(p); dc.strokePath(); });
  if (h.length >= 2) {
    const t0 = h[0].t, t1 = h[h.length - 1].t, mx = Math.max(1, ...h.map((p) => Math.max(p.w || 0, p.l || 0))) * 1.1;
    const X = (t) => pl + (w - pl) * ((t - t0) / Math.max(1, t1 - t0)), Y = (v) => pt + (hh - pt - pb) * (1 - v / mx);
    [["l", WC.lan], ["w", WC.acc]].forEach(([k, col]) => {
      const pts = h.filter((p) => p[k] != null); if (pts.length < 2) return;
      const p = new Path(); pts.forEach((q, i) => (i ? p.addLine(new Point(X(q.t), Y(q[k]))) : p.move(new Point(X(q.t), Y(q[k])))));
      dc.addPath(p); dc.setStrokeColor(wC(col)); dc.setLineWidth(4); dc.strokePath();
    });
  }
  return dc.getImage();
}

// ------------------------- Widget „Sites-Ampel“ (Widget-Parameter: sites) -------------------------
// Gleiche Regeln wie die Ansicht „Alle Sites“: rot = Gerät offline, kritischer Alarm, SLE < 75 % oder Funk ≥ 70 %
function siteLevel(x) {
  const iss = []; let L = 0;
  const off = x.ap - x.apOn + (x.sw - x.swOn) + (x.gw - x.gwOn);
  if (off) { iss.push(off === 1 ? "1 Gerät offline" : off + " Geräte offline"); L = 2; }
  if (x.crit) { iss.push(x.crit === 1 ? "1 kritischer Alarm" : x.crit + " kritische Alarme"); L = 2; } else if (x.alarms) { iss.push(x.alarms === 1 ? "1 offener Alarm" : x.alarms + " offene Alarme"); L = Math.max(L, 1); }
  if (x.worst && x.worst.value < 0.9) { iss.push(x.worst.label + " " + Math.round(x.worst.value * 100) + " %"); L = Math.max(L, x.worst.value < 0.75 ? 2 : 1); }
  if (x.util && x.util.max >= 50) { iss.push("Funk max " + x.util.max + " %"); L = Math.max(L, x.util.max >= 70 ? 2 : 1); }
  return { L, iss };
}
const lastSitesPath = () => fm.joinPath(fm.documentsDirectory(), `${KCP}_last_sites.json`);
async function buildSitesWidget(fam) {
  const w = new ListWidget(), lock = /^accessory/.test(fam);
  w.url = wLink("sites", tr("Alle Sites"));
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  if (!lock) { w.backgroundColor = wC(WC.bg); w.setPadding(12, 14, 12, 14); }
  let list = null, off = 0;
  try {
    const r = await viewSites(DEMO ? "demo" : Keychain.get(KC.token));
    list = r.sites.map((x) => Object.assign({ id: x.id, name: x.name, clients: x.clients }, siteLevel(x)));
    if (!DEMO) try { fm.writeString(lastSitesPath(), JSON.stringify({ org: CONFIG.ORG_ID, t: Date.now(), list })); } catch (e) {}
  } catch (e) {
    try { const o = !DEMO && fm.fileExists(lastSitesPath()) ? JSON.parse(fm.readString(lastSitesPath())) : null; if (o && o.org === CONFIG.ORG_ID) { list = o.list; off = o.t; } } catch (e2) {}
    if (!list) { wTx(w, tr("Sites"), 13, WC.t1, "bold"); w.addSpacer(4); const t = wTx(w, tr("Keine Verbindung zu Mist"), 11, WC.t2); t.lineLimit = 2; return w; }
  }
  if (ANON) list = list.map((x) => Object.assign({}, x, { name: aText(x.name) }));
  list.sort((a, b) => b.L - a.L || a.name.localeCompare(b.name));
  const bad = list.filter((x) => x.L === 2).length, warn = list.filter((x) => x.L === 1).length, col = (L) => (L === 2 ? WC.crit : L === 1 ? WC.warn : WC.good);
  if (fam === "accessoryInline") { w.addText(`Sites: ${bad} rot · ${warn} gelb · ${list.length - bad - warn} grün`); return w; }
  if (lock) {
    const s = w.addStack(); s.layoutVertically();
    const a = s.addText(`● ${bad}  ◆ ${warn}  ✓ ${list.length - bad - warn}`); a.font = Font.boldSystemFont(13);
    const b = s.addText(bad || warn ? list.filter((x) => x.L).slice(0, 2).map((x) => x.name).join(", ") : tr("Alle Sites ok")); b.font = Font.systemFont(11); b.lineLimit = 2;
    return w;
  }
  const head = w.addStack(); head.centerAlignContent();
  wDot(head, col(bad ? 2 : warn ? 1 : 0), 8); head.addSpacer(6);
  wTx(head, tr("Sites"), 13, WC.t1, "bold");
  // Anzahl je Ampelfarbe direkt hinter „Sites“ (keine eigene Zeile)
  const cnt = (L, n) => { if (!n && L) return; head.addSpacer(fam === "small" ? 6 : 8); const c = head.addStack(); c.centerAlignContent(); wDot(c, col(L), 7); c.addSpacer(3); wTx(c, String(n), 12, WC.t1, "semibold", true); };
  cnt(2, bad); cnt(1, warn); cnt(0, list.length - bad - warn);
  if (DEMO && fam !== "small") { head.addSpacer(6); const b = head.addStack(); b.backgroundColor = wC("#e8702a"); b.cornerRadius = 4; b.setPadding(1, 4, 1, 4); wTx(b, "DEMO", 8, "#ffffff", "bold"); }
  head.addSpacer();
  wTx(head, off ? tr("Offline") + " · " + wTime(off) : wTime(Date.now()), 10, off ? WC.warn : WC.t3);
  w.addSpacer(fam === "small" ? 6 : 8);
  const max = fam === "small" ? 4 : fam === "medium" ? 4 : fam === "large" ? 11 : 12;
  list.slice(0, max).forEach((x, i) => {
    if (i) w.addSpacer(fam === "small" ? 4 : 5);
    const r = w.addStack(); r.centerAlignContent(); r.url = URLScheme.forRunningScript() + "?site=" + encodeURIComponent(x.id);
    wDot(r, col(x.L), 7); r.addSpacer(6);
    wTx(r, x.name, fam === "small" ? 12 : 13, WC.t1, x.L ? "semibold" : null);
    if (fam !== "small") { r.addSpacer(); wTx(r, x.iss.length ? tr(x.iss[0]) + (x.iss.length > 1 ? " +" + (x.iss.length - 1) : "") : tr("Keine Auffälligkeiten"), 11, x.L === 2 ? WC.crit : WC.t2); }
  });
  if (list.length > max) { w.addSpacer(4); wTx(w, "+ " + (list.length - max) + " " + tr("weitere"), 10, WC.t3); }
  w.addSpacer();
  return w;
}

async function buildWidget() {
  const fam = config.widgetFamily || CONFIG.WIDGET_PREVIEW || "large";
  const wpar = String((typeof args !== "undefined" && args.widgetParameter) || CONFIG.WIDGET_PREVIEW_PARAM || "").trim().toLowerCase();
  if (/^(sites|ampel)$/.test(wpar) && (DEMO || (Keychain.contains(KC.token) && CONFIG.API_HOST && CONFIG.ORG_ID))) return buildSitesWidget(fam);
  const w = new ListWidget();
  w.url = URLScheme.forRunningScript();
  w.refreshAfterDate = new Date(Date.now() + 10 * 60 * 1000);
  const lock = /^accessory/.test(fam);
  if (!lock) { w.backgroundColor = wC(WC.bg); }
  if (!DEMO && (!Keychain.contains(KC.token) || !CONFIG.API_HOST || !CONFIG.ORG_ID || !CONFIG.SITE_ID)) {
    w.setPadding(14, 14, 14, 14);
    wTx(w, CONFIG.TITLE, 14, WC.t1, "bold");
    w.addSpacer(4);
    const t = wTx(w, tr("Bitte das Script einmal in Scriptable starten und einrichten."), 11, WC.t2); t.lineLimit = 3;
    return w;
  }
  let d = null, err = null;
  let off = 0;
  try { const raw = await loadOverview(Keychain.get(KC.token)); lastSave(raw); d = toUI(raw); } catch (e) { err = ANON ? aText(e.message) : e.message; }
  if (!d) { const l = lastLoad(); if (l) { d = toUI(l.d); off = l.t; } }

  if (fam === "accessoryInline") { w.addText(d ? `${wNf(d.kpi.wifi)} Clients · ${d.kpi.ap.on}/${d.kpi.ap.total} APs` : "Mist: –"); return w; }
  if (fam === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const s = w.addStack(); s.layoutVertically(); s.centerAlignContent();
    const a = s.addText(d && d.kpi.sle != null ? String(Math.round(d.kpi.sle * 100)) : "–"); a.font = Font.boldRoundedSystemFont(20); a.centerAlignText();
    const b = s.addText("SLE %"); b.font = Font.systemFont(9); b.centerAlignText();
    return w;
  }
  if (fam === "accessoryRectangular") {
    const a = w.addText(d ? d.site : CONFIG.TITLE); a.font = Font.semiboldSystemFont(13); a.lineLimit = 1;
    if (d) {
      const b = w.addText(`${wNf(d.kpi.wifi)} Clients · ${d.kpi.ap.on}/${d.kpi.ap.total} APs`); b.font = Font.systemFont(12);
      const c = w.addText(`SLE ${wPct(d.kpi.sle, 0)} · ${wNf(d.kpi.alarms)} ${tr("Alarme")}`); c.font = Font.systemFont(12);
    } else { const b = w.addText(tr("Keine Verbindung zu Mist")); b.font = Font.systemFont(12); }
    return w;
  }

  const pad = fam === "small" ? 12 : 14;
  w.setPadding(pad, pad, pad, pad);
  // Kopfzeile
  const head = w.addStack(); head.centerAlignContent();
  wDot(head, off ? WC.warn : err ? WC.crit : d && (d.kpi.crit || (d.kpi.ap.total && d.kpi.ap.on < d.kpi.ap.total)) ? WC.warn : WC.good, 8); head.addSpacer(6);
  wTx(head, d ? d.site : CONFIG.TITLE, fam === "small" ? 12 : 13, WC.t1, "bold");
  if (DEMO && fam !== "small") { head.addSpacer(6); const b = head.addStack(); b.backgroundColor = wC("#e8702a"); b.cornerRadius = 4; b.setPadding(1, 4, 1, 4); wTx(b, "DEMO", 8, "#ffffff", "bold"); }
  if (ANON && fam !== "small") { head.addSpacer(6); const b = head.addStack(); b.backgroundColor = wC("#5b4bdb"); b.cornerRadius = 4; b.setPadding(1, 4, 1, 4); wTx(b, tr("ANONYM"), 8, "#ffffff", "bold"); }
  head.addSpacer();
  if (fam !== "small") wTx(head, off ? tr("Offline") + " · " + tr("Stand") + " " + wTime(off) : (d && d.org ? d.org + " · " : "") + wTime(Date.now()), 10, off ? WC.warn : WC.t3);
  else if (off) { head.addSpacer(4); wTx(head, wTime(off), 9, WC.warn); }

  if (!d) {
    w.addSpacer();
    wTx(w, tr("Keine Verbindung zu Mist"), 13, WC.t1, "semibold");
    const e = wTx(w, err || "", 10, WC.t2); e.lineLimit = 3;
    w.addSpacer();
    return w;
  }
  const T = wTiles(d);

  if (fam === "small") {
    w.addSpacer();
    const v = w.addStack(); v.bottomAlignContent(); v.url = T.clients.url;
    wTx(v, wNf(d.kpi.wifi), 38, WC.t1, "bold", true); v.addSpacer(4); wTx(v, "Clients", 12, WC.t2, "semibold");
    w.addSpacer(6);
    [[T.ap, `APs ${d.kpi.ap.on}/${d.kpi.ap.total}`], [T.sle, "SLE " + wPct(d.kpi.sle, 0)], [T.alarms, `${wNf(d.kpi.alarms)} ${tr("Alarme")}`]].forEach(([t, txt], i) => {
      if (i) w.addSpacer(3);
      const r = w.addStack(); r.centerAlignContent(); wDot(r, t.dot || WC.t3, 7); r.addSpacer(6); wTx(r, txt, 12, WC.t1, "medium");
    });
    w.addSpacer();
    return w;
  }
  if (fam === "medium") {
    w.addSpacer();
    wGrid(w, [T.clients, T.ap, T.sle, T.alarms, T.onb, T.minis, T.rf, T.apps], 4, { r: 10, p: 7, l: 9.5, v: 17, g: 2, gap: 6, sub: 0 });
    w.addSpacer();
    return w;
  }
  if (fam === "large") {
    w.addSpacer(10);
    wGrid(w, [T.clients, T.ap, T.sle, T.alarms, T.onb, T.rf], 3, { r: 12, p: 8, l: 10, v: 20, g: 2, gap: 7, sub: 9.5 });
    w.addSpacer();
    wSection(w, "Service Levels", "Wi-Fi · 24 h"); w.addSpacer(5);
    const sl = w.addStack(); sl.layoutVertically(); sl.url = wLink("sle", "Service Levels");
    wSleList(sl, d.sle.slice().sort((a, b) => a.value - b.value), 4, 90, 5);
    w.addSpacer();
    wSection(w, "Offene Alarme", "24 h"); w.addSpacer(5);
    wAlarmList(w, d, 2, 6);
    w.addSpacer();
    return w;
  }
  // extraLarge (iPad): Kacheln oben, darunter drei Spalten. Großes iPad (13") hat rund 45 pt mehr Höhe als 11".
  const scr = Device.screenSize(), big = Math.min(scr.width, scr.height) >= 1000;
  const X = big ? { chartH: 150, sleGap: 9, sleFs: 12.5, v: 24, p: 10, top: 12, alarms: 3, off: 3, c1: 240, cw: 230, c3: 250 } : { chartH: 100, sleGap: 4, sleFs: 11.5, v: 20, p: 8, top: 10, alarms: 3, off: 2, c1: 210, cw: 210, c3: 220 };
  w.addSpacer(X.top);
  wGrid(w, [T.clients, T.ap, T.sw, T.sle, T.alarms, T.onb, T.minis, T.rf], 8, { r: 12, p: X.p, l: 10, v: X.v, g: 2, gap: 7, sub: 9.5 });
  w.addSpacer();
  const body = w.addStack(); body.topAlignContent();
  const c1 = body.addStack(); c1.layoutVertically(); c1.size = new Size(X.c1, 0); c1.url = wLink("sle", "Service Levels");
  wSection(c1, "Service Levels", "Wi-Fi · 24 h"); c1.addSpacer(6); wSleList(c1, d.sle, 8, 70, X.sleGap, X.sleFs);
  body.addSpacer();
  const c2 = body.addStack(); c2.layoutVertically(); c2.size = new Size(X.cw, 0); c2.url = wLink("clients", tr("WLAN-Clients"));
  const hh = d.hist || [];
  wSection(c2, "Clients im Verlauf", hh.length > 1 ? Math.round(((hh[hh.length - 1].t - hh[0].t) / 36e5) * 10) / 10 + " h" : ""); c2.addSpacer(6);
  const img = c2.addImage(wChart(d, X.cw, X.chartH)); img.imageSize = new Size(X.cw, X.chartH);
  c2.addSpacer(6);
  const lg = c2.addStack(); lg.centerAlignContent();
  wDot(lg, WC.acc, 7); lg.addSpacer(4); wTx(lg, `${tr("WLAN")} ${wNf(d.kpi.wifi)}`, 10.5, WC.t2); lg.addSpacer(10);
  if (d.kpi.wired != null) { wDot(lg, WC.lan, 7); lg.addSpacer(4); wTx(lg, `LAN ${wNf(d.kpi.wired)}`, 10.5, WC.t2); }
  lg.addSpacer();
  c2.addSpacer(6);
  const tot = Math.max(1, d.bands["24"] + d.bands["5"] + d.bands["6"]);
  const bb = c2.addStack(); bb.size = new Size(X.cw, 6); bb.cornerRadius = 3;
  [["24", "#338ced"], ["5", "#e76624"], ["6", "#00a888"]].forEach(([b, col]) => { if (!d.bands[b]) return; const s = bb.addStack(); s.size = new Size(Math.max(2, Math.round((X.cw * d.bands[b]) / tot)), 6); s.backgroundColor = wC(col); });
  c2.addSpacer(4);
  const bl = c2.addStack(); wTx(bl, `2,4 GHz ${d.bands["24"]} · 5 GHz ${d.bands["5"]} · 6 GHz ${d.bands["6"]}`, 10, WC.t3);
  body.addSpacer();
  const c3 = body.addStack(); c3.layoutVertically(); c3.size = new Size(X.c3, 0);
  wSection(c3, "Offene Alarme", "24 h"); c3.addSpacer(6);
  const nA = wAlarmList(c3, d, X.alarms, 6);
  c3.addSpacer(10);
  // Rest der Spalte: Offline-Geräte, danach häufigste Onboarding-Fehler – so viele, wie Platz ist
  let room = X.off + (3 - Math.max(1, nA));
  if (d.offline.length) {
    wSection(c3, "Offline-Geräte"); c3.addSpacer(6);
    d.offline.slice(0, Math.min(room, 2)).forEach((x, i) => { if (i) c3.addSpacer(4); const r = c3.addStack(); r.centerAlignContent(); r.url = wLink("device", x.name, null, x.id); wDot(r, WC.crit, 7); r.addSpacer(6); wTx(r, x.name, 11.5, WC.t1, "semibold"); r.addSpacer(); wTx(r, wAgo(x.seen), 10, WC.t3); });
    room -= Math.min(room, 2, d.offline.length); c3.addSpacer(10);
  }
  if (room > 0) {
    wSection(c3, "Häufigste Fehler", "24 h"); c3.addSpacer(6);
    const st = c3.addStack(); st.layoutVertically(); st.size = new Size(X.c3, 0); st.url = wLink("events", "Events", { tab: "fail" });
    if (d.onboarding.top.length) d.onboarding.top.slice(0, room).forEach((x, i) => { if (i) st.addSpacer(4); const r = st.addStack(); r.centerAlignContent(); wTx(r, tr(x.label), 11.5, WC.t1); r.addSpacer(); wTx(r, wNf(x.n), 11.5, WC.t2, "semibold", true); });
    else wTx(st, tr("Keine Onboarding-Fehler."), 11.5, WC.t2);
  }
  w.addSpacer();
  return w;
}

async function main() {
  // Als Widget gestartet: nur zeichnen, keine Dialoge
  if (config.runsInWidget) { Script.setWidget(await buildWidget()); return; }
  // Widget-Vorschau in der App (CONFIG.WIDGET_PREVIEW)
  if (CONFIG.WIDGET_PREVIEW) {
    const w = await buildWidget(), f = CONFIG.WIDGET_PREVIEW;
    if (f === "small") await w.presentSmall(); else if (f === "medium") await w.presentMedium(); else if (f === "extraLarge") await w.presentExtraLarge(); else await w.presentLarge();
    return;
  }
  // Aus dem Widget angetippt: Ansicht direkt öffnen
  const qp = (typeof args !== "undefined" && args.queryParameters) || {};
  let deep = null;
  if (qp.site && qp.site !== CONFIG.SITE_ID) { CONFIG.SITE_ID = qp.site; if (!DEMO) Keychain.set(KC.site, qp.site); siteInfo.id = null; }
  if (qp.view) { try { deep = { view: qp.view, id: qp.id || null, title: qp.title || "", ui: qp.ui ? JSON.parse(qp.ui) : {} }; } catch (e) { deep = { view: qp.view, title: qp.title || "", ui: {} }; } }
  step(`Gerät: ${Device.isPad() ? "iPad" : "iPhone"} · ${Device.model()} · iOS ${Device.systemVersion()} · Bildschirm ${Device.screenSize().width}×${Device.screenSize().height}`);
  step(CONFIG.API_HOST ? `Cloud: ${CONFIG.API_HOST}` : "Cloud noch nicht gewählt – Auswahl erscheint");
  let tourPending = false, pendingGo = null;
  const SETV = { view: "settings", title: "Einstellungen" };
  if (!DEMO && !Keychain.contains(KC.token) && !CONFIG.API_HOST) {   // erster Start: mit Mist verbinden oder Demo ansehen
    const k = await pickSheet("Willkommen", "Verbinde das Dashboard mit deiner Mist-Organisation oder schau dir zuerst die Demo mit geführter Tour an.", [{ label: "Mit Mist verbinden" }, { label: "Demo mit Tour ansehen (ohne Mist-Zugang)" }], -1);
    if (k === 1) { DEMO = true; Keychain.set(KC_DEMO, "1"); CONFIG.ORG_ID = "org1"; CONFIG.SITE_ID = "site1"; tourPending = true; }
  }
  let tok = "demo";
  if (DEMO) step("Demo-Modus – Testdaten, keine Mist-Abfragen");
  else {
    await pickCloud(false);
    step(Keychain.contains(KC.token) ? "Token aus der Keychain" : "Token-Abfrage erscheint");
    tok = await getToken(false);
    step(CONFIG.ORG_ID ? "Organisation gespeichert" : "Organisations-Auswahl erscheint");
    await pickOrg(tok, false);
    step(CONFIG.SITE_ID ? "Site gespeichert" : "Site-Auswahl erscheint");
    await pickSite(tok, false);
  }
  step("Oberfläche wird geöffnet");

  const wv = new WebView();
  // Erst einen kleinen Startbildschirm zeigen, dann die eigentliche Oberfläche laden – so bleibt die Seite nie schwarz,
  // und hängt etwas, steht dort, an welchem Schritt.
  await wv.loadHTML(bootHtml());
  let open = true;
  wv.present(true).then(() => (open = false));
  const bootMsg = (t) => wv.evaluateJavaScript(`window.bm&&bm(${JSON.stringify(tr(t))})`, false).catch(() => {});
  await bootMsg("Oberfläche wird geladen …");
  const html = buildHtml();
  step(`Oberfläche: ${Math.round(html.length / 1024)} KB`);
  const loaded = await Promise.race([wv.loadHTML(html).then(() => "ok", (e) => "Fehler: " + e.message), sleep(25000).then(() => "Zeitüberschreitung")]);
  step("Oberfläche geladen: " + loaded);
  if (loaded !== "ok") await bootMsg("Die Oberfläche lädt nicht (" + loaded + "). Bitte Script in Scriptable mit ▶︎ starten und das Protokoll schicken.");
  step("Oberfläche offen – lade Übersicht");
  const js = (code) => wv.evaluateJavaScript(code, false).catch((e) => console.log("[UI] " + e.message));
  // Letzten Stand sofort zeigen – abgesichert: Fehler oder Hänger dürfen den Start nie blockieren
  try {
    const last = lastLoad();
    if (last) {
      const r = await Promise.race([wv.evaluateJavaScript(`try{render(${JSON.stringify(toUI(Object.assign({}, last.d, { stale: { t: last.t } })))});"ok"}catch(e){"Fehler: "+e.message}`, false), sleep(3000).then(() => "Zeitüberschreitung")]);
      step("Letzter Stand: " + r);
    }
  } catch (e) { step("Letzter Stand nicht angezeigt: " + e.message); }

  let due = 0;
  while (open) {
    let ev = null;
    try { const raw = await wv.evaluateJavaScript("window.popEvent && window.popEvent()", false); ev = raw ? JSON.parse(raw) : null; } catch (e) {}
    if (ev) {
      try {
        if (ev.type === "open") {
          try { ev.id = fromUI(ev.id); const data = await openView(tok, ev); await js(`showView(${ev.rid}, ${JSON.stringify(toUI(data))})`); }
          catch (e) { await js(`viewErr(${ev.rid}, ${JSON.stringify(ANON ? aText(e.message) : e.message)})`); }
        } else if (ev.type === "copy") { Pasteboard.copyString(String(ev.t || "")); await js(`toast(${JSON.stringify(tr("Kopiert") + ": " + String(ev.t || ""))}, "")`);
        } else if (ev.type === "find") {
          gQ = String(ev.q || ""); if (gQ.trim() || DEMO) gLoad(tok);
          await js(`showHits(${JSON.stringify(gHits())})`);
        } else if (ev.type === "chgseen") { chgSeen();
        } else if (ev.type === "toproot") { const id = fromUI(String(ev.id || "")); if (id) Keychain.set(rootKC(), id); else if (Keychain.contains(rootKC())) Keychain.remove(rootKC()); topoC.t = 0;
        } else if (ev.type === "hit") {   // Treffer an einer anderen Site: erst wechseln, dann öffnen
          const id = fromUI(ev.sid); CONFIG.SITE_ID = id; if (!DEMO) Keychain.set(KC.site, id); siteInfo.id = null; cache.devs = []; cache.clients = []; pendingGo = ev.v; due = 0;
          await js(`home();document.getElementById("oMain").style.display="none";document.getElementById("oLoading").style.display="flex"`);
        } else if (ev.type === "setsite") {
          const id = fromUI(ev.id);
          if (id && id !== CONFIG.SITE_ID) { CONFIG.SITE_ID = id; if (!DEMO) Keychain.set(KC.site, id); siteInfo.id = null; cache.devs = []; cache.clients = []; await js(`home();document.getElementById("oMain").style.display="none";document.getElementById("oLoading").style.display="flex"`); }
          else await js("home()");
          due = 0;
        } else if (ev.type === "site") {
          const old = CONFIG.SITE_ID; await pickSite(tok, true); if (old !== CONFIG.SITE_ID) { cache.devs = []; cache.clients = []; } due = 0;
        } else if (ev.type === "settings") {
          await js(`openSettings()`);
        } else if (ev.type === "setact") {
          const r = await settingsAct(tok, String(ev.a || "")); tok = r.tok; if (r.changed) due = 0;
          let reopen = true;
          if (r.demo) { await wv.loadHTML(buildHtml()); tourPending = !!r.tour; pendingGo = r.tour ? null : SETV; reopen = false; step("Demo-Modus: " + (DEMO ? "an" : "aus")); }
          else if (r.lang) { await wv.loadHTML(buildHtml()); pendingGo = SETV; reopen = false; step("Sprache: " + LANG); }
          else if (r.cvd) { await js(`document.documentElement.dataset.cvd=${CVD ? 1 : 0}`); step("Rot-Grün-Schwäche: " + (CVD ? "an" : "aus")); }
          else if (r.theme) { await js(`document.documentElement.dataset.theme=${JSON.stringify(THEME)}`); step("Darstellung: " + THEME); }
          else if (r.anon) { await js(`document.body.classList.toggle("anon", ${ANON})`); step("Anonymer Modus: " + (ANON ? "an" : "aus")); }
          if (r.site) await js(`document.getElementById("oMain").style.display="none";document.getElementById("oLoading").style.display="flex"`);
          if (reopen) await js(`setRefresh(${JSON.stringify(toUI(settingsState()))})`);
          if (r.toast) await js(`toast(${JSON.stringify(tr(r.toast))}, "ok")`);
        } else if (ev.type === "minitest") {
          const toast = (m, tone) => js(`toast(${JSON.stringify(ANON ? aText(m) : m)}, ${JSON.stringify(tone || "")})`);
          ev.id = fromUI(ev.id);
          try { if (await runMiniTest(tok, ev, toast)) await js("reloadTop()"); }
          catch (e) { await toast("Test nicht gestartet: " + e.message, "bad"); }
        } else if (ev.type === "fav") {
          const id = fromUI(ev.id), raw = ev.k === "d" ? cache.devs.find((x) => x.id === id) : cache.clients.find((c) => rawMac(c.mac) === rawMac(id));
          favSet(ev.k === "d" ? "d" : "c", ev.k === "d" ? id : rawMac(id), raw ? (ev.k === "d" ? raw.name : cliName(raw)) : "", !!ev.on);
          due = 0;
        } else if (ev.type === "report") {
          await js(`toast(${JSON.stringify(tr("Themen für den Bericht werden gesammelt …"))}, "")`);
          try { const G = await gatherReport(tok); if (knownAsk(G)) { await js(`document.getElementById("toast").className="toast";go({ view: "interview", title: "Themen vor dem Bericht" })`); continue; } const p = makeReport(G); step("Bericht: " + p.split("/").pop()); await QuickLook.present(p, true); }
          catch (e) { await js(`toast(${JSON.stringify(tr("Bericht nicht erstellt:") + " " + (ANON ? aText(e.message) : e.message))}, "bad")`); }
        } else if (ev.type === "known") {
          try {
            await knownSave(ev.l);
            if (!ev.ask) { await js(`ivDone();toast(${JSON.stringify(tr("Gespeichert"))}, "ok")`); continue; }
            if (!knC.R) throw new Error(tr("Bitte den Bericht neu starten."));
            const p = makeReport(knC.R); step("Bericht: " + p.split("/").pop()); await js("ivDone()"); knC.R = null; await QuickLook.present(p, true);
          } catch (e) { await js(`ivFail();toast(${JSON.stringify(tr("Bericht nicht erstellt:") + " " + (ANON ? aText(e.message) : e.message))}, "bad")`); }
        } else if (ev.type === "refresh") due = 0;
      } catch (e) { await js(`showErr(${JSON.stringify(e.message)})`); }
      continue;   // weitere Eingaben zuerst abarbeiten
    }
    if (cache.t) knownBg();
    if (gIdx.push) { gIdx.push = false; await js(`window.showHits&&showHits(${JSON.stringify(gHits())})`); }
    if (open && Date.now() >= due) {
      try {
        const first = !cache.t;
        const data = await loadOverview(tok); data.chg = chgRun(); lastSave(data);
        if (first) step(`Übersicht geladen (${cache.devs.length} Geräte, ${cache.clients.length} Clients)`);
        const r = await wv.evaluateJavaScript(`hideErr();render(${JSON.stringify(toUI(data))});"ok"`, false).catch((e) => "Fehler: " + e.message);
        if (first) step(`Anzeige: ${r}`);
        if (first && deep && r === "ok") { await js(`go(${JSON.stringify(deep)})`); deep = null; }
        if (first && r === "ok") {   // nach einem Update einmal „Was ist neu“ zeigen (nicht beim allerersten Start)
          const seen = Keychain.contains(KC_VER) ? Keychain.get(KC_VER) : null;
          if (seen !== VERSION) { Keychain.set(KC_VER, VERSION); if (seen && !deep) await js(`go({view:"news",title:"Was ist neu"})`); }
        }
        if (r !== "ok") await js(`showErr(${JSON.stringify("Darstellung fehlgeschlagen: " + r)})`);
        else if (tourPending) { tourPending = false; await js("startTour()"); }
        else if (pendingGo) { await js(`go(${JSON.stringify(pendingGo)})`); pendingGo = null; }
      }
      catch (e) {
        console.log("Laden: " + e.message);
        const last = lastLoad(), msg = ANON ? aText(e.message) : e.message;
        if (last) { await js(`hideErr();render(${JSON.stringify(toUI(Object.assign({}, last.d, { cacheOff: { t: last.t, err: msg } })))})`); step("Offline – zeige Stand " + new Date(last.t).toLocaleTimeString()); }
        else await js(`showErr(${JSON.stringify(msg)})`);
      }
      due = Date.now() + Math.max(15, CONFIG.REFRESH_SEC) * 1000;
    }
    await sleep(300);
  }
}

// ------------------------- Übersetzungen (Deutsch → Englisch) --------
const I18N = {
  dict: {
    "SSIDs je Access Point": "SSIDs per access point",
    "SSIDs je Access Point ›": "SSIDs per access point ›",
    "Suchen: Name, Profil …": "Search: name, profile …",
    "Alle Profile": "All profiles",
    "Ohne Profil": "No profile",
    "Alle einklappen": "Collapse all",
    "Alle ausklappen": "Expand all",
    "Org-Template": "Org template",
    "Site + Org-Template": "Site + org template",
    "Zeitplan": "Schedule",
    "strahlt aus": "broadcasting",
    "eingerichtet, sendet gerade nicht": "configured, not broadcasting right now",
    "nicht vorhanden": "not present",
    "nicht auflösbar": "cannot be resolved",
    "SSIDs nicht abrufbar:": "SSIDs unavailable:",
    "Mist nennt für diese Site keine aktiven SSIDs.": "Mist lists no active SSIDs for this site.",
    "Keine Access Points für diese Auswahl.": "No access points match this selection.",
    "Unter „Radio“ steht je Band die Sendeleistung. Die Zahl unter der SSID nennt, wie viele Access Points sie ausstrahlen.": "“Radio” shows the transmit power per band. The number below the SSID shows how many access points broadcast it.",
    "Herkunft unter dem Punkt: „Site“ heißt, die SSID ist auf der Site angelegt. „Org-Template“ heißt, sie ist der Site per Org-Template zugewiesen.": "Origin below the dot: “Site” means the SSID was created on the site. “Org template” means it is assigned to the site through an org template.",
    "Org-Templates nicht abrufbar:": "Org templates unavailable:",
    "Ist ein Org-Template auf Geräteprofile beschränkt, können hier zu viele Punkte stehen.": "If a template is limited to device profiles, too many dots may be shown here.",
    "Geräteprofile nicht abrufbar:": "Device profiles unavailable:",
    "„Zeitplan“: Die SSID sendet nur zu bestimmten Zeiten. Ob sie gerade sendet, nennt Mist nicht.": "“Schedule”: the SSID only broadcasts at certain times. Mist does not report whether it is broadcasting right now.",
    "„?“: Die Zuordnung zu diesem Access Point ließ sich nicht auflösen.": "“?”: the assignment to this access point could not be resolved.",
    "Abgeschaltete SSIDs, hier nicht gezeigt:": "Disabled SSIDs, not shown here:",
    "Zuordnung offen": "assignment unclear",
    "Alle offen": "All open", "Alle bekannt": "All known", "Alle löschen": "Delete all", "Alle behalten": "Keep all", "1 Jahr": "1 year", "1 Monat": "1 month", "Abbruch in 24 h": "drop in 24 h", "Abbrüche in 24 h": "drops in 24 h", "Ablauf": "expires", "Antworten von einem anderen Gerät sind noch nicht aus iCloud geladen. Bitte gleich noch einmal öffnen.": "Answers from another device have not been downloaded from iCloud yet. Please open this again in a moment.", "Behalten": "Keep", "Bekannt": "Known", "Bekannt, ohne Kommentar": "Known, no comment", "Bekannte Themen": "Known topics", "Bereits bekannt": "Already known", "Bestätigt am": "Acknowledged on", "Bisheriger Kommentar:": "Previous comment:", "Bitte den Bericht neu starten.": "Please start the report again.", "Die Site wurde inzwischen gewechselt.": "The site has been changed in the meantime.", "Diese Themen gelten bis zum Review-Datum als bekannt. Ihr Kommentar steht in jedem neuen Bericht dieser Site.": "These topics count as known until their review date. Their comment appears in every new report for this site.", "Einen Moment …": "One moment …", "Erklärung": "Explanation", "Erklärung anzeigen": "Show explanation", "Fehlerzähler": "Error counters", "Firmware-Update empfohlen": "Firmware update recommended", "Firmware-Update empfohlen:": "Firmware update recommended:", "Gerät offline": "Device offline", "Gespeichert": "Saved", "Gespeichert in iCloud, im Scriptable-Ordner „Mist Dashboard“. Deine anderen Geräte übernehmen die Antworten von dort.": "Saved in iCloud, in the Scriptable folder “Mist Dashboard”. Your other devices pick up the answers from there.", "In Mist bearbeitet": "Handled in Mist", "In Mist bestätigte Alarme": "Alarms acknowledged in Mist", "Je Switch antworten": "Answer per switch", "Kommentar von eben": "Previous entry", "Kommentar, z. B. Update ist für das nächste Wartungsfenster geplant": "Comment, e.g. update is planned for the next maintenance window", "Kommentare und Review-Daten für die Berichte": "Comments and review dates for the reports", "Kritischer Alarm": "Critical alarm", "Marvis-Minis-Test fehlgeschlagen": "Marvis Minis test failed", "Mittel der letzten 24 h": "average of the last 24 h", "Neue empfohlene Version": "New recommended version", "Neues Ablaufdatum": "New expiry date", "Noch keine bekannten Themen. Beim Erstellen eines PDF-Berichts fragt das Dashboard danach.": "No known topics yet. The dashboard asks about them when you create a PDF report.", "Notiz aus Mist": "Note from Mist", "Notiz in Mist": "Note in Mist", "Notiz in Mist:": "Note in Mist:", "Ports mit PoE": "ports with PoE", "Punkt": "item", "Punkte im Bericht": "Points in the report", "Review am": "review on", "Review fällig": "Review due", "Review fällig seit": "Review due since", "Schließen": "Close", "Schon bekannt": "Already known", "Seitdem erneut offline": "Offline again since then", "Seitdem weiter gestiegen": "Increased further since then", "Seitdem weiter gesunken": "Dropped further since then", "Subscription": "Subscription", "Switch-Port im Halbduplex": "switch port in half duplex", "Switch-Port mit Fehlerzählern": "switch port with error counters", "Switch-Port mit Link-Abbrüchen in 24 h": "switch port with link drops in 24 h", "Switches ausblenden": "Hide switches", "Themen für den Bericht werden gesammelt …": "Collecting topics for the report …", "Themen vor dem Bericht": "Topics before the report", "Version": "version", "Welche Themen sind dir schon bewusst? Bekannte Themen bekommen einen Kommentar und ein Review-Datum. Bis dahin steht der Kommentar in jedem neuen Bericht, ohne dass du erneut gefragt wirst.": "Which topics are you already aware of? Known topics get a comment and a review date. Until then the comment appears in every new report without asking you again.", "bestätigt von": "acknowledged by", "davon bekannt:": "already known:", "iCloud ist für Scriptable nicht verfügbar. Die Antworten liegen nur auf diesem Gerät.": "iCloud is not available to Scriptable. The answers are stored on this device only.", "in Mist bestätigt": "acknowledged in Mist", "keine Antwort nötig": "no answer needed", "ohne Kommentar": "no comment", "seit": "for", "seitdem dazugekommen": "added since then", "verschiedene Kommentare": "different comments", "ändern": "change", "Nur Mist": "Mist only", "Einzeln zeigen": "Show individually", "Fehlt es in der Grafik, blende die fremden Geräte ein.": "If it is missing from the map, show the third-party devices.", "letzter Versuch fehlgeschlagen": "last attempt failed", "Firmware ›": "Firmware ›", "Update fehlgeschlagen": "Update failed", "Update empfohlen": "Update recommended", "Updates empfohlen": "updates recommended", "Update läuft": "Update running", "keine Empfehlung": "no suggestion", "keine Updates empfohlen": "no updates recommended", "keine Empfehlungen abrufbar": "suggestions not available", "Firmware aktuell": "Firmware up to date", "Firmware:": "Firmware:", "vorgeschlagen:": "suggested:", "Keine Geräte für diesen Filter.": "No devices for this filter.", "Angezeigt sind die installierten Versionen.": "Showing the installed versions.", "Die vorgeschlagene Version kommt von Mist (je Modell als „suggested“ markiert). Einen Grund für das Update nennt Mist nicht. „Aktuell“ heißt: gleich oder neuer als vorgeschlagen.": "The suggested version comes from Mist (marked as “suggested” per model). Mist does not give a reason for the update. “Up to date” means: equal to or newer than suggested.", "Der Token darf die Firmware-Versionen der Organisation nicht lesen (403).": "The token may not read the organization's firmware versions (403).", "Firmware-Empfehlungen nicht abrufbar:": "Firmware suggestions not available:", "Installiert": "Installed", "Vorgeschlagen": "Suggested", "Befund": "Finding", "Vorschläge waren bei Mist nicht abrufbar, angezeigt sind nur die installierten Versionen.": "Suggestions were not available from Mist, only the installed versions are shown.", "Firmware-Update fehlgeschlagen": "firmware update failed", "Firmware-Updates fehlgeschlagen": "firmware updates failed", "Gerät mit empfohlenem Firmware-Update": "device with recommended firmware update", "Geräte mit empfohlenem Firmware-Update": "devices with recommended firmware update", "Suche schließen": "Close search", "Topologie": "Topology", "Topologie ›": "Topology ›", "Weg ins Internet": "Path to the internet", "Router oder Firewall am Uplink, per LLDP erkannt": "Router or firewall on the uplink, detected via LLDP", "Gateway der Site": "Gateway of the site", "von dir festgelegt": "set by you", "Kein Uplink erkannt. Oben steht der Switch mit den meisten Verbindungen.": "No uplink detected. The switch with the most connections is shown at the top.", "Kein Uplink erkannt.": "No uplink detected.", "Tippe das richtige Gerät an, um es festzulegen.": "Tap the correct device to set it.", "Gerät suchen: Name, Modell, IP, MAC …": "Search device: name, model, IP, MAC …", "Geräte bündeln": "Group devices", "Alle zeigen": "Show all", "Ganz": "Fit", "nicht verwaltet": "unmanaged", "Verbindung": "Link", "Port mit Fehlern": "Port with errors", "Gerät antippen = Uplink und Details · zoomen mit zwei Fingern": "Tap a device = uplink and details · pinch to zoom", "Quelle: LLDP-Nachbarn der Switch- und Gateway-Ports sowie der Access Points, von Mist gemeldet. Nicht verwaltete Geräte erscheinen gestrichelt.": "Source: LLDP neighbors of the switch and gateway ports and of the access points, as reported by Mist. Unmanaged devices are shown dashed.", "Uplink zu": "Uplink to", "Gerät öffnen ›": "Open device ›", "Eigener Port": "Own port", "Geschwindigkeit": "Speed", "Als Weg ins Internet festlegen": "Set as path to the internet", "Uplink wieder automatisch erkennen": "Detect uplink automatically again", "Verbindungspfad": "Connection path", "aus LLDP": "from LLDP", "nicht erkannt": "not detected", "aufklappen": "expand", "zusätzlich": "additional", "Fremdgerät": "Third-party device", "Ohne erkannte Verbindung": "Without detected connection", "Offline-Geräte und Geräte ohne LLDP-Nachbarn haben keine erkannte Verbindung.": "Offline devices and devices without LLDP neighbors have no detected connection.", "An dieser Site gibt es keine Geräte.": "There are no devices at this site.", "Weg ins Internet nicht erkannt": "Path to the internet not detected", "→ Internet": "→ Internet", "→ Internet (vermutet)": "→ Internet (assumed)", "Suchen …": "Search …", "Suche": "Search", "Weitere zeigen": "Show more", "zuletzt": "last seen", "neu": "new", "bisher": "previously", "Name, MAC, IP, Seriennummer …": "Name, MAC, IP, serial number …", "Findet Clients, Access Points, Switches, Gateways und Sites der Organisation: nach Name, MAC, IP, Seriennummer, Modell oder SSID. Clients der letzten 24 Stunden.": "Finds clients, access points, switches, gateways and sites of the organization: by name, MAC, IP, serial number, model or SSID. Clients of the last 24 hours.", "Wird gesucht …": "Searching …", "Bisher nur an dieser Site gesucht, die übrigen Sites werden geladen …": "Searched this site only so far, the other sites are loading …", "Nicht vollständig geladen:": "Not completely loaded:", "Nichts gefunden.": "Nothing found.", "Blau = andere Site. Antippen wechselt das Dashboard dorthin und öffnet den Treffer.": "Blue = other site. Tap to switch the dashboard there and open the result.", "Jetzt offline": "Now offline", "nicht mehr da": "gone", "Nicht mehr an dieser Site": "No longer at this site", "wieder online": "back online", "Wieder online": "Back online", "Neue Geräte": "New devices", "× Uplink": "× uplink", "Anderer Uplink": "Different uplink", "× Firmware": "× firmware", "Andere Firmware": "Different firmware", "× Neustart": "× restart", "Neu gestartet": "Restarted", "× getauscht": "× replaced", "Gerät getauscht": "Device replaced", "× Name": "× name", "Umbenannt": "Renamed", "Geändert seit": "Changed since", "Was hat sich geändert": "What has changed", "Als gesehen markieren": "Mark as seen", "Vergleich mit deinem letzten Besuch dieser Site": "Compared with your last visit to this site", "Keine Änderungen seit dem letzten Besuch.": "No changes since your last visit.", "Gleicher Name, andere Kennung: Das Gerät wurde vermutlich getauscht.": "Same name, different ID: the device was probably replaced.", "Der Vergleich beginnt neu, wenn das Dashboard mehr als 30 Minuten nicht offen war. Der Stand liegt nur auf diesem Gerät.": "The comparison starts over when the dashboard has not been open for more than 30 minutes. The state is stored on this device only.", "Signal (RSSI)": "Signal (RSSI)", "Sehr wenig Datenverkehr (unter 10 kbit/s).": "Very little traffic (below 10 kbit/s).", "Kein Datenverkehr im Zeitraum.": "No traffic in this period.", "Mist liefert für diesen Client keinen Signalverlauf, und die Verbindungsereignisse enthalten keine Signalwerte. Bei stabil verbundenen Geräten entstehen kaum Ereignisse.": "Mist provides no signal history for this client, and the connection events contain no signal values. Stably connected devices produce hardly any events.", ". Gezeigt werden die RRM-Aktionen aus den Geräte-Events (Kanal- und Leistungswechsel).": ". Showing the RRM actions from the device events (channel and power changes).", "Funk (RRM): Mist liefert die RRM-Ereignisliste nicht": "RF (RRM): Mist does not return the RRM event list", "Tests ausgeblendet": "Tests hidden", "Tests ausblenden": "Hide tests", "antippen = Details mit Links zu Client, AP und Gerät": "tap for details with links to client, AP and device", "SSID, BSSID oder Hersteller filtern …": "Filter SSID, BSSID or vendor …", "Hersteller": "Vendor", "unbekannt": "unknown", "(von einer anderen BSSID desselben Geräts)": "(from another BSSID of the same device)", "(lokal verwaltete MAC, ohne Herstellerkennung)": "(locally administered MAC, no vendor ID)", "Mist liefert für diesen Client keinen Datenraten-Verlauf (404).": "Mist returns no data rate history for this client (404).", "Link aktiv": "Link up", "Link aktiv, Fehler": "Link up, errors", "Wird gestartet …": "Starting …", "Oberfläche wird geladen …": "Loading interface …", "Abbrüche 24 h": "Drops 24 h", "Ablauf oder Überbelegung": "expiry or overuse", "Access Points mit der höchsten Auslastung": "Access points with the highest utilization", "Alle Geräte sind online.": "All devices are online.", "Auffällige Switch-Ports": "Conspicuous switch ports", "Betroffen": "Affected", "Demo-Daten": "demo data", "Erstellt am": "Created on", "Fehler-Ports": "Error ports", "Fehlerart": "Error type", "Fehlerzähler seit letztem Zurücksetzen": "error counters since last reset", "Gerät am Port": "Device on port", "Geräte offline": "Devices offline", "Größte PoE-Verbraucher": "Top PoE consumers", "Hinweis: Daten aus der Juniper-Mist-API zum Zeitpunkt der Erstellung. Service Levels, Verbindungsfehler und Link-Abbrüche beziehen sich auf die letzten 24 Stunden. Fehlerzähler der Switch-Ports laufen fortlaufend bis zum nächsten Zurücksetzen.": "Note: data from the Juniper Mist API at the time of creation. Service levels, connection errors and link drops refer to the last 24 hours. Switch port error counters keep counting until the next reset.", "Hohe Kanalauslastung: max.": "High channel utilization: max.", "Keine Auffälligkeiten.": "No issues.", "Kritischer Alarm:": "Critical alarm:", "Marvis Minis (24 h)": "Marvis Minis (24 h)", "Marvis-Minis-Tests fehlgeschlagen": "Marvis Minis tests failed", "Nachbar / Profil": "Neighbor / profile", "Netzwerkbericht": "Network report", "PoE-Budget": "PoE budget", "PoE-Budget und Ports": "PoE budget and ports", "Ports aktiv": "Ports up", "Punkte": "items", "Seite": "Page", "Service Level": "Service level", "Service Levels (WLAN)": "Service levels (Wi-Fi)", "Subscription:": "Subscription:", "Switch-Ports im Halbduplex": "switch ports in half duplex", "Switch-Ports mit Fehlerzählern": "switch ports with error counters", "Switch-Ports mit Link-Abbrüchen in 24 h": "switch ports with link drops in 24 h", "Tagen": "days", "Top:": "Top:", "Ursache:": "Cause:", "Verbindungsfehler (24 h)": "Connection errors (24 h)", "Verbindungsfehler nach Art": "Connection errors by type", "WLAN-Clients verbunden": "Wi-Fi clients connected", "Was Aufmerksamkeit braucht": "What needs attention", "Wi-Fi SLE (24 h)": "Wi-Fi SLE (24 h)", "Zeitraum: aktueller Stand, Ereignisse der letzten 24 h": "Period: current state, events of the last 24 h", "Zuletzt gesehen": "Last seen", "alle Tests ok": "all tests ok", "anonymisiert": "anonymized", "bei": "for", "belegt": "used", "gut": "good", "ist offline": "is offline", "keine Auffälligkeiten": "no issues", "keine Tests": "no tests", "kritisch": "critical", "max. Kanalauslastung je AP": "max. channel utilization per AP", "schwach": "weak", "von": "of", "vor": "", "zuletzt gesehen": "last seen", "Ø aller Service Levels": "avg. of all service levels", "Bericht": "Report", "Favorit": "Favorite", "Favorit ✓": "Favorite ✓", "PoE & Port-Fehler ›": "PoE & port errors ›", "PoE gesamt": "PoE total", "Ports mit Fehlern": "Ports with errors", "Link-Abbrüche · 24 h": "Link drops · 24 h", "PoE-Budget je Switch": "PoE budget per switch", "antippen = Ports": "tap for ports", "Auffällige Ports": "Conspicuous ports", "antippen = Verlauf": "tap for history", "Alle Switches": "All switches", "PoE-Verbraucher": "PoE consumers", "Fehlerzähler seit letztem Zurücksetzen · Link-Abbrüche 24 h": "Error counters since last reset · link drops 24 h", "zuletzt geflappt": "last flapped", "Mist zählt RX-/TX-Fehler fortlaufend, bis der Zähler zurückgesetzt wird (z. B. Neustart). Port antippen zeigt den Verlauf.": "Mist counts RX/TX errors continuously until the counter is reset (e.g. reboot). Tap a port for its history.", "Mist zählt RX-/TX-Fehler fortlaufend, bis der Zähler zurückgesetzt wird (z. B. Neustart). Port antippen zeigt den Verlauf. Es wurden nur die ersten 1.000 Ports geladen.": "Mist counts RX/TX errors continuously until the counter is reset (e.g. reboot). Tap a port for its history. Only the first 1,000 ports were loaded.", "Keine PoE-Ports aktiv.": "No active PoE ports.", "Kein Switch meldet PoE.": "No switch reports PoE.", "Budget unbekannt": "Budget unknown", "Keine Port-Fehler und keine Link-Abbrüche.": "No port errors and no link drops.", "Ports nicht verfügbar.": "Ports not available.", "An dieser Site gibt es keine Switches.": "There are no switches at this site.", "Als Favorit angepinnt – erscheint in der Übersicht": "Pinned as favorite – shown in the overview", "Favorit entfernt": "Favorite removed", "PDF-Bericht wird erstellt …": "Creating PDF report …", "Bericht nicht erstellt:": "Report not created:", "PDF-Bericht erstellen": "Create PDF report", "zum Weitergeben": "to pass on", "Probleme bei Favoriten": "Problems with favorites", "offline, schwaches Signal, fehlgeschlagen": "offline, weak signal, failed", "nicht gefunden": "not found", "Verbunden": "Connected", "Nicht verbunden": "Not connected", "Nicht verbundene Clients ›": "Clients not connected ›", "Alle Geräte mit Fehlern sind inzwischen verbunden.": "All devices with errors are connected by now.", "Fehlgeschlagen und jetzt nicht verbunden": "Failed and not connected now", "jetzt verbunden": "connected now", "Jetzt": "Now", "Ursache aus Ereignistyp, Text und 802.11-Reason-Code geschätzt. „Jetzt verbunden“ kommt aus der aktuellen Client-Liste der Site. Zeitraum der Fehler: letzte 24 h, ausgewertet werden die neuesten Ereignisse.": "Cause estimated from event type, text and 802.11 reason code. “Connected now” comes from the site's current client list. Error period: last 24 h, newest events evaluated.", "Falsches Passwort (PSK)": "Wrong password (PSK)", "RADIUS / 802.1X": "RADIUS / 802.1X", "Anmeldung abgelehnt": "Authentication rejected", "Gateway / ARP": "Gateway / ARP", "Band Steering": "Band steering", "Sonstige": "Other", "danach verbunden": "connected afterwards", "nicht verbunden": "not connected", "Letzte Meldung": "Last message", "Versuche": "Attempts", "Letzter Versuch": "Last attempt", "Danach": "Afterwards", "Keine fehlgeschlagenen Verbindungen für diese Auswahl.": "No failed connections for this selection.", "Ursache aus Ereignistyp, Text und 802.11-Reason-Code geschätzt. „Danach verbunden“ heißt: Nach dem letzten Fehler gab es eine erfolgreiche Anmeldung. Zeitraum: letzte 24 h, ausgewertet werden die neuesten Ereignisse.": "Cause estimated from event type, text and 802.11 reason code. “Connected afterwards” means there was a successful connection after the last error. Period: last 24 h, newest events evaluated.", "Clients, deren Verbindung fehlgeschlagen ist": "Clients that failed to connect", "Ursache": "Cause", "betroffene Clients ›": "affected clients ›", "Alle SSIDs": "All SSIDs", "Alle Betriebssysteme": "All operating systems", "Jedes Signal": "Any signal", "Signal gut": "Signal good", "Signal mittel": "Signal fair", "Signal schwach": "Signal weak", "Filter zurücksetzen": "Reset filters", "Suchen: Name, Modell, IP, Seriennummer …": "Search: name, model, IP, serial \u2026", "max. Auslastung": "max. utilization", "Alle Sites ok": "All sites ok", "weitere": "more", "Online": "Online", "Offline": "Offline", "Stand": "As of", "Wofür ist diese Subscription?": "What is this subscription for?", "Für diesen Lizenztyp ist keine Beschreibung hinterlegt.": "No description available for this license type.", "Genutzt / lizenziert": "Used / licensed", "Frei": "Free", "Bei voller Nutzung": "Fully loaded", "wenn alle Geräte den Dienst nutzen": "if all devices use the service", "Auslastung": "Utilization", "Es werden mehr Lizenzen genutzt als vorhanden. Mist zeigt dann Hinweise, und Funktionen können eingeschränkt werden.": "More licenses are used than available. Mist then shows notices and features may be restricted.", "Fast alle Lizenzen sind belegt. Für neue Geräte reicht es eventuell nicht mehr.": "Almost all licenses are in use. There may not be enough for new devices.", "Genug freie Lizenzen vorhanden.": "Enough free licenses available.", "Beschreibung sinngemäß nach Juniper, ohne Gewähr. Verbindlich sind Vertrag und Mist-Portal.": "Description paraphrased from Juniper, without guarantee. Your contract and the Mist portal are authoritative.", "antippen = Details": "tap for details", "je Access Point": "per access point", "je Switch": "per switch", "je Gateway": "per gateway", "je Gerät": "per device", "Das Basis-Abo für Mist-Access-Points: Verwaltung aus der Cloud, Konfiguration, Firmware-Updates, Monitoring, Service Levels (SLE) und Ereignisse. Jeder AP braucht eine Lizenz.": "The base subscription for Mist access points: cloud management, configuration, firmware updates, monitoring, service levels (SLE) and events. Every AP needs one license.", "Marvis, der KI-Assistent für das WLAN: Marvis Actions (erkannte Probleme mit Ursache), Fragen in Klartext, Ursachenanalyse und Marvis Minis. Setzt Wi-Fi Management and Assurance voraus.": "Marvis, the AI assistant for Wi-Fi: Marvis Actions (detected issues with root cause), natural-language questions, root cause analysis and Marvis Minis. Requires Wi-Fi Management and Assurance.", "Standortdienste über virtuelles Bluetooth (vBLE): Indoor-Navigation, standortbezogene Nachrichten in Apps und Standorte von Nutzern über das Mist-SDK.": "Location services via virtual Bluetooth (vBLE): indoor wayfinding, location-based messages in apps and user locations via the Mist SDK.", "Ortung von Bluetooth-Tags und anderen BLE-Geräten (z. B. Geräte, Paletten, Personen-Badges) auf dem Grundriss.": "Locating Bluetooth tags and other BLE devices (e.g. equipment, pallets, badges) on the floor plan.", "Wired Assurance für Juniper-EX-Switches bis 12 Ports: Verwaltung aus der Cloud, Port-Status, Service Levels für das kabelgebundene Netz und Ereignisse.": "Wired Assurance for Juniper EX switches up to 12 ports: cloud management, port status, wired service levels and events.", "Wired Assurance für Juniper-EX-Switches mit 24 Ports: Verwaltung aus der Cloud, Port-Status, Service Levels für das kabelgebundene Netz und Ereignisse.": "Wired Assurance for Juniper EX switches with 24 ports: cloud management, port status, wired service levels and events.", "Wired Assurance für Juniper-EX-Switches mit 48 Ports: Verwaltung aus der Cloud, Port-Status, Service Levels für das kabelgebundene Netz und Ereignisse.": "Wired Assurance for Juniper EX switches with 48 ports: cloud management, port status, wired service levels and events.", "Marvis für das kabelgebundene Netz: Marvis Actions und Ursachenanalyse auch für Switches. Setzt Wired Assurance voraus.": "Marvis for the wired network: Marvis Actions and root cause analysis for switches too. Requires Wired Assurance.", "WAN Assurance für Gateways (SRX/SSR): Verwaltung aus der Cloud, WAN-Service-Levels, Anwendungs- und Verbindungsqualität.": "WAN Assurance for gateways (SRX/SSR): cloud management, WAN service levels, application and link quality.", "Premium Analytics: erweiterte Auswertungen und Berichte über längere Zeiträume, auch über mehrere Standorte hinweg.": "Premium Analytics: extended analytics and reports over longer periods, also across sites.", "Tenant-Info": "Tenant info", "Organisation": "Organization", "Org-Name": "Org name", "Org-ID": "Org ID", "Instanz / Cluster": "Instance / cluster", "Alle Angaben kopieren": "Copy all details", "z. B. für den Juniper-SE bei neuen Subscriptions": "e.g. for your Juniper SE when requesting subscriptions", "Antippen kopiert den Wert in die Zwischenablage.": "Tap to copy the value to the clipboard.", "Kopieren": "Copy", "MAC-Adresse": "MAC address", "Kopiert": "Copied", "Org-Angaben kopiert": "Org details copied", "Subscriptions": "Subscriptions", "Lizenztypen": "License types", "Aktive Abonnements": "Active subscriptions", "Nächster Ablauf": "Next expiry", "Hinweise": "Notices", "Hinweis": "Notice", "Lizenzen je Typ": "Licenses by type", "genutzt / lizenziert": "used / licensed", "Abonnements": "Subscriptions", "nach Ablaufdatum": "by expiry date", "Abonnement": "Subscription", "Typ": "Type", "Anzahl": "Quantity", "frei": "free", "Beginn": "Start", "Ende": "End", "Restlaufzeit": "Remaining", "abgelaufen": "expired", "in 1 Tag": "in 1 day", "Keine Lizenzen gefunden.": "No licenses found.", "Keine Abonnements.": "No subscriptions.", "Daten aus Mist (Organisation). Hinweise erscheinen im Dashboard, wenn Lizenzen in 90 Tagen ablaufen oder mehr genutzt als lizenziert werden. Geprüft wird höchstens alle 6 Stunden.": "Data from Mist (organization). Notices appear in the dashboard when licenses expire within 90 days or more are used than licensed. Checked at most every 6 hours.", "Getrennt?": "Disconnected?", "Letzte Trennung": "Last disconnect", "Anonymer Modus": "Anonymous mode", "Namen, SSIDs, MAC- und IP-Adressen als Platzhalter": "Names, SSIDs, MAC and IP addresses as placeholders", "Blau und Karmin statt Grün und Rot": "Blue and crimson instead of green and red", "Client-Verlauf dieser Site löschen": "Delete client history of this site", "Der API-Token liegt in der iOS-Keychain.": "The API token is stored in the iOS keychain.", "Organisation / Site": "Organization / site", "API-Token ändern": "Change API token", "Mist-Cloud": "Mist cloud", "Info": "Info", "API-Aufrufe in dieser Sitzung": "API calls this session", "Sprache": "Language", "Testbenachrichtigung gesendet": "Test notification sent", "Verlauf gelöscht": "History deleted", "Deutsch": "Deutsch", "English": "English", "Fehlgeschlagen": "Failed", "Willkommen im Mist-Dashboard! Die Übersicht zeigt den Zustand einer Site auf einen Blick: Geräte, Clients, Service Levels, Events, Funk und Applikationen. Jede Kachel und jede Karte lässt sich antippen.": "Welcome to the Mist dashboard! The overview shows the state of a site at a glance: devices, clients, service levels, events, RF and applications. Every tile and card can be tapped.", "Über den Knopf „Site“ siehst du alle Sites der Organisation nebeneinander. Sites mit Problemen stehen vorne und nennen den Grund. Antippen öffnet das Dashboard der Site.": "The “Site” button shows all sites of the organization side by side. Sites with problems come first and name the reason. Tap to open that site's dashboard.", "Die Service Levels von Mist zeigen, wie gut das WLAN für die Nutzer funktioniert, z. B. Verbindungsaufbau, Abdeckung und Durchsatz, jeweils mit den Ursachen.": "Mist's service levels show how well Wi-Fi works for users, e.g. time to connect, coverage and throughput, each with its causes.", "Alle verbundenen Clients mit Signal, Band, SSID und Access Point. Suchen, filtern und sortieren geht direkt in der Liste.": "All connected clients with signal, band, SSID and access point. Search, filter and sort right in the list.", "Ein einzelner Client": "A single client", "Der Verlauf eines Clients: Datenrate, Signalstärke und an welchen Access Points er wann verbunden war. Im Diagramm waagerecht ziehen zoomt in den Zeitraum.": "A client's history: data rate, signal strength and which access points it was connected to when. Drag horizontally in a chart to zoom into the time range.", "Fehlgeschlagene Verbindungen nach Art: falsches Passwort, DHCP, DNS oder Band Steering. Jedes Ereignis hat eine Erklärung in Klartext.": "Failed connections by type: wrong password, DHCP, DNS or band steering. Every event comes with a plain-language explanation.", "Alarme, Funkereignisse, Geräte- und Client-Events auf einer Zeitachse. So siehst du, was gleichzeitig passiert ist.": "Alarms, RF events, device and client events on one timeline, so you can see what happened at the same time.", "Jeder Access Point zeigt seine Funkmodule, die Kanalauslastung nach Ursache, Kanalwechsel und seinen Zustand im Zeitverlauf.": "Every access point shows its radios, channel utilization by cause, channel changes and its health over time.", "Funkumgebung: Spektrum": "RF environment: spectrum", "Das Spektrum zeigt jeden Sender über seine Kanalbreite: eigene Funkmodule unten, fremde Netze als Flächen. Ein Filter für SSIDs hilft bei der Suche.": "The spectrum shows every transmitter across its channel width: your own radios at the bottom, other networks as areas. An SSID filter helps you search.", "Welche Applikationen im Netz genutzt werden, nach Kategorie, Access Point, SSID und Client.": "Which applications are used on the network, by category, access point, SSID and client.", "Switch und Ports": "Switch and ports", "Switches zeigen jeden Port mit Status, PoE, Profil und LLDP-Nachbar. Ein Port lässt sich für Details antippen.": "Switches show every port with status, PoE, profile and LLDP neighbor. Tap a port for details.", "Für jeden Port: Link-Abbrüche, Durchsatz und Fehler im Zeitverlauf.": "For every port: link drops, throughput and errors over time.", "Die automatischen Tests von Marvis Minis (DHCP, DNS, Gateway, Anwendungen) mit Ergebnissen je VLAN. Tests lassen sich auch direkt starten.": "The automatic Marvis Minis tests (DHCP, DNS, gateway, applications) with results per VLAN. Tests can also be started directly.", "Fertig!": "Done!", "Das war die Tour. Im Demo-Modus kannst du jetzt alles selbst antippen. Unter Einstellungen → Demo & Tour startest du die Tour erneut oder verbindest dich mit deinem Mist-Konto.": "That was the tour. In demo mode you can now tap around yourself. Under Settings → Demo & tour you can restart the tour or connect your Mist account.", "⏸ Pause": "⏸ Pause", "▶ Weiter": "▶ Resume", "Ende": "End", "✕ Beenden": "✕ End tour", "Demo & Tour": "Demo & tour", "Demo aktiv": "Demo active", "Der Demo-Modus zeigt erfundene Testdaten einer Demo-Organisation, ganz ohne Mist-Zugang. Deine Zugangsdaten bleiben gespeichert und unverändert.": "Demo mode shows made-up test data of a demo organization, without any Mist access. Your credentials stay stored and unchanged.", "Demo-Modus mit Tour starten": "Start demo mode with tour", "Demo-Modus ohne Tour starten": "Start demo mode without tour", "Der Demo-Modus ist aktiv. Es werden keine echten Daten abgefragt.": "Demo mode is active. No real data is queried.", "Tour starten": "Start tour", "Demo-Modus beenden und mit Mist verbinden": "End demo mode and connect to Mist", "Demo-Modus bleibt aktiv": "Demo mode stays active", "Im Demo-Modus nicht verfügbar. Beende zuerst den Demo-Modus unter „Demo & Tour“.": "Not available in demo mode. End demo mode under “Demo & tour” first.", "Willkommen": "Welcome", "Verbinde das Dashboard mit deiner Mist-Organisation oder schau dir zuerst die Demo mit geführter Tour an.": "Connect the dashboard to your Mist organization or take a look at the demo with a guided tour first.", "Mit Mist verbinden": "Connect to Mist", "Demo mit Tour ansehen (ohne Mist-Zugang)": "View demo with tour (no Mist access)", "SSID oder BSSID filtern …": "Filter SSID or BSSID …", "Verbindungen": "Connects", "1 Gerät offline": "1 device offline", "1 kritischer Alarm": "1 critical alarm", "1 offener Alarm": "1 open alarm", "Alle Sites": "All sites", "Sites": "Sites", "Access Points online": "Access points online", "Sites mit Problemen": "Sites with problems", "Probleme zuerst": "Problems first", "Site antippen = Dashboard dieser Site": "Tap a site to open its dashboard", "APs online": "APs online", "Funk Ø / max": "RF avg / max", "Keine Auffälligkeiten": "No issues", "Benachrichtigungen": "Notifications", "Geräte": "Devices", "Neue Clients": "New clients", "Gerät offline / wieder online": "Device offline / back online", "Testbenachrichtigung senden": "Send test notification", "Geprüft wird bei jeder Aktualisierung: bei offenem Dashboard jede Minute, sonst wenn iOS das Widget aktualisiert (meist alle 15–30 Minuten). Ohne Widget auf dem Home-Bildschirm kommen Meldungen nur, solange das Dashboard offen ist.": "Checked on every refresh: every minute while the dashboard is open, otherwise when iOS refreshes the widget (usually every 15–30 minutes). Without a widget on the home screen, notifications only arrive while the dashboard is open.", "Port-Verlauf": "Port history", "Link (Up / Down)": "Link (up / down)", "Link-Abbrüche": "Link drops", "Down-Zeit": "Down time", "Ø Durchsatz ↓ / ↑": "Avg. throughput ↓ / ↑", "Spitze ↓ / ↑": "Peak ↓ / ↑", "↓ Empfang (RX)": "↓ Receive (RX)", "↑ Senden (TX)": "↑ Transmit (TX)", "↓ Empfang": "↓ Receive", "↑ Senden": "↑ Transmit", "RX-Fehler": "RX errors", "TX-Fehler": "TX errors", "Mist liefert für diesen Port keinen Durchsatz-Verlauf.": "Mist provides no throughput history for this port.", "Kein Fehler-Verlauf verfügbar. Die Summen seit dem letzten Zähler-Reset stehen oben.": "No error history available. Totals since the last counter reset are shown above.", "Ports im Zeitverlauf": "Ports over time", "Keine Port-Ereignisse im Zeitraum.": "No port events in this period.", "Port-Verlauf mit Durchsatz und Fehlern": "Port history with throughput and errors", "📈 Port-Verlauf ›": "📈 Port history ›", "Down": "Down", "Up": "Up", "Sonstiges": "Other", "Port-Ereignisse im Zeitraum": "Port events in range", "Datenschutz": "Privacy", "Verwaltung": "Administration", "Anonym": "Anonymous", "Rot-Grün": "Red-green", "Hell / Dunkel": "Light / dark", "Organisation / Site wechseln": "Switch organization / site", "Client-Verlauf löschen?": "Delete client history?", "Löschen": "Delete", "Der lokal aufgezeichnete Verlauf dieser Site wird gelöscht. Daten in Mist bleiben unberührt.": "The locally recorded history of this site will be deleted. Data in Mist is not affected.", "Der anonyme Modus ersetzt Namen, SSIDs, MAC- und IP-Adressen durch Platzhalter, z. B. für Screenshots. Der API-Token liegt in der iOS-Keychain.": "Anonymous mode replaces names, SSIDs, MAC and IP addresses with placeholders, e.g. for screenshots. The API token is stored in the iOS keychain.", "Rot-Grün-Schwäche": "Red-green deficiency", "an": "on", "Darstellung": "Appearance", "Automatisch": "Automatic", "Hell": "Light", "Dunkel": "Dark", "Automatisch folgt der hellen bzw. dunklen Darstellung von iOS.": "Automatic follows the light or dark appearance of iOS.", "Ø Auslastung je Band": "Avg. utilization per band", "Vollste Funkmodule": "Busiest radios", "Fremde WLANs (BSSIDs) · 24 h": "Other WLANs (BSSIDs) · 24 h", "jetzt": "now", "Applikationserkennung nicht verfügbar.": "Application detection not available.", "Unbekannter Grund": "Unspecified reason", "Vorherige Authentifizierung nicht mehr gültig": "Previous authentication no longer valid", "Client hat das Netz verlassen (abgemeldet)": "Client left the network (signed off)", "Inaktivität – Client war zu lange still": "Inactivity – client was idle too long", "AP ist ausgelastet (zu viele Clients)": "AP is overloaded (too many clients)", "Falscher Frame vor der Authentifizierung": "Wrong frame before authentication", "Falscher Frame vor der Anmeldung": "Wrong frame before association", "Client verlässt den AP (z. B. Roaming)": "Client is leaving the AP (e.g. roaming)", "Client nicht authentifiziert": "Client not authenticated", "Sendeleistung nicht akzeptabel": "Power capability not acceptable", "Unterstützte Kanäle nicht akzeptabel": "Supported channels not acceptable", "Ungültiges Informationselement": "Invalid information element", "MIC-Fehler (Schlüssel passt nicht)": "MIC failure (key mismatch)", "4-Way-Handshake-Timeout – meist falsches Passwort": "4-way handshake timeout – usually wrong password", "Group-Key-Handshake-Timeout": "Group key handshake timeout", "Informationselement im Handshake abweichend": "Information element differs in handshake", "Ungültige Gruppen-Verschlüsselung": "Invalid group cipher", "Ungültige paarweise Verschlüsselung": "Invalid pairwise cipher", "Ungültiges AKM": "Invalid AKM", "RSN-Version nicht unterstützt": "Unsupported RSN version", "Ungültige RSN-Fähigkeiten": "Invalid RSN capabilities", "802.1X-Authentifizierung fehlgeschlagen": "802.1X authentication failed", "Verschlüsselung durch Richtlinie abgelehnt": "Cipher rejected by policy", "Unbekannter QoS-Grund": "Unspecified QoS reason", "Zu wenig Bandbreite am AP": "Insufficient bandwidth at the AP", "Schlechte Funkbedingungen (zu viele unbestätigte Frames)": "Poor channel conditions (too many unacknowledged frames)", "Übertragung außerhalb der erlaubten TXOPs": "Transmission outside allowed TXOPs", "Gegenstelle verlässt den BSS": "Peer is leaving the BSS", "Timeout": "Timeout", "Peer-Schlüssel nicht erreichbar": "Peer key unreachable", "🔍 ±15 min um dieses Ereignis zeigen": "🔍 Show ±15 min around this event", "zoomt alle Spuren, um zu sehen, was gleichzeitig passiert ist": "zooms all lanes to see what happened at the same time", "Kanalbreite": "Channel width", "Ereignis": "Event", "Events & Onboarding": "Events & onboarding", "🕘 Zeitleiste ›": "🕘 Timeline ›", "Was bedeutet das?": "What does this mean?", "Danach:": "Afterwards:", "Weitere Felder von Mist": "Further fields from Mist", "Code (Mist)": "Code (Mist)", "Danach keine weiteren Ereignisse dieses Clients im Zeitraum.": "No further events of this client in the time range.", "Der AP hat die 802.11-Anmeldung des Clients abgelehnt. Der Text von Mist nennt den Grund.": "The AP rejected the client's 802.11 authentication. Mist's text names the reason.", "Client-Limit erreicht: Der AP bzw. die SSID nimmt keine weiteren Clients an.": "Client limit reached: the AP or SSID accepts no more clients.", "Signal zu schwach: Der AP lehnt Clients unter einem Mindestpegel ab (Min-RSSI). Der Client ist zu weit weg oder hört einen anderen AP besser.": "Signal too weak: the AP rejects clients below a minimum level (min RSSI). The client is too far away or hears another AP better.", "Schlüssel-Handshake gescheitert: Meist ist das WLAN-Passwort (PSK) auf dem Gerät falsch oder veraltet.": "Key handshake failed: usually the Wi-Fi password (PSK) on the device is wrong or outdated.", "802.1X/RADIUS: Die Anmeldung am RADIUS-Server ist gescheitert oder er hat nicht geantwortet (Zugangsdaten, Zertifikat oder Erreichbarkeit des Servers prüfen).": "802.1X/RADIUS: authentication at the RADIUS server failed or it did not respond (check credentials, certificate or server reachability).", "Der Client ist gesperrt (Block-Liste oder Zugriffsregel).": "The client is blocked (block list or access rule).", "DHCP: Der Client hat keine (gültige) IP-Adresse bekommen. DHCP-Server, VLAN und Adresspool prüfen.": "DHCP: the client did not get a (valid) IP address. Check DHCP server, VLAN and address pool.", "DNS: Namensauflösung hat nicht geklappt. DNS-Server und Erreichbarkeit prüfen.": "DNS: name resolution failed. Check DNS servers and reachability.", "ARP: Das Gateway hat auf ARP nicht geantwortet – Problem im VLAN oder am Gateway.": "ARP: the gateway did not answer ARP – problem in the VLAN or at the gateway.", "Ereignis-Zeitleiste": "Event timeline", "Funk (RRM)": "Radio (RRM)", "davon Client-Fehler": "of which client errors", "Nur Client-Fehler": "Client errors only", "Alle Access Points": "All access points", "Zeitleiste": "Timeline", "jede Spur eine Art · Punkt antippen/halten zeigt Details · waagerecht ziehen = zoomen": "one lane per type · tap/hold a dot for details · drag horizontally to zoom", "Ereignisse": "Events", "im Zeitraum": "in range", "Umfeld": "Context", "Alarm": "Alarm", "Ereignisse nicht verfügbar.": "Events not available.", "🕘 Zeitleiste aller Ereignisse ›": "🕘 Timeline of all events ›", "🕘 Mit Geräte- und Client-Ereignissen vergleichen ›": "🕘 Compare with device and client events ›", "Anzahl je Abschnitt": "count per interval", "Mist liefert für diese Abfrage keinen Zeitbezug (jeder Abschnitt zeigt dieselben Zahlen). Angezeigt werden die Gesamtzahlen.": "Mist returns no time reference for this query (every interval shows the same numbers). Totals are shown.", "Spektrum": "Spectrum", "Zeitverlauf": "History", "jeder Sender über seine Kanalbreite": "every transmitter across its channel width", "eigene Funkmodule (Leiste, Breite = Kanalbreite)": "own radios (lane, width = channel width)", "fremde Netze, Höhe = Signalstärke, gleiche Farbe = vermutlich gleiches Gerät": "other networks, height = signal strength, same color = probably same device", "Sender antippen = Details": "tap a transmitter for details", "Mist meldet für fremde Netze nur den Primärkanal. Sie werden daher mit 20 MHz gezeichnet (2,4 GHz: 22 MHz, also ±2 Kanäle).": "Mist reports only the primary channel for other networks, so they are drawn as 20 MHz (2.4 GHz: 22 MHz, i.e. ±2 channels).", "Eigenes Funkmodul": "Own radio", "Fremdes Netz": "Other network", "Belegte Kanäle": "Occupied channels", "Eigene APs auf denselben Kanälen": "Own APs on the same channels", "Fremde Netze auf denselben Kanälen": "Other networks on the same channels", "Am stärksten gehört von": "Heard strongest by", "Gehört von": "Heard by", "Weitere SSIDs desselben Geräts (geschätzt)": "Further SSIDs of the same device (estimated)", "Eigene APs auf diesem Kanal": "Own APs on this channel", "keine": "none", "Fremde Access Points je Band": "Other access points per band", "Zeile antippen = Band": "tap a row for the band", "Netze (BSSIDs)": "Networks (BSSIDs)", "≈ Geräte": "≈ devices", "Vollste Kanäle": "Busiest channels", "Eine BSSID ist ein ausgestrahltes Netz. Ein Access Point sendet meist mehrere SSIDs, daher ist „≈ Geräte“ eine Schätzung über ähnliche MAC-Adressen. Gezählt wird, was die eigenen APs im Zeitraum gehört haben.": "A BSSID is one broadcast network. An access point usually sends several SSIDs, so “≈ devices” is an estimate based on similar MAC addresses. Counted is what your own APs heard in the time range.", "Kanalansicht": "Channel view", "eigene Funkmodule und fremde Access Points je Kanal": "own radios and other access points per channel", "eigene APs (Primärkanal)": "own APs (primary channel)", "belegt per Kanalbreite": "occupied by channel width", "fremde, stark ≥ −67 dBm": "other, strong ≥ −67 dBm", "schwach < −80": "weak < −80", "Kanal antippen = Details · Zahl oben eigene, unten fremde": "tap a channel for details · upper number own, lower other", "Eigene Funkmodule": "Own radios", "Primärkanal": "Primary channel", "AP-Zustand im Zeitverlauf": "AP health over time", "Funk im Zeitverlauf": "Radio over time", "Neustarts": "Restarts", "Verbindungsabbrüche": "Disconnects", "Offline-Zeit": "Offline time", "Kanalwechsel": "Channel changes", "Neustarts und Verbindung": "Restarts and connectivity", "Neustart": "Restart", "Getrennt / offline": "Disconnected / offline", "Konfiguration": "Configuration", "Verbunden ": "Connected", "AP-Zustand (SLE)": "AP health (SLE)", "CPU-Last": "CPU load", "Kanalwechsel, Störungen, Kapazität": "channel changes, interference, capacity", "RRM-Ereignisse und Kapazität": "RRM events and capacity", "RRM-Ereignisse": "RRM events", "Kapazität (SLE)": "Capacity (SLE)", "Kapazitätsprobleme nach Ursache": "Capacity issues by cause", "· Anteil der Zeit": "· share of time", "Auslastung durch Clients": "Client usage", "WLAN-Interferenz": "Wi-Fi interference", "Viele Clients": "Many clients", "RRM-Ereignisse im Zeitraum": "RRM events in range", "Geplante RRM-Optimierung": "Scheduled RRM optimization", "Manuell ausgelöste RRM-Optimierung": "Manually triggered RRM optimization", "Co-Channel-Interferenz": "Co-channel interference", "Nicht-WLAN-Störung": "Non-Wi-Fi interference", "Nachbar-AP ausgefallen": "Neighbor AP down", "Nachbar-AP wieder da": "Neighbor AP recovered", "Radar erkannt (DFS)": "Radar detected (DFS)", "Radar (DFS)": "Radar (DFS)", "RRM-Optimierung": "RRM optimization", "Nachbar-AP": "Neighbor AP", "Störungen": "Interference", "APs betroffen": "APs affected", "· jeder Punkt ein Ereignis": "· each dot is an event", "Kapazität der Site (SLE)": "Site capacity (SLE)", "· antippen = Access Point": "· tap for access point", "Geräte-Events im Zeitraum": "Device events in range", "Keine RRM-Ereignisse im Zeitraum.": "No RRM events in this period.", "RRM-Ereignisse nicht verfügbar.": "RRM events not available.", "Keine Kapazitäts-Daten (SLE) im Zeitraum.": "No capacity data (SLE) in this period.", "Keine Ereignisse im Zeitraum.": "No events in this period.", "Letzte 24 h": "Last 24 h", "Im Diagramm waagerecht ziehen = Zeitraum wählen · gilt für alle Ansichten": "Drag horizontally in a chart to select a time range · applies to all views", "Funk": "Radio", "SSIDs & Clients": "SSIDs & clients", "Events & Tests": "Events & tests", "Ausschnitt": "Zoomed", "Im Diagramm waagerecht ziehen = Zeitraum wählen und hineinzoomen": "Drag horizontally in a chart to select a time range and zoom in", "Letzte Stunde": "Last hour", "Letzte 6 h": "Last 6 h", "Ereignisse im Zeitraum": "Events in range", "Fehlerarten im Zeitraum": "Error types in range", "Fehler im Zeitraum": "Errors in range", "Onboarding-Fehler": "Onboarding errors", "jeder Punkt ein Fehler-Event": "each dot is an error event", "jeder Punkt ein Fehler-Event · max. 1000": "each dot is an error event · max. 1000", "Ausschnitt · Fadenkreuz zeigt Werte": "Zoomed · crosshair shows values", "Was ist neu": "What's new", "aktuell": "current", "WLAN-Clients jetzt": "Wi-Fi clients now", "Spitze": "Peak", "Durchschnitt": "Average", "LAN-Clients jetzt": "LAN clients now", "Datenrate Spitze": "Peak data rate", "Datenrate Ø": "Avg. data rate", "Datenvolumen": "Data volume", "Datenrate": "Data rate", "stündlich": "hourly", "alle 10 Minuten": "every 10 minutes", "Ø je Intervall, alle Clients": "avg. per interval, all clients", "Keine Daten im Zeitraum": "No data in this period", "Verlauf": "History", "24 h · Fadenkreuz zeigt Werte": "24 h · crosshair shows values", "Signal (RSSI aus Ereignissen)": "Signal (RSSI from events)", "Abdeckung (SLE, stündlich)": "Coverage (SLE, hourly)", "Verbindungen und Access Points": "Connections and access points", "Keine Ereignisse in den letzten 24 Stunden.": "No events in the last 24 hours.", "Erfolg": "Success", "Clients an diesem AP": "Clients at this AP", "24 h · Mist Insights": "24 h · Mist Insights", "7 Tage · Mist Insights": "7 days · Mist Insights", "24 h · lokal aufgezeichnet": "24 h · recorded locally", "7 Tage · lokal aufgezeichnet": "7 days · recorded locally", "Bitte das Script einmal in Scriptable starten und einrichten.": "Please run the script once in Scriptable and set it up.", "Keine Verbindung zu Mist": "No connection to Mist", "Keine offenen Alarme.": "No open alarms.", "1 fremdes WLAN": "1 other WLAN", "Alle Bänder": "All bands", "Ø Auslastung": "Avg. utilization", "Höchste Auslastung": "Highest utilization", "Funkmodule ≥ 50 %": "Radios ≥ 50 %", "Ø Rauschpegel": "Avg. noise floor", "Ø Sendeleistung": "Avg. Tx power", "Kanäle genutzt": "Channels used", "Fremde WLANs": "Other WLANs", "Auslastung nach Ursache": "Utilization by cause", "Kanalplan": "Channel plan", "eigene APs je Kanal · fremde WLANs auf dem Kanal": "own APs per channel · other WLANs on the channel", "Funkmodule": "Radios", "antippen = Access Point": "tap for access point", "Keine aktiven Funkmodule.": "No active radios.", "Nicht erkannt": "Not recognized", "Ohne Kategorie": "No category", "Applikationen": "Applications", "keine erkannt": "none detected", "Kategorien": "Categories", "Top-Applikation": "Top application", "Top-Kategorie": "Top category", "Top-Applikationen": "Top applications", "antippen = Details": "tap for details", "Nach SSID": "By SSID", "Nach Access Point": "By access point", "Keine Daten.": "No data.", "Anzahl laut Mist-Statistik (keine Datenmenge). Benötigt Applikationserkennung (z. B. Marvis/Insights-Lizenz).": "Count according to Mist statistics (not data volume). Requires application detection (e.g. Marvis/Insights license).", "Mist meldet für diese Site keine Applikationen. Die Applikationserkennung braucht passende Lizenzen bzw. Geräte, die Apps erkennen.": "Mist reports no applications for this site. Application detection requires suitable licenses or devices that recognize apps.", "Applikation": "Application", "antippen = Client": "tap for client", "Genutzte Applikationen": "Applications used", "Keine Applikationen erkannt.": "No applications detected.", "Aktualisieren": "Refresh", "2,4 GHz": "2.4 GHz", "2,4": "2.4", "Site": "Site", "Übersicht": "Overview", "Einstellungen": "Settings", "Erneut versuchen": "Try again", "Laden fehlgeschlagen": "Loading failed", "Daten werden geladen …": "Loading data …", "Wird geladen …": "Loading …", "Teilweise nicht geladen:": "Partially not loaded:", "Darstellungsfehler": "Display error", "ANONYM": "ANONYMOUS", "Details": "Details", "Weitere anzeigen": "Show more", "Alle": "All", "Nur Fehler": "Errors only", "Sortieren:": "Sort:", "Name": "Name", "Dauer": "Duration", "antippen = filtern": "tap to filter", "Antippen für Details": "Tap for details", "Port antippen = Details": "Tap a port for details", "gerade eben": "just now", "letzte 24 h": "last 24 h", "7 Tage": "7 days", "keine Daten": "no data", "nicht verfügbar": "not available", "Abbrechen": "Cancel", "Speichern": "Save", "Weiter": "Continue", "Starten": "Start", "Access Points": "Access Points", "Switches": "Switches", "Gateways": "Gateways", "Clients": "Clients", "Onboarding": "Onboarding", "Offene Alarme": "Open alarms", "Wi-Fi SLE": "Wi-Fi SLE", "Marvis Minis": "Marvis Minis", "alle online": "all online", "keine Geräte": "no devices", "alles ruhig": "all quiet", "keine kritischen": "none critical", "Mittel · 24 h": "Average · 24 h", "WLAN": "Wi-Fi", "LAN": "LAN", "Fehler": "Errors", "keine Tests · 24 h": "no tests · 24 h", "alle Tests ok · 24 h": "all tests ok · 24 h", "Service Levels": "Service Levels", "Wi-Fi · 24 h": "Wi-Fi · 24 h", "WLAN-Clients": "Wi-Fi clients", "Frequenzband": "Frequency band", "Signalstärke": "Signal strength", "SSIDs": "SSIDs", "Betriebssysteme": "Operating systems", "Client-Events · 24 h": "Client events · 24 h", "Häufigste Fehler": "Most common errors", "Zuletzt": "Latest", "Alarme": "Alarms", "24 h": "24 h", "Clients im Verlauf": "Clients over time", "Offline-Geräte": "Offline devices", "wird aufgezeichnet": "recording", "Der Verlauf füllt sich, solange das Dashboard läuft.": "The history fills up while the dashboard is running.", "max. Kanalauslastung": "max. channel utilization", "Kanalauslastung": "Channel utilization", "offline": "offline", "Events": "Events", "betroffene Clients": "affected clients", "Keine SLE-Daten (zu wenige Clients oder fehlende Rechte).": "No SLE data (too few clients or missing permissions).", "Keine WLAN-Clients verbunden.": "No Wi-Fi clients connected.", "Keine Alarme in den letzten 24 Stunden.": "No alarms in the last 24 hours.", "Keine Access Points an dieser Site.": "No access points at this site.", "Client-Events nicht verfügbar.": "Client events not available.", "Keine Onboarding-Fehler.": "No onboarding errors.", "Alle Geräte online.": "All devices online.", "Client": "Client", "gut ≥ −67 dBm": "good ≥ −67 dBm", "mittel": "fair", "schwach < −75": "weak < −75", "(unbekannt)": "(unknown)", "Unbekannt": "Unknown", "(versteckt)": "(hidden)", "Time to Connect": "Time to Connect", "Erfolgreiche Verbindungen": "Successful Connects", "Abdeckung": "Coverage", "Roaming": "Roaming", "Durchsatz": "Throughput", "Kapazität": "Capacity", "AP-Zustand": "AP Health", "AP-Verfügbarkeit": "AP Availability", "Verbindungen, die schnell genug online waren": "Connections that came online fast enough", "Ohne Fehler bei Association, Auth, DHCP, DNS": "Without errors in association, auth, DHCP, DNS", "Zeit mit ausreichend starkem Signal": "Time with sufficiently strong signal", "Schnelle, erfolgreiche Wechsel zwischen APs": "Fast, successful roams between APs", "Zeit mit ausreichend Bandbreite": "Time with sufficient bandwidth", "Genug freie Funkkapazität auf dem Kanal": "Enough free airtime on the channel", "APs ohne Neustarts und Verbindungsprobleme": "APs without restarts or connectivity issues", "Zeit, in der die APs erreichbar waren": "Time the APs were reachable", "Ursachen": "Causes", "Anteil an den Verfehlungen": "Share of misses", "Betroffene Clients": "Affected clients", "Keine Verfehlungen – alles im Ziel.": "No misses – everything on target.", "Nicht verfügbar für diese Kennzahl.": "Not available for this metric.", "Keine betroffenen Clients.": "No affected clients.", "Keine Daten für diese Kennzahl.": "No data for this metric.", "Keine SLE-Daten.": "No SLE data.", "Keine SLE-Daten für die letzten 24 Stunden.": "No SLE data for the last 24 hours.", "Onboarding & Erfahrung": "Onboarding & experience", "SLE dieses Clients · 24 h": "SLE of this client · 24 h", "Erfahrung an diesem AP": "Experience at this AP", "SLE · 24 h": "SLE · 24 h", "Suchen: Name, MAC, IP, Hersteller …": "Search: name, MAC, IP, vendor …", "Signal": "Signal", "AP": "AP", "AP-Filter": "AP filter", "Hersteller / OS": "Vendor / OS", "IP": "IP", "SSID": "SSID", "Band": "Band", "Access Point": "Access Point", "RSSI": "RSSI", "Verbunden": "Connected", "Gast": "Guest", "Keine Clients für diese Auswahl.": "No clients match this selection.", "Status": "Status", "Nicht verbunden": "Not connected", "Gerät": "Device", "Betriebssystem": "Operating system", "MAC": "MAC", "IP-Adresse": "IP address", "Benutzer": "User", "SSID / VLAN": "SSID / VLAN", "Band / Kanal": "Band / channel", "Signal (RSSI / SNR)": "Signal (RSSI / SNR)", "Datenrate TX / RX": "Data rate TX / RX", "Verbunden seit": "Connected for", "Daten ↑ / ↓": "Data ↑ / ↓", "Sicherheit": "Security", "Verbindungsverlauf": "Connection history", "Roamings": "Roams", "Letzter Erfolg": "Last success", "Letzter Fehler": "Last error", "keiner": "none", "APs genutzt": "APs used", "Verbindungsprotokoll": "Connection log", "derzeit nicht verbunden": "currently not connected", "verbunden": "connected", "Modell": "Model", "Firmware": "Firmware", "Laufzeit / zuletzt": "Uptime / last seen", "Keine Geräte dieses Typs an der Site.": "No devices of this type at the site.", "Online": "Online", "Offline": "Offline", "Seriennummer": "Serial number", "Laufzeit": "Uptime", "CPU / Speicher": "CPU / memory", "Speicher": "Memory", "Stromversorgung": "Power supply", "Uplink (LLDP)": "Uplink (LLDP)", "Uplink-Port": "Uplink port", "PoE-Verbrauch": "PoE draw", "Switch": "Switch", "Gateway": "Gateway", "Geräte-Events": "Device events", "Events nicht verfügbar.": "Events not available.", "Keine Events im Zeitraum.": "No events in this period.", "Funkumgebung": "RF environment", "Kanalauslastung nach Ursache": "Channel utilization by cause", "Kanal": "Channel", "Breite": "Width", "Sendeleistung": "Tx power", "Rauschpegel": "Noise floor", "WLANs": "WLANs", "Auslastung": "Utilization", "Funkmodul deaktiviert": "Radio disabled", "Senden": "Transmit", "Empfang eigene Clients": "Receive own clients", "Fremde WLANs (Co-Channel)": "Other WLANs (co-channel)", "Nicht-WLAN-Störer": "Non-Wi-Fi interference", "Unbekannt / nicht dekodierbar": "Unknown / undecodable", "Keine Funkdaten.": "No radio data.", "Ausgestrahlte SSIDs": "Broadcast SSIDs", "Bänder": "Bands", "VLAN": "VLAN", "versteckt": "hidden", "WLAN-Konfiguration nicht lesbar (Rechte?).": "Wi-Fi configuration not readable (permissions?).", "Keine SSIDs.": "No SSIDs.", "Verbundene Clients": "Connected clients", "Keine Clients verbunden.": "No clients connected.", "Eigene Nachbar-APs": "Own neighbor APs", "RRM, wie gut sie sich hören": "RRM, how well they hear each other", "Keine RRM-Nachbarn gemeldet.": "No RRM neighbors reported.", "Fremde WLANs, am stärksten von diesem AP gehört": "Other WLANs, heard strongest by this AP", "Nicht verfügbar.": "Not available.", "Keine fremden WLANs (24 h).": "No other WLANs (24 h).", "Ports": "Ports", "aktiv": "active", "inaktiv": "inactive", "deaktiviert": "disabled", "⚡ PoE": "⚡ PoE", "Port": "Port", "Profil / Konfiguration": "Profile / configuration", "Beschreibung": "Description", "LLDP-Nachbar": "LLDP neighbor", "PoE": "PoE", "STP": "STP", "Durchsatz ↓ / ↑": "Throughput ↓ / ↑", "Uplink": "Uplink", "Geräte-Override": "Device override", "Profil (Usage)": "Profile (usage)", "Konfiguriert über": "Configured via", "Profil": "Profile", "PoE-Modus": "PoE mode", "802.1X-Status": "802.1X state", "Gelernte MACs": "Learned MACs", "LAN-Clients (1 h)": "LAN clients (1 h)", "Nachbar-MAC": "Neighbor MAC", "Transceiver": "Transceiver", "Zuletzt geflappt": "Last flapped", "RX- / TX-Fehler": "RX / TX errors", "Port-Statistik nicht verfügbar.": "Port statistics not available.", "HD": "HD", "Halbduplex": "half duplex", "Offen": "Open", "Kritisch": "Critical", "Warnung": "Warning", "Info": "Info", "bestätigt": "acknowledged", "Typ": "Type", "Schwere": "Severity", "Gruppe": "Group", "Anzahl": "Count", "Erstmals": "First seen", "Geräte": "Devices", "Gründe": "Reasons", "Bestätigt von": "Acknowledged by", "Notiz": "Note", "Keine Alarme für diesen Filter.": "No alarms for this filter.", "AP offline": "AP offline", "AP getrennt": "AP disconnected", "Gerät neu gestartet": "Device restarted", "AP neu gestartet": "AP restarted", "Switch offline": "Switch offline", "Gateway offline": "Gateway offline", "Rogue-AP erkannt": "Rogue AP detected", "Honeypot-SSID erkannt": "Honeypot SSID detected", "Rogue-Client erkannt": "Rogue client detected", "Ad-hoc-Netz erkannt": "Ad-hoc network detected", "Defektes Kabel am AP": "Bad cable at AP", "Fehlendes VLAN": "Missing VLAN", "Defektes Kabel": "Bad cable", "Health-Check fehlgeschlagen": "Health check failed", "DHCP-Fehler": "DHCP failure", "DNS-Fehler": "DNS failure", "ARP-Fehler": "ARP failure", "Authentifizierungsfehler": "Authentication failure", "Nicht konforme Firmware": "Non-compliant firmware", "Switch neu gestartet": "Switch restarted", "Gateway neu gestartet": "Gateway restarted", "Fehlerarten": "Error types", "Event-Typen": "Event types", "Häufigste Geräte-Events": "Most common device events", "Clients mit den meisten Fehlern": "Clients with most errors", "Keine.": "None.", "Keine Events.": "No events.", "Geräte-Events nicht verfügbar.": "Device events not available.", "Zeit": "Time", "Text": "Text", "Protokoll": "Protocol", "Schlüssel": "Key management", "Reason-Code": "Reason code", "Sendeleistung ": "Tx power", "Ergebnis": "Result", "erfolgreich": "successful", "fehlgeschlagen": "failed", "Grund": "Reason", "Latenz": "Latency", "Speedtest": "Speedtest", "Ausgelöst von": "Triggered by", "Test": "Test", "Letztes Ergebnis je VLAN": "Latest result per VLAN", "ohne VLAN": "no VLAN", "Testläufe": "Test runs", "Konfiguration der Site": "Site configuration", "aktiv ": "active", "Intensität": "Intensity", "WAN-Speedtest": "WAN speedtest", "Getestete Netze": "Tested networks", "Standard-Tests": "Default tests", "aus": "off", "Site-Einstellungen nicht lesbar.": "Site settings not readable.", "Keine Tests für diese Auswahl.": "No tests for this selection.", "▶ Test jetzt ausführen": "▶ Run test now", "keine Tests in 7 Tagen": "no tests in 7 days", "Keine Marvis-Minis-Ergebnisse in den letzten 7 Tagen. Marvis Minis brauchen eine Marvis-Lizenz und müssen in den Site-Einstellungen aktiv sein.": "No Marvis Minis results in the last 7 days. Marvis Minis require a Marvis license and must be enabled in the site settings.", "DHCP": "DHCP", "DNS": "DNS", "DHCPv6": "DHCPv6", "ARP (Gateway)": "ARP (gateway)", "Anwendungen (HTTP)": "Applications (HTTP)", "RADIUS": "RADIUS", "LAN-Konnektivität": "LAN connectivity", "Test gestartet – das Ergebnis erscheint gleich in der Liste.": "Test started – the result will appear in the list shortly.", "Mist-Cloud wählen": "Choose Mist cloud", "Steht in der Adresszeile des Mist-Portals (manage.… → api.…).": "Shown in the address bar of the Mist portal (manage.… → api.…).", "Organisation wählen": "Choose organization", "Site wählen": "Choose site", "Keine Cloud gewählt": "No cloud selected", "Kein Token eingegeben": "No token entered", "Leerer Token": "Empty token", "Der Token hat keinen Zugriff auf eine Organisation": "The token has no access to any organization", "Keine Organisation gewählt": "No organization selected", "Keine Sites in dieser Organisation": "No sites in this organization", "Keine Site gewählt": "No site selected", "Token eines API-Users. Lesen genügt fürs Dashboard (z. B. Observer). Marvis-Minis-Tests starten braucht Schreibrechte (Network Admin). Er wird in der iOS-Keychain gespeichert.": "Token of an API user. Read access is enough for the dashboard (e.g. Observer). Starting Marvis Minis tests requires write access (Network Admin). It is stored in the iOS keychain.", "Organisation wechseln": "Switch organization", "API-Token ändern": "Change API token", "Mist-Cloud ändern": "Change Mist cloud", "Client-Verlauf dieser Site löschen": "Delete client history of this site", "Anonymen Modus einschalten": "Turn on anonymous mode", "Anonymen Modus ausschalten": "Turn off anonymous mode", "Marvis Minis starten?": "Start Marvis Minis?", "Welcher Test soll laufen?": "Which test should run?", "DNS-Test": "DNS test", "Welcher Hostname soll aufgelöst werden?": "Which hostname should be resolved?", "ARP-Test": "ARP test", "IP-Adresse (z. B. das Gateway des VLANs)": "IP address (e.g. the VLAN gateway)", "HTTP-Test": "HTTP test", "Welche URL soll abgerufen werden?": "Which URL should be fetched?", "Hostname oder IP-Adresse für Ping/Traceroute": "Hostname or IP address for ping/traceroute", "Test starten?": "Start test?", "Gerät nicht gefunden": "Device not found", "ARP (Gateway-Erreichbarkeit)": "ARP (gateway reachability)", "Anwendung (HTTP-Abruf)": "Application (HTTP fetch)", "LAN-Konnektivität (Ping/Traceroute)": "LAN connectivity (ping/traceroute)", "WLAN-Clients ": "Wi-Fi clients", "LAN-Clients": "LAN clients", "Client-Events": "Client events", "SLE": "SLE" },
  rx: [["^Alle (\\d+) zeigen$", "", "Show all $1"],["^(\\d+) bekannt$", "", "$1 known"],["^(\\d+) behalten$", "", "$1 kept"],["^1 Port$", "", "1 port"],["^(\\d+) Switches$", "", "$1 switches"],["^1 Update$", "", "1 update"],["^(\\d+) Updates$", "", "$1 updates"],["^Auch fremde \\((\\d+)\\)$", "", "Third-party too ($1)"],["^1 Firmware-Update$", "", "1 firmware update"],["^(\\d+) Firmware-Updates$", "", "$1 firmware updates"],["^1 Update empfohlen$", "", "1 update recommended"],["^(\\d+) Updates empfohlen$", "", "$1 updates recommended"],["^1 Update fehlgeschlagen$", "", "1 update failed"],["^(\\d+) Updates fehlgeschlagen$", "", "$1 updates failed"],["^(\\d+) fehlgeschlagen$", "", "$1 failed"],["^(\\d+) Updates? läuft$", "", "$1 update running"],["^(\\d+) Updates laufen$", "", "$1 updates running"],["^Diese Site \\((\\d+)\\)$", "", "This site ($1)"],["^(\\d+) (Access Points?|Switch|Switches|Gateways?)$", "", "$1 $2"],["^\\+ (\\d+) weitere$", "", "+ $1 more"],["^(\\d+) Geräte · (\\d+) Verbindungen?$", "", "$1 devices · $2 connections"],["^über (?!alle \\d+ Sites$)(.+)$", "", "via $1"],["^(\\d+) weitere$", "", "$1 more"],["^Port (.+) · dort (.+)$", "", "Port $1 · remote $2"],["^dort (.+)$", "", "remote $1"],["^(\\d+) Treffer, die ersten 8 sind gelistet\\.$", "", "$1 results, the first 8 are listed."],["^(\\d+) Treffer$", "", "$1 results"],["^Verbindungen · (\\d+)$", "", "Connections · $1"],["^(\\d+) offline$", "", "$1 offline"],["^ Switch-Ports nicht verfügbar \\((.*)\\), gezeigt werden nur die Nachbarn der Access Points\\.$", "", "Switch ports not available ($1), only the neighbors of the access points are shown."],["^über alle (\\d+) Sites$", "", "across all $1 sites"],["^Nur die ersten (\\d+) Treffer\\. Ein genauerer Suchtext hilft\\.$", "", "Only the first $1 results. A more specific search helps."],["^seit (.+)$", "", "since $1"],["^([\\d.,]+) Clients$", "", "$1 clients"],["^([\\d.,]+) Geräte$", "", "$1 devices"],["^Aktuell (-?\\d+) dBm\\. (.+)$", "", "Currently $1 dBm. §$2§"],["^Funk \\(RRM\\): Mist liefert die RRM-Ereignisliste nicht( \\(.*\\))?\\. Gezeigt werden die RRM-Aktionen aus den Geräte-Events \\(Kanal- und Leistungswechsel\\)\\.$", "", "RF (RRM): Mist does not return the RRM event list$1. Showing the RRM actions from the device events (channel and power changes)."],["^neueste (\\d+) von (\\d+) · antippen für Details$", "", "latest $1 of $2 · tap for details"],["^Alle (\\d+) Ereignisse mit Filter im Verlauf ›$", "", "All $1 events with filter in History ›"],["^Alle \\((\\d+)\\)$", "", "All ($1)"],["^Nur Fehler \\((\\d+)\\)$", "", "Errors only ($1)"],["^Die Oberfläche lädt nicht \\((.+)\\)\\. Bitte Script in Scriptable mit ▶︎ starten und das Protokoll schicken\\.$", "", "The interface does not load ($1). Please run the script in Scriptable with ▶︎ and send the log."],["^(\\d+) von (\\d+) online · PoE (\\d+) % belegt$", "", "$1 of $2 online · PoE $3 % used"],["^Port-Fehler \\((\\d+)\\)$", "", "Port errors ($1)"],["^PoE \\((\\d+)\\)$", "", "PoE ($1)"],["^von (.+) W · (\\d+) %$", "", "of $1 W · $2 %"],["^von (.+) W$", "", "of $1 W"],["^(\\d+) PoE-Ports$", "", "$1 PoE ports"],["^(\\d+) % belegt$", "", "$1 % used"],["^([\\d.,]+) Fehler$", "", "$1 errors"],["^(\\d+)× Link-Abbruch \\(24 h\\)$", "", "$1× link drop (24 h)"],["^(\\d+) / (\\d+) Ports aktiv$", "", "$1 / $2 ports up"],["^(\\d+) mit Fehlern$", "", "$1 with errors"],["^(\\d+)× Halbduplex$", "", "$1× half duplex"],["^Alle (\\d+) auffälligen Ports ›$", "", "All $1 conspicuous ports ›"],["^(\\d+) Ports$", "", "$1 ports"],["^offline · zuletzt (.+)$", "", "offline · last seen $1"],["^offline · zuletzt$", "", "offline · last seen"],["^zuletzt (\\d+:\\d+)$", "", "last $1"],["^fehlgeschlagen: (.+)$", "", "failed: §$1§"],["^online · PoE (\\d+) %$", "", "online · PoE $1 %"],["^PoE (\\d+) % belegt$", "", "PoE $1 % used"],["^Verbunden \\((\\d+)\\)$", "", "Connected ($1)"],["^Nicht verbunden \\((\\d+)\\)$", "", "Not connected ($1)"],["^(\\d+) nicht verbunden · 24 h$", "", "$1 not connected · 24 h"],["^Auch inzwischen verbundene \\((\\d+)\\)$", "", "Include connected now ($1)"],["^Verbindung fehlgeschlagen \\((\\d+) Clients\\)$", "", "Failed to connect ($1 clients)"],["^Alle Ursachen \\((\\d+)\\)$", "", "All causes ($1)"],["^Nur nicht verbunden \\((\\d+)\\)$", "", "Not connected only ($1)"],["^(\\d+) Geräte · antippen = Client$", "", "$1 devices · tap for client"],["^Auslastung ≥ (\\d+) % \\((\\d+)\\)$", "", "Utilization ≥ $1 % ($2)"],["^≥ (\\d+) Clients \\((\\d+)\\)$", "", "≥ $1 clients ($2)"],["^(\\d+) von (\\d+) (Access Points|Switches|Gateways)$", "", "$1 of $2 $3"],["^Auslastung (\\d+) %$", "", "Utilization $1 %"],["^(\\d+) Geräte offline \\+(\\d+)$", "", "$1 devices offline +$2"],["^(.+) \\+(\\d+)$", "", "§$1§ +$2"],["^Offline · Stand (\\d+:\\d+) Uhr \\((.+)\\) · Keine Verbindung zu Mist$", "", "Offline · as of $1 (§$2§) · No connection to Mist"],["^Stand (\\d+:\\d+) Uhr \\((.+)\\) · wird aktualisiert …$", "", "As of $1 (§$2§) · updating …"],["^Offline · Stand (\\d+:\\d+)$", "", "Offline · as of $1"],["^vor (\\d+) h$", "", "$1 h ago"],["^Bezeichnung bei Mist: (.+)$", "", "Name at Mist: $1"],["^(\\d+) aktiv$", "", "$1 active"],["^· Bestellung (.+)$", "", "· Order $1"],["^(\\d+) Lizenzen · (\\d+) frei · (.+)$", "", "$1 licenses · $2 free · $3"],["^(.+) · nächster Ablauf (\\S+) \\(in (\\d+) Tagen\\)(.*)$", "", "$1 · next expiry $2 (in $3 days)$4"],["^in (\\d+) Tagen$", "", "in $1 days"],["^(\\d+) aktive Abonnements$", "", "$1 active subscriptions"],["^(\\d+) aktiv$", "", "$1 active"],["^(\\d+) Hinweise$", "", "$1 notices"],["^(\\d+) Hinweis$", "", "$1 notice"],["^(\\S+): (\\d+) genutzt, aber nur (\\d+) lizenziert$", "", "$1: $2 used, but only $3 licensed"],["^(\\S+): (\\d+) Lizenzen laufen in (\\d+) Tagen ab$", "", "$1: $2 licenses expire in $3 days"],["^Subscriptions: (\\S+): (\\d+) genutzt, aber nur (\\d+) lizenziert(.*)$", "", "Subscriptions: $1: $2 used, but only $3 licensed$4"],["^Subscriptions: (\\S+): (\\d+) Lizenzen laufen in (\\d+) Tagen ab(.*)$", "", "Subscriptions: $1: $2 licenses expire in $3 days$4"],["^ · \\+(\\d+) weitere$", "", "· +$1 more"],["^Aktive \\((\\d+)\\)$", "", "Active ($1)"],["^Mit abgelaufenen \\((\\d+)\\)$", "", "Incl. expired ($1)"],["^(\\d+) Lizenzen · (.+)$", "", "$1 licenses · $2"],["^(.+) · nächster Ablauf (\\S+) \\((.+)\\)(.*)$", "", "$1 · next expiry $2 (§$3§)$4"],["^(.+) · kein aktives Abonnement(.*)$", "", "$1 · no active subscription$2"],["^(.*) · bei voller Nutzung (\\d+)$", "", "$1 · fully loaded $2"],["^(in .+|abgelaufen) · (\\S+)$", "", "§$1§ · $2"],["^Trennung um (\\d+:\\d+), Mist-Statistik meldet noch verbunden$", "", "Disconnected at $1, Mist statistics still report connected"],["^neu verbunden um (\\d+:\\d+) nach Trennung um (\\d+:\\d+)$", "", "reconnected at $1 after disconnect at $2"],["^getrennt um (\\d+:\\d+)$", "", "disconnected at $1"],["^zuletzt gesehen (.+)$", "", "last seen §$1§"],["^(\\d+:\\d+) · < 1 min$", "", "$1 · < 1 min"],["^Die Anmeldung um (\\d+:\\d+) fehlt noch im Protokoll\\. Mist liefert Ereignisse oft einige Minuten verzögert, der Status oben kommt direkt vom Access Point\\.$", "", "The connection at $1 is not in the log yet. Mist often delivers events a few minutes late; the status above comes straight from the access point."],["^(\\d+:\\d+) · (.+) \\((\\d+)\\)$", "", "$1 · §$2§ ($3)"],["^Filter „(.+)“: (\\d+) von (\\d+) fremden Netzen · eigene Funkmodule bleiben sichtbar$", "", "Filter “$1”: $2 of $3 other networks · your own radios stay visible"],["^(Time to Connect|Erfolgreiche Verbindungen|Abdeckung|Roaming|Durchsatz|Kapazität|AP-Zustand|AP-Verfügbarkeit) (\\d+) %$", "", "§$1§ $2 %"],["^(\\d+) Sites$", "", "$1 sites"],["^(\\d+) Geräte offline$", "", "$1 devices offline"],["^(\\d+) kritische Alarme$", "", "$1 critical alarms"],["^(\\d+) offene Alarme$", "", "$1 open alarms"],["^Funk max (\\d+) %$", "", "RF max $1 %"],["^(.+) für die Organisation nicht verfügbar \\(Rechte des Tokens\\?\\)\\.$", "", "$1 not available for the organization (token permissions?)."],["^(.+) · (\\d+) Ereignisse ›$", "", "$1 · $2 events ›"],["^(\\d+) Funkmodule · max (\\d+) %$", "", "$1 radios · max $2 %"],["^2,4 GHz · Kanal (.+)$", "", "2.4 GHz · channel $1"],["^(5|6) GHz · Kanal (.+)$", "", "$1 GHz · channel $2"],["^≈ (\\d+) Geräte$", "", "≈ $1 devices"],["^(\\S+) erkannt$", "", "$1 detected"],["^([\\d.]+) · neueste zuerst · antippen = AP/Client · Details = Erklärung und Umfeld$", "", "$1 · newest first · tap for AP/client · Details = explanation and context"],["^Band Steering: Der AP hat die Anmeldung auf diesem Band absichtlich abgelehnt \\(Kanal (\\d+), also 2,4 GHz\\), damit.*$", "", "Band steering: the AP deliberately rejected the connection on this band (channel $1, i.e. 2.4 GHz), so the client uses a faster band (5 or 6 GHz). This is usually harmless if the client connects there shortly afterwards. If the messages pile up without success, the 5/6 GHz signal at the client's location is too weak or the client does not cope with band steering – then check band steering for this SSID."],["^Band Steering: Der AP hat die Anmeldung auf diesem Band absichtlich abgelehnt, damit.*$", "", "Band steering: the AP deliberately rejected the connection on this band, so the client uses a faster band (5 or 6 GHz). This is usually harmless if the client connects there shortly afterwards. If the messages pile up without success, the 5/6 GHz signal at the client's location is too weak or the client does not cope with band steering – then check band steering for this SSID."],["^Nach (\\d+) (s|min): (.+)\\.$", "", "After $1 $2: $3."],["^Danach (\\d+) weitere Ereignisse, keine erfolgreiche Verbindung im Zeitraum\\.$", "", "Afterwards $1 more events, no successful connection in the time range."],["^802\\.11-Reason-Code (\\d+): (.+)\\.$", "", "802.11 reason code $1: §$2§."],["^(24 h|7 Tage|Ausschnitt) · ([\\d.]+) Ereignisse$", "", "§$1§ · $2 events"],["^(24 h|7 Tage|Ausschnitt) · ([\\d.]+) Ereignisse · (.+)$", "", "§$1§ · $2 events · $3"],["^([\\d.]+) · neueste zuerst · antippen = AP/Client · „Umfeld“ = ±15 min$", "", "$1 · newest first · tap for AP/client · “Context” = ±15 min"],["^Ereignisse im Zeitraum$", "", "Events in range"],["^(\\d+) Applikationen erkannt · (24 h|7 Tage|Ausschnitt)$", "", "$1 applications detected · §$2§"],["^jeder Sender über seine Kanalbreite · (\\d+) Kanäle mehrfach belegt$", "", "every transmitter across its channel width · $1 channels shared"],["^(\\d+) · stärkstes (-?\\d+) dBm$", "", "$1 · strongest $2 dBm"],["^(\\d+) APs?$", "", "$1 APs"],["^(.+) · Kanal (\\d+) · (\\d+) MHz$", "", "§$1§ · Channel $2 · $3 MHz"],["^(\\d+) stark · (\\d+) mittel · (\\d+) schwach$", "", "$1 strong · $2 medium · $3 weak"],["^ · (\\d+) Kanäle mehrfach belegt$", "", "· $1 channels shared"],["^eigene Funkmodule und fremde Access Points je Kanal · (\\d+) Kanäle mehrfach belegt$", "", "own radios and other access points per channel · $1 channels shared"],["^Eigene Funkmodule \\((\\d+)\\)$", "", "Own radios ($1)"],["^Fremde WLANs \\((\\d+)\\)$", "", "Other WLANs ($1)"],["^per Kanalbreite, Primärkanal (\\d+) · (\\d+) MHz · (\\d+) Clients$", "", "via channel width, primary channel $1 · $2 MHz · $3 clients"],["^Primärkanal · (\\d+) MHz · (\\d+) Clients$", "", "Primary channel · $1 MHz · $2 clients"],["^(\\d+) fremde Netze außerhalb von 1, 6, 11 – sie überlappen und stören beide Nachbarkanäle\\.$", "", "$1 other networks outside 1, 6, 11 – they overlap and disturb both neighboring channels."],["^(.+) · Kanal (\\d+)$", "", "§$1§ · Channel $2"],["^Kanal (\\d+): (\\d+) eigene(.*)$", "", "Channel $1: $2 own$3"],["^(24 h|7 Tage|Ausschnitt) · (.+)$", "", "§$1§ · §$2§"],["^Kanalverlauf (.+)$", "", "Channel history §$1§"],["^Kanal (\\d+)$", "", "Channel $1"],["^Kanal (\\d+) → (\\d+)$", "", "Channel $1 → $2"],["^… und (\\d+) weitere$", "", "… and $1 more"],["^(\\d+) · 7 Tage · stärkste zuerst$", "", "$1 · 7 days · strongest first"],["^(.*)\\bKanal (\\d+)(.*)$", "", "$1Channel $2$3"],["^Protokoll \\((\\d+)\\)$", "", "Log ($1)"],["^· (\\d+) · davon (\\d+) Fehler$", "", "· $1 · $2 errors"], ["^(\\d+) · antippen = Client$", "", "$1 · tap for client"], ["^Nicht verfügbar \\(Mist: (.*)\\)\\.$", "", "Not available (Mist: $1)."],["^Version (\\S+)$", "", "Version $1"], ["^Einstellungen · v(.+)$", "", "Settings · v$1"], ["^Mist Insights nicht verfügbar \\((.*)\\)\\. Angezeigt wird der lokal aufgezeichnete Verlauf, solange das Dashboard läuft\\.$", "", "Mist Insights not available ($1). Showing the locally recorded history while the dashboard is running."],["^bei (\\d+) Clients$", "", "$1 clients"], ["^(\\d+) aktive Funkmodule$", "", "$1 active radios"], ["^Mittel über (\\d+) Funkmodule$", "", "average over $1 radios"], ["^(\\d+) mehrfach$", "", "$1 shared"], ["^(\\d+) APs$", "", "$1 APs"], ["^(\\d+) fremde WLANs$", "", "$1 other WLANs"], ["^gehört von (.+)$", "", "heard by $1"], ["^(\\d+) · 24 h · stärkste zuerst$", "", "$1 · 24 h · strongest first"], ["^max (\\d+) %$", "", "max $1 %"], ["^(\\d+) % · (.+)$", "", "$1 % · $2"], ["^(.+) \\((\\d+)\\)$", "", "§$1§ ($2)"], ["^(\\d+(?:,\\d)?) GHz$", "", "$1 GHz"],["^(\\d+) Applikationen erkannt$", "", "$1 applications detected"], ["^Top: (.+)$", "", "Top: $1"],["^vor (\\d+) min$", "", "$1 min ago"],
     ["^vor (\\d+) h$", "", "$1 h ago"],
     ["^vor (\\d+) d$", "", "$1 d ago"],
     ["^zuletzt vor (\\d+) (min|h|d)$", "", "last seen $1 $2 ago"],
     ["^zuletzt gerade eben$", "", "last seen just now"],
     ["^zuletzt vor (.*)$", "", "last $1 ago"],
     ["^(\\d+) offline$", "", "$1 offline"],
     ["^(\\d+) kritisch$", "", "$1 critical"],
     ["^(\\d+) von (\\d+) online$", "", "$1 of $2 online"],
     ["^(\\d+) von (\\d+) Clients$", "", "$1 of $2 clients"],
     ["^(\\d+) von (\\d+) aktiv$", "", "$1 of $2 active"],
     ["^(\\d+) von (\\d+) Tests fehlgeschlagen$", "", "$1 of $2 tests failed"],
     ["^(\\d+) fehlgeschlagen$", "", "$1 failed"],
     ["^(\\d+) verbunden$", "", "$1 connected"],
     ["^(\\d+) Tests$", "", "$1 tests"],
     ["^(\\d+) Alarme$", "", "$1 alarms"],
     ["^(\\d+) Tage$", "", "$1 days"],
     ["^(\\d+) Clients$", "", "$1 clients"],
     ["^(\\d+) % verfehlt$", "", "$1 % missed"],
     ["^([\\d.,]+) h$", "", "$1 h"],
     ["^lokal aufgezeichnet$", "", "recorded locally"],
     ["^antippen für Details$", "", "tap for details"],
     ["^Stand (\\d+:\\d+) Uhr$", "", "As of $1"],
     ["^nächste in (\\d+) s$", "", "next in $1 s"],
     ["^(\\d+) API-Aufrufe$", "", "$1 API calls"],
     ["^Kanal (.+)$", "", "Channel $1"],
     ["^Fehler$", "", "errors"],
     ["^Ursache: (.+)$", "", "Cause: $1"],
     ["^Hauptursache: (.+)$", "", "Main cause: $1"],
     ["^\\(ausgewertet: neueste (\\d+)\\)$", "", "(evaluated: latest $1)"],
     ["^verbunden mit (.+)$", "", "connected to $1"],
     ["^Signal: gut$", "", "Signal: good"],
     ["^Signal: mittel$", "", "Signal: fair"],
     ["^Signal: schwach$", "", "Signal: weak"],
     ["^Signal (gut ≥ −67 dBm|mittel|schwach < −75)$", "", "Signal"],
     ["^Clients 2,4 GHz$", "", "Clients 2.4 GHz"],
    ["^Clients (5|6) GHz$", "", "Clients $1 GHz"],
     ["^Clients an (.+)$", "", "Clients on $1"],
     ["^(.+) auf diesem AP$", "", "$1 on this AP"],
     ["^Onboarding-Fehler \\((\\d+)\\)$", "", "Onboarding errors ($1)"],
     ["^Alle Client-Events \\(([\\d.,]+)\\)$", "", "All client events ($1)"],
     ["^Geräte-Events \\((\\d+)\\)$", "", "Device events ($1)"],
     ["^(Offen|Kritisch|Warnung|Info|Alle|Fehlgeschlagen) \\((\\d+)\\)$", "", "§$1§ ($2)"],
     ["^(Access Points|Switches|Gateways) \\((\\d+)\\)$", "", "$1 ($2)"],
     ["^von (\\d+) APs gehört$", "", "heard by $1 APs"],
     ["^Ø ([\\d.,]+) ms$", "", "avg $1 ms"],
     ["^(\\d+) / (\\d+) ok$", "", "$1 / $2 ok"],
     ["^täglich (.+)$", "", "daily $1"],
     ["^beliebige Uhrzeit$", "", "any time"],
     ["^(\\d+) MACs?$", "", "$1 MAC(s)"],
     ["^(\\d+) Clients?$", "", "$1 client(s)"],
     ["^PoE ([\\d.,]+) W$", "", "PoE $1 W"],
     ["^\\.\\.\\. und (\\d+) weitere$", "", "… and $1 more"],
     ["^… und (\\d+) weitere$", "", "… and $1 more"],
     ["^Kanal (\\d+)$", "", "Channel $1"],
     ["^Site-Test gestartet(.*)\\. Ergebnisse folgen in 1–2 Minuten\\.$", "", "Site test started$1. Results follow in 1–2 minutes."],
     ["^(.+) läuft auf (.+) …$", "", "$1 running on $2 …"],
     ["^(.+): fehlgeschlagen(.*)$", "", "$1: failed$2"],
     ["^(.+): erfolgreich(.*)$", "", "$1: successful$2"],
     ["^Test nicht gestartet: (.+)$", "", "Test not started: $1"],
     ["^Darstellung fehlgeschlagen: (.+)$", "", "Display failed: $1"],
     ["^Fehler in der Oberfläche: (.+)$", "", "UI error: $1"],
     ["^Test auf (.+)$", "", "Test on $1"],
     ["^In welchem VLAN soll der AP testen\\?(.*)$", "", "Which VLAN should the AP test in?$1"],
     ["^ Bisher getestet: (.+)$", "", "Tested so far: $1"],
     ["^Alle konfigurierten Tests laufen jetzt auf der Site „(.+)“\\. Ergebnisse erscheinen nach etwa 1–2 Minuten\\.$", "", "All configured tests will now run at site “$1”. Results appear after about 1–2 minutes."],
     ["^(.+) auf „(.+)“( in VLAN (.+))?\\.$", "", "$1 on “$2”$3."],
     ["^Events nicht verfügbar: (.*)$", "", "Events not available: $1"],
     ["^Mist-API (\\d+)(.*)\\(Token ungültig\\?\\)$", "", "Mist API $1$2(invalid token?)"],
     ["^Mist-API (\\d+)(.*)\\(keine Rechte auf diese Org/Site\\?\\)$", "", "Mist API $1$2(no permission for this org/site?)"],
     ["^Mist-API (\\d+)(.*)\\(keine Verbindung\\)$", "", "Mist API $1$2(no connection)"],
     ["^Mist-API (\\d+)(.*)\\(zu viele Aufrufe – Intervall erhöhen\\)$", "", "Mist API $1$2(too many calls – increase the interval)"],
     ["^Mist-API (\\d+)(.*) – der Token hat keine Schreibrechte\\. (.*)$", "", "Mist API $1$2 – the token has no write access. To start Marvis Minis tests the API user needs the “Network Admin” (or “Super User”) role on the org or site."],
     ["^Unbekannte Ansicht (.+)$", "", "Unknown view $1"],
     ["^(\\d+) Events$", "", "$1 events"],
     ["^(\\d+) Fehler$", "", "$1 errors"],
     ["^Fehler · (\\d+) Clients$", "", "Errors · $1 clients"],
     ["^Ziel erfüllt$", "", "target met"],
     ["^(.+) · letzte 24 h \\(Ziel erfüllt\\)$", "", "§$1§ · last 24 h (target met)"],
     ["^(\\d+) Tests · (24 h|7 Tage)$", "", "$1 tests · $2"]],
};

try { await main(); }
catch (e) { if (config.runsInWidget) { const w = new ListWidget(); w.addText(CONFIG.TITLE + ": " + e.message); Script.setWidget(w); } else await info(CONFIG.TITLE, e.message); }
Script.complete();
