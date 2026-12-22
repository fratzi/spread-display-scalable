# Spread Display for Scalable Capital

**Wie viel macht der Spread bei deiner geplanten Order aus?** Die kostenlose Erweiterung für Chrome und Edge zeigt dir unter **Kaufen** und **Verkaufen** den Abstand zwischen beiden Kursen in Euro und Prozent. Gib eine Stückzahl ein, um den Gesamtspread und den Kaufpreis ohne Gebühren zu sehen.

[![Aktuelle Version](https://img.shields.io/github/v/release/fratzi/spread-display-scalable?style=flat-square&label=Version)](https://github.com/fratzi/spread-display-scalable/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/fratzi/spread-display-scalable/total?style=flat-square&label=Downloads)](https://github.com/fratzi/spread-display-scalable/releases)
[![Lizenz](https://img.shields.io/github/license/fratzi/spread-display-scalable?style=flat-square&label=Lizenz)](LICENSE)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-8250DF?style=flat-square)

**[Neueste Version herunterladen](https://github.com/fratzi/spread-display-scalable/releases/latest)** · [Installation](#installation) · [Fehler melden](https://github.com/fratzi/spread-display-scalable/issues) · [Projekt unterstützen](https://ko-fi.com/fratzi)

## Vorschau

### Spread und Warnung

Die Anzeige aktualisiert sich, wenn sich die sichtbaren Kurse ändern. Überschreitet der Spread deine Warnschwelle, wird die Anzeige rot.

![Rote Spread-Anzeige unter den Kauf- und Verkaufsbuttons](screenshots/spread-ueberschritten.webp)

### Warnschwelle einstellen

Öffne **?** neben der Anzeige, gib die gewünschte Schwelle in Prozent ein und wähle **Speichern**. Standardmäßig liegt sie bei **0,5 %**.

![Geöffnete Einstellungen mit einer Warnschwelle von 0,5 Prozent](screenshots/spreadoptionen.webp)

### Stückzahlrechner

Gib eine ganze Stückzahl größer als null ein. Du kannst den Rechner direkt auf der Wertpapierseite oder im Popup der Erweiterung nutzen.

![Gesamtspread und Kaufpreis für 1.000 Stück](screenshots/spreadrechner.webp)

## Rechenbeispiel

Du kaufst 100 Aktien zu je 100,30 €. Bei einem sofortigen Verkauf zu 99,70 € je Aktie läge der Erlös **60,00 € unter dem Kaufpreis**, wenn die Kurse unverändert bleiben.

| Kennzahl | Berechnung | Ergebnis |
| --- | --- | ---: |
| Mittelkurs | (100,30 € + 99,70 €) ÷ 2 | 100,00 € |
| Spread pro Aktie | 100,30 € − 99,70 € | 0,60 € |
| Relativer Spread | 0,60 € ÷ 100,00 € × 100 | 0,60 % |
| Kaufpreis | 100 × 100,30 € | 10.030,00 € |
| Gesamtspread | 100 × 0,60 € | **60,00 €** |

Der Spread steckt bereits in den Kursen. Er wird nicht noch einmal zum Kaufpreis addiert. Gebühren und abweichende Ausführungskurse sind im Beispiel und im Rechner nicht berücksichtigt.

## Installation

1. Öffne das [neueste Release](https://github.com/fratzi/spread-display-scalable/releases/latest) und lade unter **Assets** das ZIP-Paket der Erweiterung herunter.
2. Entpacke die Dateien in einen Ordner, den du dauerhaft behältst.
3. Öffne in Chrome `chrome://extensions/` oder in Edge `edge://extensions/` und aktiviere den **Entwicklermodus**.
4. Wähle **Entpackte Erweiterung laden** und öffne den Ordner, in dem die `manifest.json` liegt.
5. Öffne in der deutschen Webversion von Scalable Capital eine Wertpapierseite oder lade den bereits geöffneten Tab neu.

## Aktualisierung

Die entpackte Erweiterung aktualisierst du manuell. Lade das [aktuelle Release](https://github.com/fratzi/spread-display-scalable/releases/latest) herunter und ersetze die Erweiterungsdateien im bisherigen Ordner. Klicke in der Erweiterungsverwaltung bei **Spread Display for Scalable Capital** auf **Neu laden** und aktualisiere anschließend die Wertpapierseite.

## Datenschutz und Berechtigungen

Die Erweiterung berechnet den Spread lokal im Browser. Sie sendet weder Kurse noch Stückzahlen an externe Dienste. Sie enthält kein Tracking, fragt keine Zugangsdaten ab und führt keine Orders aus.

| Zugriff | Zweck |
| --- | --- |
| `storage` | Speichert deine Warnschwelle lokal im Browser. |
| `https://de.scalable.capital/broker` und Unterseiten | Liest auf Wertpapierseiten die sichtbaren Kauf- und Verkaufskurse und blendet die Berechnung ein. |

Wenn du einen externen Link öffnest, etwa zu GitHub oder Ko-fi, gelten die Datenschutzbestimmungen des jeweiligen Anbieters.

## Häufige Fragen

**Warum sehe ich keinen Spread?**

Prüfe, ob auf der Wertpapierseite sowohl **Kaufen** als auch **Verkaufen** mit einem Kurs sichtbar sind. Lade den Tab neu. Bei fehlenden oder nicht eindeutig erkennbaren Kursen blendet die Erweiterung die Anzeige aus. Auch Änderungen am Seitenaufbau können die Erkennung beeinträchtigen.

**Warum ist die Anzeige bei 0,5 % rot, obwohl meine Warnschwelle bei 0,5 % liegt?**

Für die Warnung zählt der ungerundete Wert. Beispielsweise werden 0,54 % als 0,5 % angezeigt, liegen aber über deiner Schwelle.

**Funktioniert die Erweiterung in der Scalable-App?**

Sie ist für die Webversion in Chrome und Edge auf dem Desktop vorgesehen.

## Feedback und Unterstützung

[Fehler melden oder eine Funktion vorschlagen](https://github.com/fratzi/spread-display-scalable/issues). Bitte gib Browser und Erweiterungsversion an und schwärze persönliche Daten und Depotinformationen auf Screenshots.

Wenn dir die Erweiterung hilft, kannst du die Weiterentwicklung mit einem Kaffee unterstützen.

[![Buy me a coffee auf Ko-fi](https://img.shields.io/badge/Ko--fi-Buy%20me%20a%20coffee-DEC79A?style=flat-square&logo=ko-fi)](https://ko-fi.com/fratzi)

## Lizenz und Hinweise

Dieses unabhängige Open-Source-Projekt steht unter der [MIT-Lizenz](LICENSE). Es ist kein offizielles Angebot von Scalable Capital.

Die Anzeige dient der Information und stellt keine Anlageberatung dar. Prüfe vor jeder Order die aktuellen Kurse und Handelsbedingungen. Nutzung auf eigene Gefahr. Keine Gewähr für die Richtigkeit der Berechnungen.
