# Spread Display for Scalable Capital

![Spread Display für Scalable Capital in Chrome und Edge. Zwei Kurslinien zeigen den Abstand zwischen Kauf- und Verkaufskurs.](docs/assets/social-preview.jpg)

**Wie viel macht der Spread bei deiner geplanten Order aus?** Die kostenlose Erweiterung für Chrome und Edge zeigt dir unter **Kaufen** und **Verkaufen** den Abstand zwischen beiden Kursen in Euro und Prozent. Gib eine Stückzahl ein, um den Gesamtspread und den Kaufpreis ohne Gebühren zu sehen.

[![Aktuelle Version](https://img.shields.io/github/v/release/fratzi/spread-display-scalable?style=flat-square&label=Version)](https://github.com/fratzi/spread-display-scalable/releases/latest)
[![Lizenz](https://img.shields.io/github/license/fratzi/spread-display-scalable?style=flat-square&label=Lizenz)](LICENSE)
![Chrome](https://img.shields.io/badge/Chrome-Desktop-176B50?style=flat-square)
![Edge](https://img.shields.io/badge/Edge-Desktop-0067A6?style=flat-square)
[![CodeQL](https://github.com/fratzi/spread-display-scalable/actions/workflows/github-code-scanning/codeql/badge.svg?branch=main)](https://github.com/fratzi/spread-display-scalable/actions/workflows/github-code-scanning/codeql)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-8250DF?style=flat-square)

[![ZIP herunterladen](https://img.shields.io/badge/Erweiterung%20als%20ZIP%20herunterladen-087A64?style=for-the-badge)](https://github.com/fratzi/spread-display-scalable/releases/latest/download/spread-display-scalable.zip)

[Installation](#installation) · [Versionshistorie](https://github.com/fratzi/spread-display-scalable/releases) · [Datenschutz](PRIVACY.md) · [Sicherheit](SECURITY.md) · [Hilfe und Feedback](https://github.com/fratzi/spread-display-scalable/issues/new/choose)

## Vorschau

### Spread und Warnung

Die Anzeige aktualisiert sich, wenn sich die sichtbaren Kurse ändern. Überschreitet der Spread deine Warnschwelle, wird die Anzeige rot.

![Rote Spread-Anzeige unter den Kauf- und Verkaufsbuttons](screenshots/spread-ueberschritten.webp)

*Für das rote Beispiel wurde die Warnschwelle unter den tatsächlichen Spread gesetzt. Mit der Standardeinstellung von 0,5 % bleibt die Anzeige bei diesen Kursen neutral.*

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

1. Lade [spread-display-scalable.zip](https://github.com/fratzi/spread-display-scalable/releases/latest/download/spread-display-scalable.zip) herunter. Unter [Releases](https://github.com/fratzi/spread-display-scalable/releases) findest du auch die Versionshinweise und die [SHA-256-Prüfsumme](https://github.com/fratzi/spread-display-scalable/releases/latest/download/spread-display-scalable.zip.sha256).
2. Entpacke die Dateien in einen Ordner, den du dauerhaft behältst.
3. Öffne in Chrome `chrome://extensions/` oder in Edge `edge://extensions/` und aktiviere den **Entwicklermodus**.
4. Wähle **Entpackte Erweiterung laden** und öffne den Ordner, in dem die `manifest.json` liegt.
5. Öffne in der deutschen Webversion von Scalable Capital eine Wertpapierseite oder lade den bereits geöffneten Tab neu.

Eine Anleitung zum [Prüfen der ZIP-Datei](SECURITY.md#download-prüfen) findest du in den Sicherheitshinweisen.

## Aktualisierung

Die entpackte Erweiterung aktualisierst du manuell. Lade das [aktuelle Release](https://github.com/fratzi/spread-display-scalable/releases/latest) herunter und ersetze die Erweiterungsdateien im bisherigen Ordner. Klicke in der Erweiterungsverwaltung bei **Spread Display for Scalable Capital** auf **Neu laden** und aktualisiere anschließend die Wertpapierseite.

## Datenschutz und Berechtigungen

Die Erweiterung berechnet den Spread lokal im Browser. Sie sendet weder Kurse noch Stückzahlen an externe Dienste. Sie enthält kein Tracking, fragt keine Zugangsdaten ab und führt keine Orders aus.

| Zugriff | Zweck |
| --- | --- |
| `storage` | Speichert deine Warnschwelle lokal im Browser. |
| `https://de.scalable.capital/broker` und Unterseiten | Liest auf Wertpapierseiten die sichtbaren Kauf- und Verkaufskurse und blendet die Berechnung ein. |

Die Eingabefelder auf der Brokerseite sind Teil der Webseite. [Was wird wo verarbeitet und gespeichert?](PRIVACY.md)

## Häufige Fragen

**Warum sehe ich keinen Spread?**

Prüfe, ob auf der Wertpapierseite sowohl **Kaufen** als auch **Verkaufen** mit einem Kurs sichtbar sind. Lade den Tab neu. Bei fehlenden oder nicht eindeutig erkennbaren Kursen blendet die Erweiterung die Anzeige aus. Auch Änderungen am Seitenaufbau können die Erkennung beeinträchtigen.

**Warum ist die Anzeige bei 0,5 % rot, obwohl meine Warnschwelle bei 0,5 % liegt?**

Für die Warnung zählt der ungerundete Wert. Beispielsweise werden 0,54 % als 0,5 % angezeigt, liegen aber über deiner Schwelle.

**Funktioniert die Erweiterung in der Scalable-App?**

Sie ist für die Webversion in Chrome und Edge auf dem Desktop vorgesehen.

## Feedback und Unterstützung

[Fehler melden, Hilfe erhalten oder eine Funktion vorschlagen](https://github.com/fratzi/spread-display-scalable/issues/new/choose). Bitte gib Browser und Erweiterungsversion an. Entferne persönliche Daten und Depotinformationen aus Screenshots.

**Vermutest du eine Sicherheitslücke?** Lies zuerst die [Hinweise zur vertraulichen Meldung](SECURITY.md). Veröffentliche keine Details in einem Issue.

Wenn dir die Erweiterung hilft, kannst du die Weiterentwicklung mit einem Kaffee unterstützen.

[![Buy me a coffee auf Ko-fi](https://img.shields.io/badge/Ko--fi-Buy%20me%20a%20coffee-DEC79A?style=flat-square&logo=ko-fi)](https://ko-fi.com/fratzi)

## Lizenz und Hinweise

Dieses unabhängige Open-Source-Projekt steht unter der [MIT-Lizenz](LICENSE). Es ist kein offizielles Angebot von Scalable Capital.

Die Anzeige dient der Information und stellt keine Anlageberatung dar. Prüfe vor jeder Order die aktuellen Kurse und Handelsbedingungen. Nutzung auf eigene Gefahr. Keine Gewähr für die Richtigkeit der Berechnungen.
