# Youtube-Cleaner
Entfernt unterwünschte Elemente von der Youtube Startseite. Dazu zählen Werbebanner, Shorts, Playables, von Youtube empfohlener Content, etc.

## Anwendung debuggen
Unter Linux versucht sich der Debugprozess ggf. an eine bestehende Instanz von Firefox anzuhängen und schlägt fehl.
Folgender Befehl zum Debuggen umgeht das, indem ein dev Profil erzeugt wird:
```shell
mkdir -p ~/firefox-dev-profile
firefox --no-remote --profile ~/firefox-dev-profile https://www.youtube.com &
```
Anschließend in Firefox öffnen: about:debugging#/runtime/this-firefox
Load Temporary Add-on -> Manijest.json dieses AddIns auswählen.

Anschließend ist das AddIn über die Dev Tools (F12) debuggbar.

## Anwendung für Release bauen
```shell
web-ext build --overwrite-dest
````
