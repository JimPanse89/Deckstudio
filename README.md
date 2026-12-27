# Deckstudio for Scriptable

<img src="./Vorschau_WebKit.png" width="228" align="right" alt="WebKit simulation of the German editor with the fictional Nachtflug example">

**iPhone · German interface · [Classic 2.0.0-beta.2](Deckstudio2.js) · [Secret Lair 2.1.0-beta.1](Deckstudio_SecretLair.js)**

Turn a shared ManaBox deck into a label for a Commander deck box. Choose the title, Commander, colours, four stats and an optional QR code. You can also build a label offline. Deckstudio exports a PNG. **NFC-D3-Pro handles the physical transfer** to the compatible E-Ink lid.

[Deutsch](#deutsch) · [Script](Deckstudio2.js) · [Change log](CHANGELOG.md)

## English

### Secret Lair counter · optional beta

Install [Deckstudio_SecretLair.js](Deckstudio_SecretLair.js) in iCloud Drive → Scriptable alongside the classic script. It uses a separate collection, `deckstudio-secret-lair-v1.json`. Import a shared ManaBox link and open **Werte → Import prüfen** to check the selected printings. Under **Design**, choose **Secret Lair groß anzeigen** for a large fraction or select **Secret Lair** or **Nur SLD** in any of the four slots. Save the PNG and transfer it as described below.

**SL** counts copies from SLD, SLC, SLU, SLP and SLZ in the command zone and main deck, including basic lands. **Nur SLD** counts only SLD. The denominator is the imported card count. Other editions of the same card and SLX are excluded. Both fields stay blank if a required set code is missing. Counting runs locally, without Spellbook. [Download the offline editor](Offline_Editor.html) and open it in a browser to try manual entry with fictional data.

### Classic setup and NFC transfer

[Download the Commander deck box and both sliding lids on MakerWorld](https://makerworld.com/en/models/3908745-commander-deck-box-swappable-nfc-e-ink-lid#profileId-4538395).

The Rivendell HueForge panel shown in the deck box photos is based on [Lord of the Rings – Rivendell Postcard](https://makerworld.com/en/models/1550549-lord-of-the-rings-rivendell-postcard) by [Serics (@crsdefiance)](https://makerworld.com/en/@crsdefiance). The panel file is available separately from the designer.

1. Install [Scriptable](https://scriptable.app/) on your iPhone. On GitHub, choose **Code → Download ZIP**. Unzip it in Files and copy **Deckstudio2.js** into **iCloud Drive → Scriptable**. Alternatively, open the raw script and paste its entire contents into a new Scriptable script named **Deckstudio2**. The editor and QR library are bundled.
2. Run **Deckstudio2** in Scriptable and tap **Editor öffnen**. Paste one shared link of the form `https://manabox.app/decks/<id>` and tap **Von ManaBox laden**. Check the imported values. For an offline trial, tap **Beispiel laden** or type your own details.
3. Use **Werte** to edit stats and **Design** to select a layout, text size, four fields and export format. **Deck sichern** saves to the local collection. **In Fotos sichern** saves the image to Photos. Allow photo access when prompted.
4. For the project’s 2.13-inch setup, open **NFC-D3-Pro → 2-color → 2.13 → Camera**. Pick the image, check its orientation and crop, confirm with **Screenshot**, then tap **Display**. Hold the phone at the module until the transfer finishes. Verify the result and scan the QR code if present.

**Privacy.** Loading a link contacts ManaBox. Optional analysis sends card names and quantities to Commander Spellbook after confirmation. A QR code can expose the shared link to anyone who sees it. For private decks use manual entry, omit the QR code and set the widget parameter to `privat`. The library is stored locally in `deckstudio-v2.json`. Exported images may sync with your photo library.

**Troubleshooting.** If the screen stays black, start the script directly instead of using an old shortcut. Run [Deckstudio_Starttest.js](Deckstudio_Starttest.js) separately and note the last visible code. If ManaBox changes its page format, enter the data manually. If an image appears sideways, change the export orientation. Pixel preview only simulates the panel.

<br clear="all">

## Deutsch

### Secret-Lair-Zähler · optionale Beta

[Deckstudio_SecretLair.js](Deckstudio_SecretLair.js) zusätzlich in **iCloud Drive → Scriptable** kopieren. Die Beta verwendet eine eigene Sammlung. Nach dem ManaBox-Import unter **Werte → Import prüfen** die Druckausgaben kontrollieren. Unter **Design** die Großansicht wählen oder **Secret Lair** bzw. **Nur SLD** in eines der vier Felder setzen. Der Zähler funktioniert ohne Spellbook.

[Anleitung und Zählweise](SecretLair_DE.md) · [Offline-Editor für manuelle Eingaben](Offline_Editor.html) · [Klassische Version](Deckstudio2.js)

[Commander-Deckbox und beide Schiebedeckel auf MakerWorld herunterladen](https://makerworld.com/de/models/3908745-commander-deck-box-swappable-nfc-e-ink-lid#profileId-4538395).

Das HueForge-Seitenteil mit dem Rivendell-Motiv auf den Deckbox-Fotos basiert auf der [Bruchtal-Postkarte](https://makerworld.com/de/models/1550549-lord-of-the-rings-rivendell-postcard) von [Serics (@crsdefiance)](https://makerworld.com/de/@crsdefiance). Die Druckdatei für dieses Motiv ist separat beim Designer erhältlich.

### Installation und erster Import

1. [Scriptable](https://scriptable.app/) auf dem iPhone installieren. Auf GitHub **Code → Download ZIP** wählen und in „Dateien“ entpacken. Nur **Deckstudio2.js** nach **iCloud Drive → Scriptable** kopieren. Alternativ den vollständigen Quelltext in Scriptable als neues Skript **Deckstudio2** einfügen. Die HTML-Oberfläche und die QR-Bibliothek sind integriert.
2. **Deckstudio2 → Editor öffnen** antippen. Den Freigabelink aus ManaBox einfügen und **Von ManaBox laden** wählen. Name, Commander, Farbidentität und Manawert prüfen. Bei einer erkannten Liste mit 100 Karten ist die optionale Analyse über Commander Spellbook möglich.
3. Unter **Werte** die Angaben ergänzen. Unter **Design** Layout, Schriftgröße, vier Anzeigefelder und Bildformat wählen. **Deck sichern** legt das Deck in der lokalen Sammlung ab. **In Fotos sichern** exportiert ein PNG.
4. Für den hier verwendeten Deckel mit GDEY0213B74 und NFC-D3-0213 in **NFC-D3-Pro → 2-color → 2.13 → Camera** das Bild auswählen. Ausrichtung und Ausschnitt prüfen, mit **Screenshot** bestätigen und **Display** antippen. Das iPhone bis zum Abschluss am Modul halten. Beschriftung und gegebenenfalls QR-Code am Deckel prüfen.

### Beispiel ohne Netzwerk

Mit **Beispiel laden** erscheint „Nachtflug“ mit fiktiven Werten. Ändere den Titel, wähle das Layout „Schwarzband“ und speichere das Bild. Der Beispiel-QR verweist auf eine Platzhalteradresse. Für ein eigenes Etikett den Link ersetzen oder den QR-Code ausschalten.

| Ausgabe | Verwendung |
| --- | --- |
| 610 × 1250 | Hochformat wie im iOS-Kurzbefehl |
| 122 × 250 | Gedrehtes Schwarz-Weiß-Bild in Panelauflösung |
| 1250 × 610 | Querformat |

Die Pixelansicht simuliert 250 × 122 Bildpunkte. Das Ausgabeformat wird separat gewählt.

### Homescreen

Ein Scriptable-Widget hinzufügen und **Deckstudio2** als Skript wählen. Für ein App-Symbol einen iOS-Kurzbefehl mit der Aktion „URLs öffnen“ und `scriptable:///run/Deckstudio2` anlegen. Über „Zum Home-Bildschirm“ das [Icon](Deckstudio_Icon.png) auswählen.

| Widget-Parameter | Ergebnis |
| --- | --- |
| leer | Erstes Deck der lokalen Sammlung oder Einstieg für ein neues Deck |
| `Nachtflug` | Das gespeicherte Deck dieses Namens |
| `privat` | Editor öffnen, Deckdaten im Widget ausblenden |

### Datenschutz und Fehlerhilfe

- Die Sammlung liegt lokal in Scriptable als `deckstudio-v2.json`. Exportierte Bilder können über Fotos synchronisiert werden. Der QR-Code macht den Freigabelink für andere lesbar. Für private Listen die Daten manuell eintragen, QR weglassen und das Widget auf `privat` setzen.
- Der Import kontaktiert ManaBox. Die optionale Analyse sendet nach Bestätigung Kartennamen und Mengen an Commander Spellbook. Beide Dienste können ihre Datenformate ändern.
- **Schwarzer Bildschirm** – Direkt in Scriptable starten. Bei Bedarf [Deckstudio_Starttest.js](Deckstudio_Starttest.js) separat ausführen. T1 prüft den Dialog, T2 die HTML-Anzeige und T3 JavaScript. Bei einer Fehlermeldung den letzten Code sowie iOS- und Scriptable-Version angeben. Persönliche Decklinks weglassen.
- **Import scheitert** – Freigabe und Link prüfen oder manuell ausfüllen. **Bild fehlt** – Fotozugriff prüfen. **Bild gedreht** – Drehrichtung im Export anpassen. Bei gekürztem Text die kleinere Schrift wählen.
- **NFC-App startet nicht** – NFC-D3-Pro direkt öffnen. Der optionale Aufruf über einen eigenen Kurzbefehl namens „Deckstudio NFC“ setzt dessen Einrichtung voraus.

## Development and test scope

The distributed script is the complete source. No build step, separate HTML, npm packages or API keys are needed. Run `node test.cjs` with Node.js 18+ for offline checks against a synthetic deck. The tests exercise parsing, link validation and stat mapping. They do not operate an iPhone or NFC hardware.

Run `node test-secret-lair.cjs` for the additional set, quantity and deck-zone tests. The Secret Lair beta has been tested with saved ManaBox pages and a simulated Scriptable bridge. The builder confirmed a successful test on their iPhone and NFC E Ink lid. Photos show the counter in both the four-field layout and the large fraction layout. Other hardware configurations remain unverified.

The screenshot is a WebKit simulation. Editor startup of the classic version was confirmed on an iPhone. End-to-end operation with other phones, module revisions or live services remains unverified.

## Licensing

The embedded qrcode-generator 1.4.4 library is covered by the [MIT notice](DRITTANBIETER.txt). No separate open-source licence has been granted for the remaining project files.
