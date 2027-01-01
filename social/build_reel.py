"""Builds a voiced Tamil reel: AI voice (edge-tts), animation (HTML), music + sound effects, mixed to MP4.
Usage: python3 social/build_reel.py <template.html> <lines.txt> <voice e.g. ta-IN-PallaviNeural> <out.mp4>
Needs: edge-tts (pip), ffmpeg, node + playwright, numpy; network access to speech.platform.bing.com."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
tpl, lines_f, voice, out = sys.argv[1:5]
here = os.path.dirname(os.path.abspath(__file__))
work = tempfile.mkdtemp(prefix="reel-")
lines = [l.strip() for l in open(lines_f, encoding="utf-8") if l.strip()]
parts = [l.split("|") for l in lines]                                  # "spoken | subtitle | scene title" lines
subs = [p[1].strip() if len(p) > 1 else p[0] for p in parts]
titles = [p[2].strip() if len(p) > 2 else "" for p in parts]
spoken = [p[0].strip() for p in parts]
SR = 44100
def run(*a): subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
def load(path):
    wav = path + ".wav"; run("ffmpeg", "-y", "-i", path, "-ac", "1", "-ar", str(SR), wav)
    with wave.open(wav) as w: return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
clips = []
for i, l in enumerate(spoken):
    mp3 = f"{work}/v{i}.mp3"
    cmd = ["edge-tts", "--voice", voice, "--rate=" + os.environ.get("RATE", "+0%"), "--text", l, "--write-media", mp3]
    if os.environ.get("HTTPS_PROXY"): cmd[1:1] = ["--proxy", os.environ["HTTPS_PROXY"]]
    run(*cmd); a = load(mp3)
    nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0] - 800): nz[-1] + 2000] if len(nz) else a   # trim silence
    clips.append(a)
durs = [round(len(c) / SR, 3) for c in clips]
html = open(tpl, encoding="utf-8").read().replace("DURS", json.dumps(durs)).replace("LINES_JSON", json.dumps(subs, ensure_ascii=False)).replace("TITLES_JSON", json.dumps(titles, ensure_ascii=False)).replace("LANG_CODE", voice[:2])
icon = open(os.path.join(here, "../logo/statstech-solutions-icon.svg")).read().replace("<svg ", '<svg width="96" height="96" ')
page = f"{work}/page.html"; open(page, "w", encoding="utf-8").write(html.replace("ICON", icon, 1))
silent = f"{work}/silent.mp4"
res = subprocess.run(["node", os.path.join(here, "render_reel.js"), page, silent, "auto"], check=True, capture_output=True, text=True).stdout
T = json.loads(res.strip().splitlines()[-1])["secs"]
GAP = .3; starts = []; s = .4
for d in durs: starts.append(s); s += d + GAP
n = int(T * SR) + SR; t = np.arange(n) / SR
def add(arr, k, piece):
    if k >= n or k < 0: return
    e = min(n, k + len(piece)); arr[k:e] += piece[: e - k]
voice_tr = np.zeros(n, np.float32)

for st, c in zip(starts, clips): add(voice_tr, int(st * SR), c)
# background music: warm pad C-G-Am-F, soft kick and shaker, 100 bpm
beat = 60 / 100; bar = 4 * beat
chords = [[261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6]]
music = np.zeros(n, np.float32)
for bi in range(int(T / bar) + 2):
    ch = chords[bi % 4]; a0 = int(bi * bar * SR); seg = np.arange(int(bar * SR)) / SR
    env = np.minimum(1, seg / .4) * np.minimum(1, (bar - seg) / .6)
    tone = sum(np.sin(2 * np.pi * f * seg) + .3 * np.sin(2 * np.pi * f * 2 * seg) for f in ch) / 6
    bass = .5 * np.sin(2 * np.pi * ch[0] / 2 * seg)
    add(music, a0, ((tone + bass) * env * .5).astype(np.float32))
    for b in range(4):   # plucked arpeggio
        k = int((bi * bar + b * beat) * SR); seg2 = np.arange(int(beat * SR)) / SR
        add(music, k, np.sin(2 * np.pi * ch[b % 3] * 2 * seg2) * np.exp(-seg2 * 6) * .18)
        add(music, k, np.sin(2 * np.pi * (110 * np.exp(-seg2 * 20) + 45) * seg2) * np.exp(-seg2 * 14) * .35)
        k2 = int((bi * bar + b * beat + beat / 2) * SR); hh = np.random.default_rng(b + bi).standard_normal(2500) * np.exp(-np.arange(2500) / 400) * .04
        add(music, k2, hh)
# whoosh at each scene change
sfx = np.zeros(n, np.float32)
for st in starts:
    L = int(.5 * SR); x = np.random.default_rng(int(st * 10)).standard_normal(L)
    x = np.convolve(x, np.ones(30) / 30, "same") * np.sin(np.linspace(0, np.pi, L)) ** 2 * .25
    add(sfx, max(0, int((st - .25) * SR)), x)
# duck music under the voice
envv = np.convolve(np.abs(voice_tr), np.ones(4410) / 4410, "same"); duck = 1 - np.clip(envv * 12, 0, .6)
fade = np.minimum(1, t / 1.0) * np.minimum(1, np.maximum(0, (T + .2 - t) / 1.2))
mix = voice_tr * 1.0 + music * .22 * duck * fade + sfx
mix = mix / max(1e-6, np.max(np.abs(mix))) * .9
wav = f"{work}/mix.wav"
with wave.open(wav, "w") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix[: int(T * SR)] * 32767).astype(np.int16).tobytes())
run("ffmpeg", "-y", "-i", silent, "-i", wav, "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-ac", "2", "-shortest", "-movflags", "+faststart", out)
print(json.dumps({"out": out, "seconds": T, "durations": durs}))
