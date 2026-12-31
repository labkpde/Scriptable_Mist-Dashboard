# Scriptable Mist-Dashboard

[English](README.md) · **Deutsch**

Ein Monitoring-Dashboard für eine Juniper-Mist-Site, das vollständig auf dem iPhone oder iPad in der App [Scriptable](https://scriptable.app) läuft. Es ist für das iPad Pro im Querformat optimiert und funktioniert auch auf dem iPhone und als Home-Screen-Widget.

**Aktuelle Version:** 1.45.0 · [Änderungsprotokoll](CHANGELOG.de.md) · [Releases](https://github.com/labkpde/Scriptable_Mist-Dashboard/releases)

## Funktionen

- **Übersicht:** Geräte online, Clients, Alarme, Wi-Fi-SLE, Onboarding-Fehler und Client-Verlauf. Jede Kachel lässt sich antippen und führt zu den Details.
- **Clients:** Liste mit Filtern (SSID, Band, AP, Signal, Suche) und Detailansicht mit Gerätetyp/OS, Onboarding-SLE und Verbindungsprotokoll.
- **Geräte:** Access Points (Funkumgebung, SSIDs je Band, Clients, Nachbarn, Events) und Switches (Ports, PoE, LLDP-Nachbarn, Port-Konfiguration, Events).
- **SSIDs je Access Point:** Eine Tabelle zeigt, welcher Access Point welche SSID ausstrahlt, ob sie auf der Site angelegt oder per Org-Template zugewiesen ist und mit welcher Leistung er je Band sendet. Die Access Points sind nach Geräteprofil geordnet, Profile lassen sich einklappen. Mist meldet die Ausstrahlung nicht direkt, sie ergibt sich aus der WLAN-Konfiguration und dem Zustand der Funkmodule.
- **SLE:** Kennzahlen mit Verlauf, Ursachen (Classifier) und betroffene Clients.
- **Alarme und Events:** Onboarding-Fehler, Client- und Geräte-Events sowie eine Ereignis-Zeitleiste.
- **Suche über alles:** Lupe oben antippen, das Suchfeld fährt direkt auf der Übersicht aus und findet Clients, Access Points, Switches, Gateways und Sites der ganzen Organisation nach Name, MAC, IP, Seriennummer, Modell oder SSID und wechselt bei Bedarf die Site.
- **Was hat sich geändert:** zeigt beim erneuten Öffnen, was sich seit dem letzten Besuch der Site geändert hat (Geräte offline oder neu, Firmware, Neustarts, Uplinks).
- **Topologie:** zeigt, wie Gateway, Switches, Access Points und nicht verwaltete Geräte per LLDP zusammenhängen, mit eigenem und entferntem Port und Geschwindigkeit an jeder Verbindung, Uplink-Erkennung, Zoom und Suche. Zeigt zuerst nur die von Mist verwalteten Geräte und den Weg ins Internet, fremde Geräte auf Wunsch.
- **Verbindungspfad:** für jeden verbundenen Client, von SSID, Band und Signal über Access Point und Switch-Ports bis ins Internet.
- **Firmware:** installierte und von Mist vorgeschlagene Version für Access Points, Switches und Gateways dieser oder aller Sites, mit laufenden und fehlgeschlagenen Updates. Auch als Kapitel im PDF-Bericht.
- **Bekannte Themen:** Vor dem PDF-Bericht fragt das Dashboard, welche Themen schon bekannt sind. Sie bekommen einen Kommentar und ein Review-Datum und stehen bis dahin mit Kommentar in jedem Bericht. iPad und iPhone teilen sich die Antworten über iCloud. Themen zu Switch-Ports lassen sich je Switch beantworten, und ein Info-Symbol zeigt die Erklärung auch direkt im Dashboard.
- **Bestätigte Alarme:** zeigt, wer einen Alarm in Mist bestätigt hat, wann und mit welcher Notiz, auch im PDF-Bericht.
- **Kopieren:** Langer Druck kopiert MAC-Adresse, IP-Adresse, Name, Seriennummer und andere Angaben. In Listen und in der Topologie erscheint eine Auswahl.
- **Widget:** zeigt die Site-Übersicht. Mit dem Widget-Parameter `sites` (oder `ampel`) zeigt es stattdessen eine Ampel über alle Sites der Organisation.
- **Demo-Modus mit geführter Tour:** läuft mit erfundenen Testdaten, ganz ohne Mist-Zugang.
- **Weiteres:** Hell- und Dunkelmodus, Deutsch und Englisch, ein Modus für Rot-Grün-Schwäche und ein anonymer Modus für Screenshots.

## Voraussetzungen

- iPhone oder iPad mit der kostenlosen App **Scriptable**.
- Ein **Mist-API-Token**. Für das Dashboard reicht ein Token mit Leserechten (Rolle „Observer“). Nur der Knopf „Test jetzt ausführen“ (Marvis Minis) braucht Schreibrechte auf die Site (Rolle „Network Admin“ oder „Super User“). Mit einem Observer-Token meldet nur dieser Knopf einen 403-Fehler.

## Installation

1. Scriptable aus dem App Store installieren.
2. Den Inhalt von [`Mist_Dashboard.js`](Mist_Dashboard.js) kopieren. Am einfachsten geht das über die Ansicht „Raw“ auf GitHub.
3. In Scriptable mit **+** ein neues Skript anlegen, den Inhalt einfügen und das Skript zum Beispiel „Mist Dashboard“ nennen.
   Alternativ die Datei direkt in den Ordner *iCloud Drive → Scriptable* legen.
4. Das Skript starten.

## Erster Start

Beim ersten Start fragt das Skript, ob es sich mit Mist verbinden oder die Demo zeigen soll. Zum Verbinden:

1. die Mist-Cloud wählen (z. B. EMEA 01 = `https://api.eu.mist.com`),
2. den API-Token eingeben,
3. Organisation und Site wählen.

Der Token wird ausschließlich in der **iOS-Keychain** gespeichert, nicht im Skript. Token, Cloud, Organisation und Site lassen sich später in den Einstellungen ändern.

## Widget einrichten

1. Auf dem Home-Screen ein Scriptable-Widget hinzufügen.
2. Das Widget bearbeiten und als Skript „Mist Dashboard“ wählen.
3. Optional als Parameter `sites` eintragen, damit das Widget die Ampel über alle Sites zeigt.

## Konfiguration

Oben im Skript steht der Block `CONFIG`. Normalerweise muss dort nichts geändert werden. Die wichtigsten Einstellungen:

| Einstellung | Bedeutung |
|---|---|
| `API_HOST`, `ORG_ID`, `SITE_ID` | leer lassen: Sie werden beim ersten Start abgefragt. |
| `REFRESH_SEC` | Intervall der automatischen Aktualisierung in Sekunden (Standard 60). Mist erlaubt 5000 API-Aufrufe pro Stunde und Token. |
| `HISTORY_HOURS` | wie lange der Client-Verlauf lokal gespeichert wird (Standard 24). |
| `RESET` | `true` fragt beim nächsten Start Token, Cloud, Org und Site neu ab. |
| `ANON_WORDS` | zusätzliche Begriffe, die der anonyme Modus durch „Demo“ ersetzt. |

## Aktualisieren

Den Inhalt des Skripts in Scriptable durch die neue Fassung von `Mist_Dashboard.js` ersetzen. Token und Einstellungen bleiben in der Keychain erhalten. Was sich in jeder Version geändert hat, steht im [Änderungsprotokoll](CHANGELOG.de.md).

## Datenschutz

- Das Dashboard fragt die Mist-API nur lesend (GET) ab. Einzige Ausnahme ist der Start eines Marvis-Minis-Tests per POST.
- Es gibt keinen eigenen Server und keine Weitergabe an Dritte. Alle Daten bleiben auf dem Gerät, mit Ausnahme der bekannten Themen:
- Kommentare und Review-Daten zu bekannten Themen liegen im Scriptable-Ordner deines iCloud Drive (Unterordner „Mist Dashboard“), mit Gerätenamen im Klartext, auch im anonymen Modus. Ohne iCloud bleiben sie auf dem Gerät.

## Lizenz

[MIT](LICENSE). Die Symbole stammen von [Lucide](https://lucide.dev) (ISC). Die Herstellerzuordnung über die MAC-Adresse (OUI) nutzt einen Auszug der IEEE-Liste aus dem npm-Paket „oui-data“ (BSD-2-Clause). Siehe [THIRD-PARTY-LICENSES.txt](THIRD-PARTY-LICENSES.txt).

Dies ist ein privates Projekt und steht in keiner Verbindung zu Juniper Networks. „Juniper“ und „Mist“ sind Marken ihrer jeweiligen Inhaber.
