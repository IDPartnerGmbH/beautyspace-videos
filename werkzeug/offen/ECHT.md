# Echte Aufnahmen (Dateien mit -echt-)

Eine Mieterin erzählt auf Russisch, mit deutschen Untertiteln. Der Inhaber hat am 28.12.2026 bestätigt: Sie mietet wirklich und ist mit der Werbung einverstanden.
Zwei pro Woche um 12 Uhr. Beim Einplanen NICHT als KI kennzeichnen (isAiGenerated false, isAigc false).
Nie Worte hinzufügen, die sie nicht gesagt hat, und Bild oder Stimme nicht mit KI verändern.
Neue Aufnahmen: werkzeug/untertitel.py. Übersetzung und Schnitt prüfen und dem Inhaber vor dem Einplanen zeigen.

Metricool-Tags: Jeder neue Beitrag bekommt beim Einplanen im Feld brandTags genau einen Tag: „Selbstständige“, „Angestellte“, „Lustig“ oder „Echte Mieterin“. Im Wochenbericht die vier Gruppen vergleichen. Keine weiteren Tags anlegen.

Titelbild: Beim Einplanen immer setzen: videoCoverMilliseconds = Videolänge minus 1000 (Schlussbild). Instagram schneidet im Profil oben und unten ab, sichtbar ist nur y 240 bis 1680. Text und beautyspace.at bleiben darum immer zusammen in einem Schild, das macht clip.py von selbst. Rohvideos liegen in roh/, Aufträge in werkzeug/fertig/: Schrift ändern kostet nichts.
