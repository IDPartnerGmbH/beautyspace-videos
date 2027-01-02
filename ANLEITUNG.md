# BeautySpaceBooking: tägliche Beiträge

Dieser Zweig (`beautyspacebooking`) gehört zum Marktplatz beautyspacebooking.com. Der Zweig `main` gehört zu Beauty Space Wien und wird hier nie angefasst. Diese Ablage ist öffentlich: keine Zahlen aus Statistik oder Werbung, keine Kontaktdaten.

## Paket bauen
1. `<tag>/paket.json` schreiben (Vorlage: letzter Tag). Felder: `video` (Szene, englisch), `bilder` (Name: Beschreibung), `sprachen` de/en/es/pl mit `hook`, `schluss`, `folien`, `text_reel`, `text_karussell`.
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
- Immer „BeautySpaceBooking“, nie nur „Beauty Space“. Webadresse im Video vom ersten bis zum letzten Bild.
- Rosa #e8476f, Verlauf Rosa, Pfirsich, Grün, Schrift Manrope. Macht das Werkzeug.

## Schrift und Titelbild (Regeln des Inhabers vom 29.12.2026)
Alles Wichtige muss lesbar sein, ohne dass jemand den Beitrag antippt.
- Ein Schild: Satz, dünne Linie, Webadresse. Nie Adresse oben und Text unten. Macht das Werkzeug (1210 bis 1500 Pixel von oben, damit im Profil 3:4 nichts abgeschnitten wird).
- Drei Schilder nacheinander (Aufhänger, Frage, Lösung). Je höchstens 2 kurze Zeilen, der erste Satz nennt das Thema. Meldet das Werkzeug ZU LANG, kürzen.
- Titelbild immer bewusst setzen: `videoCoverMilliseconds` 1000 bei lustigen Reels (erster Satz), bei Werbung und Kundenstimmen eine Stelle im letzten Teil mit dem Angebot.
- Szenen so beschreiben, dass Gesichter und das Lustige über 1200 Pixel liegen, also im oberen und mittleren Teil. Das Schild darf sie nicht verdecken.
- Kommt der Witz erst später, das Titelbild auf diese Stelle setzen (03.01.: 3600, mit Sprechblase). Im Schlussbild `raum` muss das Wichtige (Tisch, Liege) über dem Schild liegen. KI-Fotos auf dunkle Ränder prüfen und zuschneiden.
- Karussell: Webadresse steht auf der ersten Folie unter der Überschrift, Rand mindestens 80 Pixel.
- Vor dem Einplanen `kontrolle-reel-*.jpg` ansehen (zeigt genau den Profil-Ausschnitt in Handygröße).
- Beiträge zu einem echten Inserat: am Schluss mindestens 1,5 Sekunden echtes Foto mit was, wo, Preis, Webadresse. Erst wenn der Inhaber die Nutzung der Vermieterfotos bestätigt hat.
- Rohvideos ohne Schrift (`quellen/szene.mp4`) immer aufheben.

- Nichts Abgeschnittenes und keine leeren Flächen (Wunsch des Inhabers vom 30.12.): Handy-Ansichten und Fotos füllen immer das ganze Bild (1080x1920), Schild an der üblichen Stelle darüber. Keine halben Handys, halben Karten auf Karussell-Folien oder halben Buchstaben neben dem Schild. Neben dem Profil-Ausschnitt immer auch das ganze Bild ansehen.
- `node werkzeug/handy.js <tag> ""` nimmt die Startseite auf und blendet Zeilen aus, die das Schild nur halb verdecken würde. Dort steht „Registrieren und inserieren ist kostenlos“ (geprüft 31.12.), das darf man schreiben. In `ablauf` zeigt `"typ":"bild","bild":"raum"` ein Bild als Vollbild, `formate` legt dafür 9:16 fest.

## Inhalt
- Reel: insgesamt 10 Sekunden (Wunsch des Inhabers vom 30.12.: 4 bis 5 Sekunden Szene sind zu kurz, man versteht das Thema nicht). Aufbau: 0 bis 4 s Problem, 4 bis 6 s trockener Blick in die Kamera mit Frage an den Zuschauer, 6 bis 10 s Lösung klar gezeigt (Handy-Ansicht oder Angebot). Muss ohne Ton verständlich sein: was man nur hört, zusätzlich als Sprechblase zeigen. Die Pointe nie abschneiden. Vorlage: `ablauf`, `dauer`, `blase`, `musik_ab` in 2027-01-01/paket.json. Köpfe und Handlung in der oberen Hälfte bis Mitte, unten Platz für das Schild.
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
- 01.01.: Radiowerbung platzt in die Massage; Welche Musik passt zu deinem Salon (Ruhig, Modern, Barber). Englisch dafür am 02.01. (Reel) und 03.01. (Karussell) um 09:30 einplanen, Dateien liegen in 2027-01-01/en.
- 02.01.: „Der Raum ist komplett frei“ (Lawine aus dem Abstellraum, Christbaum, Flamingo); Vom Abstellraum zum Mietraum in 4 Schritten. Englisch dafür am 04.01. (Reel) und 05.01. (Karussell) um 09:30 einplanen, Dateien liegen in 2027-01-02/en.
- 03.01.: Mobile Nageldesignerin mit Riesengepäck im 4. Stock, „Das war doch morgen?“; 1 Stunde Nägel. Und der Rest? (mobil oder fester Platz). Englisch dafür am 06.01. (Reel, Titelbild 3600) und 07.01. (Karussell) um 09:30 einplanen, Dateien liegen in 2027-01-03/en.
- 04.01.: Haare schneiden in der Küche, Haar in der Suppe; Friseurstuhl mieten: 8 Fragen vorab. Englisch dafür am 08.01. (Reel, Titelbild 4200) und 09.01. (Karussell) um 09:30 einplanen, Dateien liegen in 2027-01-04/en.

## Vorgemerkt: Salon-Musik (Wunsch des Inhabers vom 29.12.2026, am 01.01.2027 umgesetzt, weitere Ideen unten)
Neue Funktion auf der Webseite, online unter beautyspacebooking.com/<sprache>/music und auf der Startseite.
- Was dort steht (geprüft 29.12.): Musik für deinen Salon, läuft stundenlang, ohne Werbung und ohne Unterbrechung. Drei Stimmungen: Ruhig (Massage und Kosmetik), Modern (Haare und Nägel), Barber (Barbershop). Bezeichnungen der anderen Sprachen von der jeweiligen Seite übernehmen.
- Nie behaupten: GEMA-frei, AKM-frei, lizenzfrei oder ohne Gebühren. Auf der Seite steht, dass man eine Meldepflicht selbst klären muss. „Kostenlos“ erst sagen, wenn der Inhaber es bestätigt. In den Text: „Musik mit KI erstellt.“
- Reel 1: Kundin liegt entspannt auf der Massageliege, aus dem Lautsprecher platzt plötzlich laute Radiowerbung, sie reißt die Augen auf, die Masseurin schaut trocken in die Kamera. Aufhänger „Entspannung. Und dann: Werbung.“, Schluss „Musik für deinen Salon. Ohne Werbung.“ Keine verständliche Sprache, keine echte Marke.
- Schluss des Reels und eine Karussell-Folie: echte Handy-Ansicht der Musik-Seite in der jeweiligen Sprache, frisch mit Playwright aufnehmen, ohne Konto. Das Bild aus dem Chat nicht verwenden, dort ist noch das alte Logo „beautyspace“. Vor dem Verwenden prüfen, dass das neue Logo „beautyspacebooking“ zu sehen ist (29.12.: ja, in allen vier Sprachen). Vor der Aufnahme beim Cookie-Hinweis „Nur notwendige“ wählen.
- Ohne Konto gibt es nur eine Hörprobe von 3 Minuten, durchgehend läuft die Musik mit Konto (geprüft 30.12.). Das immer dazusagen.
- Werkzeug: `node werkzeug/handy.js <tag> music` macht die Handy-Ansichten, `"schluss_handy": true` in paket.json zeigt sie am Schluss des Reels, Folientyp `handy` im Karussell. `quellen/musik.mp3` (Hörprobe der Seite, wird nicht hochgeladen) ersetzt ab 4,7 Sekunden den Szenenton.
- Titelbild: Aufhänger, weil lustig.
- Karussell: „Welche Musik passt zu deinem Salon?“ mit Ruhig, Modern, Barber, je eine Folie, am Ende Frage nach 1, 2 oder 3.
- Später, nicht alles in einer Woche: Barber-Reel (falsche Stimmung im Barbershop, zum Beispiel Wellnessklänge beim harten Bartschnitt), Reel „Immer dieselben fünf Lieder“.
