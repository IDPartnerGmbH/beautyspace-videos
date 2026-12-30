# trainingsraummieten.at: tägliche Beiträge

Dieser Zweig (`trainingsraummieten`) gehört nur zu trainingsraummieten.at. Die Zweige `main` und `beautyspacebooking` gehören zu anderen Marken und werden hier nie angefasst. Diese Ablage ist öffentlich: keine Zahlen aus Statistik oder Werbung, keine Kontaktdaten.

## Paket bauen
1. `<tag>/paket.json` schreiben (Vorlage: letzter Tag). Felder: `video` (Szene, englisch), `bilder` (Name: Beschreibung), `sprachen.de` mit `texte` (oder `hook`, `schluss`), `folien`, `text_reel`, `text_karussell`. Optional `hook_oben`, `schluss_oben` (Pixel von oben), `hook_px`, `schluss_px`, je Folie `pos` (Ausschnitt) und `foto_h` (Fotohöhe, normal 680).
2. `python3 werkzeug/paket.py <tag>`. Meldet das Werkzeug OVERLAP: Text kürzen oder verkleinern.
3. `quellen/kontrolle-*.jpg` und alle Folien einzeln ansehen: Köpfe nicht angeschnitten, Hände natürlich, Witz ohne Ton verständlich, Text verdeckt kein Gesicht, keine Markenzeichen (auch auf Schuhen, Kleidung, Autos). `pos` verschiebt den Bildausschnitt.
4. Auf diesen Zweig pushen und Links mit Commit-Nummer verwenden.

## Kanäle und Uhrzeiten (Europe/Vienna), nur Deutsch
Metricool-Marke 9367931, Instagram und Facebook. 10:00 nützlicher Kurzclip, 12:30 Karussell, 18:00 lustiges Reel. Mehr als 3 pro Tag nie. TikTok, sobald es verbunden ist (nur Reel).

## Aussehen
- Graphit #17181c, Limette #c6f432, auf Limette nur dunkle Schrift. Überschriften Archivo, Text Inter. Macht das Werkzeug.
- Immer der volle Name trainingsraummieten.at, nie abgekürzt. Das T-Logo NIE neben dem Namen. Ab und zu darf es allein auf einer Folie stehen (`"logo":"T"`), der Name muss im Beitrag trotzdem vorkommen.
- EIN SCHILD: Hauptsatz, kurze Zusatzzeile, dünne Linie, Webadresse stehen immer zusammen in einem Block, möglichst mittig, nie eines oben und eines unten (Wunsch des Inhabers 29.12.2026). Höchstens 3 kurze Zeilen plus Webadresse.
- Schild über Fotos und Videos: Limette mit 65 % Deckkraft, schwarze Schrift voll deckend (Wunsch des Inhabers 30.12.2026, steht in werkzeug/paket.js). Kurzclips auf dunklem Grund: Schild deckend, sonst wird es trüb.
- Hochformat: Text nur zwischen 240 und 1500 Pixel von oben; Instagram-Profil zeigt 240 bis 1680. Webadresse vom ersten bis zum letzten Bild. Schild im Reel ab 1000 Pixel (`schild_oben` verschiebt es), Köpfe müssen darüber bleiben. Szenen so beschreiben, dass Gesichter in der oberen Bildhälfte und der Witz nicht genau hinter dem Schild liegt.
- Karussell: Rand mindestens 110 Pixel links und rechts, 80 oben und unten.
- Titelbild: immer bewusst setzen (`videoCoverMilliseconds` 500). Es zeigt das große Schild mit Thema, Zusatzzeile mit der wichtigsten Information und Webadresse. Die Zusatzzeile im `hook` als `<small>`.
- Vor dem Einplanen Anfang, Mitte, Ende im Zuschnitt 3:4 und in Handygröße ansehen. Bilder und Videos ohne Schrift immer aufheben (`quellen/`, `nuetzlich/roh/`).

## Inhalt
- Reel: so lang, wie die Geschichte braucht, meist 8 bis 10 Sekunden, nie über 10 (Wunsch des Inhabers 30.12.2026). `"dauer":10` in paket.json. Lehnt Google die Länge ab: 8 versuchen, sonst 7. Trockener Alltagshumor, keine Sprache nötig.
- Reel, Texte: `"texte":[[von,bis,Text,Schriftgröße],...]` in Sekunden statt `hook` und `schluss`. 2 bis 3 Texte, jeder mindestens 2,5 Sekunden lesbar.

### Zuerst das Drehbuch, dann das Video (Pflicht)
Vor jeder Videoerzeugung aufschreiben und prüfen:
1. Die Idee in einem Satz, den jeder sofort versteht, auch ohne Fitness-Wissen. Klappt das nicht: andere Idee.
2. Anfang (0 bis 3 s): Das Komische oder Überraschende ist im ersten Bild schon zu sehen, nicht erst später. Danach steigert es sich, am Ende kommt eine Pointe.
3. Text und Bild gehören zusammen. Der Text sagt etwas, das das Bild lustiger macht, statt es zu beschreiben.
4. Alle Texte hintereinander laut lesen: Ergeben sie allein eine kleine Geschichte? Klingt es so, wie man in Österreich wirklich spricht? Keine Werbesprache, keine halben Sätze, die man deuten muss, keine wörtlichen Übersetzungen.
5. Würde eine Trainerin das einer Kollegin schicken? Mindestens drei Ideen vergleichen und die beste nehmen.
6. Lustige Reels: Werbung nur im letzten Schild. Angebot und Preise gehören in die Texte unter dem Beitrag, in Karussells und Kurzclips.
Nach der Erzeugung: Ist die Geschichte ohne Erklärung verständlich? Wenn nicht, einmal neu, sonst Termin frei lassen.

### Drehbücher auf Vorrat
- A (Trainer): Training im Schneesturm im Park. Trainerin strahlt vor Begeisterung, die Gruppe macht zugeschneit Kniebeugen. Texte: „Training im Freien“, hat sie gesagt. / „Das wird lustig“, hat sie gesagt. / Nächstes Mal mit Dach.
- B (Trainer): Personal Training im winzigen Wohnzimmer. Kunde macht einen Ausfallschritt und steht mit einem Fuß im Hundekorb, der Hund schaut in die Kamera. Texte: Personal Training im Wohnzimmer. / „Und jetzt ein großer Schritt nach vorn.“ / Zeit für einen richtigen Raum.
- C (Studios): Studiobesitzer schleicht auf Zehenspitzen durch das leere Studio und deckt die Kettlebells mit einer Decke zu. Texte: Pssst. Um 14 Uhr schläft unser Studio. / (nur Webadresse) / Weck es auf. Vermiete die leeren Stunden.

- Zielgruppen abwechseln: Studios mit leeren Stunden und Trainer. Solange keine Räume online sind, mehr für Studios.
- Botschaft zum Start: „Wir haben gerade gestartet, in Wien und in ganz Österreich. Warte nicht.“ Nicht so tun, als gäbe es schon Räume zum Buchen.
- Für Trainer: Sie können selbstständig mit ihrer eigenen Gruppe trainieren, ohne eigenes Studio.
- Für Studios (Stand 28.12.2026, vor Verwendung auf der Webseite prüfen): Preis, Zeiten und Regeln bestimmen sie selbst, keine Provision auf Buchungen.
- STARTAKTION für Studios (vom Inhaber bestätigt 30.12.2026): Die ersten 20 Inserate sind 6 Monate gratis mit Code START6. Danach 9,99 € + USt. pro Monat. Kündigung laut Webseite (/legal/gebuehrenuebersicht, Stand 26.12.2026): in der Gratis-Zeit kostenlos, danach 30 Tage Frist zum Monatsende. Deshalb NICHT „jederzeit kündbar“ oder „keine Bindung“ schreiben, solange das dort so steht, sondern „In der Gratis-Zeit kostenlos kündbar, danach 30 Tage zum Monatsende“. Regeln:
  - Vor jeder Verwendung auf der Startseite nachsehen, ob die Aktion noch dort steht. Wenn nicht: weglassen und dem Inhaber melden.
  - Der Preis danach steht immer dabei (im Bild oder im Text), Code immer genau START6.
  - Nie behaupten, wie viele Plätze noch frei oder schon vergeben sind.
  - In jedem Text für Studios kurz erwähnen. Als Hauptthema im Bild etwa zweimal pro Woche, immer mit neuer Idee. Zuerst: Karussell am 1.1.2027.
- TEILEN UND EMPFEHLEN (vom Inhaber gewünscht 30.12.2026):
  - Läuft: „Schick das deinem Studio“. Etwa jeder dritte Beitrag, vor allem für Trainer: am Ende bitten, ihn an ein Studio mit leeren Stunden weiterzuleiten. Im Text ein fertiger Satz zum Kopieren mit START6 und dem Preis danach.
  - Läuft: Gründungsstudios. Aufruf: Die ersten 20 Studios bekommen einen eigenen Vorstellungsbeitrag. Vorstellen nur mit echten Fotos und Zustimmung, die der Inhaber bestätigt.
  - Läuft: Wunschraum. Trainer nach Bezirk, Sportart und Uhrzeit fragen. Nur echte Antworten verwenden, ohne Namen, keine Zahlen erfinden.
  - Läuft (vom Inhaber freigegeben 30.12.2026): Trainer bringt Studio. 3 Monate Pro-Mitgliedschaft gratis, sobald der erste Raum des Studios online ist; der Trainer meldet sich per Nachricht. Leistungen von Pro nicht beschreiben, solange der Inhaber sie nicht genannt hat. Nicht „Top-Trainer“ nennen.
  - Noch NICHT veröffentlichen: Studio wirbt Studio (Belohnung offen), erst wenn die ersten Studios online sind.
  - Kein „Teile und gewinne“, keine Belohnung fürs Teilen oder Markieren.
- Karussell: 5 bis 6 Folien, eine klare Idee, am Ende eine Frage.
- Mietpreise nur aus echten Inseraten, am selben Tag nachgesehen, mit Datum. Nichts erfinden: keine Kundenstimmen, Nutzerzahlen, Verdienst- oder Trainingserfolge, kein „nur noch X Plätze“.
- KI-Räume nie als echtes Inserat zeigen. KI immer kennzeichnen (Text, `isAiGenerated`, TikTok `isAigc`).
- Keine Kinder, echten Personen, fremden Marken oder Musiktitel.

## Nützliche Kurzclips (10:00)
- Zeigen, wie einfach die Plattform funktioniert. 7 Sekunden, ein Vorteil pro Clip: Frage, Lösung, Aufforderung.
- Bauen: `python3 werkzeug/clip.py <ordner>/clips.json <ordner mit bildschirmaufnahmen>` (Vorlage: nuetzlich/clips.json).
- Echte Bildschirmaufnahmen vom Inhaber, keine KI. Immer „Beispielansicht mit Musterdaten“. Keine Beispielpreise, keine graue Karte, keine fremden Marken (Kalender-Knöpfe) zeigen.
- Nur zeigen, was wirklich so funktioniert.
- Fertig und eingeplant: zeiten-freigeben 30.12., text-hilfe 31.12., buchungen 1.1., firmendaten 2.1., assistent 3.1., vertrag 4.1.

## Bisherige Ideen (nicht wiederholen)
- 29.12.: Reel Kurs mit Gymnastikbällen (Studios); Karussell 5 Zeichen, dass du einen Trainingsraum brauchst (Trainer)
- 30.12.: Reel Gruppentraining im Aufzug (Trainer); Karussell Was dein Studio macht, wenn keiner da ist, Protokoll 13 bis 16 Uhr (Studios)
- 31.12.: Reel Letzter Kurs 2026, einziger Teilnehmer ist ein Saugroboter (Studios); Karussell 5 Vorsätze für Trainer 2027 (Trainer)
- 1.1.2027: Reel Gruppe drückt sich am Fenster eines leeren Studios die Nase platt, „Schick das deinem Studio“ (Trainer); Karussell 6 Monate gratis inserieren mit START6 in 4 Schritten (Studios)
