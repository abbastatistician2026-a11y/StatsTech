// Renders an HTML animation to frames, then to an MP4 (1080x1920, 24 fps).
// Usage: node social/render_reel.js page.html out.mp4 seconds
const { chromium } = require('playwright'); const { execSync } = require('child_process'); const fs = require('fs'); const path = require('path');
const [,, page, out, secs='18'] = process.argv; const FPS = 24, N = Math.round(+secs * FPS);
const dir = fs.mkdtempSync(require("os").tmpdir()+"/frames-");
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(page), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  for (let i = 0; i < N; i++) {
    const t = i * 1000 / FPS;
    await p.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t; }), t);
    await p.screenshot({ path: `${dir}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 });
  }
  await b.close();
  execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${dir}/f%04d.jpg -f lavfi -t ${secs} -i anullsrc=r=44100:cl=stereo -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 96k -shortest -movflags +faststart ${out}`);
  fs.rmSync(dir, { recursive: true }); console.log('done', out);
})();
