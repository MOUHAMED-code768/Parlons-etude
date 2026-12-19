const { chromium } = require('playwright'); const { spawn } = require('child_process');
const FPS = 30, slug = process.argv[2];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + process.cwd() + '/' + slug + '.html'); await p.evaluate(() => document.fonts.ready);
  const duree = await p.evaluate(() => window.DUREE);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-i', process.cwd() + '/' + slug + '.wav', '-af', 'loudnorm=I=-14:TP=-1.5',
    '-vf', 'scale=720:1280:flags=lanczos', '-c:v', 'libx264', '-preset', 'medium', '-crf', '26', '-r', '30', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    '-c:a', 'aac', '-b:a', '96k', '-ar', '44100', '-shortest', require('path').join(__dirname, '../../public/videos', slug + '.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round(duree * FPS);
  for (let i = 0; i < n; i++) {
    // rendre puis attendre deux images d'affichage : sinon de grands calques peuvent sortir à moitié dessinés
    await p.evaluate((t) => { window.rendre(t); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, i / FPS);
    const img = await p.screenshot({ type: 'jpeg', quality: 90, scale: 'css' });
    if (!ff.stdin.write(img)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close(); console.log(slug, 'vidéo ok');
})();
