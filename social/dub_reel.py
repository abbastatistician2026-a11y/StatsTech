"""One video, many voices (like YouTube auto-dubbing).
Renders the story once with the master language's timing, then makes a voice track for every language,
fitted to the same scene timing, plus subtitle files (.srt).
Usage: python3 social/dub_reel.py <template.html> <outdir> <name> master_lang:voice:lines.txt [lang:voice:lines.txt ...]
Outputs in <outdir>: <name>.mp4 (video + all audio tracks), <name>_<lang>.mp4 (one language each),
<name>_<lang>.m4a (audio only, for YouTube Studio > Languages) and <name>_<lang>.srt."""
import json, os, subprocess, sys, tempfile, wave
import numpy as np
tpl, outdir, name, *specs = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__)); work = tempfile.mkdtemp(prefix="dub-")
SR, GAP, START, BASE = 44100, .35, .5, -4          # GAP and START match the template's own timing
ISO = {"ta": "tam", "en": "eng", "hi": "hin", "ml": "mal", "kn": "kan", "te": "tel"}
def run(*a): subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
def read(f): return [[x.strip() for x in l.split("|")] for l in open(f, encoding="utf-8") if l.strip()]
def tts(text, voice, rate, path):
    for attempt in range(3):
        cmd = ["edge-tts", "--voice", voice, f"--rate={rate:+d}%", "--text", text, "--write-media", path]
        if os.environ.get("HTTPS_PROXY"): cmd[1:1] = ["--proxy", os.environ["HTTPS_PROXY"]]
        try: run(*cmd); break
        except subprocess.CalledProcessError:
            if attempt == 2: raise
    run("ffmpeg", "-y", "-i", path, "-ac", "1", "-ar", str(SR), path + ".wav")
    with wave.open(path + ".wav") as w: a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    nz = np.where(np.abs(a) > 0.01)[0]
    return a[max(0, nz[0] - 800): nz[-1] + 2000] if len(nz) else a
def voiced(lang, voice, lines, slots=None):
    clips = []
    for i, p in enumerate(lines):
        a = tts(p[0], voice, BASE, f"{work}/{lang}{i}.mp3"); rate = BASE
        while slots and len(a) / SR > slots[i] and rate < 30:     # too long for the scene: say it a little faster
            rate = min(30, rate + max(3, int((len(a) / SR / slots[i] - 1) * 100) + 2))
            a = tts(p[0], voice, rate, f"{work}/{lang}{i}.mp3")
        clips.append((a, rate))
    return clips
def srt_time(x): h, r = divmod(x, 3600); m, s = divmod(r, 60); return f"{int(h):02}:{int(m):02}:{s:06.3f}".replace(".", ",")

# 1. master language sets the timing
ml, mv, mf = specs[0].split(":"); master = read(mf)
mclips = voiced(ml, mv, master); durs = [round(len(a) / SR, 3) for a, _ in mclips]
starts = []; s = START
for d in durs: starts.append(s); s += d + GAP
slots = [durs[i] + GAP * .8 for i in range(len(durs))]; slots[-1] = durs[-1] + 1.2   # last line may run into the ending

# 2. render the pictures once, with no text in any one language (subtitles come from the .srt files)
html = open(tpl, encoding="utf-8").read().replace("DURS", json.dumps(durs)).replace("LINES_JSON", json.dumps([""] * len(durs))) \
    .replace("TITLES_JSON", json.dumps([""] * len(durs))).replace("LANG_CODE", "en")
icon = open(os.path.join(here, "../logo/statstech-solutions-icon.svg")).read().replace("<svg ", '<svg width="96" height="96" ')
page = f"{work}/page.html"; open(page, "w", encoding="utf-8").write(html.replace("ICON", icon, 1))
silent = f"{work}/silent.mp4"
res = subprocess.run(["node", os.path.join(here, "render_reel.js"), page, silent, "auto"], check=True, capture_output=True, text=True).stdout
T = json.loads(res.strip().splitlines()[-1])["secs"]; n = int(T * SR); t = np.arange(n) / SR

# 3. one music + sound-effect bed for every language
def add(arr, k, piece):
    if 0 <= k < n: e = min(n, k + len(piece)); arr[k:e] += piece[: e - k]
beat = 60 / 100; bar = 4 * beat; chords = [[261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6]]
music = np.zeros(n, np.float32); sfx = np.zeros(n, np.float32)
for bi in range(int(T / bar) + 2):
    ch = chords[bi % 4]; seg = np.arange(int(bar * SR)) / SR; env = np.minimum(1, seg / .4) * np.minimum(1, (bar - seg) / .6)
    tone = sum(np.sin(2 * np.pi * f * seg) + .3 * np.sin(2 * np.pi * f * 2 * seg) for f in ch) / 6
    add(music, int(bi * bar * SR), ((tone + .5 * np.sin(2 * np.pi * ch[0] / 2 * seg)) * env * .5).astype(np.float32))
    for b in range(4):
        k = int((bi * bar + b * beat) * SR); seg2 = np.arange(int(beat * SR)) / SR
        add(music, k, np.sin(2 * np.pi * ch[b % 3] * 2 * seg2) * np.exp(-seg2 * 6) * .18)
        add(music, k, np.sin(2 * np.pi * (110 * np.exp(-seg2 * 20) + 45) * seg2) * np.exp(-seg2 * 14) * .35)
        add(music, int((bi * bar + b * beat + beat / 2) * SR), np.random.default_rng(b + bi).standard_normal(2500) * np.exp(-np.arange(2500) / 400) * .04)
for st in starts:
    L = int(.5 * SR); x = np.random.default_rng(int(st * 10)).standard_normal(L)
    add(sfx, max(0, int((st - .25) * SR)), np.convolve(x, np.ones(30) / 30, "same") * np.sin(np.linspace(0, np.pi, L)) ** 2 * .25)
fade = np.minimum(1, t / 1.0) * np.minimum(1, np.maximum(0, (T + .2 - t) / 1.2))

# 4. a voice track per language, placed on the master's scene starts
report = {}; tracks = []
for spec in specs:
    lang, voice, f = spec.split(":"); lines = read(f)
    assert len(lines) == len(durs), f"{f}: {len(lines)} lines, master has {len(durs)}"
    clips = mclips if lang == ml else voiced(lang, voice, lines, slots)
    v = np.zeros(n, np.float32)
    for st, (a, _) in zip(starts, clips): add(v, int(st * SR), a)
    duck = 1 - np.clip(np.convolve(np.abs(v), np.ones(4410) / 4410, "same") * 12, 0, .6)
    mix = v + music * .22 * duck * fade + sfx; mix = mix / max(1e-6, np.max(np.abs(mix))) * .9
    wav = f"{work}/{lang}.wav"
    with wave.open(wav, "w") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
    base = os.path.join(outdir, f"{name}_{lang}")
    run("ffmpeg", "-y", "-i", wav, "-c:a", "aac", "-b:a", "160k", "-ac", "2", base + ".m4a")
    run("ffmpeg", "-y", "-i", silent, "-i", base + ".m4a", "-c", "copy", "-shortest", "-movflags", "+faststart", base + ".mp4")
    with open(base + ".srt", "w", encoding="utf-8") as fh:
        for i, (st, (a, _)) in enumerate(zip(starts, clips)):
            fh.write(f"{i + 1}\n{srt_time(st)} --> {srt_time(st + len(a) / SR)}\n{lines[i][1] if len(lines[i]) > 1 else lines[i][0]}\n\n")
    tracks.append((lang, base + ".m4a"))
    report[lang] = {"voice": voice, "rates": [r for _, r in clips], "over_slot": [round(len(a) / SR - slots[i], 2) for i, (a, _) in enumerate(clips) if len(a) / SR > slots[i]]}

# 5. one file with every language as a selectable audio track
cmd = ["ffmpeg", "-y", "-i", silent] + sum([["-i", p] for _, p in tracks], []) + ["-map", "0:v"]
for i, (lang, _) in enumerate(tracks): cmd += ["-map", f"{i + 1}:a", f"-metadata:s:a:{i}", f"language={ISO.get(lang, lang)}"]
cmd += ["-disposition:a:0", "default", "-c", "copy", "-shortest", "-movflags", "+faststart", os.path.join(outdir, name + ".mp4")]
run(*cmd)
print(json.dumps({"seconds": T, "master": ml, "tracks": report}, ensure_ascii=False))
