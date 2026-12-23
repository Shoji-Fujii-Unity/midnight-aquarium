/* スモークテスト: Node上でDOM/CSSをスタブし、エンジン起動~ノード進行までを流す
   使い方: node tools/smoke.js  （異常なしなら "SMOKE OK" と出て exit 0） */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.resolve(__dirname, '..');

function makeEl() {
  const cls = new Set();
  const e = {
    hidden: true, textContent: '', innerHTML: '', value: '', files: [],
    style: {}, dataset: {}, disabled: false, className: '',
    classList: {
      add: (...a) => a.forEach(c => cls.add(c)),
      remove: (...a) => a.forEach(c => cls.delete(c)),
      toggle: (c, on) => { if (on === undefined) { cls.has(c) ? cls.delete(c) : cls.add(c); } else { on ? cls.add(c) : cls.delete(c); } },
      contains: c => cls.has(c)
    },
    addEventListener() {}, removeEventListener() {}, appendChild() {}, remove() {},
    click() {}, focus() {}, setAttribute() {}, getAttribute() { return null; },
    closest() { return null; }, contains() { return false; }
  };
  e.querySelector = sel => (e._q[sel] || (e._q[sel] = makeEl()));
  e._q = {};
  return e;
}
const byId = {};
const document = {
  readyState: 'complete',
  documentElement: makeEl(), body: makeEl(),
  getElementById: id => (byId[id] || (byId[id] = makeEl())),
  querySelector: sel => (document._qs[sel] || (document._qs[sel] = makeEl())),
  _qs: {},
  querySelectorAll: () => [],
  createElement: () => makeEl(),
  addEventListener() {}, removeEventListener() {}
};
const store = {};
const storeObj = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};
class ImageStub {
  set src(v) { this._s = v; if (this.onerror) this.onerror(new Error('404')); }
  get src() { return this._s; }
}
const window = {
  document, navigator: { language: 'ja' }, localStorage: storeObj,
  addEventListener() {}, removeEventListener() {},
  setInterval: (f, ms) => setInterval(f, ms), clearInterval: id => clearInterval(id),
  setTimeout: (f, ms) => setTimeout(f, ms), clearTimeout: id => clearTimeout(id),
  confirm: () => true, alert: () => {},
  Image: ImageStub, AudioContext: undefined,
  URL: { createObjectURL: () => 'blob:x', revokeObjectURL() {} },
  Blob: function () {}, FileReader: function () {},
  gsap: null
};
const sandbox = { window, document, console, setInterval, clearInterval, setTimeout, clearTimeout,
  Image: ImageStub, Blob: window.Blob, FileReader: window.FileReader, URL: window.URL,
  navigator: window.navigator, localStorage: storeObj, confirm: () => true, addEventListener() {} };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);

const files = ['data/images.js', 'js/i18n.js', 'data/story-common.js',
  'js/story/char_neru.js', 'js/story/char_utai.js', 'js/story/char_kanae.js', 'js/engine.js'];
for (const f of files) {
  const code = fs.readFileSync(path.join(ROOT, f), 'utf8');
  try { vm.runInContext(code, sandbox, { filename: f }); }
  catch (e) { console.error('RUNTIME ERROR in ' + f + ': ' + e.stack); process.exit(1); }
}

const T = sandbox.window.TOTR;
if (!T) { console.error('TOTR が公開されていません'); process.exit(1); }
const ids = Object.keys(sandbox.window.STORY.nodes);
try {
  T.goto('com_01');
  let n = 0;
  for (const id of ids) { if (n++ > 25) break; T.goto(id); }
  const s = T.state;
  console.log('booted ok / visited sample of ' + Math.min(n, ids.length) + ' nodes / aff=' + JSON.stringify(s.aff));
} catch (e) {
  console.error('SMOKE FAIL: ' + e.stack);
  process.exit(1);
}
setTimeout(() => { console.log('SMOKE OK'); process.exit(0); }, 250);
