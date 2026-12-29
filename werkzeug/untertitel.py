#!/usr/bin/env python3
"""Echte Sprechvideos mit deutschen Untertiteln: python3 werkzeug/untertitel.py job.json ZIELORDNER
job: {"name": "..", "stuecke": [{"datei": "/pfad/x.MOV", "von": 0.1, "bis": 7.9, "zoom": 1.0,
  "text": [[ab_sekunde_im_original, ["Zeile", "Zeile"]], ..], "fotos": [[von, bis, "fotos/x.jpg", mitte], ..]}],
  "ende": {"foto": "fotos/x.jpg", "mitte": 0.5, "zeilen": [..], "gold": ".."}}
Zeiten bei text und fotos beziehen sich auf das Original. Standortdaten des Handys werden entfernt."""
import json, os, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from clip import tafel, ROOT
RUNTER = 170   # Bild nach unten schieben, damit das Logo nicht im Gesicht liegt
ENDE = 2.6
job, ziel = json.load(open(sys.argv[1])), sys.argv[2]; t = tempfile.mkdtemp()
ff = lambda *a: subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, a)], check=True)
X = ["-c:v", "libx264", "-crf", "17", "-preset", "veryfast", "-r", "30", "-pix_fmt", "yuv420p", "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "2"]
def foto(n, dauer, mitte):
    return (f"[{n}]scale=1188:2112:force_original_aspect_ratio=increase:flags=lanczos,crop=1188:2112:(iw-1188)*{mitte}:0,"
            f"crop=1080:1920:'108*min(1,t/{dauer})':96,setsar=1")
teile = []
for i, s in enumerate(job["stuecke"]):
    d, z = s["bis"] - s["von"], s.get("zoom", 1.0); ein = ["-ss", s["von"], "-t", d, "-i", s["datei"]]; k = 1
    fc = (f"[0:v]fps=30,scale={int(540*z)*2}:-2:flags=lanczos,crop=1080:1920:(iw-1080)/2:0,setsar=1,split[a][b];"
          f"[b]crop=1080:24:0:0,scale=1080:{RUNTER+24},gblur=sigma=20[w];[a]pad=1080:{1920+RUNTER}:0:{RUNTER}[p];[p][w]overlay=0:0,crop=1080:1920:0:0[v0]"); l = "v0"
    for von, bis, f, m in s.get("fotos", []):
        ein += ["-loop", "1", "-framerate", "30", "-t", bis - von, "-i", f"{ROOT}/{f}"]
        fc += f";{foto(k, bis-von, m)},setpts=PTS+{von-s['von']}/TB[f{k}];[{l}][f{k}]overlay=eof_action=pass:enable='between(t,{von-s['von']},{bis-s['von']})'[v{k}]"; l = f"v{k}"; k += 1
    for j, (ab, zeilen) in enumerate(s["text"]):
        bis = s["text"][j+1][0] if j+1 < len(s["text"]) else s["bis"] + 1
        tafel(f"{t}/{i}-{j}.png", zeilen); ein += ["-i", f"{t}/{i}-{j}.png"]
        fc += f";[{l}][{k}]overlay=enable='gte(t,{max(0, ab-s['von'])})*lt(t,{bis-s['von']})'[v{k}]"; l = f"v{k}"; k += 1
    fc += f";[0:a]afade=t=in:d=0.03,afade=t=out:st={d-0.05}:d=0.05[x]"
    ff(*ein, "-filter_complex", fc, "-map", f"[{l}]", "-map", "[x]", "-t", d, *X, f"{t}/{i}.mov"); teile.append(f"{t}/{i}.mov")
e = job["ende"]; tafel(f"{t}/e.png", e["zeilen"], e.get("gold"), ende=True)
ff("-loop", "1", "-framerate", "30", "-t", ENDE, "-i", f"{ROOT}/{e['foto']}", "-i", f"{t}/e.png", "-f", "lavfi", "-t", ENDE, "-i", "anullsrc=r=48000:cl=stereo",
   "-filter_complex", foto(0, ENDE, e.get("mitte", .5)) + "[f];[f][1]overlay[v]", "-map", "[v]", "-map", "2:a", "-t", ENDE, *X, f"{t}/e.mov"); teile.append(f"{t}/e.mov")
open(f"{t}/l.txt", "w").write("".join(f"file '{x}'\n" for x in teile)); ff("-f", "concat", "-safe", "0", "-i", f"{t}/l.txt", "-c", "copy", f"{t}/ganz.mov")
klang = "highpass=f=85,volume=18dB,afftdn=nr=10:nf=-45,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120,"
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{t}/ganz.mov", "-vn", "-af", klang + "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}")+1])
aus = f"{ziel}/{job['name']}.mp4"
ff("-i", f"{t}/ganz.mov", "-map_metadata", "-1", "-c:v", "libx264", "-crf", "19", "-preset", "fast", "-pix_fmt", "yuv420p", "-af",
   klang + f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true",
   "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", aus)
print("fertig:", aus)
