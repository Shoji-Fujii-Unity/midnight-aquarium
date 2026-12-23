/* ============================================================
   整合性チェッカー  使い方:  node tools/validate.js
   ・全JSの構文チェック / ノード参照の存在 / 孤立ノード
   ・bg,bgm,cg,spriteキーが IMAGE_MAP に存在するか
   ・text の ja/en 双方の存在
   ・好感度DP: 各キャラの gate に対し
       最大経路 >= minGood、最小経路 < minNormal を保証
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const errors = [];
const warns = [];
const ok = [];

function load(file) {
  const p = path.join(ROOT, file);
  if (!fs.existsSync(p)) { errors.push('ファイル無し: ' + file); return null; }
  const code = fs.readFileSync(p, 'utf8');
  const sandbox = { window: {}, console };
  sandbox.window.window = sandbox.window;
  try {
    vm.createContext(sandbox);
    vm.runInContext(code, sandbox, { filename: file });
  } catch (e) {
    errors.push('実行エラー ' + file + ': ' + e.message);
    return null;
  }
  return sandbox.window;
}

/* 1) 構文チェック（node --check 相当） */
const jsFiles = ['data/images.js', 'js/i18n.js', 'data/story-common.js',
  'js/story/char_neru.js', 'js/story/char_utai.js', 'js/story/char_kanae.js', 'js/engine.js'];
const { execFileSync } = require('child_process');
for (const f of jsFiles) {
  const p = path.join(ROOT, f);
  if (!fs.existsSync(p)) { errors.push('ファイル無し: ' + f); continue; }
  try { execFileSync(process.execPath, ['--check', p], { stdio: 'pipe' }); ok.push('syntax ' + f); }
  catch (e) { errors.push('構文エラー ' + f + '\n' + String(e.stderr)); }
}

/* 2) データ読込（engine.js を除くデータのみ実行して統合） */
const merged = { STORY: { nodes: {}, characters: {} }, IMAGE_MAP: null, I18N: null };
for (const f of ['data/images.js', 'js/i18n.js', 'data/story-common.js', 'js/story/char_neru.js', 'js/story/char_utai.js', 'js/story/char_kanae.js']) {
  const w = load(f);
  if (!w) continue;
  if (w.IMAGE_MAP) merged.IMAGE_MAP = w.IMAGE_MAP;
  if (w.I18N) merged.I18N = w.I18N;
  if (w.STORY) {
    Object.assign(merged.STORY.nodes, w.STORY.nodes || {});
    Object.assign(merged.STORY.characters, w.STORY.characters || {});
    if (w.STORY.entry) merged.STORY.entry = w.STORY.entry;
  }
}
const S = merged.STORY, MAP = merged.IMAGE_MAP;
if (!MAP) errors.push('IMAGE_MAP が読み込めません');
if (!Object.keys(S.characters).length) errors.push('characters が空です');

const nodes = S.nodes;
const charIds = Object.keys(S.characters);
const bgKeys = MAP ? Object.keys(MAP.bg) : [];
const cgKeys = MAP ? Object.keys(MAP.cg) : [];
const sprKeys = MAP ? Object.keys(MAP.character) : [];
const BGM = ['title', 'day', 'night', 'tense', 'warm'];

/* 3) ノード内容チェック */
let refCount = 0;
const referenced = new Set();
function markRef(id, from) {
  if (!id) return;
  refCount++;
  referenced.add(id);
  if (!nodes[id]) errors.push('参照先ノード無し: "' + id + '"  (from ' + from + ')');
}
for (const [id, n] of Object.entries(nodes)) {
  if (!n.text || !n.text.ja || !n.text.en) {
    if (!n.gate) errors.push('text.ja/en 不足: ' + id);
  }
  if (n.bg && !bgKeys.includes(n.bg)) errors.push('未定義bg: ' + n.bg + ' @' + id);
  if (n.bgm && !BGM.includes(n.bgm)) errors.push('未定義bgm: ' + n.bgm + ' @' + id);
  if (n.cg && !cgKeys.includes(n.cg)) errors.push('未定義cg: ' + n.cg + ' @' + id);
  if (n.speaker && n.speaker.who && n.speaker.sprite) {
    const k = n.speaker.who + '_' + n.speaker.sprite;
    if (S.characters[n.speaker.who] && !sprKeys.includes(k)) errors.push('未定義sprite: ' + k + ' @' + id);
  }
  if (n.speaker && n.speaker.who === 'other' && !n.speaker.name) errors.push('other に name 無し: ' + id);
  if (n.scene && !['morning', 'after_school', 'evening', 'night'].includes(n.scene.time)) errors.push('scene.time 不正: ' + JSON.stringify(n.scene) + ' @' + id);
  if (n.end && !['good', 'normal', 'bad'].includes(n.end.type)) errors.push('end.type 不正 @' + id);
  if (!n.next && !n.choices && !n.gate && !n.end && !n.charSelect && !n.wait) errors.push('出口なしノード: ' + id);
  if (n.next) markRef(n.next, id);
  if (n.gate) { ['good', 'normal', 'bad'].forEach(k => markRef(n.gate[k], id + '(gate)')); if (n.next) errors.push('gateとnext併用 @' + id); }
  if (n.choices) for (const c of n.choices) {
    if (!c.text || !c.text.ja || !c.text.en) errors.push('choice text 不足 @' + id);
    if (!c.next) errors.push('choice に next 無し @' + id);
    if (c.text && c.text.ja && c.text.ja.length > 28) warns.push('選択肢長め(' + c.text.ja.length + '): ' + id);
    if (c.aff) for (const [k, v] of Object.entries(c.aff)) {
      if (Math.abs(v) > 12) errors.push('aff範囲超過(' + v + ') @' + id);
    }
    markRef(c.next, id);
  }
}

/* 4) character定義チェック */
for (const [cid, ch] of Object.entries(S.characters)) {
  if (!ch.entry || !nodes[ch.entry]) errors.push('character entry 不正: ' + cid);
  ['normal', 'smile', 'sad', 'shock', 'blush'].forEach(e => {
    if (!ch.sprites || !ch.sprites[e]) errors.push(cid + ' sprite定義無し: ' + e);
    else if (!sprKeys.includes(ch.sprites[e])) errors.push(cid + ' spriteマップ無し: ' + ch.sprites[e]);
  });
  if (!ch.color || !/^#[0-9a-f]{6}$/i.test(ch.color)) errors.push('color不正 ' + cid);
  referenced.add(ch.entry);
}

/* 5) 到達可能性（共通entry + 各キャラentry から） */
const seen = new Set();
(function walk(id) {
  while (id && !seen.has(id) && nodes[id]) {
    seen.add(id);
    const n = nodes[id];
    if (n.next) walk(n.next);
    if (n.gate) ['good', 'normal', 'bad'].forEach(k => walk(n.gate[k]));
    (n.choices || []).forEach(c => walk(c.next));
  }
})(S.entry || 'com_01');
charIds.forEach(c => (function walk(id) {
  while (id && !seen.has(id) && nodes[id]) {
    seen.add(id);
    const n = nodes[id];
    if (n.next) walk(n.next);
    if (n.gate) ['good', 'normal', 'bad'].forEach(k => walk(n.gate[k]));
    (n.choices || []).forEach(c => walk(c.next));
  }
})(S.characters[c].entry));
for (const id of Object.keys(nodes)) if (!seen.has(id)) errors.push('孤立ノード: ' + id);

/* 6) 好感度DP（キャラごとに entry→gate/end まで、affは0..100クランプ） */
function affRange(cid) {
  const memo = new Map();
  let max = -Infinity, min = Infinity, reachedEnd = false;
  function f(id, aff, depth) {
    if (!nodes[id] || depth > 400) return;
    if (nodes[id].end) { reachedEnd = true; if (aff > max) max = aff; if (aff < min) min = aff; return; }
    const key = id + '|' + aff;
    if (memo.has(key)) return;
    memo.set(key, 1);
    const n = nodes[id];
    let a = aff;
    if (n.effect) {
      if (n.effect.aff && n.effect.aff[cid]) a = Math.min(100, Math.max(0, a + n.effect.aff[cid]));
      if (n.effect.setAff && typeof n.effect.setAff[cid] === 'number') a = n.effect.setAff[cid];
    }
    if (n.gate) {
      const who = id.split('_')[0];
      const g = n.gate;
      let target;
      if (a >= (g.minGood || 34)) target = g.good;
      else if (a >= (g.minNormal || 18)) target = g.normal;
      else target = g.bad;
      f(target, a, depth + 1);
      return;
    }
    if (n.charSelect) return;
    if (n.choices) {
      for (const c of n.choices) {
        let okc = true;
        if (c.require && c.require.aff && c.require.aff[cid] !== undefined && a < c.require.aff[cid]) okc = false;
        if (okc) {
          let na = a;
          if (c.aff && c.aff[cid]) na = Math.min(100, Math.max(0, na + c.aff[cid]));
          f(c.next, na, depth + 1);
        }
      }
    } else if (n.next) f(n.next, a, depth + 1);
  }
  f(S.characters[cid].entry, 0, 0);
  return { max, min, reachedEnd };
}
for (const cid of charIds) {
  const r = affRange(cid);
  const gateMin = S.characters[cid].gate || {};
  if (!r.reachedEnd) { errors.push(cid + ': endノードまで到達不能'); continue; }
  ok.push(cid + ' aff max=' + r.max + ' min=' + r.min + ' (minGood=' + gateMin.minGood + ', minNormal=' + gateMin.minNormal + ')');
  if (r.max < (gateMin.minGood || 34)) errors.push(cid + ': 最大好感度 ' + r.max + ' < minGood ' + gateMin.minGood + ' → GOOD到達不能');
  if (r.min >= (gateMin.minNormal || 18)) errors.push(cid + ': 最小好感度 ' + r.min + ' >= minNormal ' + gateMin.minNormal + ' → BAD到達不能');
}

/* 7) i18n キー整合 */
if (merged.I18N) {
  const ja = Object.keys(merged.I18N.ja || {}), en = Object.keys(merged.I18N.en || {});
  ja.filter(k => !en.includes(k)).forEach(k => errors.push('i18n enキー欠落: ' + k));
  en.filter(k => !ja.includes(k)).forEach(k => errors.push('i18n jaキー欠落: ' + k));
}

/* 8) HTML必須要素チェック */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
['engine.js', 'story-common.js', 'char_neru.js', 'images.js', 'id="app"', 'viewport'].forEach(x => {
  if (!html.includes(x)) errors.push('index.html に ' + x + ' が無い');
});

/* 9) 実画像ファイルの存在チェック */
if (MAP) {
  let imgCount = 0;
  for (const cat of ['bg', 'character', 'cg', 'ui']) {
    for (const [k, rel] of Object.entries(MAP[cat] || {})) {
      const fp = path.join(ROOT, (MAP.base || '') + rel + (MAP.ext || '.png'));
      if (!fs.existsSync(fp)) errors.push('画像ファイル欠落 [' + cat + ':' + k + ']: ' + fp);
      else imgCount++;
    }
  }
  ok.push('assets verified: ' + imgCount + ' PNG files');
}

/* レポート */
console.log('--- OK ---');
ok.forEach(x => console.log(' ✓ ' + x));
console.log('ノード総数: ' + Object.keys(nodes).length + ' / 参照エッジ: ' + refCount);
if (warns.length) { console.log('--- WARN ---'); warns.slice(0, 30).forEach(w => console.log(' ! ' + w)); }
if (errors.length) {
  console.log('--- ERRORS(' + errors.length + ') ---');
  errors.slice(0, 60).forEach(e => console.log(' ✗ ' + e));
  process.exit(1);
} else {
  console.log('ALL VALIDATIONS PASSED');
}
