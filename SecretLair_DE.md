# Deckstudio · Secret Lair

**2.1.0-beta.1 | iPhone · Scriptable | separate Testversion**

## Das erste Etikett

1. Kopiere nur **Deckstudio_SecretLair.js** in „Dateien → iCloud Drive → Scriptable“. Alternativ den gesamten Inhalt in ein neues Skript einfügen. Deckstudio2 kann installiert bleiben.
2. Starte das neue Skript in Scriptable. Tippe beim ersten Start auf **Editor öffnen**. Füge den geteilten ManaBox-Link ein und tippe auf **Von ManaBox laden**.
3. Öffne **Werte → Import prüfen**. In der Liste stehen die erkannten Druckausgaben mit Stückzahl und Setcode. Sie ist direkt nach dem Import verfügbar. Wenn du das gespeicherte Deck später öffnest, bleiben die Zahlen erhalten. Für die Einzelliste das Deck erneut importieren.
4. Für das große Etikett wähle **Design → Secret Lair groß anzeigen**. Die Ansicht zeigt z. B. „Secret Lair 7 / 100“. Für den QR-Code zusätzlich **QR-Code mit Decklink** einschalten. **Deck sichern** speichert deine Auswahl. Über die vier Auswahlfelder kannst du jederzeit wieder andere Werte einblenden.
5. Unter **In Fotos sichern** das PNG ausgeben. Für den 2,13-Zoll-Deckel in NFC-D3-Pro **2-color → 2.13 → Camera** wählen, das Bild öffnen, die Ausrichtung prüfen, mit **Screenshot** bestätigen und **Display** wählen. Das iPhone während des Schreibens ruhig an die NFC-Stelle halten. Schrift und gegebenenfalls QR-Code am Deckel prüfen.

## Was zählt?

| Feld | Gezählt wird |
|---|---|
| Secret Lair (SL) | SLD (Drop), SLC (Countdown), SLU (Ultimate Edition), SLP (Promo) und SLZ (The Zeta Set) |
| Nur SLD | Ausschließlich SLD. Als einziges aktives Feld wird auch hier die Deckgröße angezeigt. |

Der Nenner ist die importierte Kartenanzahl. Commander und Hauptdeck zählen mit der jeweiligen Stückzahl, einschließlich Standardländern. Andere Bereiche wie das Sideboard entfallen. Entscheidend ist die in ManaBox hinterlegte Ausgabe. Ein anderer Druck derselben Karte zählt nicht. SLX (Universes Within) und unbekannte Setcodes außerhalb der Liste sind ausgeschlossen. Neue Sondereditionen können eine Aktualisierung erfordern. Die Zählweise ist eine Projektentscheidung.

Fehlt bei einer berücksichtigten Karte ein gültiger Setcode, bleiben beide Zahlen leer. Bei vollständigen Daten bedeutet **0** tatsächlich null Treffer. Unter **Werte** kannst du beide Zahlen manuell korrigieren. SLD darf nicht größer als SL sein. Werden Karten oder Ausgaben in ManaBox geändert, musst du den Link erneut laden und das Display neu beschreiben. Notiere vor dem erneuten Import manuelle Angaben, die du behalten möchtest.

Das Standardlayout zeigt Bracket, SL, Game Changer und Zwei-Karten-Kombos. Die optionale Spellbook-Abfrage ergänzt bei bestätigten 100 Karten die drei übrigen Werte. Für den Zähler ist sie unnötig.

## Speicherung und Datenschutz

Die Sammlung dieser Beta liegt separat in **deckstudio-secret-lair-v1.json**. Die bisherige Sammlung wird weder eingelesen noch überschrieben. Das Widget kann auf die neue Skriptdatei umgestellt werden. Parameter **privat** blendet das Deck aus. Wer einen QR-Code fotografiert, kann den geteilten Decklink öffnen.

Beim Import kontaktiert Scriptable ManaBox. Der Zähler läuft lokal. Nur bei bestätigter optionaler Analyse gehen Kartennamen und Mengen an Commander Spellbook. Die Offline-Datei **Offline_Editor.html** kann am Rechner im Browser für manuelle Eingabe, Beispiel und PNG-Export geöffnet werden. Sie importiert keine Links und speichert nur für die Sitzung.

## Prüfstand

Ausgangspunkt ist Deckstudio 2.0.0-beta.2. **node test-secret-lair.cjs** prüft ohne Netzwerk den Parser, die Setfilter, Mengen, fehlende Daten, den Nullfall und die Syntax. Weitere Entwicklungstests umfassten drei gespeicherte ManaBox-Seiten, darunter eine Partnerliste, sowie eine Simulation der Scriptable-Kommunikation mit dem eingebetteten Editor. PNG-Ausgabe und QR-Code wurden am Rechner geprüft. Der Erbauer hat die Beta auf seinem iPhone mit dem NFC-E-Ink-Deckel erfolgreich getestet. Seine Fotos zeigen den Zähler sowohl in der Ansicht mit vier Kennzahlen als auch in der Großansicht. Andere Gerätekombinationen sind damit nicht geprüft.

Die eingebettete QR-Bibliothek ist in **DRITTANBIETER.txt** dokumentiert. Quellen zur Einordnung der Editionen sind die [Scryfall-Setliste](https://api.scryfall.com/sets), [Wizards of the Coast zu SLD](https://magic.wizards.com/en/news/announcements/secret-lair-everyones-invited-commander-decklist) und [Path to Exile aus The Zeta Set](https://www.tcgplayer.com/product/715215).
