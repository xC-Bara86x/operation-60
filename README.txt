# OPERATION 60 – Digitale Geburtstags-Schnitzeljagd

## Enthalten
- `index.html`: Spieloberfläche
- `style.css`: dunkles Agenten-/Escape-Room-Design
- `game.js`: acht Missionen, QR-Code-Prüfung, Fortschritt und Spielleiterbereich

## Vor dem Spiel
1. Lade den gesamten Ordner in ein GitHub-Repository hoch.
2. Aktiviere in GitHub unter **Settings → Pages** die Veröffentlichung über den Branch `main` und den Ordner `/root`.
3. Öffne die veröffentlichte HTTPS-Adresse auf einem Gerät der Spielleitung.
4. Öffne unten im Spiel den Link **Spielleitung** und gib die PIN `6040` ein.
5. Drucke alle acht QR-Codes über **Alle QR-Codes drucken** aus.
6. Verstecke die Codes in der geplanten Reihenfolge:
   1. Wohnzimmer
   2. Küche
   3. Badezimmer
   4. Schlafzimmer
   5. Flur
   6. Wohnzimmer
   7. Küche
   8. Wohnzimmer
7. Öffne dieselbe HTTPS-Adresse auf dem Android-Handy deiner Mutter und tippe auf **Mission starten**.
8. Sie scannt QR-Code 01. Danach führt sie das Spiel selbstständig durch die Stationen.

## Wichtig
- QR-Scanner und QR-Code-Generator laden Bibliotheken von externen CDNs. Eine Internetverbindung ist nötig.
- Der Kamerazugriff funktioniert im Browser nur über HTTPS (GitHub Pages stellt HTTPS bereit).
- Der Spielstand wird lokal im Browser auf dem Handy gespeichert. Nicht den Browser-Speicher löschen.
- QR-Codes sind Stationsmarker, keine hochsichere Zugangskontrolle. Die PIN im Beispiel ist nur eine einfache Alltagssperre für die Spielleiteransicht.
- Für einen Test kannst du im Scannerbereich den Button **Code manuell eingeben** verwenden und einen der Codes aus `game.js` eintragen.
- Ändere die PIN `6040` in `game.js`, falls du eine andere möchtest.

## Versteckplan (Vorschlag)
- QR 01: Wohnzimmer – z. B. hinter einem Sofakissen
- QR 02: Küche – z. B. unter einer Platzmatte
- QR 03: Badezimmer – eigenes Versteck auswählen
- QR 04: Schlafzimmer – eigenes Versteck auswählen
- QR 05: Flur – eigenes Versteck auswählen
- QR 06: Wohnzimmer – z. B. bei der Fernbedienung
- QR 07: Küche – z. B. in der Nähe der Hundefutter-Aufbewahrung
- QR 08: Wohnzimmer – Finalstation

Die QR-Codes müssen nicht direkt an den Gegenständen befestigt werden. Ein kleiner Umschlag oder eine Karte ist ideal.
