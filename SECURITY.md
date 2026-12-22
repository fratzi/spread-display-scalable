# Sicherheit bei Spread Display

## Sicherheitslücke vertraulich melden

Bitte veröffentliche keine Sicherheitsdetails in Issues, Pull Requests oder Kommentaren. Das gilt auch für Bildschirmfotos und Protokolle mit Kontoinformationen.

1. Öffne [Security Advisories](https://github.com/fratzi/spread-display-scalable/security/advisories) und wähle **Report a vulnerability**, sofern verfügbar.
2. Falls der Button fehlt, bitte über ein [allgemeines Support-Issue](https://github.com/fratzi/spread-display-scalable/issues/new?template=03-support.yml) ausschließlich um einen vertraulichen Kontaktweg. Warte auf eine Rückmeldung, bevor du Details teilst.
3. Beschreibe im privaten Bericht die betroffene Version, Browser und Betriebssystem, die Auswirkungen und die Schritte zur Reproduktion mit fiktiven Daten.

Übermittle niemals Passwörter, Zwei-Faktor-Codes, Cookies, Sitzungsschlüssel oder echte Depotinformationen. Hier geht es um die unabhängige Browsererweiterung. Probleme mit deinem Brokerkonto meldest du direkt dem Anbieter.

## Download prüfen

Verwende das [aktuelle stabile Release](https://github.com/fratzi/spread-display-scalable/releases/latest). Die Versionsnummer der entpackten Erweiterung steht in der `manifest.json` und im Popup. Installiere nur Pakete aus einer vertrauenswürdigen Quelle.

Lade die Dateien `spread-display-scalable.zip` und `spread-display-scalable.zip.sha256` aus **demselben Release** in einen Ordner. Öffne dort ein Terminal. Mit PowerShell kannst du beide Werte vergleichen.

```powershell
$expected = (Get-Content -LiteralPath .\spread-display-scalable.zip.sha256 -Raw).Trim().Split(' ')[0]
$actual = (Get-FileHash -LiteralPath .\spread-display-scalable.zip -Algorithm SHA256).Hash
$actual -eq $expected
```

Das Ergebnis muss `True` sein. Unter Linux kannst du stattdessen folgenden Befehl verwenden.

```sh
sha256sum --check spread-display-scalable.zip.sha256
```

Bei einer Abweichung solltest du die Datei nicht installieren. Die Prüfsumme zeigt, ob die Datei zum veröffentlichten Prüfsummenwert passt. Sie ist keine unabhängige Signatur.

## Aktualisierungen

Die entpackte Erweiterung aktualisiert sich nicht automatisch. Prüfe bei Problemen zunächst das [neueste Release](https://github.com/fratzi/spread-display-scalable/releases/latest) und die [Anleitung zur Aktualisierung](README.md#aktualisierung).

[Datenschutz](PRIVACY.md) · [Projektübersicht](README.md)
