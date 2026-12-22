# Datenschutz bei Spread Display

Die Erweiterung berechnet den Spread und den Kaufpreis in deinem Browser. Sie enthält keine Analyse- oder Werbedienste. Sie sendet Kurse, Stückzahlen und Einstellungen an keinen externen Dienst und führt keine Orders aus.

## Welche Daten verwendet die Erweiterung?

| Daten | Verwendung | Speicherung durch die Erweiterung |
| --- | --- | --- |
| Kauf- und Verkaufskurs | Berechnung des Spreads und der Gesamtbeträge | Nur während der Nutzung im Arbeitsspeicher |
| Stückzahl | Berechnung von Kaufpreis und Gesamtspread | Keine dauerhafte Speicherung |
| Warnschwelle | Farbige Warnung bei Überschreitung | Lokal im Browserprofil unter `spreadWarningPercent` |
| Aktiver Tab | Zuordnung des geöffneten Popups zur aktuellen Seite | Keine dauerhafte Speicherung |

Die Erweiterung fordert keine Zugangsdaten an. Sie liest weder den Depotbestand noch die Orderhistorie für die Berechnung aus.

## Wo hat sie Zugriff?

Das [Manifest](manifest.json) lädt ein Skript auf `https://de.scalable.capital/broker` und dessen Unterseiten. Es sucht auf Wertpapierseiten unter `/broker/security` nach sichtbaren Kauf- und Verkaufskursen. Das geöffnete Popup fragt diese Kurse ungefähr einmal pro Sekunde per interner Nachricht im aktiven Tab ab. Es ruft keine separate Kurs-API auf.

Die Felder direkt auf der Wertpapierseite sind Bestandteil dieser Webseite. Skripte der Seite können diese Felder technisch auslesen. Für die Stückzahl kannst du alternativ den Rechner im separaten Erweiterungs-Popup nutzen.

## Einstellungen zurücksetzen

Öffne **?** neben der Anzeige, trage **0,5** ein und wähle **Speichern**, um den Standardwert wiederherzustellen. Die Erweiterung nutzt `chrome.storage.local` und synchronisiert diese Einstellung nicht über einen eigenen Dienst. Wenn du die Erweiterung aus dem Browserprofil entfernst, wird auch der lokale Erweiterungsspeicher entfernt.

## Externe Seiten und Support

Der Broker verarbeitet Daten im Rahmen seines eigenen Angebots. Beim Öffnen von GitHub oder Ko-fi gelten die Datenschutzbestimmungen der jeweiligen Seite.

[Issues](https://github.com/fratzi/spread-display-scalable/issues) sind öffentlich. Verwende fiktive Kurse und entferne Namen, Kontonummern, Depotwerte und Zugangsdaten aus allen Anhängen. Bei einer vermuteten Sicherheitslücke folge den [Sicherheitshinweisen](SECURITY.md).

[Zurück zur Projektübersicht](README.md)
