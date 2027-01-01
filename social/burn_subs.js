// Adds each language's scene title and subtitle onto its dubbed video.
// Usage: node social/burn_subs.js <dub dir> <name> <lines dir> lang [lang ...]
// Reads <dub dir>/<name>_<lang>.mp4 + .srt and <lines dir>/<name>_<lang>.txt (spoken|subtitle|title); writes <dub dir>/<name>_<lang>_subs.mp4
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execFileSync } = require('child_process');
const [dir, name, linesDir, ...langs] = process.argv.slice(2);
const FONTS = "family=Noto+Sans+Tamil:wght@700;900&family=Noto+Sans+Devanagari:wght@700;900&family=Noto+Sans+Malayalam:wght@700;900&family=Noto+Sans+Kannada:wght@700;900&family=Noto+Sans+Telugu:wght@700;900&family=Plus+Jakarta+Sans:wght@700;800";
const css = `*{margin:0;box-sizing:border-box}html,body{background:transparent;width:1080px;height:1920px;overflow:hidden;color:#fff;font-family:'Plus Jakarta Sans','Noto Sans Tamil','Noto Sans Devanagari','Noto Sans Malayalam','Noto Sans Kannada','Noto Sans Telugu',sans-serif}
.title{position:absolute;left:60px;right:60px;top:1270px;text-align:center;font-size:66px;font-weight:900;line-height:1.3;text-shadow:0 4px 18px rgba(0,0,0,.35)}.title em{font-style:normal;color:#FBBF24}
.sub{position:absolute;left:50px;right:50px;bottom:120px;min-height:230px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:42px;font-weight:700;line-height:1.55;padding:26px 34px;border-radius:30px;background:rgba(0,0,0,.5)}`;
const secs = t => { const [h, m, s] = t.replace(',', '.').split(':'); return +h * 3600 + +m * 60 + +s; };
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const lang of langs) {
    const video = path.join(dir, `${name}_${lang}.mp4`), out = path.join(dir, `${name}_${lang}_subs.mp4`);
    const lines = fs.readFileSync(path.join(linesDir, `${name}_${lang}.txt`), 'utf8').split('\n').filter(l => l.trim()).map(l => l.split('|').map(x => x.trim()));
    const cues = fs.readFileSync(path.join(dir, `${name}_${lang}.srt`), 'utf8').trim().split(/\n\s*\n/).map(c => secs(c.split('\n')[1].split(' --> ')[0]));
    const total = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]).toString();
    const tmp = fs.mkdtempSync('/tmp/subs-'), inputs = [], filters = []; let last = '0:v';
    for (let i = 0; i < lines.length; i++) {
      // the title and subtitle are kept as written (the title may hold <em> for the gold word)
      await p.setContent(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?${FONTS}&display=block" rel="stylesheet"><style>${css}</style></head><body><div class="title">${lines[i][2] || ''}</div><div class="sub">${esc(lines[i][1] || lines[i][0])}</div></body></html>`, { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      const png = path.join(tmp, `s${i}.png`); await p.screenshot({ path: png, omitBackground: true }); inputs.push('-i', png);
      const a = Math.max(0, cues[i] - .2), e = i + 1 < cues.length ? cues[i + 1] - .25 : total;
      filters.push(`[${last}][${i + 1}:v]overlay=0:0:enable='between(t,${a.toFixed(2)},${e.toFixed(2)})'[v${i}]`); last = `v${i}`;
    }
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', video, ...inputs, '-filter_complex', filters.join(';'), '-map', `[${last}]`, '-map', '0:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', out]);
    console.log('done', out);
  }
  await b.close();
})();
