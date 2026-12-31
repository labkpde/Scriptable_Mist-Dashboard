# Scriptable Mist Dashboard

**English** · [Deutsch](README.de.md)

A monitoring dashboard for a Juniper Mist site that runs entirely on your iPhone or iPad in the [Scriptable](https://scriptable.app) app. It is optimized for the iPad Pro in landscape and also works on the iPhone and as a Home Screen widget.

**Current version:** 1.45.0 · [Changelog](CHANGELOG.md) · [Releases](https://github.com/labkpde/Scriptable_Mist-Dashboard/releases)

## Features

- **Overview:** devices online, clients, alarms, Wi-Fi SLE, onboarding failures and client history. Every tile can be tapped to open the details.
- **Clients:** list with filters (SSID, band, AP, signal, search) and a detail view with device type/OS, onboarding SLE and connection log.
- **Devices:** access points (RF environment, SSIDs per band, clients, neighbors, events) and switches (ports, PoE, LLDP neighbors, port configuration, events).
- **SSIDs per access point:** a table shows which access point broadcasts which SSID, whether it was created on the site or assigned through an org template, and at what power it transmits on each band. Access points are arranged by device profile, and profiles can be collapsed. Mist does not report broadcasting directly, so it is derived from the WLAN configuration and the state of the radios.
- **SLE:** metrics with history, causes (classifiers) and affected clients.
- **Alarms and events:** onboarding failures, client and device events, and an event timeline.
- **Search everything:** tap the magnifier at the top, the search field slides out right on the overview and finds clients, access points, switches, gateways and sites of the whole organization by name, MAC, IP, serial number, model or SSID, and switches the site if needed.
- **What has changed:** when you open a site again, shows what changed since your last visit (devices offline or new, firmware, restarts, uplinks).
- **Topology:** shows how gateway, switches, access points and unmanaged devices are connected via LLDP, with own and remote port and speed on every link, uplink detection, zoom and search. Shows only Mist-managed devices and the path to the internet by default, third-party devices on request.
- **Connection path:** for every connected client, from SSID, band and signal via access point and switch ports to the internet.
- **Firmware:** installed and Mist-suggested version for access points, switches and gateways of this or all sites, including running and failed updates. Also a chapter in the PDF report.
- **Known topics:** before the PDF report the dashboard asks which topics are already known. They get a comment and a review date and appear with the comment in every report until then. iPad and iPhone share the answers via iCloud. Switch port topics can be answered per switch, and an info icon shows the explanation right in the dashboard.
- **Acknowledged alarms:** shows who acknowledged an alarm in Mist, when and with which note, also in the PDF report.
- **Copy:** touch and hold to copy the MAC address, IP address, name, serial number and other details. Lists and the topology offer a choice.
- **Widget:** shows the site overview. With the widget parameter `sites` (or `ampel`) it shows a traffic-light status of all sites in the organization instead.
- **Demo mode with a guided tour:** runs on made-up test data, with no Mist access needed.
- **More:** light and dark mode, German and English, a mode for red-green color deficiency, and an anonymous mode for screenshots.

## Requirements

- An iPhone or iPad with the free **Scriptable** app.
- A **Mist API token**. A read-only token (role "Observer") is enough for the dashboard. Only the "Run test now" button (Marvis Minis) needs write access to the site (role "Network Admin" or "Super User"). With an Observer token, only that button reports a 403 error.

## Installation

1. Install Scriptable from the App Store.
2. Copy the contents of [`Mist_Dashboard.js`](Mist_Dashboard.js). The easiest way is the "Raw" view on GitHub.
3. In Scriptable, tap **+** to create a new script, paste the contents and name the script, for example, "Mist Dashboard".
   Alternatively, put the file directly into the *iCloud Drive → Scriptable* folder.
4. Run the script.

## First launch

On first launch the script asks whether to connect to Mist or show the demo. To connect:

1. choose your Mist cloud (e.g. EMEA 01 = `https://api.eu.mist.com`),
2. enter your API token,
3. choose the organization and site.

The token is stored only in the **iOS Keychain**, never in the script. You can change the token, cloud, organization and site later in the settings.

## Setting up the widget

1. Add a Scriptable widget to your Home Screen.
2. Edit the widget and choose "Mist Dashboard" as the script.
3. Optionally enter `sites` as the parameter to show the traffic-light status of all sites.

## Configuration

The `CONFIG` block is at the top of the script. Usually nothing needs to be changed there. The most important settings:

| Setting | Meaning |
|---|---|
| `API_HOST`, `ORG_ID`, `SITE_ID` | leave empty: they are asked for on first launch. |
| `REFRESH_SEC` | automatic refresh interval in seconds (default 60). Mist allows 5,000 API calls per hour per token. |
| `HISTORY_HOURS` | how long the client history is kept locally (default 24). |
| `RESET` | `true` asks for token, cloud, org and site again on the next launch. |
| `ANON_WORDS` | additional terms that the anonymous mode replaces with "Demo". |

## Updating

Replace the contents of the script in Scriptable with the new version of `Mist_Dashboard.js`. Your token and settings stay in the Keychain. What changed in each version is listed in the [changelog](CHANGELOG.md).

## Privacy

- The dashboard only reads from the Mist API (GET). The only exception is starting a Marvis Minis test via POST.
- There is no server of its own and nothing is shared with third parties. All data stays on the device, except for the known topics:
- Comments and review dates for known topics are stored in the Scriptable folder in your iCloud Drive (subfolder "Mist Dashboard"), with device names in plain text, even in anonymous mode. Without iCloud they stay on the device.

## License

[MIT](LICENSE). The icons come from [Lucide](https://lucide.dev) (ISC). The vendor lookup by MAC address (OUI) uses an excerpt of the IEEE list from the npm package "oui-data" (BSD-2-Clause). See [THIRD-PARTY-LICENSES.txt](THIRD-PARTY-LICENSES.txt).

This is a private project and is not affiliated with Juniper Networks. "Juniper" and "Mist" are trademarks of their respective owners.
