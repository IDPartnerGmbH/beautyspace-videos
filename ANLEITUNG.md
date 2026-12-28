# BeautySpaceBooking: tägliche Beiträge

Dieser Zweig (`beautyspacebooking`) gehört zum Marktplatz beautyspacebooking.com. Der Zweig `main` gehört zu Beauty Space Wien und wird hier nie angefasst. Diese Ablage ist öffentlich: keine Zahlen aus Statistik oder Werbung, keine Kontaktdaten.

## Paket bauen
1. `<tag>/paket.json` schreiben (Vorlage: letzter Tag). Felder: `video` (Szene, englisch), `bilder` (Name: Beschreibung), `hook_oben` (300 = oben, 1240 = unten, wenn oben ein Gesicht ist), `sprachen` de/en/es/pl mit `hook`, `schluss`, `folien`, `text_reel`, `text_karussell`.
2. `python3 werkzeug/paket.py <tag>`. Meldet das Werkzeug OVERLAP, Text kürzen.
3. `quellen/kontrolle-*.jpg` ansehen: Köpfe nicht angeschnitten, Hände natürlich, Witz ohne Ton verständlich, Text verdeckt kein Gesicht. Bei `cover`, `foto` und `ende` verschiebt `pos` den Bildausschnitt.
4. Auf diesen Zweig pushen und Links mit Commit-Nummer verwenden.

## Kanäle und Uhrzeiten (Europe/Vienna)
| Marke | Uhrzeit | Beitrag |
|---|---|---|
| BeautySpaceBooking 7718673 | 09:30 | Englisch, abwechselnd Karussell und Reel, vom Vortag oder vom selben Tag |
| | 12:30 | Karussell Deutsch |
| | 18:00 | Reel Deutsch, auch TikTok |
| BSB España 7845574 | 12:30 und 18:00 | Karussell und Reel, nur Spanisch |
| BSB Polen 7828897 | 12:30 und 18:00 | Karussell und Reel, nur Polnisch |

Coworking Wien (7717293) nie anfassen.

## Aussehen und Name
- Immer „BeautySpaceBooking“, nie nur „Beauty Space“. Web-Adresse im Video vom ersten Bild an.
- Rosa #e8476f, Verlauf Rosa, Pfirsich, Grün, Schrift Manrope. Macht das Werkzeug.

## Inhalt
- Reel: 7 Sekunden, eine komische Alltagsszene, trockener Blick in die Kamera, keine Sprache. Oberes Viertel frei, Köpfe in der Mitte.
- Zielgruppen abwechseln: Profis, die einen Platz suchen, und Salons mit leerem Stuhl oder Raum. Berufe abwechseln.
- Karussell: 5 bis 6 Folien, eine klare Idee, am Ende eine Frage.
- Preise nur aus echten Inseraten auf beautyspacebooking.com, am selben Tag nachgesehen, mit Stand-Datum. Nichts erfinden: keine Kundenstimmen, Nutzerzahlen, Verdienstversprechen oder „nur noch X Plätze“.
- KI-Räume nie als echtes Inserat zeigen. KI immer kennzeichnen (Text, `isAiGenerated`, TikTok `isAigc`).
- Keine Kinder, echten Personen, fremden Marken oder Musiktitel. Alle Personen angezogen.
- Texte natürlich in jeder Sprache formulieren, nicht wörtlich übersetzen.

## Bisherige Ideen (nicht wiederholen)
- 29.12.: Staubsauger im Wohnzimmer; Eigener Salon oder gemieteter Platz (Rechnung)
- 30.12.: Kaktus im Friseurstuhl; 5 Zeichen, dass dein Business aus dem Wohnzimmer rausmuss
- 31.12.: Bügelbrett statt Liege; 3 Vorsätze für 2027
