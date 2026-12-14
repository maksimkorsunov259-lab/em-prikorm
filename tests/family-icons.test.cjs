const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {themes, svg, formats} = require('../tools/build_family_icons.cjs');

test('Family icons have one frame and a distinct central symbol per app', () => {
  const all = Object.values(themes);
  assert.equal(new Set(all.map(t => t.symbol())).size, all.length);
  for (const [, , bleed, maskable] of formats) {
    const frames = all.map(t => svg(t, bleed, maskable).split('</defs>')[1].split('<g id="symbol"')[0]);
    assert.equal(new Set(frames).size, 1);
    assert.equal(frames[0].includes('rx="0"'), bleed);
    assert.equal(frames[0].includes('scale(.84)'), maskable);
  }
});

test('Home screen and header icons ship in the offline cache', () => {
  const root = path.join(__dirname, '..');
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest')));
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const [file, size, , maskable] of formats) {
    const src = './assets/family-' + file + '.png';
    const png = fs.readFileSync(path.join(root, src));
    assert.equal(png.readUInt32BE(16), size);
    assert.equal(png.readUInt32BE(20), size);
    assert.ok(sw.includes(src));
    if (size === 180) assert.ok(html.includes('rel="apple-touch-icon" href="' + src + '"'));
    else assert.equal(manifest.icons.find(icon => icon.src === src)?.purpose, maskable ? 'maskable' : 'any');
  }
});
