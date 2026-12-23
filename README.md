# 3D Viewer

**3D-Modell-Viewer für Android – STL, 3MF, OBJ und PLY.** 3D-Modelle am Handy ansehen, drehen, zoomen, einfärben und vor dem Druck prüfen – offline, ohne Konto, ohne Werbung.

<p>
  <img src="docs/screen-info.png" width="24%" alt="Modell mit Abmessungen, Volumen und Netzprüfung">
  <img src="docs/screen-color.png" width="24%" alt="Modell in Türkis eingefärbt">
  <img src="docs/screen-overhang.png" width="24%" alt="Überhänge rot markiert">
  <img src="docs/screen-print.png" width="24%" alt="Druckvorschau mit geschätzter Druckzeit">
</p>

## Download

### Android

**[➜ Neueste Version herunterladen](../../releases/latest)** – dort die Datei `3D-Viewer-….apk` antippen.

1. APK am Android-Handy herunterladen und öffnen.
2. Beim ersten Mal fragt Android, ob der Browser bzw. Dateimanager Apps installieren darf → **erlauben**.
3. **Installieren** tippen. Neue Versionen installierst du genauso, sie ersetzen die alte.

Voraussetzung: Android 8.0 oder neuer mit OpenGL ES 3.0 (praktisch alle Geräte ab 2017).

Ab Version 1.0.11 meldet die App neue Versionen selbst: Beim Start erscheint ein Hinweis mit den Neuerungen, „Jetzt aktualisieren“ lädt das Update und öffnet die Installation. Unter **Modell** kannst du auch selbst nach Updates suchen.

> Google Play Protect kann bei Apps außerhalb des Play Store nachfragen. Das ist normal für frei verteilte APKs.

### iPhone und iPad

**[➜ snckz.github.io/STL-VIEWER](https://snckz.github.io/STL-VIEWER/)** in **Safari** öffnen, dann:

1. Unten auf **Teilen** <kbd>⬆︎</kbd> tippen.
2. **Zum Home-Bildschirm** wählen und **Hinzufügen** tippen.
3. Der 3D Viewer startet ab jetzt vom Home-Bildschirm wie eine App – im Vollbild und auch ohne Internet.

Dateien öffnest du über **Öffnen** in der App (Dateien, iCloud Drive, Downloads). Über **Export** speicherst du STL/3MF-Dateien oder ein Bild der Ansicht („In Dateien sichern“ bzw. „Bild sichern“). Voraussetzung: iOS/iPadOS 16.4 oder neuer.

> Warum keine App aus dem App Store? Apple erlaubt Apps außerhalb des App Store nur mit kostenpflichtigem Entwicklerkonto. Die Web-App bietet dieselben Funktionen und braucht das nicht. Updates kommen automatisch beim nächsten Start mit Internet.

Die Web-App funktioniert genauso am Computer (Chrome/Edge: Symbol „Installieren“ in der Adressleiste).

## Funktionen

Die Bedienung ist in vier Bereiche aufgeteilt – **Modell**, **Bearbeiten**, **Druck** und **Aussehen** – dazu rechts die Werkzeugleiste mit **Einpassen**, **Ansicht**, **Messen** und **Export**. Zwischen den Bereichen wechselst du auch per Wischen (der Bereich geht mit dem Finger mit, wie in iOS). Fenster lassen sich am Griff nach unten wegziehen, Teile in der Liste per Wisch nach links löschen.

- **Ansehen:** ein Finger dreht, zwei Finger zoomen und verschieben, Doppeltipp passt das Modell ein. Unter **Ansicht**: vorne, oben, seitlich und schräg, Zoom-Knöpfe, Auto-Drehen.
- **Messen:** zwei Punkte auf dem Modell antippen – Abstand in mm plus Abstand je Achse. Mit **Einrasten** (Standard) werden Ecken und Kanten exakt getroffen; auf einer Bohrung oder einem Zapfen (oder an deren Rand) zählt die Mitte, und der Durchmesser wird angezeigt.
- **Einfärben:** 14 Filamentfarben oder eine eigene Farbe, Glanz-Regler, drei Hintergründe.
- **Infos:** Maße X/Y/Z in mm, Volumen, Oberfläche, Anzahl Dreiecke und Punkte, Format, Dateigröße.
- **Netzprüfung:** zeigt, ob das Modell geschlossen ist oder offene Kanten und Mehrfachkanten hat.
- **Drehen:** Modell frei um X, Y und Z drehen (Regler oder Gradzahl eintippen), +90°-Knöpfe, „Flach hinlegen“ legt die größte ebene Fläche aufs Bett. Größe ändern, auch Zoll → mm.
- **Druckvorschau:** geschätzte Druckzeit, Material, Kosten und Schichtanzahl für über 60 Drucker – FDM (Bambu Lab, Prusa, Creality, Elegoo, Anycubic, QIDI, Sovol, Flashforge, Snapmaker, Voron) und Resin (Anycubic Photon, Elegoo Mars/Saturn/Jupiter, Phrozen, Creality Halot, UniFormation, Formlabs, Prusa SL1S). FDM: Schichthöhe, Füllung, Wände, Stützen, Filament. Resin: Harzart, Schichthöhe, Stützen, hohl drucken, Harzverbrauch in ml. Ein Schichtregler zeigt, wie weit der Druck nach welcher Zeit ist. Warnung, wenn das Modell nicht aufs Bett passt.
- **Druck-Check:** prüft vor dem Slicen, ob das Modell aufs Bett passt, Löcher im Netz hat, Stützen braucht, genug Auflagefläche hat oder kippen kann und ob Teile schweben – mit Ein-Tipp-Lösung wie „Passend verkleinern“, „Stützen an“, „Flach hinlegen“ oder „Anordnen“.
- **Export:** die Platte als STL (alle Teile in einer Datei) oder 3MF (jedes Teil einzeln, für Bambu Studio, OrcaSlicer, PrusaSlicer) – mit Drehung, Position und Größe. Android: teilen oder „Speichern unter …“; iPhone: Teilen-Menü bzw. „In Dateien sichern“. Außerdem ein Bild der Ansicht.
- **Analyse:** Überhänge über 45° rot markieren, Drahtgitter, Schnittansicht nach Höhe, glatte und orthografische Darstellung.
- **Android:** Modelldateien direkt aus Dateimanager oder Downloads mit „Öffnen mit …“ bzw. „Teilen“ öffnen. Ansicht als Bild in der Galerie speichern (`Bilder/3D-Viewer`).

- **Mehrere Modelle:** mehrere Dateien auf einmal öffnen oder über **+** hinzufügen, ZIP-Archive direkt öffnen. Bei mehreren Modellen in einer ZIP erscheint eine Auswahl mit allen Ordnern und Unterordnern: ganze ZIP, ganze Ordner oder einzelne Dateien. Entpackt wird nur im Speicher der App – es landen keine Dateien in Downloads. Unter **Modell → Dateien wählen** lassen sich später weitere Modelle aus derselben ZIP nachladen. Die Modelle werden nebeneinander auf dem Druckbett angeordnet. Ein Teil antippen wählt es aus (blau markiert), Doppeltippen zoomt darauf. Ein ausgewähltes Teil lässt sich mit dem Finger verschieben, kopieren, entfernen oder unter **Bearbeiten** einzeln drehen. **Anordnen** verteilt alle Teile platzsparend auf dem Bett.

Unterstützte Formate:

| Format | Details |
|---|---|
| **STL** | binär und ASCII |
| **3MF** | Projekte aus Bambu Studio, OrcaSlicer, PrusaSlicer, Cura, Fusion u. a. – mit mehreren Teilen, Unterbaugruppen und Einheiten (mm, cm, Zoll …). Geslicte 3MF mit nur G-Code werden erkannt. |
| **OBJ** | Polygone werden trianguliert, Y-oben wird zu Z-oben gedreht |
| **PLY** | ASCII und binär; reine Punktwolken ohne Flächen werden nicht angezeigt |
| **ZIP** | alle enthaltenen STL-, 3MF-, OBJ- und PLY-Dateien |

STEP/STP und andere CAD-Formate werden nicht unterstützt – sie enthalten keine Dreiecksnetze und müssten erst umgerechnet werden.

## Datenschutz

Modelle werden nur auf dem Gerät gelesen und nirgendwohin übertragen. Es gibt keine Analyse, kein Tracking und keine Werbung. Die Android-App geht nur ins Internet, um bei GitHub nach einer neuen Version zu fragen (höchstens alle 6 Stunden) und auf Wunsch das Update herunterzuladen.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `web/viewer.html` | Der komplette Viewer (WebGL 2, ohne externe Bibliotheken) |
| `web/build.mjs` | Erzeugt daraus `index.html` für die App (`--offline` entfernt Web-Schriften) |
| `android/` | Android-App: WebView-Hülle in Java, ohne Zusatzbibliotheken |
| `.github/workflows/build-apk.yml` | Baut bei jedem Push die signierte APK und veröffentlicht sie als Release |
| `.github/workflows/pages.yml` | Baut die installierbare Web-App (iPhone/iPad) in den Zweig `gh-pages`, den GitHub Pages veröffentlicht |
| `web/pwa/` | Manifest, Icons und Service Worker der Web-App |
| `RELEASE_NOTES.md` | Neuerungen der nächsten Version – erscheinen im Release und im Update-Hinweis der App |
| `test/` | Browser-Tests mit Playwright und Testdateien |
| `docs/` | Bilder für diese Seite |

## Selbst bauen

**Lokal (Android Studio):** `node web/build.mjs android/app/src/main/assets/index.html --offline` ausführen, dann den Ordner `android` öffnen und *Build → Build APK(s)* wählen. Ohne Signaturschlüssel entsteht eine Debug-APK zum Testen.

**Eigener Fork mit automatischen Releases:** Der Workflow braucht zwei Repository-Secrets (*Settings → Secrets and variables → Actions*):

| Secret | Inhalt |
|---|---|
| `KEYSTORE_BASE64` | Der Keystore als Base64 (`base64 -w0 release.keystore`) |
| `KEYSTORE_PASSWORD` | Passwort des Keystores (Alias `modellblick`) |

Einen Schlüssel erzeugst du mit:

```bash
keytool -genkeypair -keystore release.keystore -storetype PKCS12 -alias modellblick \
  -keyalg RSA -keysize 4096 -validity 18250 -dname "CN=Modellblick"
```

Den Keystore nie ins Repository hochladen – `.gitignore` schließt `*.keystore` und `*.jks` aus.

**Tests:**

```bash
python3 test/make_fixtures.py
node web/build.mjs
node test/formats.mjs
node test/multi.mjs
node test/select.mjs
node test/edit.mjs
node test/zippick.mjs
node test/snap.mjs
node test/threemf_parts.mjs
node test/themes.mjs        # Design-Themen: Auswahl, Speichern, Hintergrund
node test/tools.mjs        # Werkzeuge: Schnitt, Wandstärke, Fläche, Maß, Teilfarben, Zerschneiden, Zuletzt, GIF, Vergleich, AR
node test/export_name.mjs
node test/e2e.mjs . <ordner-fuer-screenshots>
```

## Hinweise

- Druckzeit und Filament sind Schätzungen (etwa ±30 %), berechnet aus den Querschnitten des Modells und typischen Slicer-Profilen. Den exakten Wert liefert der Slicer.
- OBJ-Dateien werden von Y-oben nach Z-oben gedreht, wie in Slicern üblich.
- Sehr große Dateien (mehrere Millionen Dreiecke) hängen vom Speicher des Geräts ab.

## Lizenz

[MIT](LICENSE)
