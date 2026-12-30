const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const dir = __dirname;
const tl = JSON.parse(fs.readFileSync(path.join(dir, process.env.TLFILE || 'timeline.json')));
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.error('PAGEERR', e.message));
  p.on('console', m => console.log('console:', m.text()));
  await p.goto('file://' + path.join(dir, tl.page || 'index.html'));
  if (tl.images) for (const [k, f] of Object.entries(tl.images)) if (!f.startsWith('data:')) tl.images[k] = 'data:image/png;base64,' + fs.readFileSync(path.join(dir, f)).toString('base64');
  await p.evaluate(t => window.init(t), tl);
  const mode = process.argv[2];
  if (mode === 'preview') {
    const times = process.argv.slice(3).map(Number);
    fs.mkdirSync(path.join(dir, 'prev'), { recursive: true });
    for (const t of times) {
      const d = await p.evaluate(t => { window.draw(t); return document.getElementById('cv').toDataURL('image/jpeg', .85); }, t);
      fs.writeFileSync(path.join(dir, 'prev', `f_${t.toFixed(2)}.jpg`), Buffer.from(d.split(',')[1], 'base64'));
    }
  } else {
    const out = process.argv[3] || path.join(dir, 'video_noaudio.mp4');
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(tl.fps), '-c:v', 'mjpeg', '-i', '-',
      ...(tl.ss ? ['-vf', 'scale=1080:1920:flags=lanczos,unsharp=5:5:0.45:5:5:0'] : []), ...(tl.tune ? ['-tune', tl.tune] : []), '-c:v', 'libx264', '-preset', tl.preset || 'medium', '-crf', String(tl.crf || 19), '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const A = tl.sync ? tl.sync.anchors : [[0, 0], [tl.duration, tl.duration]];
    const inv = T => { for (let i = 0; i < A.length - 1; i++) { const [o0, n0] = A[i], [o1, n1] = A[i + 1]; if (T <= n1) return n1 > n0 ? o0 + (o1 - o0) * (T - n0) / (n1 - n0) : o0; } return A[A.length - 1][0]; };
    const N = Math.round((tl.sync ? tl.sync.duration : tl.duration) * tl.fps);
    for (let f = 0; f < N; f++) {
      const T = f / tl.fps; const d = await p.evaluate(([t, T, q]) => { window.draw(t, T); return document.getElementById('cv').toDataURL('image/jpeg', q); }, [inv(T), T, tl.jpegq || .93]);
      const buf = Buffer.from(d.split(',')[1], 'base64');
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 300 === 0) console.log('frame', f, '/', N);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await b.close();
})();
