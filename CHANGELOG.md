# Changelog

**English** · [Deutsch](CHANGELOG.de.md)

All notable changes to the Mist Dashboard. The newest version comes first. The script shows the same notes once after an update and later under Settings.

## 1.45.0 – 2026-12-31

- Touch and hold to copy: MAC address, IP address, name, serial number and other details on a client or device page. In lists and in the topology you choose what to copy

## 1.44.0 – 2026-12-29

- New: “SSIDs per access point” in the access point list. One table shows which access point broadcasts which SSID, plus the transmit power per band
- Below each dot you see whether the SSID was created on the site or assigned to it through an org template
- Access points are arranged by device profile, or by name if you prefer. Profiles can be collapsed with the triangle and then show the count per SSID. Tap an access point to open it
- Access point: the SSID list now also takes labels and device profiles into account

## 1.43.0 – 2026-12-29

- Known topics: before the PDF report the dashboard asks which topics are already known. Known topics get a comment and a review date and appear with the comment in every report until then. You are asked again from the review date on or when a topic grows
- Each topic shows its details, e.g. error count and neighbor per port. Tap to open the port, device or alarm. Switch port topics can be answered for all switches together or per switch
- New info icon on devices, ports, alarms, service levels and firmware: tap it to see why a problem still exists
- Alarms show who acknowledged them in Mist, when and with which note. The filter “Handled in Mist” collects them, and the report has its own section and no longer counts acknowledged alarms as open
- iPad and iPhone share the answers via iCloud (Scriptable folder “Mist Dashboard”). Change or delete them under Settings > Known topics
- iPhone: selection dialogs appear centered instead of as a narrow bubble

## 1.42.0 – 2026-12-27

- Topology: now shows only the devices managed by Mist and the path to the internet. Tap “Third-party too” to show other devices such as cameras or printers
- Third-party devices stay visible if the path to the internet or the connection between managed devices runs through them
- Firmware: a failed attempt only counts while the suggested version is still pending. Once it is installed, the device counts as up to date
- Card headers on iPad shorten their text instead of running over the edge

## 1.41.1 – 2026-12-27

- Firmware overview can also be opened from the device list (access points, switches, gateways)

## 1.41.0 – 2026-12-27

- Firmware overview: installed and Mist-suggested version side by side for access points, switches and gateways, for this or all sites. Running and failed updates are shown. Open it via the “Firmware” chip in the Access Points card
- PDF report: new “Firmware” chapter, recommended and failed updates also appear under “What needs attention”

## 1.40.2 – 2026-12-27

- Search: tapping the magnifying glass slides out the search field right on the overview, without a new page. The results appear below it, tapping outside closes the search

## 1.40.1 – 2026-12-27

- Search now sits behind the magnifier at the top. This saves space in the header, on iPhone the separate search row is gone
- Header like in the Central dashboard: the org name is a small line below the site name, up to 1180 px width the buttons show icons only

## 1.40.0 – 2026-12-27

- Topology: new “Topology” button at the top and in the Access Points card. Shows how gateway, switches, access points and unmanaged devices are connected via LLDP, with own and remote port and speed on every link
- Uplink detection: the path to the internet is detected via gateway and WAN port; you can also set a device as the path to the internet yourself
- Zoom with buttons or pinch, search in large topologies, many access points are grouped
- Client: new “Connection path” card in the overview: client with SSID, band, channel and signal → access point → switch ports → gateway → internet

## 1.39.0 – 2026-12-26

- Search everything: the “Search” field at the top finds clients, access points, switches, gateways and sites of the whole organization by name, MAC, IP, serial number, model or SSID. If the result is at another site, the dashboard switches there
- What has changed: a bar below the header shows the differences since your last visit to the site, such as devices offline or new, different firmware, restarts, renames or a different uplink of an access point
- iPhone: card subtitles stay on the right and only wrap when needed

## 1.38.2 – 2026-12-20

- Client history: signal strength (RSSI) now comes from Mist Insights first, otherwise from the events. If neither exists, the current value is shown with the reason
- Data rate: small values are shown in kbit/s instead of 0 Mbit/s, the axis no longer shows 0 three times

## 1.38.1 – 2026-12-20

- Timeline: if Mist does not return the RRM event list, the “RF (RRM)” lane shows the RRM actions from the device events (channel and power changes) with a note. The RRM query now tries several variants
- iPhone: card subtitles wrap instead of being cut off

## 1.38.0 – 2026-12-20

- Event timeline: Marvis Minis and connectivity test messages are hidden by default. The “Tests hidden (N)” toggle shows how many there are and brings them back

## 1.37.0 – 2026-12-20

- Events and timeline: tapping expands the details, the “Details” button is gone. Client, access point and device are linked in the details, for alarms the affected devices too

## 1.36.1 – 2026-12-20

- Other WLANs: tapping expands the details right in the list (vendor, channel, further SSIDs of the device, heard by) instead of jumping to the AP
- Access point: the band filter now only applies to the “Radio” tab; “SSIDs & clients” always shows all clients

## 1.36.0 – 2026-12-20

- Other WLANs show the vendor (from the BSSID's OUI, built-in list of common vendors); for locally administered MACs it is taken from another BSSID of the same device, otherwise “unknown”
- The RF SSID/BSSID filter now also matches vendors

## 1.35.1 – 2026-12-20

- Client history: data rate is now queried via insights/client/{MAC}/stats (previously 404 on some tenants), with the old path as fallback

## 1.35.0 – 2026-12-20

- Client: the connection log now sits at the bottom of the overview (latest 15 events); all events with the “Errors only” filter under “History”. The “Log” tab is gone
- “Sites traffic light” widget: the count per color now follows “Sites” instead of taking its own line

## 1.34.1 – 2026-12-20

- Switch front: all uplink slots of the model (e.g. 4 × SFP+ on EX2300), empty cages dimmed; for unknown models gaps in the numbering are filled

## 1.34.0 – 2026-12-20

- Ports shown as a front panel like a real switch: even ports on top, odd ports below, blocks of 12, uplink module on the right; link LED (green, or yellow with errors), ⚡ for PoE

## 1.33.1 – 2026-12-20

- Startup: a small start screen appears first, then the interface. If startup hangs, it shows at which step

## 1.33.0 – 2026-12-20

- Switch section (“Switches” tile): PoE budget per switch, top PoE consumers, conspicuous ports with RX/TX errors, link drops in the last 24 h and half duplex; tap a port for its history
- PDF report to pass on (“Report” button at the top or Settings → Administration): key figures, what needs attention, service levels, devices, switches, alarms and clients; anonymized in anonymous mode
- Favorites: the star at the top right of devices and clients pins them; they appear as a strip below the tiles and report problems (offline, high utilization, weak signal, failed connection) as notifications

## 1.32.0 – 2026-12-20

- Wi-Fi clients with two tabs: “Connected” and “Not connected”. The second shows devices whose connection failed in the last 24 h and that are not connected now, with cause, attempts and filters
- Events and overview now link there

## 1.31.1 – 2026-12-20

- “Failed to connect” now only shows devices that are not connected right now (checked against the site's client list). Devices connected meanwhile can be shown with a toggle

## 1.31.0 – 2026-12-20

- New “Failed to connect” list (events): one row per device with SSID, detected cause (wrong password/PSK, RADIUS/802.1X, DHCP, DNS, gateway, band steering …), number of attempts, last attempt and whether it worked afterwards
- Filter by cause and “Not connected only”; in the overview “affected clients ›” leads straight there

## 1.30.1 – 2026-12-20

- Safer launch: showing the last state right away can no longer block startup

## 1.30.0 – 2026-12-20

- Offline cache: the last overview fetch is saved as one file and overwritten on every fetch. On launch the last state appears right away; without a network it stays visible with “Offline · as of …”, in the widget too
- Client filters: pick SSID, access point, operating system and signal in addition to search and band, with “Reset filters”
- Device filters: search by name, model, IP or serial, online/offline, for APs also utilization ≥ 50 % and ≥ 20 clients; new column “max. utilization”
- New “Sites traffic light” widget: set the widget parameter to “sites”. Shows all sites with a traffic light (red/yellow/green) and the main issue; tap opens the site

## 1.29.0 – 2026-12-20

- Subscriptions: tap a license type or subscription for details with a short description of what it is for, utilization, free licenses and all subscriptions of that type

## 1.28.1 – 2026-12-20

- Org details tidied up: one “Tenant info” row under Info, details with copy appear when tapped

## 1.28.0 – 2026-12-20

- Settings → Organization: org name, org ID and instance/cluster at a glance, tap to copy the value
- “Copy all details” puts everything on the clipboard as text, e.g. for your Juniper SE when requesting subscriptions

## 1.27.0 – 2026-12-20

- Subscriptions: new overview under Settings → Administration with licenses by type (used / licensed), all subscriptions and their terms
- Notice bar in the dashboard only when licenses expire within 90 days or more are used than licensed; tap to open the overview
- Also available in demo mode with sample data

## 1.26.0 – 2026-12-20

- Client status is checked against the log: “reconnected at … after disconnect at …”, “Disconnected?” when Mist still reports connected, and “last seen” for stale data
- New “Last disconnect” with time and reason; “Connected for” shows the time, under a minute “< 1 min”
- Deassociation now counts as a disconnect (no green check), the 802.11 reason code is explained correctly
- Note in the log when Mist does not have the latest connection yet (events often arrive late)

## 1.25.0 – 2026-12-20

- Settings with clean, single-color icons instead of emojis
- New, clearer gear icon in the dashboard

## 1.24.0 – 2026-12-20

- Settings as a page of their own in the style of iOS Settings: groups, switches and segmented controls visible at once, sub-items with ›
- Changes apply immediately, e.g. light/dark, red-green deficiency or anonymous mode

## 1.23.0 – 2026-12-20

- Demo mode: runs without Mist access using a made-up demo organization (four sites, APs, switch, clients, events). Choose it on first launch or under Settings → Demo & tour; your real credentials stay untouched
- Guided tour: steps through the main views automatically and explains them, with pause, back/next and end. Tapping the screen pauses the tour
- “DEMO” badge in the dashboard and widget; tap it to start the tour

## 1.22.0 – 2026-12-20

- RF environment: text filter for SSIDs (and BSSIDs). Overview, spectrum, other WLANs and the per-band counts then show only matching networks; your own radios stay visible

## 1.21.0 – 2026-12-20

- New “All sites” view (“Site” button at the top): all sites of the organization side by side with devices online, clients, Wi-Fi SLE, successful connects, RF utilization and alarms
- Sites with problems come first and name the reason; sortable by problems, name or clients
- Tap to open that site's dashboard

## 1.20.0 – 2026-12-20

- Notifications: device offline or back online and new, previously unknown clients (bundled, at most every 15 minutes). Settings → Notifications, with a test message
- Checked on every refresh: every minute while the dashboard is open, otherwise whenever iOS refreshes the widget
- Switch: new “History” tab with up/down per port and a new port view with link history, throughput and errors in the shared time range (from the Ports tab via “Port history”)

## 1.19.0 – 2026-12-20

- Settings tidied up: groups “Appearance” (light/dark, language, red-green deficiency), “Privacy” (anonymous mode, delete local history) and “Administration” (organization/site, API token, Mist cloud)
- The main list shows the current state of each group; “Cancel” inside a group goes back
- Deleting the client history now asks for confirmation

## 1.18.0 – 2026-12-20

- Easier to read with colour vision deficiency: status now also has a shape (✓ ok, ◆ degraded, ▲ warning, ✕ critical), widgets included
- Colours that blur with red-green deficiency replaced (utilization by cause, AP colours in the timeline, warning/serious)
- Settings → “Red-green deficiency”: replaces green/red with blue/crimson, widgets included

## 1.17.0 – 2026-12-20

- Light mode: the dashboard automatically follows the light or dark appearance of iPad and iPhone
- Settings → Appearance: choose Automatic, Light or Dark
- Widgets adapt as well (with “Automatic” they switch with the system)

## 1.16.0 – 2026-12-20

- Overview: the bottom row now shows previews of the RF environment (avg. utilization per band, busiest radios, other WLANs per band) and applications (top applications, categories) instead of “Alarms” and “Clients over time”
- Everything is tappable: band, radio, other WLANs, application and category open the matching view; alarms stay reachable via the tile

## 1.15.0 – 2026-12-20

- Event timeline: “Details” button as in the log, with explanation, “afterwards” and all fields
- “Context” is now “Show ±15 min around this event” inside the details

## 1.14.0 – 2026-12-20

- Client events with more detail: plain-language explanation (e.g. band steering, wrong password, RADIUS, 802.11 reason codes), what happened to the client afterwards, and all further fields Mist provides
- Tile and card are now called “Events & Onboarding”; the card links directly to the event timeline

## 1.13.0 – 2026-12-20

- Site event timeline: alarms, radio (RRM, e.g. channel changes), device and client events in one history, with shared time range and zoom
- Filter by type and access point (the AP filter also shows client events at that AP)
- “Context” zooms to ±15 minutes around an event to see what happened at the same time

## 1.12.0 – 2026-12-20

- Applications in the shared time range: 24 h, 7 days or the zoom selection also apply to applications, app details and a client's apps
- History of the top applications (and of a single app), zoomable by dragging

## 1.11.0 – 2026-12-20

- RF environment in tabs: overview, spectrum, history, radios, other WLANs
- Spectrum instead of thin bars: every transmitter as an area across its channel width, other networks by signal strength, own radios as a lane below
- Tap a transmitter for details: own AP with channels, power and utilization, or other network with BSSID, signal, hearing APs and further SSIDs of the same device

## 1.10.0 – 2026-12-20

- Channel view in the RF environment: all channels per band with own radios (incl. channel width) and other access points; tap a channel for details
- Other access points per band: number of networks, estimated devices, SSIDs, signal strength and busiest channels
- Channels 149–177 are now correctly assigned to the 5 GHz band

## 1.9.0 – 2026-12-20

- Shared time range: 24 h or 7 days and the zoom selection apply to all views (site history, client, access point, RF environment)
- RF environment over time: channel changes, interference and radar (RRM events) plus capacity issues by cause
- Access point over time: restarts, disconnects with offline periods, channel history per band, clients, data rate and CPU load (if Mist provides it)

## 1.8.0 – 2026-12-20

- Tabs on detail pages: client (overview, history, log, applications), access point (overview, radio, SSIDs & clients, events & tests) and switch (overview, ports, events & tests)
- Truncated fields: tap to show the full text

## 1.7.0 – 2026-12-20

- Zoom: drag horizontally in a chart to pick a time range; its events and errors appear below
- Site history: strip with all onboarding errors; when zoomed, error types and a list that jumps to the client
- Client data rate loads more robustly; on problems the Mist message is shown
- Fixed duplicated OS version for clients

## 1.6.0 – 2026-12-19

- Site history of client count and data rate (24 h / 7 days, from Mist Insights)
- Client detail: history of data rate, signal, connections and AP changes
- AP detail: clients and data rate over 24 h
- Version number and this “What's new” view

## 1.5.0 – 2026-12-17

- iOS widget in all sizes, “extra large” for iPad
- Site RF environment with band filter, channel plan and other WLANs
- Band filter in AP detail, “RF environment” tile

## 1.4.0 – 2026-12-16

- Applications: top apps, categories, per AP, SSID and client

## 1.3.0 – 2026-12-16

- German/English switch
- Anonymous mode for screenshots

## 1.2.0 – 2026-12-16

- iPhone layout (portrait and landscape)
- Swipe right to go back
- Fixed startup on iPad

## 1.1.0 – 2026-12-16

- Client events jump to the client
- Marvis Minis with “Run test now”

## 1.0.0 – 2026-12-16

- First version: overview, clients, devices, SLE, alarms, events, AP and switch details
