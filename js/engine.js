/* ============================================================
   『真夜中のアクアリウム』 / "Midnight Aquarium"
   Game Engine — Enhanced Visuals & Multi-Layered WebAudio Synthesizer
   ・セーブデータ: localStorage（+JSONエクスポート/インポート）
   ・サウンド: WebAudio 作曲BGM 5曲 + リバーブ/ディレイ + 環境音 + 効果音
   ・ビジュアル: シーン連動Canvas演出（光条・泡・発光胞子・波紋）+ 立ち絵演出
   ・言語: 日本語 / English（自動判定 + 設定で切替）
   ============================================================ */
(function (G, D) {
  'use strict';

  var STORY = G.STORY = G.STORY || {};
  STORY.nodes = STORY.nodes || {};
  STORY.characters = STORY.characters || {};
  var MAP = G.IMAGE_MAP || { base: '', ext: '.png', bg: {}, character: {}, cg: {}, ui: {}, fallback: {} };
  var reducedMotion = !!(G.matchMedia && G.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var gsap = reducedMotion ? null : (G.gsap || null);

  var LS = (function () {
    try { var k = '__t'; G.localStorage.setItem(k, k); G.localStorage.removeItem(k); return G.localStorage; }
    catch (e) { var mem = {}; return { getItem: function (k) { return mem[k] === undefined ? null : mem[k]; }, setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; } }; }
  })();

  var VER = 1;
  var K = { slot: 'maq_slot_', auto: 'maq_auto', cfg: 'maq_config', clear: 'maq_clear' };

  /* ---------------- 状態 ---------------- */
  var cfg = { lang: 'auto', bgm: true, amb: true, se: true, volume: 0.72, speed: 'normal' };
  var lang = 'ja';
  var cleared = {};
  var state = {
    nodeId: null, route: null, aff: {}, flags: {}, vars: {}, scene: null,
    bgKey: null, cgKey: null, lastCg: null,
    typing: false, typedFull: '', choicesShown: false, cardPending: null,
    auto: false, skip: false, history: [], sprites: {}
  };
  var typeTimer = null, autoTimer = null;

  /* ---------------- DOM ---------------- */
  function $(id) { return D.getElementById(id); }
  var el = {
    app: $('app'), stage: $('stage'), bgBack: $('bgLayerBack'), bg: $('bgLayer'), cg: $('cgLayer'), talk: $('talk'),
    fx: $('fxCanvas'), titleFx: $('titleCanvas'),
    slots: { left: D.querySelector('.pos-left'), center: D.querySelector('.pos-center'), right: D.querySelector('.pos-right') },
    rain: $('rain'), tap: $('tapZone'),
    sceneTag: $('sceneTag'), affWrap: $('affWrap'), affName: $('affName'), affFill: $('affFill'), affPop: $('affPop'),
    speaker: $('speakerName'), text: $('text'), nextDot: $('nextDot'),
    choices: $('choices'),
    btnMute: $('btnMute'), btnTitleMute: $('btnTitleMute'),
    btnAuto: $('btnAuto'), btnSkip: $('btnSkip'), btnLog: $('btnLog'), btnMenu: $('btnMenu'),
    card: $('chapterCard'), cardTitle: $('chapterTitle'),
    title: $('titleScreen'), titleBg: $('titleBg'), titleCameos: $('titleCameos'),
    btnStart: $('btnStart'), btnContinue: $('btnContinue'),
    btnTitleMenu: $('btnTitleMenu'), clearList: $('clearList'),
    charSel: $('charSelect'), charCards: $('charCards'), btnCharBack: $('btnCharBack'),
    end: $('endScreen'), endCg: $('endCgPreview'), endType: $('endType'), endTitle: $('endTitle'), endChar: $('endChar'),
    btnEndTitle: $('btnEndTitle'), btnEndLoad: $('btnEndLoad'),
    menu: $('menuScreen'), btnMenuClose: $('btnMenuClose'), btnToTitle: $('btnToTitle'),
    tabSave: $('tabSave'), tabLoad: $('tabLoad'), tabConfig: $('tabConfig'),
    log: $('logScreen'), btnLogClose: $('btnLogClose'), logBody: $('logBody'),
    toast: $('toast')
  };

  function t(k) { var d = G.I18N || {}; return (d[lang] && d[lang][k]) || (d.ja && d.ja[k]) || k; }
  function L(obj) { if (!obj) return ''; return obj[lang] || obj.ja || obj.en || ''; }
  function show(node, on) { if (node) node.hidden = !on; }
  function hide(node) { if (node) node.hidden = true; }
  function charOf(id) { if (!id) return null; var p = id.split('_')[0]; return STORY.characters[p] ? p : null; }

  /* ============================================================
     サウンドエンジン（WebAudio 作曲シンセ BGM + リバーブ + 環境音 + SE）
     ============================================================ */
  function midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  /* 5つの作曲済みマルチパート楽曲データ（32ステップ = 4小節×8分音符ループ） */
  var COMPOSITIONS = {
    /* 1. Title: "Midnight Aquarium" (F#m9 -> Dmaj9 -> Asus2 -> E6 | F#m9 -> Bm9 -> Dmaj7 -> C#7sus4) */
    title: {
      bpm: 72,
      chords: [
        [54, 61, 64, 68, 69], [50, 57, 61, 64, 66], [45, 52, 57, 59, 64], [52, 56, 59, 61, 64],
        [54, 61, 64, 68, 69], [47, 54, 57, 61, 62], [50, 57, 61, 66],     [49, 56, 59, 61, 65]
      ],
      melody: [
        73, null, 76, 78,  80, null, 76, null,   74, null, 73, 69,  71, null, null, 68,
        73, null, 76, 81,  80, null, 78, 76,     74, null, 73, 71,  73, null, 68, null
      ],
      arp: [0, 2, 4, 2, 1, 3, 4, 2],
      voice: 'celesta', padGain: 0.055, melGain: 0.072, arpGain: 0.036, bassGain: 0.075, groove: false
    },
    /* 2. Day: "Sunlit Glass & Sea Breeze" (Fmaj9 -> C/E -> Dm9 -> Bbmaj7 | Gm9 -> Am7 -> Bbmaj7 -> C9sus4) */
    day: {
      bpm: 96,
      chords: [
        [53, 57, 60, 64, 67], [52, 55, 60, 64, 67], [50, 57, 60, 64, 65], [46, 53, 57, 60, 62],
        [55, 58, 62, 65, 69], [57, 60, 64, 67],     [46, 53, 57, 62, 65], [48, 55, 58, 62, 65]
      ],
      melody: [
        72, null, 76, 77,  79, null, 76, 72,   74, null, 72, 69,  72, null, null, null,
        70, 72, 74, null,  76, null, 79, 77,   76, null, 74, 72,  74, null, 76, null
      ],
      arp: [0, 1, 2, 3, 2, 1, 3, 2],
      voice: 'epiano', padGain: 0.042, melGain: 0.075, arpGain: 0.04, bassGain: 0.072, groove: true
    },
    /* 3. Night: "Breathing Tank at 2 A.M." (Cm9 -> Abmaj9 -> Ebmaj7 -> Bb6 | Fm9 -> Cm7 -> Abmaj7 -> G7sus4) */
    night: {
      bpm: 64,
      chords: [
        [48, 55, 58, 62, 63], [44, 51, 55, 58, 60], [51, 55, 58, 62, 67], [46, 53, 55, 58, 62],
        [41, 48, 51, 55, 56], [48, 55, 58, 63],     [44, 51, 55, 60, 63], [43, 50, 53, 55, 60]
      ],
      melody: [
        74, null, 75, null,  72, null, 67, null,   70, null, 72, 74,  70, null, null, null,
        68, null, 72, null,  75, null, 74, 72,     70, null, 67, null, 67, null, 62, null
      ],
      arp: [0, 2, 3, 1, 0, 3, 2, 1],
      voice: 'epiano', padGain: 0.06, melGain: 0.068, arpGain: 0.032, bassGain: 0.078, groove: false
    },
    /* 4. Tense: "Before the Breakers Fall" (Dm(add9) -> Bbmaj7#11 -> Gm9 -> Asus4/A7b9) */
    tense: {
      bpm: 108,
      chords: [
        [50, 57, 62, 64, 65], [46, 53, 57, 60, 64], [43, 50, 55, 57, 58], [45, 52, 57, 61, 64],
        [50, 57, 62, 64, 65], [48, 55, 58, 62, 64], [46, 53, 57, 62, 64], [45, 52, 55, 58, 61]
      ],
      melody: [
        null, 74, 76, null,  77, null, 76, 74,   72, null, 69, null,  null, 70, 69, null,
        74, null, 77, 76,    81, null, 79, 76,   77, null, 74, 72,    73, null, null, null
      ],
      arp: [0, 1, 2, 0, 3, 1, 2, 1],
      voice: 'pluck', padGain: 0.048, melGain: 0.062, arpGain: 0.052, bassGain: 0.085, groove: true
    },
    /* 5. Warm: "Lanterns in the Deep" (Dbmaj9 -> Ab/C -> Bbm9 -> Gbmaj9 | Ebm9 -> Db/F -> Gbmaj7 -> Ab9sus4) */
    warm: {
      bpm: 74,
      chords: [
        [49, 56, 60, 63, 65], [48, 56, 60, 63, 68], [46, 53, 56, 60, 61], [42, 49, 53, 56, 58],
        [51, 54, 58, 61, 65], [53, 56, 61, 65, 68], [42, 49, 54, 58, 61], [44, 51, 54, 58, 61]
      ],
      melody: [
        73, null, 75, 77,  80, null, 77, 75,   73, null, 70, 73,  68, null, null, 65,
        66, 68, 70, null,  73, null, 77, 80,   78, null, 77, 75,  75, null, null, null
      ],
      arp: [0, 2, 4, 3, 1, 2, 4, 2],
      voice: 'celesta', padGain: 0.062, melGain: 0.078, arpGain: 0.038, bassGain: 0.072, groove: false
    }
  };

  var Sound = {
    ctx: null, master: null, comp: null, reverb: null, delay: null,
    bgmG: null, seG: null, ambG: null,
    noiseBuf: null, ambNodes: null, ambMode: null, bubbleTimer: 0,
    track: null, want: null, timer: null, step: 0, nextT: 0,

    ensure: function () {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') { try { this.ctx.resume(); } catch (e) {} }
        return true;
      }
      var AC = G.AudioContext || G.webkitAudioContext;
      if (!AC) return false;
      try { this.ctx = new AC(); } catch (e) { return false; }
      var c = this.ctx;

      /* コンプレッサー + マスター */
      this.comp = c.createDynamicsCompressor();
      this.comp.threshold.value = -14;
      this.comp.knee.value = 18;
      this.comp.ratio.value = 3.5;
      this.comp.connect(c.destination);

      this.master = c.createGain();
      this.master.gain.value = cfg.volume;
      this.master.connect(this.comp);

      /* 空間系エフェクト：水中ホール・コンボリューションリバーブ + ステレオディレイ */
      this.reverb = this.buildReverb(2.3, 2.6);
      var revGain = c.createGain();
      revGain.gain.value = 0.36;
      this.reverb.connect(revGain);
      revGain.connect(this.master);

      this.delay = c.createDelay(1.0);
      this.delay.delayTime.value = 0.34;
      var dlyFb = c.createGain(); dlyFb.gain.value = 0.24;
      var dlyLp = c.createBiquadFilter(); dlyLp.type = 'lowpass'; dlyLp.frequency.value = 2100;
      var dlyOut = c.createGain(); dlyOut.gain.value = 0.18;
      this.delay.connect(dlyLp); dlyLp.connect(dlyFb); dlyFb.connect(this.delay);
      dlyLp.connect(dlyOut); dlyOut.connect(this.master);

      /* バス構築 */
      this.bgmG = c.createGain();
      this.bgmG.gain.value = 0.0001;
      this.bgmG.connect(this.master);
      this.bgmG.connect(this.reverb);
      this.bgmG.connect(this.delay);

      this.ambG = c.createGain();
      this.ambG.gain.value = cfg.amb ? 0.85 : 0.0001;
      this.ambG.connect(this.master);

      this.seG = c.createGain();
      this.seG.gain.value = 0.92;
      this.seG.connect(this.master);
      var seRev = c.createGain(); seRev.gain.value = 0.28;
      this.seG.connect(seRev); seRev.connect(this.reverb);

      this.noiseBuf = this.buildNoise(4.0);
      var s = this;
      this.timer = G.setInterval(function () { s.tick(); }, 75);
      if (this.ambMode) this.startAmbience(this.ambMode);
      return true;
    },

    buildReverb: function (seconds, decay) {
      var c = this.ctx;
      var rate = c.sampleRate;
      var len = Math.floor(rate * seconds);
      var buf = c.createBuffer(2, len, rate);
      for (var ch = 0; ch < 2; ch++) {
        var d = buf.getChannelData(ch);
        var lp = 0;
        for (var i = 0; i < len; i++) {
          var t = i / len;
          var env = Math.pow(1 - t, decay) * (i < 400 ? i / 400 : 1);
          var white = Math.random() * 2 - 1;
          lp = lp * 0.72 + white * 0.28;
          d[i] = lp * env * 0.65;
        }
      }
      var conv = c.createConvolver();
      conv.buffer = buf;
      return conv;
    },

    buildNoise: function (seconds) {
      var c = this.ctx;
      var len = Math.floor(c.sampleRate * seconds);
      var buf = c.createBuffer(1, len, c.sampleRate);
      var d = buf.getChannelData(0);
      var b0 = 0, b1 = 0, b2 = 0;
      for (var i = 0; i < len; i++) {
        var w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        var fade = 1;
        if (i < 2400) fade = i / 2400;
        else if (i > len - 2400) fade = (len - i) / 2400;
        d[i] = (b0 + b1 + b2 + w * 0.08) * 0.35 * fade;
      }
      return buf;
    },

    /* ---- 楽器ボイス群 ---- */
    playEpiano: function (freq, when, dur, gain, dest) {
      var c = this.ctx; if (!c) return;
      var out = c.createGain();
      var flt = c.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(Math.min(4200, freq * 5.5), when);
      flt.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.6), when + dur);

      var o1 = c.createOscillator(); o1.type = 'sine'; o1.frequency.value = freq;
      var o2 = c.createOscillator(); o2.type = 'triangle'; o2.frequency.value = freq * 2;
      var g2 = c.createGain(); g2.gain.setValueAtTime(0.16, when); g2.gain.exponentialRampToValueAtTime(0.01, when + Math.min(0.28, dur));

      o1.connect(flt); o2.connect(g2); g2.connect(flt);
      flt.connect(out); out.connect(dest || this.bgmG);

      out.gain.setValueAtTime(0.0001, when);
      out.gain.linearRampToValueAtTime(gain, when + 0.018);
      out.gain.exponentialRampToValueAtTime(gain * 0.42, when + dur * 0.35);
      out.gain.exponentialRampToValueAtTime(0.0001, when + dur);

      o1.start(when); o2.start(when);
      o1.stop(when + dur + 0.04); o2.stop(when + dur + 0.04);
    },

    playCelesta: function (freq, when, dur, gain, dest) {
      var c = this.ctx; if (!c) return;
      var out = c.createGain();
      var o1 = c.createOscillator(); o1.type = 'sine'; o1.frequency.value = freq;
      var o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 3.0;
      var g2 = c.createGain();
      g2.gain.setValueAtTime(0.22, when);
      g2.gain.exponentialRampToValueAtTime(0.001, when + 0.14);

      o1.connect(out); o2.connect(g2); g2.connect(out);
      out.connect(dest || this.bgmG);

      out.gain.setValueAtTime(0.0001, when);
      out.gain.linearRampToValueAtTime(gain, when + 0.01);
      out.gain.exponentialRampToValueAtTime(0.0001, when + dur);

      o1.start(when); o2.start(when);
      o1.stop(when + dur + 0.04); o2.stop(when + dur + 0.04);
    },

    playPluck: function (freq, when, dur, gain, dest) {
      var c = this.ctx; if (!c) return;
      var out = c.createGain();
      var flt = c.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(freq * 4.2, when);
      flt.frequency.exponentialRampToValueAtTime(freq * 1.15, when + Math.min(0.24, dur));

      var o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = freq;
      var o2 = c.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = freq * 1.002;
      var g2 = c.createGain(); g2.gain.value = 0.18;
      o.connect(flt); o2.connect(g2); g2.connect(flt);
      flt.connect(out); out.connect(dest || this.bgmG);

      out.gain.setValueAtTime(0.0001, when);
      out.gain.linearRampToValueAtTime(gain, when + 0.008);
      out.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      o.start(when); o2.start(when);
      o.stop(when + dur + 0.03); o2.stop(when + dur + 0.03);
    },

    playPadChord: function (midis, when, dur, gain) {
      var c = this.ctx; if (!c) return;
      var out = c.createGain();
      var flt = c.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(520, when);
      flt.frequency.linearRampToValueAtTime(1180, when + dur * 0.45);
      flt.frequency.linearRampToValueAtTime(620, when + dur);
      flt.connect(out);
      out.connect(this.bgmG);

      var perNote = gain / Math.max(2, midis.length);
      out.gain.setValueAtTime(0.0001, when);
      out.gain.linearRampToValueAtTime(perNote, when + Math.min(0.55, dur * 0.28));
      out.gain.setValueAtTime(perNote * 0.9, when + dur * 0.72);
      out.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.25);

      for (var i = 1; i < midis.length; i++) {
        var f = midiToFreq(midis[i]);
        var o1 = c.createOscillator(); o1.type = 'sine'; o1.frequency.value = f; o1.detune.value = -4;
        var o2 = c.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f; o2.detune.value = 4;
        var g2 = c.createGain(); g2.gain.value = 0.45;
        o1.connect(flt); o2.connect(g2); g2.connect(flt);
        o1.start(when); o2.start(when);
        o1.stop(when + dur + 0.3); o2.stop(when + dur + 0.3);
      }
    },

    playBass: function (midi, when, dur, gain) {
      var c = this.ctx; if (!c) return;
      var f = midiToFreq(midi - 12);
      var out = c.createGain();
      var flt = c.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = 280;
      var o1 = c.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
      var o2 = c.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 2;
      var g2 = c.createGain(); g2.gain.value = 0.22;
      o1.connect(flt); o2.connect(g2); g2.connect(flt);
      flt.connect(out); out.connect(this.bgmG);

      out.gain.setValueAtTime(0.0001, when);
      out.gain.linearRampToValueAtTime(gain, when + 0.03);
      out.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      o1.start(when); o2.start(when);
      o1.stop(when + dur + 0.05); o2.stop(when + dur + 0.05);
    },

    playBrush: function (when, gain) {
      var c = this.ctx; if (!c || !this.noiseBuf) return;
      var src = c.createBufferSource(); src.buffer = this.noiseBuf;
      var hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3600;
      var g = c.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(gain, when + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 0.055);
      src.connect(hp); hp.connect(g); g.connect(this.bgmG);
      src.start(when, Math.random() * 2.0, 0.07);
    },

    tick: function () {
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      /* 水中シーンの環境泡音を時々鳴らす */
      if (cfg.amb && (this.ambMode === 'tank') && now > this.bubbleTimer) {
        this.bubbleTimer = now + 3.2 + Math.random() * 4.5;
        this.playBubbleCluster(now + 0.1);
      }
      if (!this.track || !cfg.bgm) return;
      var comp = COMPOSITIONS[this.track];
      if (!comp) return;
      var stepDur = (60 / comp.bpm) / 2; /* 8分音符 */
      if (this.nextT < now) this.nextT = now + 0.05;
      while (this.nextT < now + 0.32) {
        this.scheduleStep(comp, this.step, this.nextT, stepDur);
        this.nextT += stepDur;
        this.step = (this.step + 1) % 32;
      }
    },

    scheduleStep: function (comp, step, when, stepDur) {
      var barIdx = Math.floor(step / 4) % comp.chords.length;
      var inBar = step % 4;
      var chord = comp.chords[barIdx];

      /* 小節頭：パッド和音 + ベース */
      if (inBar === 0) {
        this.playPadChord(chord, when, stepDur * 4.1, comp.padGain);
        this.playBass(chord[0], when, stepDur * 3.8, comp.bassGain);
      } else if (inBar === 2 && comp.groove) {
        this.playBass(chord[0] + 7, when, stepDur * 1.8, comp.bassGain * 0.58);
      }

      /* アルペジオ伴奏 */
      var arpIdx = comp.arp[step % comp.arp.length] % chord.length;
      var arpMidi = chord[arpIdx] + 12;
      if (comp.voice === 'pluck') {
        this.playPluck(midiToFreq(arpMidi), when, stepDur * 1.35, comp.arpGain);
      } else {
        this.playEpiano(midiToFreq(arpMidi), when, stepDur * 1.9, comp.arpGain);
      }

      /* 主旋律 */
      var mel = comp.melody[step % comp.melody.length];
      if (mel !== null && mel !== undefined) {
        var mf = midiToFreq(mel);
        if (comp.voice === 'celesta') {
          this.playCelesta(mf, when, stepDur * 2.8, comp.melGain);
        } else if (comp.voice === 'pluck') {
          this.playEpiano(mf, when, stepDur * 2.1, comp.melGain);
        } else {
          this.playEpiano(mf, when, stepDur * 2.6, comp.melGain);
          this.playCelesta(mf * 2, when, stepDur * 1.6, comp.melGain * 0.24);
        }
      }

      /* 優しいリズムパルス */
      if (comp.groove && (inBar === 1 || inBar === 3)) {
        this.playBrush(when, 0.018);
      }
    },

    /* ---- 環境音レイヤー（水中ポンプ・波音・雨音） ---- */
    setAmbienceForBg: function (bgKey) {
      var mode = 'tank';
      if (!bgKey || bgKey === 'title_night' || bgKey === 'shore_night' || bgKey === 'shore_day') mode = 'shore';
      else if (bgKey.indexOf('rain') >= 0) mode = 'rain';
      else if (bgKey === 'office' || bgKey === 'street_night' || bgKey === 'festival_night') mode = 'nightair';
      this.ambMode = mode;
      if (this.ctx) this.startAmbience(mode);
    },

    startAmbience: function (mode) {
      var c = this.ctx; if (!c || !this.noiseBuf) return;
      var now = c.currentTime;
      if (this.ambNodes) {
        var old = this.ambNodes;
        try {
          old.gain.gain.cancelScheduledValues(now);
          old.gain.gain.setValueAtTime(old.gain.gain.value, now);
          old.gain.gain.linearRampToValueAtTime(0.0001, now + 0.8);
          G.setTimeout(function () {
            try { old.src.stop(); if (old.lfo) old.lfo.stop(); } catch (e) {}
          }, 900);
        } catch (e) {}
        this.ambNodes = null;
      }
      if (!cfg.amb) return;

      var src = c.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;

      var flt = c.createBiquadFilter();
      var g = c.createGain();
      g.gain.setValueAtTime(0.0001, now);
      var lfo = null;

      if (mode === 'tank') {
        flt.type = 'lowpass';
        flt.frequency.value = 240;
        flt.Q.value = 2.2;
        lfo = c.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.07;
        var tankLfoG = c.createGain();
        tankLfoG.gain.value = 34;
        lfo.connect(tankLfoG);
        tankLfoG.connect(flt.frequency);
        lfo.start(now);
        g.gain.linearRampToValueAtTime(0.11, now + 1.1);
        this.bubbleTimer = now + 1.5;
      } else if (mode === 'shore') {
        flt.type = 'bandpass';
        flt.frequency.value = 460;
        flt.Q.value = 0.7;
        lfo = c.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.14; /* 7秒周期の穏やかな寄せる波 */
        var lfoG = c.createGain();
        lfoG.gain.value = 260;
        lfo.connect(lfoG);
        lfoG.connect(flt.frequency);
        lfo.start(now);
        g.gain.linearRampToValueAtTime(0.085, now + 1.2);
      } else if (mode === 'rain') {
        flt.type = 'bandpass';
        flt.frequency.value = 1350;
        flt.Q.value = 0.55;
        g.gain.linearRampToValueAtTime(0.11, now + 0.9);
      } else {
        flt.type = 'lowpass';
        flt.frequency.value = 320;
        g.gain.linearRampToValueAtTime(0.045, now + 1.0);
      }

      src.connect(flt);
      flt.connect(g);
      g.connect(this.ambG);
      src.start(now);
      this.ambNodes = { src: src, gain: g, lfo: lfo };
    },

    playBubbleCluster: function (when) {
      var c = this.ctx; if (!c || !cfg.amb) return;
      var count = 2 + ((Math.random() * 3) | 0);
      for (var i = 0; i < count; i++) {
        var t0 = when + i * (0.06 + Math.random() * 0.08);
        var f0 = 360 + Math.random() * 420;
        var o = c.createOscillator();
        var g = c.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f0, t0);
        o.frequency.exponentialRampToValueAtTime(f0 * 1.85, t0 + 0.065);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.022, t0 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.075);
        o.connect(g); g.connect(this.ambG);
        o.start(t0); o.stop(t0 + 0.09);
      }
    },

    bgm: function (name) {
      this.want = name;
      if (!this.ensure()) return;
      var s = this;
      if (this.track === name && cfg.bgm) return;
      var now = this.ctx.currentTime;
      if (!cfg.bgm || !name) {
        this.track = null;
        try {
          this.bgmG.gain.cancelScheduledValues(now);
          this.bgmG.gain.setValueAtTime(this.bgmG.gain.value, now);
          this.bgmG.gain.linearRampToValueAtTime(0.0001, now + 0.45);
        } catch (e) {}
        return;
      }
      this.bgmG.gain.cancelScheduledValues(now);
      this.bgmG.gain.setValueAtTime(this.bgmG.gain.value, now);
      this.bgmG.gain.linearRampToValueAtTime(0.0001, now + 0.42);
      G.setTimeout(function () {
        s.track = name;
        s.step = 0;
        s.nextT = 0;
        s.applyVolume();
      }, 450);
    },

    applyVolume: function () {
      if (!this.ctx) return;
      var now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(this.master.gain.value, now);
      this.master.gain.linearRampToValueAtTime(cfg.volume, now + 0.15);

      var bg = (cfg.bgm && this.track) ? 0.92 : 0.0001;
      this.bgmG.gain.cancelScheduledValues(now);
      this.bgmG.gain.setValueAtTime(Math.max(0.0001, this.bgmG.gain.value), now);
      this.bgmG.gain.linearRampToValueAtTime(bg, now + 0.5);

      var ag = cfg.amb ? 0.85 : 0.0001;
      this.ambG.gain.cancelScheduledValues(now);
      this.ambG.gain.setValueAtTime(Math.max(0.0001, this.ambG.gain.value), now);
      this.ambG.gain.linearRampToValueAtTime(ag, now + 0.35);
    },

    setBgmOn: function (on) {
      cfg.bgm = on;
      syncMuteBtns();
      if (!this.ctx) { if (on) { this.ensure(); this.bgm(this.want || 'title'); } return; }
      if (on) this.bgm(this.want || 'title');
      else this.bgm(null), (this.want = this.want || 'title');
    },

    setAmbOn: function (on) {
      cfg.amb = on;
      if (!this.ctx) { if (on) this.ensure(); return; }
      this.applyVolume();
      if (on && this.ambMode) this.startAmbience(this.ambMode);
    },

    /* ---- 音楽的なUI・演出効果音 ---- */
    se: function (name) {
      if (!cfg.se) return;
      if (!this.ensure()) return;
      var c = this.ctx, now = c.currentTime;

      if (name === 'click') {
        /* 澄んだ水滴ガラスタップ */
        var o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(860, now);
        o.frequency.exponentialRampToValueAtTime(520, now + 0.045);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.08, now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        o.connect(g); g.connect(this.seG);
        o.start(now); o.stop(now + 0.07);
      } else if (name === 'page') {
        /* 耳疲れしない極小の柔らかい水音ティック */
        var pf = 520 + ((Math.random() * 90) | 0);
        var op = c.createOscillator(), gp = c.createGain();
        op.type = 'sine';
        op.frequency.setValueAtTime(pf, now);
        op.frequency.exponentialRampToValueAtTime(pf * 0.78, now + 0.028);
        gp.gain.setValueAtTime(0.0001, now);
        gp.gain.linearRampToValueAtTime(0.024, now + 0.004);
        gp.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
        op.connect(gp); gp.connect(this.seG);
        op.start(now); op.stop(now + 0.04);
      } else if (name === 'hover') {
        this.playCelesta(1318.5, now, 0.14, 0.028, this.seG);
      } else if (name === 'select') {
        /* 透明感のある完全5度ベル */
        this.playCelesta(659.25, now, 0.34, 0.09, this.seG);
        this.playCelesta(987.77, now + 0.065, 0.46, 0.10, this.seG);
      } else if (name === 'heart') {
        /* 好感度UPのきらめくハープ・アルペジオ */
        var notes = [523.25, 659.25, 783.99, 987.77, 1318.51];
        for (var i = 0; i < notes.length; i++) {
          this.playCelesta(notes[i], now + i * 0.055, 0.55, 0.075, this.seG);
        }
      } else if (name === 'chime') {
        /* 章カード・エンディング用の深いアクアリウム・チャイム和音 */
        var ch = [523.25, 783.99, 987.77, 1174.66, 1567.98];
        for (var j = 0; j < ch.length; j++) {
          this.playCelesta(ch[j], now + j * 0.075, 1.15, 0.072, this.seG);
        }
      } else if (name === 'error') {
        this.playPluck(155.56, now, 0.18, 0.09, this.seG);
        this.playPluck(146.83, now + 0.09, 0.22, 0.09, this.seG);
      }
    }
  };

  /* ============================================================
     リアルタイム背景エフェクト（光条・泡・発光胞子・魚影・波紋）
     ============================================================ */
  var StageFX = (function () {
    var supported = !!(el.fx && el.fx.getContext && G.requestAnimationFrame);
    var ctx = supported ? el.fx.getContext('2d') : null;
    var tCtx = (el.titleFx && el.titleFx.getContext) ? el.titleFx.getContext('2d') : null;
    var W = 1280, H = 720;
    var mode = 'tank';
    var particles = [];
    var fishes = [];

    function resize() {
      if (!supported) return;
      var dpr = Math.min(2, G.devicePixelRatio || 1);
      W = G.innerWidth || 1280;
      H = G.innerHeight || 720;
      [el.fx, el.titleFx].forEach(function (cv) {
        if (!cv) return;
        cv.width = Math.floor(W * dpr);
        cv.height = Math.floor(H * dpr);
        var c = cv.getContext('2d');
        if (c) c.setTransform(dpr, 0, 0, dpr, 0, 0);
      });
    }

    function initParticles() {
      particles = [];
      for (var i = 0; i < 58; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 1.2 + Math.random() * 4.8,
          spd: 0.22 + Math.random() * 0.72,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.15 + Math.random() * 0.5,
          hue: Math.random()
        });
      }
      fishes = [
        { x: W * 0.2, y: H * 0.24, s: 0.9, vx: 0.28, dir: 1 },
        { x: W * 0.75, y: H * 0.34, s: 0.65, vx: -0.22, dir: -1 },
        { x: W * 0.5, y: H * 0.18, s: 0.5, vx: 0.18, dir: 1 }
      ];
    }

    function setScene(bgKey) {
      if (!bgKey || bgKey === 'hall_night' || bgKey === 'hall_day' || bgKey === 'tank_corridor' || bgKey === 'whale_tank') mode = 'tank';
      else if (bgKey === 'jelly_hall') mode = 'jelly';
      else if (bgKey === 'festival_night') mode = 'festival';
      else if (bgKey === 'shore_rain') mode = 'rain';
      else if (bgKey === 'shore_night' || bgKey === 'shore_day' || bgKey === 'title_night') mode = 'shore';
      else mode = 'motes';
      if (reducedMotion) renderCurrent(0);
    }

    function drawCaustics(c, time, intensity) {
      c.save();
      c.globalCompositeOperation = 'screen';
      for (var i = 0; i < 4; i++) {
        var sway = Math.sin(time * 0.00055 + i * 1.7) * (W * 0.06);
        var tx = W * (0.18 + i * 0.22) + sway * 0.4;
        var bx = tx + sway - W * 0.04;
        var tw = W * 0.065;
        var bw = W * 0.18;
        var grad = c.createLinearGradient(0, 0, 0, H * 0.85);
        grad.addColorStop(0, 'rgba(110, 240, 255, ' + (0.075 * intensity) + ')');
        grad.addColorStop(0.6, 'rgba(53, 224, 184, ' + (0.032 * intensity) + ')');
        grad.addColorStop(1, 'rgba(53, 224, 184, 0)');
        c.fillStyle = grad;
        c.beginPath();
        c.moveTo(tx - tw, -10);
        c.lineTo(tx + tw, -10);
        c.lineTo(bx + bw, H * 0.88);
        c.lineTo(bx - bw, H * 0.88);
        c.closePath();
        c.fill();
      }
      c.restore();
    }

    function drawFishSil(c, f, time) {
      var wag = Math.sin(time * 0.004 + f.x * 0.02) * 2.5;
      c.save();
      c.translate(f.x, f.y + Math.sin(time * 0.001 + f.x * 0.01) * 4);
      c.scale(f.dir * f.s, f.s);
      c.fillStyle = 'rgba(140, 230, 255, 0.11)';
      c.beginPath();
      c.moveTo(14, 0);
      c.quadraticCurveTo(4, -6, -8, -2);
      c.lineTo(-15, -6 + wag * 0.3);
      c.lineTo(-12, 0);
      c.lineTo(-15, 6 + wag * 0.3);
      c.lineTo(-8, 2);
      c.quadraticCurveTo(4, 6, 14, 0);
      c.fill();
      c.restore();
    }

    function renderTitle(c, time) {
      c.clearRect(0, 0, W, H);
      drawCaustics(c, time, 0.85);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        var x = (p.x + Math.sin(time * 0.0012 + p.phase) * 14 + W) % W;
        var y = (p.y - time * 0.022 * p.spd % H + H) % H;
        c.beginPath();
        c.arc(x, y, p.r * 0.85, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(175, 245, 255, ' + (p.alpha * 0.55) + ')';
        c.lineWidth = 1;
        c.stroke();
      }
    }

    function renderStage(c, time) {
      c.clearRect(0, 0, W, H);
      if (mode === 'tank') {
        drawCaustics(c, time, 1.0);
        for (var fi = 0; fi < fishes.length; fi++) {
          var f = fishes[fi];
          f.x += f.vx;
          if (f.x > W + 40) f.x = -40;
          if (f.x < -40) f.x = W + 40;
          drawFishSil(c, f, time);
        }
        for (var i = 0; i < particles.length; i++) {
          var p = particles[i];
          p.y -= p.spd * 0.75;
          if (p.y < -12) { p.y = H + 12; p.x = Math.random() * W; }
          var bx = p.x + Math.sin(time * 0.0016 + p.phase) * 8;
          if (p.r > 2.6) {
            c.beginPath();
            c.arc(bx, p.y, p.r, 0, Math.PI * 2);
            c.strokeStyle = 'rgba(185, 248, 255, ' + (p.alpha * 0.62) + ')';
            c.lineWidth = 1.1;
            c.stroke();
            c.fillStyle = 'rgba(255,255,255,' + (p.alpha * 0.5) + ')';
            c.fillRect(bx - p.r * 0.45, p.y - p.r * 0.45, 1.5, 1.5);
          } else {
            c.fillStyle = 'rgba(165, 245, 235, ' + (p.alpha * 0.45) + ')';
            c.beginPath();
            c.arc(bx, p.y, p.r * 0.7, 0, Math.PI * 2);
            c.fill();
          }
        }
      } else if (mode === 'jelly') {
        c.save();
        c.globalCompositeOperation = 'screen';
        for (var j = 0; j < particles.length; j++) {
          var pj = particles[j];
          pj.y -= pj.spd * 0.35;
          if (pj.y < -20) pj.y = H + 20;
          var jx = pj.x + Math.sin(time * 0.001 + pj.phase) * 16;
          var pulse = 0.55 + 0.45 * Math.sin(time * 0.0024 + pj.phase);
          var col = pj.hue > 0.5 ? '255, 138, 216' : '125, 220, 255';
          var rad = pj.r * 2.4;
          var g = c.createRadialGradient(jx, pj.y, 0, jx, pj.y, rad);
          g.addColorStop(0, 'rgba(' + col + ',' + (pj.alpha * pulse * 0.75) + ')');
          g.addColorStop(1, 'rgba(' + col + ',0)');
          c.fillStyle = g;
          c.beginPath();
          c.arc(jx, pj.y, rad, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      } else if (mode === 'festival') {
        c.save();
        c.globalCompositeOperation = 'screen';
        for (var k = 0; k < particles.length; k++) {
          var pf = particles[k];
          pf.y -= pf.spd * 0.42;
          if (pf.y < -20) pf.y = H + 20;
          var fx = pf.x + Math.sin(time * 0.0011 + pf.phase) * 14;
          var fc = pf.hue > 0.38 ? '255, 196, 115' : '85, 235, 205';
          var fr = pf.r * 2.6;
          var fg = c.createRadialGradient(fx, pf.y, 0, fx, pf.y, fr);
          fg.addColorStop(0, 'rgba(' + fc + ',' + (pf.alpha * 0.65) + ')');
          fg.addColorStop(1, 'rgba(' + fc + ',0)');
          c.fillStyle = fg;
          c.beginPath();
          c.arc(fx, pf.y, fr, 0, Math.PI * 2);
          c.fill();
        }
        c.restore();
      } else if (mode === 'shore') {
        for (var s = 0; s < particles.length; s++) {
          var ps = particles[s];
          var sy = H * 0.60 + (ps.y / H) * (H * 0.36);
          var gl = Math.max(0, Math.sin(time * 0.0028 + ps.phase * 2));
          c.fillStyle = 'rgba(200, 245, 255, ' + (gl * 0.35) + ')';
          c.fillRect(ps.x, sy, ps.r * 5, 1.4);
        }
      } else if (mode === 'rain') {
        c.strokeStyle = 'rgba(190, 225, 245, 0.28)';
        c.lineWidth = 1.1;
        for (var r = 0; r < particles.length; r++) {
          var pr = particles[r];
          pr.y += pr.spd * 13;
          pr.x -= pr.spd * 3.2;
          if (pr.y > H + 20) { pr.y = -20; pr.x = Math.random() * (W + 120); }
          c.beginPath();
          c.moveTo(pr.x, pr.y);
          c.lineTo(pr.x - 7, pr.y + 26);
          c.stroke();
        }
      } else {
        for (var m = 0; m < 32; m++) {
          var pm = particles[m];
          pm.y -= pm.spd * 0.18;
          if (pm.y < 0) pm.y = H;
          var mx = pm.x + Math.sin(time * 0.0008 + pm.phase) * 10;
          c.fillStyle = 'rgba(255, 236, 200, ' + (pm.alpha * 0.28) + ')';
          c.beginPath();
          c.arc(mx, pm.y, pm.r * 0.55, 0, Math.PI * 2);
          c.fill();
        }
      }
    }

    function renderCurrent(time) {
      if (!el.title.hidden && tCtx) renderTitle(tCtx, time);
      else if (ctx) renderStage(ctx, time);
    }

    function loop(time) {
      renderCurrent(time);
      G.requestAnimationFrame(loop);
    }

    if (supported) {
      resize();
      initParticles();
      G.addEventListener('resize', function () {
        resize();
        if (reducedMotion) renderCurrent(0);
      });
      if (reducedMotion) G.requestAnimationFrame(renderCurrent);
      else G.requestAnimationFrame(loop);
    }
    return { setScene: setScene };
  })();

  /* ============================================================
     画像（差し替えマップ + クロスフェード + フォールバック）
     ============================================================ */
  var imgStatus = {};
  var imgCallbacks = {};
  function assetUrl(type, key) {
    var p = MAP[type] && MAP[type][key];
    if (!p) return null;
    return (MAP.base || '') + p + (MAP.ext || '.png');
  }
  function ensureImg(type, key, after) {
    var id = type + ':' + key;
    if (after) {
      if (imgStatus[id] === 'ok') { after(); return; }
      if (imgStatus[id] === 'loading') { (imgCallbacks[id] || (imgCallbacks[id] = [])).push(after); return; }
    }
    imgStatus[id] = 'loading';
    var url = assetUrl(type, key);
    if (!url) {
      imgStatus[id] = 'fail';
      var missingCallbacks = imgCallbacks[id] || [];
      imgCallbacks[id] = [];
      if (after) missingCallbacks.push(after);
      missingCallbacks.forEach(function (callback) { callback(); });
      return;
    }
    var im = new Image();
    im.onload = function () {
      imgStatus[id] = 'ok';
      var callbacks = imgCallbacks[id] || [];
      imgCallbacks[id] = [];
      if (after) callbacks.push(after);
      callbacks.forEach(function (callback) { callback(); });
    };
    im.onerror = function () {
      imgStatus[id] = 'fail';
      var callbacks = imgCallbacks[id] || [];
      imgCallbacks[id] = [];
      if (after) callbacks.push(after);
      callbacks.forEach(function (callback) { callback(); });
    };
    im.src = url;
  }

  function bgCss(key) {
    var url = assetUrl('bg', key);
    if (url && imgStatus['bg:' + key] === 'ok') return 'url("' + url + '") center 38% / cover no-repeat';
    var fb = (MAP.fallback && MAP.fallback.bg && MAP.fallback.bg[key]) || 'linear-gradient(180deg,#1a2145,#0b1024)';
    return fb;
  }

  function setBg(key) {
    if (!key) return;
    var prevBg = el.bg.style.background;
    state.bgKey = key;
    StageFX.setScene(key);
    Sound.setAmbienceForBg(key);
    el.rain.classList.toggle('on', key && key.indexOf('rain') >= 0);

    function applyCrossfade() {
      if (state.bgKey !== key) return;
      var nextCss = bgCss(key);
      if (el.bgBack && prevBg && prevBg !== nextCss) {
        el.bgBack.style.background = prevBg;
        el.bg.style.transition = 'none';
        el.bg.style.opacity = '0';
        el.bg.style.background = nextCss;
        /* 次フレームで滑らかにフェードイン */
        G.setTimeout(function () {
          el.bg.style.transition = '';
          el.bg.style.opacity = '1';
        }, 20);
      } else {
        el.bg.style.background = nextCss;
        el.bg.style.opacity = '1';
      }
    }

    if (imgStatus['bg:' + key] === 'ok') applyCrossfade();
    else {
      el.bg.style.background = bgCss(key);
      ensureImg('bg', key, applyCrossfade);
    }
  }

  function setCg(key) {
    state.cgKey = key || null;
    if (key) state.lastCg = key;
    if (!key) { el.cg.classList.remove('on'); el.cg.style.backgroundImage = ''; return; }
    ensureImg('cg', key, function () {
      if (state.cgKey !== key) return;
      var url = assetUrl('cg', key);
      if (url && imgStatus['cg:' + key] === 'ok') {
        el.cg.style.backgroundImage = 'url("' + url + '")';
        el.cg.classList.add('on');
      } else {
        el.cg.style.backgroundImage = (MAP.fallback && MAP.fallback.cg) ? MAP.fallback.cg : '';
        el.cg.classList.toggle('on', !!(MAP.fallback && MAP.fallback.cg));
      }
    });
    var fallbackCg = MAP.fallback && MAP.fallback.cg;
    if (imgStatus['cg:' + key] !== 'ok') {
      el.cg.style.backgroundImage = fallbackCg || '';
      el.cg.classList.toggle('on', !!(fallbackCg && MAP.cg[key]));
    }
  }

  function spriteCssBg(who) {
    var ch = STORY.characters[who];
    var c = (ch && ch.color) || '#7cc7ff';
    return 'linear-gradient(180deg,' + c + 'cc 0%,' + c + '22 78%,transparent 100%)';
  }

  function putSprite(who, expr, pos) {
    var slot = el.slots[pos || 'center'];
    if (!slot || !who) return;
    var ch = STORY.characters[who];
    var im = slot.querySelector('img'), sil = slot.querySelector('.sil');
    var wasSameWho = slot.classList.contains('on') && slot.dataset.who === who;
    var prevKey = slot.dataset.key;

    slot.classList.add('on');
    if (ch && ch.color && slot.style.setProperty) slot.style.setProperty('--char-glow', ch.color + '44');
    sil.style.background = spriteCssBg(who);
    sil.querySelector('span').textContent = ch ? (L(ch.name).charAt(0) || '?') : '?';
    var key = (ch && ch.sprites && ch.sprites[expr || 'normal']) || (who + '_' + (expr || 'normal'));
    slot.dataset.who = who;
    slot.dataset.key = key;

    /* 同じキャラの差分切替時に白飛びしないようロード完了後にsrcを更新 */
    if (!wasSameWho) im.src = '';
    ensureImg('character', key, function () {
      if (slot.dataset.key !== key) return;
      var url = assetUrl('character', key);
      if (url && imgStatus['character:' + key] === 'ok') {
        im.src = url;
        slot.classList.remove('fallback');
      } else {
        slot.classList.add('fallback');
      }
    });

    if (gsap) {
      try {
        if (!wasSameWho) {
          gsap.fromTo(slot, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: 'power2.out' });
        } else if (prevKey !== key) {
          gsap.fromTo(slot, { y: -4 }, { y: 0, duration: 0.28, ease: 'power2.out' });
        }
      } catch (e) {}
    }
  }

  function hideSprites() {
    Object.keys(el.slots).forEach(function (k) { el.slots[k].classList.remove('on', 'dim', 'speaking', 'fallback'); });
  }
  function dimOthers(activeWho) {
    Object.keys(el.slots).forEach(function (k) {
      var s = el.slots[k];
      if (!s.classList.contains('on')) return;
      var isSpeaker = !!activeWho && s.dataset.who === activeWho;
      s.classList.toggle('speaking', isSpeaker);
      s.classList.toggle('dim', !!activeWho && !isSpeaker);
    });
  }

  /* ============================================================
     ストーリー進行
     ============================================================ */
  function node() { return STORY.nodes[state.nodeId]; }

  function goto(id, fromGate) {
    var n = STORY.nodes[id];
    if (!n) { toast('Story node missing: ' + id); toTitle(); return; }
    state.nodeId = id;
    var who = charOf(id);
    if (who) state.route = who;

    if (n.bg && n.bg !== state.bgKey) {
      hideSprites();
      state.sprites = {};
      if (n.cg === undefined && state.cgKey) setCg(null);
      setBg(n.bg);
    }
    if (n.bgm !== undefined) {
      if (n.bgm === null) { Sound.bgm(null); Sound.track = null; }
      else if (n.bgm) Sound.bgm(n.bgm);
    }
    if (n.cg !== undefined) setCg(n.cg);
    if (n.scene) { state.scene = n.scene; updateHud(); }
    if (n.effect) applyEffect(n.effect);
    if (n.gate && !fromGate) {
      var target = gateTarget(n);
      return goto(target, true);
    }
    if (n.chapterTitle && state.cardPending !== id) {
      showCard(n, id);
      return;
    }
    state.cardPending = null;
    renderNode(n);
    autoSave();
  }

  function gateTarget(n) {
    var who = charOf(n.id) || state.route;
    var a = state.aff[who] || 0;
    var g = n.gate || {};
    if (a >= (g.minGood || 34)) return g.good;
    if (a >= (g.minNormal || 18)) return g.normal;
    return g.bad;
  }

  function popAffection(delta) {
    if (!el.affPop || delta <= 0) return;
    el.affPop.textContent = '♥ +' + delta;
    el.affPop.classList.remove('pop');
    G.setTimeout(function () { el.affPop.classList.add('pop'); }, 15);
  }

  function applyEffect(e) {
    if (e.aff) {
      for (var k in e.aff) {
        state.aff[k] = clamp((state.aff[k] || 0) + e.aff[k], 0, 100);
        if (e.aff[k] > 0) popAffection(e.aff[k]);
      }
    }
    if (e.setAff) for (var s in e.setAff) state.aff[s] = clamp(e.setAff[s], 0, 100);
    addFlags(e.addFlag);
    if (e.delFlag) delFlags(e.delFlag);
    if (e.setVar) for (var v in e.setVar) state.vars[v] = e.setVar[v];
    if (e.bg && e.bg !== state.bgKey) { hideSprites(); setBg(e.bg); }
    if (e.bgm) Sound.bgm(e.bgm);
    if (e.cg !== undefined) setCg(e.cg);
    updateHud();
  }
  function addFlags(f) {
    if (!f) return;
    if (typeof f === 'string') { state.flags[f] = true; return; }
    for (var i = 0; i < f.length; i++) state.flags[f[i]] = true;
  }
  function delFlags(f) {
    if (!f) return;
    if (typeof f === 'string') { delete state.flags[f]; return; }
    for (var i = 0; i < f.length; i++) delete state.flags[f[i]];
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function showCard(n, id) {
    state.cardPending = id;
    stopTyping(); stopAuto(); state.skip = false; syncSkipBtn();
    el.cardTitle.textContent = L(n.chapterTitle);
    show(el.card, true);
    if (gsap) { try { gsap.fromTo(el.card, { opacity: 0 }, { opacity: 1, duration: 0.5 }); gsap.fromTo(el.cardTitle, { y: 14 }, { y: 0, duration: 0.6, ease: 'power2.out' }); } catch (e) {} }
    Sound.se('chime');
  }
  function hideCard() {
    var id = state.cardPending;
    show(el.card, false);
    state.cardPending = null;
    var n = STORY.nodes[id];
    if (n) renderNode(n);
    autoSave();
  }

  function speakerLabel(sp) {
    if (!sp) return '';
    if (sp.who === 'narration') return '';
    if (sp.who === 'protagonist') return state.vars.playerName || L({ ja: '僕', en: 'I' }) || t('protagonistDefault');
    if (sp.who === 'other') return sp.name ? L(sp.name) : '';
    var ch = STORY.characters[sp.who];
    return ch ? L(ch.name) : '';
  }

  function speakerAccent(sp) {
    if (!sp || !sp.who) return '#ff7ac6';
    if (sp.who === 'protagonist') return '#8fd3ff';
    if (sp.who === 'other') return '#ffd599';
    var ch = STORY.characters[sp.who];
    return (ch && ch.color) || '#ff7ac6';
  }

  function renderNode(n, noHistory) {
    stopTyping(); stopAuto();
    state.choicesShown = false; show(el.choices, false); el.choices.innerHTML = '';
    var sp = n.speaker || null;
    var label = speakerLabel(sp);
    var accent = speakerAccent(sp);
    el.speaker.textContent = label;
    el.speaker.style.color = accent;
    if (el.speaker.style.setProperty) el.speaker.style.setProperty('--speaker-color', accent);
    el.speaker.style.borderColor = accent + '55';
    el.speaker.classList.toggle('on', !!label);
    show(el.nextDot, false);

    if (sp && sp.who && sp.who !== 'narration' && sp.who !== 'protagonist' && sp.who !== 'other' && STORY.characters[sp.who]) {
      var pos = sp.pos || 'center';
      putSprite(sp.who, sp.sprite || 'normal', pos);
      state.sprites[sp.who] = pos;
      dimOthers(sp.who);
    } else {
      dimOthers(null);
    }

    var text = L(n.text);
    state.typedFull = text;
    if (!noHistory && n.text) {
      state.history.push({ who: sp ? sp.who : null, label: label, text: n.text });
      if (state.history.length > 300) state.history.shift();
    }
    typewrite(text, function () {
      show(el.nextDot, true);
      if (n.choices) { state.choicesShown = true; showChoices(n); }
      else if (n.end) { G.setTimeout(function () { showEnd(n); }, 1100); }
      else if (n.charSelect) { G.setTimeout(openCharSelect, 400); }
      else if (n.wait) { G.setTimeout(function () { if (node() === n) goNext(); }, n.wait); }
      else if (state.auto) startAuto();
      else if (state.skip) skipTick();
    });
  }

  function typewrite(str, done) {
    var cps = { slow: 32, normal: 19, fast: 9, instant: 0 }[cfg.speed] || 19;
    state.typing = true; el.text.classList.add('typing');
    if (cps === 0 || state.skip) {
      el.text.textContent = str; state.typing = false; el.text.classList.remove('typing');
      if (done) done(); return;
    }
    var chars = Array.from(str), i = 0;
    el.text.textContent = '';
    typeTimer = G.setInterval(function () {
      i += 1;
      el.text.textContent = chars.slice(0, i).join('');
      if (i % 6 === 0) Sound.se('page');
      if (i >= chars.length) finishTyping(done);
    }, cps);
    state.typeDone = done;
  }
  function finishTyping(done) {
    if (typeTimer) { G.clearInterval(typeTimer); typeTimer = null; }
    el.text.textContent = state.typedFull;
    state.typing = false; el.text.classList.remove('typing');
    if (done) done();
  }
  function stopTyping() {
    if (typeTimer) { G.clearInterval(typeTimer); typeTimer = null; }
    state.typing = false; el.text.classList.remove('typing');
  }

  function goNext() {
    var n = node(); if (!n) return;
    if (n.end || n.charSelect) return;
    if (n.next) goto(n.next);
  }

  function onAdvance() {
    if (showing(el.card)) { hideCard(); Sound.se('click'); return; }
    if (state.typing) { finishTyping(state.typeDone); return; }
    if (state.choicesShown) return;
    Sound.se('click');
    goNext();
    if (state.auto) startAuto();
  }
  function showing(x) { return x && !x.hidden; }

  /* ---------------- 選択肢 ---------------- */
  function choiceOk(r) {
    if (!r) return true;
    if (r.flag && !state.flags[r.flag]) return false;
    if (r.notFlag && state.flags[r.notFlag]) return false;
    if (r.aff) for (var k in r.aff) if ((state.aff[k] || 0) < r.aff[k]) return false;
    return true;
  }
  function showChoices(n) {
    var list = (n.choices || []).filter(function (c) { return choiceOk(c.require); });
    el.choices.innerHTML = '';
    if (!list.length) { if (n.next) goto(n.next); return; }
    list.forEach(function (c, i) {
      var b = D.createElement('button');
      b.type = 'button'; b.className = 'choice';
      b.textContent = L(c.text);
      b.style.transitionDelay = (i * 0.06) + 's';
      b.addEventListener('pointerenter', function () { Sound.se('hover'); });
      b.addEventListener('click', function (ev) {
        ev.stopPropagation();
        stopAuto(); setSkip(false);
        var gained = 0;
        if (c.aff) {
          for (var k in c.aff) {
            state.aff[k] = clamp((state.aff[k] || 0) + c.aff[k], 0, 100);
            if (c.aff[k] > 0) gained += c.aff[k];
          }
        }
        if (gained > 0) { Sound.se('heart'); popAffection(gained); }
        else Sound.se('select');
        if (c.addFlag) addFlags(c.addFlag);
        if (c.delFlag) delFlags(c.delFlag);
        updateHud();
        state.choicesShown = false; show(el.choices, false);
        if (c.next) goto(c.next);
      });
      el.choices.appendChild(b);
      G.setTimeout(function () { b.classList.add('in'); }, 30 + i * 60);
    });
    show(el.choices, true);
  }

  /* ---------------- AUTO / SKIP / MUTE ---------------- */
  function startAuto() {
    stopAuto();
    if (!state.auto) return;
    var len = (state.typedFull || '').length;
    autoTimer = G.setTimeout(function () { if (!state.choicesShown) { Sound.se('click'); goNext(); } }, 1400 + len * 35);
  }
  function stopAuto() { if (autoTimer) { G.clearTimeout(autoTimer); autoTimer = null; } }
  function setSkip(on) {
    state.skip = on;
    syncSkipBtn();
    if (on) skipTick();
  }
  function syncSkipBtn() { el.btnSkip.classList.toggle('on', state.skip); }
  function syncMuteBtns() {
    var on = cfg.bgm || cfg.amb || cfg.se;
    if (el.btnMute) el.btnMute.classList.toggle('muted', !on);
    if (el.btnTitleMute) el.btnTitleMute.textContent = on ? '♪ ON' : '♪ OFF';
  }
  function toggleQuickSound() {
    Sound.ensure();
    var nextOn = !(cfg.bgm || cfg.amb || cfg.se);
    cfg.bgm = nextOn;
    cfg.amb = nextOn;
    cfg.se = nextOn;
    Sound.setBgmOn(nextOn);
    Sound.setAmbOn(nextOn);
    saveCfg();
    syncMuteBtns();
    toast(nextOn ? t('soundOn') : t('soundOff'));
  }

  function skipTick() {
    if (!state.skip) return;
    if (showing(el.card)) { hideCard(); return; }
    var n = node(); if (!n || n.end) { setSkip(false); return; }
    G.setTimeout(function () {
      if (!state.skip) return;
      if (state.typing) { finishTyping(state.typeDone); return; }
      if (state.choicesShown) { return; }
      goNext();
      skipTick();
    }, 60);
  }

  /* ---------------- HUD ---------------- */
  function updateHud() {
    var sc = state.scene;
    if (sc) {
      var tl = t(sc.time) || sc.time;
      el.sceneTag.textContent = t('day') + ' ' + (sc.day || 1) + ' · ' + tl;
      show(el.sceneTag, true); el.sceneTag.style.display = '';
    } else { el.sceneTag.textContent = ''; }
    var who = state.route;
    if (who && STORY.characters[who]) {
      var ch = STORY.characters[who];
      show(el.affWrap, true);
      el.affName.textContent = '♥ ' + L(ch.name);
      el.affName.style.color = ch.color || '#ffd7ec';
      el.affFill.style.width = (state.aff[who] || 0) + '%';
    } else show(el.affWrap, false);
  }

  /* ============================================================
     セーブ（localStorage + JSON + サムネイル付き）
     ============================================================ */
  function snap() {
    var last = state.history[state.history.length - 1];
    return {
      v: VER, ts: Date.now(), node: state.nodeId, route: state.route, bg: state.bgKey,
      aff: state.aff, flags: state.flags, vars: state.vars, scene: state.scene,
      hist: state.history.slice(-150),
      preview: last && last.text ? (last.text.ja || last.text.en || '').slice(0, 42) : '',
      day: state.scene ? state.scene.day : null
    };
  }
  function writeSlot(key, obj) { try { LS.setItem(key, JSON.stringify(obj)); return true; } catch (e) { return false; } }
  function readSlot(key) {
    try {
      var s = LS.getItem(key);
      if (!s) return null;
      var o = JSON.parse(s);
      return (o && o.v === VER && o.node && STORY.nodes[o.node]) ? o : null;
    } catch (e) { return null; }
  }
  function autoSave() { if (state.nodeId) writeSlot(K.auto, snap()); }
  function applySnap(o) {
    state.nodeId = o.node; state.route = o.route || null;
    state.aff = o.aff || {}; state.flags = o.flags || {}; state.vars = o.vars || {};
    state.scene = o.scene || null; state.history = o.hist || [];
    state.bgKey = null; state.cgKey = null;
    var n = STORY.nodes[state.nodeId];
    var bgToUse = (n && n.bg) || o.bg || 'hall_night';
    setBg(bgToUse);
    if (n && n.bgm !== undefined) {
      if (n.bgm === null) { Sound.bgm(null); Sound.track = null; }
      else if (n.bgm) Sound.bgm(n.bgm);
    }
    setCg(n && n.cg ? n.cg : null);
    state.cardPending = null;
    updateHud();
    if (!n) { doToTitle(); return; }
    renderNode(n, true);
  }
  function hasAnySave() { return !!readSlot(K.auto) || !!readSlot(K.slot + 0) || !!readSlot(K.slot + 1) || !!readSlot(K.slot + 2); }
  function slotLabel(key) {
    if (key === K.auto) return t('slotAuto');
    return t('slotN') + (Number(key.slice(K.slot.length)) + 1);
  }
  function slotTime(o) {
    var d = new Date(o.ts);
    function p(x) { return (x < 10 ? '0' : '') + x; }
    return d.getFullYear() + '/' + p(d.getMonth() + 1) + '/' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function buildSlotRows(container, mode) {
    container.innerHTML = '';
    [K.auto, K.slot + 0, K.slot + 1, K.slot + 2].forEach(function (key) {
      var o = readSlot(key);
      var row = D.createElement('div');
      row.className = 'slotrow' + (o ? '' : ' empty');

      var thumb = D.createElement('div');
      thumb.className = 'thumb';
      var bKey = o ? (o.bg || (STORY.nodes[o.node] && STORY.nodes[o.node].bg)) : null;
      var tUrl = bKey ? assetUrl('bg', bKey) : assetUrl('ui', 'save_placeholder');
      if (tUrl) thumb.style.backgroundImage = 'url("' + tUrl + '")';
      row.appendChild(thumb);

      var meta = D.createElement('div'); meta.className = 'meta';
      var t1 = D.createElement('p'); t1.className = 't1';
      t1.textContent = slotLabel(key) + (o && o.route && STORY.characters[o.route] ? ' — ' + L(STORY.characters[o.route].name) : '');
      var t2 = D.createElement('p'); t2.className = 't2';
      t2.textContent = o ? (o.preview || '…') + (o.day ? '  (Day ' + o.day + ')' : '') + '  ' + slotTime(o) : t('emptySlot');
      meta.appendChild(t1); meta.appendChild(t2);
      var ops = D.createElement('div'); ops.className = 'ops';
      if (mode === 'save' && key !== K.auto) {
        var bs = D.createElement('button'); bs.type = 'button'; bs.textContent = t('btnSave');
        bs.addEventListener('click', function () {
          if (!state.nodeId) { toast(t('noSave')); return; }
          if (!o || G.confirm(t('confirmOverwrite'))) { Sound.se('select'); writeSlot(key, snap()); toast(t('saved')); buildSlotRows(container, mode); refreshTitle(); }
        });
        ops.appendChild(bs);
      }
      if (mode === 'load' && o) {
        var bl = D.createElement('button'); bl.type = 'button'; bl.textContent = t('btnLoad');
        bl.addEventListener('click', function () { Sound.se('select'); loadKey(key); });
        ops.appendChild(bl);
      }
      if (o) {
        var bd = D.createElement('button'); bd.type = 'button'; bd.className = 'warn'; bd.textContent = t('btnErase');
        bd.addEventListener('click', function () {
          if (G.confirm(t('confirmErase'))) { Sound.se('click'); LS.removeItem(key); toast(t('erased')); buildSlotRows(container, mode); refreshTitle(); }
        });
        ops.appendChild(bd);
      }
      row.appendChild(meta); row.appendChild(ops);
      container.appendChild(row);
    });
    var ex = D.createElement('div'); ex.className = 'ops'; ex.style.marginTop = '10px'; ex.style.gap = '8px';
    var be = D.createElement('button'); be.type = 'button'; be.className = 'ghost small'; be.textContent = t('btnExport');
    be.addEventListener('click', exportSave);
    var bi = D.createElement('button'); bi.type = 'button'; bi.className = 'ghost small'; bi.textContent = t('btnImport');
    bi.addEventListener('click', importSave);
    ex.appendChild(be); ex.appendChild(bi);
    container.appendChild(ex);
  }
  function loadKey(key) {
    var o = readSlot(key);
    if (!o) { toast(t('noSave')); return; }
    applySnap(o);
    closeOverlays();
    show(el.title, false); show(el.end, false); show(el.talk, true);
    toast(t('loaded'));
    Sound.bgm(node() && node().bgm ? node().bgm : 'night');
  }
  function exportSave() {
    var pack = { app: 'midnight-aquarium', v: VER, exported: Date.now(), auto: readSlot(K.auto), slots: [readSlot(K.slot + 0), readSlot(K.slot + 1), readSlot(K.slot + 2)], clear: cleared, config: cfg };
    var blob = new Blob([JSON.stringify(pack, null, 2)], { type: 'application/json' });
    var a = D.createElement('a');
    a.href = G.URL.createObjectURL(blob);
    a.download = 'aquarium-save.json';
    D.body.appendChild(a); a.click();
    G.setTimeout(function () { G.URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast(t('exported'));
  }
  function importSave() {
    var inp = D.createElement('input');
    inp.type = 'file'; inp.accept = '.json,application/json';
    inp.addEventListener('change', function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var rd = new G.FileReader();
      rd.onload = function () {
        try {
          var o = JSON.parse(rd.result);
          if (o && o.app === 'midnight-aquarium') {
            if (o.auto) writeSlot(K.auto, o.auto);
            if (o.slots) o.slots.forEach(function (s, i) { if (s) writeSlot(K.slot + i, s); });
            if (o.clear) { cleared = o.clear; LS.setItem(K.clear, JSON.stringify(cleared)); }
            toast(t('imported'));
          } else if (o && o.v === VER && o.node) { writeSlot(K.slot + 0, o); toast(t('imported')); }
          else toast(t('importFail'));
        } catch (e) { toast(t('importFail')); }
        buildSlotRows(el.tabSave, 'save'); buildSlotRows(el.tabLoad, 'load'); refreshTitle();
      };
      rd.readAsText(f);
    });
    D.body.appendChild(inp);
    inp.click();
  }

  /* ============================================================
     メニュー / 設定
     ============================================================ */
  function openMenu() {
    stopAuto();
    state.auto = false;
    setSkip(false);
    el.btnAuto.classList.remove('on');
    buildSlotRows(el.tabSave, 'save');
    buildSlotRows(el.tabLoad, 'load');
    buildConfig();
    show(el.menu, true);
  }
  function closeOverlays() {
    [el.menu, el.log, el.charSel].forEach(function (x) { show(x, false); });
  }
  function buildConfig() {
    var c = el.tabConfig; c.innerHTML = '';
    c.appendChild(field(t('language'), segs([
      { k: 'auto', label: t('langAuto') + ' / Auto', on: cfg.lang === 'auto' },
      { k: 'ja', label: '日本語', on: lang === 'ja' && cfg.lang !== 'auto' },
      { k: 'en', label: 'English', on: lang === 'en' && cfg.lang !== 'auto' }
    ], function (k) { cfg.lang = k; saveCfg(); applyLang(); buildConfig(); })));
    c.appendChild(field(t('bgm'), segs([
      { k: 1, label: t('on'), on: cfg.bgm }, { k: 0, label: t('off'), on: !cfg.bgm }
    ], function (k) { Sound.setBgmOn(!!k); saveCfg(); buildConfig(); }, true)));
    c.appendChild(field(t('ambience'), segs([
      { k: 1, label: t('on'), on: cfg.amb }, { k: 0, label: t('off'), on: !cfg.amb }
    ], function (k) { Sound.setAmbOn(!!k); saveCfg(); syncMuteBtns(); buildConfig(); })));
    c.appendChild(field(t('se'), segs([
      { k: 1, label: t('on'), on: cfg.se }, { k: 0, label: t('off'), on: !cfg.se }
    ], function (k) { cfg.se = !!k; saveCfg(); buildConfig(); Sound.se('click'); }, true)));
    var vol = D.createElement('input'); vol.type = 'range'; vol.min = '0'; vol.max = '100'; vol.value = String(Math.round(cfg.volume * 100));
    vol.addEventListener('input', function () { cfg.volume = Number(vol.value) / 100; Sound.applyVolume(); });
    vol.addEventListener('change', saveCfg);
    c.appendChild(field(t('volume'), vol));
    c.appendChild(field(t('textSpeed'), segs([
      { k: 'slow', label: t('speedSlow'), on: cfg.speed === 'slow' },
      { k: 'normal', label: t('speedNormal'), on: cfg.speed === 'normal' },
      { k: 'fast', label: t('speedFast'), on: cfg.speed === 'fast' },
      { k: 'instant', label: t('speedInstant'), on: cfg.speed === 'instant' }
    ], function (k) { cfg.speed = k; saveCfg(); buildConfig(); })));
    var note = D.createElement('p'); note.className = 'note';
    note.textContent = lang === 'ja'
      ? 'セーブデータはこの端末（ブラウザ）のローカルに保存されます。画像は data/images.js と assets/images/ を差し替えできます。'
      : 'Save data is stored locally on this device/browser. Artwork can be swapped via data/images.js and assets/images/.';
    c.appendChild(note);
  }
  function field(label, node) {
    var w = D.createElement('div'); w.className = 'field';
    var l = D.createElement('span'); l.className = 'lab'; l.textContent = label;
    w.appendChild(l); w.appendChild(node);
    return w;
  }
  function segs(items, onPick, alt) {
    var box = D.createElement('div'); box.className = 'segs';
    items.forEach(function (it) {
      var b = D.createElement('button'); b.type = 'button'; b.className = 'seg' + (alt ? ' alt' : '') + (it.on ? ' on' : '');
      b.textContent = it.label;
      b.addEventListener('click', function () { Sound.se('click'); onPick(it.k); });
      box.appendChild(b);
    });
    return box;
  }
  function saveCfg() { try { LS.setItem(K.cfg, JSON.stringify(cfg)); } catch (e) {} }
  function loadCfg() {
    try {
      var o = JSON.parse(LS.getItem(K.cfg) || '{}');
      if (typeof o.lang === 'string' && ['auto', 'ja', 'en'].indexOf(o.lang) >= 0) cfg.lang = o.lang;
      if (typeof o.bgm === 'boolean') cfg.bgm = o.bgm;
      if (typeof o.amb === 'boolean') cfg.amb = o.amb;
      if (typeof o.se === 'boolean') cfg.se = o.se;
      if (typeof o.volume === 'number' && isFinite(o.volume)) cfg.volume = Math.max(0, Math.min(1, o.volume));
      if (typeof o.speed === 'string' && ['slow', 'normal', 'fast', 'instant'].indexOf(o.speed) >= 0) cfg.speed = o.speed;
    } catch (e) {}
    try { cleared = JSON.parse(LS.getItem(K.clear) || '{}') || {}; } catch (e) { cleared = {}; }
  }

  /* ============================================================
     タイトル / キャラ選択 / 終了 / ログ
     ============================================================ */
  function applyI18nStatic() {
    var nodes = D.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    D.documentElement.lang = lang;
  }
  function applyLang() {
    lang = cfg.lang === 'auto'
      ? ((G.navigator.language || 'ja').toLowerCase().indexOf('ja') === 0 ? 'ja' : 'en')
      : cfg.lang;
    applyI18nStatic();
    refreshTitle();
    if (state.nodeId && !state.cardPending && !showing(el.title)) { var n = node(); if (n) renderNode(n, true); updateHud(); }
    if (showing(el.menu)) buildConfig();
    if (showing(el.log)) renderLog();
    if (showing(el.charSel)) buildCharCards();
  }
  function buildTitleCameos() {
    if (!el.titleCameos) return;
    el.titleCameos.innerHTML = '';
    ['neru', 'utai', 'kanae'].forEach(function (id) {
      var ch = STORY.characters[id];
      if (!ch) return;
      var d = D.createElement('div');
      d.className = 'cameo';
      d.style.borderColor = ch.color + '88';
      var sprKey = (ch.sprites && ch.sprites.smile) || (id + '_normal');
      var url = assetUrl('character', sprKey);
      if (url) {
        var im = D.createElement('img');
        im.src = url;
        im.alt = L(ch.name);
        d.appendChild(im);
      }
      el.titleCameos.appendChild(d);
    });
  }
  function refreshTitle() {
    el.btnContinue.disabled = !hasAnySave();
    syncMuteBtns();
    var list = [];
    Object.keys(STORY.characters).forEach(function (id) {
      var ch = STORY.characters[id];
      ['good', 'normal', 'bad'].forEach(function (tp) {
        if (cleared[id + '_' + tp]) list.push(L(ch.name) + ' · ' + t('end' + tp.charAt(0).toUpperCase() + tp.slice(1)).replace(/ ENDING|エンディング/, ''));
      });
    });
    el.clearList.innerHTML = list.length
      ? '<span style="color:#8ef2dc">' + t('clearListHead') + '</span><br>' + list.join(' / ')
      : t('clearNone');
  }
  function showTitle() {
    state.route = null; state.cardPending = null;
    hideSprites();
    show(el.talk, false); show(el.choices, false);
    show(el.title, true); show(el.end, false);
    refreshTitle();
    StageFX.setScene('title_night');
    Sound.setAmbienceForBg('title_night');
    Sound.bgm('title');
  }
  function newGame() {
    if (!G.confirm(t('confirmNew'))) return;
    resetRun();
    show(el.title, false); show(el.talk, true);
    var entry = STORY.entry || 'com_01';
    goto(entry);
  }
  function resetRun() {
    state.aff = {}; state.flags = {}; state.vars = {}; state.scene = null;
    state.history = []; state.route = null; state.bgKey = null; state.cgKey = null; state.lastCg = null; state.sprites = {};
    setSkip(false); state.auto = false; el.btnAuto.classList.remove('on');
    hideSprites(); setCg(null); el.rain.classList.remove('on');
  }
  function buildCharCards() {
    var box = el.charCards; box.innerHTML = '';
    var order = ['neru', 'utai', 'kanae'].filter(function (id) { return STORY.characters[id]; });
    Object.keys(STORY.characters).forEach(function (id) { if (order.indexOf(id) < 0) order.push(id); });
    order.forEach(function (id) {
      var ch = STORY.characters[id];
      var b = D.createElement('button'); b.type = 'button'; b.className = 'card';
      if (b.style.setProperty) {
        b.style.setProperty('--card-accent', ch.color);
        b.style.setProperty('--card-glow', ch.color + '40');
      }

      var sw = D.createElement('div'); sw.className = 'sw';
      sw.style.background = 'linear-gradient(180deg,' + ch.color + '38,' + ch.color + '10)';
      sw.style.border = '1px solid ' + ch.color + '66';
      var sprKey = (ch.sprites && (ch.sprites.smile || ch.sprites.normal)) || (id + '_normal');
      var sprUrl = assetUrl('character', sprKey);
      if (sprUrl && imgStatus['character:' + sprKey] !== 'fail') {
        var pim = D.createElement('img');
        pim.src = sprUrl;
        pim.alt = L(ch.name);
        sw.appendChild(pim);
      } else {
        sw.style.color = ch.color;
        sw.textContent = (L(ch.name).charAt(0) || '?');
      }

      var tx = D.createElement('div'); tx.className = 'tx';
      var nm = D.createElement('p'); nm.className = 'nm'; nm.textContent = L(ch.name);
      var ti = D.createElement('p'); ti.className = 'ti'; ti.style.color = ch.color; ti.textContent = L(ch.title);
      var it = D.createElement('p'); it.className = 'it'; it.textContent = L(ch.intro);
      var stars = ['good', 'normal', 'bad'].map(function (tp) { return cleared[id + '_' + tp] ? '★' : '☆'; }).join(' ');
      var cl = D.createElement('p'); cl.className = 'cl'; cl.textContent = stars;
      tx.appendChild(nm); tx.appendChild(ti); tx.appendChild(it); tx.appendChild(cl);

      b.appendChild(sw); b.appendChild(tx);
      b.addEventListener('pointerenter', function () { Sound.se('hover'); });
      b.addEventListener('click', function () {
        Sound.se('select');
        hide(el.charSel, true);
        show(el.talk, true);
        goto(ch.entry);
      });
      box.appendChild(b);
    });
  }
  function openCharSelect() {
    buildCharCards();
    show(el.charSel, true);
    if (gsap) { try { gsap.fromTo('#charCards .card', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 }); } catch (e) {} }
  }
  function showEnd(n) {
    var type = n.end.type;
    var who = charOf(state.nodeId) || state.route;
    cleared[who + '_' + type] = true;
    try { LS.setItem(K.clear, JSON.stringify(cleared)); } catch (e) {}
    el.endType.className = 'endtype ' + type;
    el.endType.textContent = t('end' + type.charAt(0).toUpperCase() + type.slice(1));
    el.endTitle.textContent = n.end.title ? L(n.end.title) : '';
    el.endChar.textContent = who && STORY.characters[who] ? L(STORY.characters[who].name) : '';

    if (el.endCg) {
      var cgKey = state.lastCg || (who ? (who + '_end_' + type) : null);
      var cgUrl = cgKey ? assetUrl('cg', cgKey) : null;
      if (cgUrl) {
        el.endCg.style.backgroundImage = 'url("' + cgUrl + '")';
        show(el.endCg, true);
      } else show(el.endCg, false);
    }

    show(el.end, true);
    Sound.se('chime');
    setSkip(false); stopAuto();
  }
  function renderLog() {
    var box = el.logBody; box.innerHTML = '';
    if (!state.history.length) { var p = D.createElement('p'); p.className = 'logempty'; p.textContent = t('logEmpty'); box.appendChild(p); return; }
    state.history.slice().reverse().forEach(function (h) {
      var d = D.createElement('div'); d.className = 'logrow';
      var nm = D.createElement('p'); nm.className = 'lname';
      nm.textContent = h.label || '';
      if (h.who && STORY.characters[h.who]) nm.style.color = STORY.characters[h.who].color;
      var tx = D.createElement('p'); tx.className = 'ltext'; tx.textContent = L(h.text);
      if (!nm.textContent) nm.style.display = 'none';
      d.appendChild(nm); d.appendChild(tx);
      box.appendChild(d);
    });
  }
  function toTitle() {
    if (!G.confirm(t('confirmTitle'))) return;
    doToTitle();
  }
  function doToTitle() {
    autoSave();
    closeOverlays();
    setSkip(false); stopAuto(); stopTyping();
    show(el.end, false); show(el.talk, false); show(el.choices, false);
    showTitle();
    toast(t('toTitleDone'));
  }

  /* ============================================================
     入力 / 起動
     ============================================================ */
  var toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('on');
    if (toastTimer) G.clearTimeout(toastTimer);
    toastTimer = G.setTimeout(function () { el.toast.classList.remove('on'); }, 2200);
  }

  function onTapArea(ev) {
    if (ev && ev.target && ev.target.closest && ev.target.closest('#hud,#choices')) return;
    if (!showing(el.title) && !showing(el.end)) { show(el.talk, true); onAdvance(); }
  }

  function bind() {
    el.tap.addEventListener('pointerdown', onTapArea);
    el.talk.addEventListener('pointerdown', onTapArea);
    el.card.addEventListener('pointerdown', function () { hideCard(); });
    D.addEventListener('keydown', function (e) {
      if (e.repeat) return;
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'NumpadEnter') {
        e.preventDefault();
        if (showing(el.title) || showing(el.end) || showing(el.menu) || showing(el.log) || showing(el.charSel)) return;
        onAdvance();
      }
      if (e.code === 'Escape') {
        if (showing(el.menu)) show(el.menu, false);
        else if (showing(el.log)) show(el.log, false);
        else if (showing(el.charSel)) show(el.charSel, false);
      }
    });

    if (el.btnMute) el.btnMute.addEventListener('click', function (e) { e.stopPropagation(); toggleQuickSound(); });
    if (el.btnTitleMute) el.btnTitleMute.addEventListener('click', function (e) { e.stopPropagation(); toggleQuickSound(); });

    el.btnAuto.addEventListener('click', function (e) {
      e.stopPropagation();
      Sound.se('click');
      state.auto = !state.auto; setSkip(false);
      el.btnAuto.classList.toggle('on', state.auto);
      toast(state.auto ? t('autoOn') : t('autoOff'));
      if (state.auto && !state.typing && !state.choicesShown) startAuto();
    });
    el.btnSkip.addEventListener('click', function (e) { e.stopPropagation(); Sound.se('click'); state.auto = false; el.btnAuto.classList.remove('on'); setSkip(!state.skip); });
    el.btnLog.addEventListener('click', function (e) { e.stopPropagation(); Sound.se('click'); renderLog(); show(el.log, true); });
    el.btnMenu.addEventListener('click', function (e) { e.stopPropagation(); Sound.se('click'); openMenu(); });
    el.btnLogClose.addEventListener('click', function () { Sound.se('click'); show(el.log, false); });
    el.btnMenuClose.addEventListener('click', function () { Sound.se('click'); show(el.menu, false); });
    el.btnToTitle.addEventListener('click', function () { toTitle(); });
    el.btnTitleMenu.addEventListener('click', function () { Sound.ensure(); Sound.se('click'); openMenu(); });
    el.btnStart.addEventListener('click', function () { Sound.ensure(); Sound.se('select'); newGame(); });
    el.btnContinue.addEventListener('click', function () {
      Sound.ensure(); Sound.se('select');
      var o = readSlot(K.auto) || readSlot(K.slot + 2) || readSlot(K.slot + 1) || readSlot(K.slot + 0);
      if (!o) { toast(t('noSave')); return; }
      show(el.title, false); show(el.talk, true);
      applySnap(o);
      toast(t('loaded'));
    });
    el.btnCharBack.addEventListener('click', function () { Sound.se('click'); hide(el.charSel, true); show(el.talk, true); });
    el.btnEndTitle.addEventListener('click', function () { Sound.se('select'); show(el.end, false); show(el.talk, false); showTitle(); });
    el.btnEndLoad.addEventListener('click', function () { Sound.se('click'); show(el.end, false); openMenu(); });

    var tabs = D.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function (e) {
        Sound.se('click');
        for (var j = 0; j < tabs.length; j++) tabs[j].classList.remove('active');
        e.currentTarget.classList.add('active');
        var k = e.currentTarget.getAttribute('data-tab');
        show(el.tabSave, k === 'save'); show(el.tabLoad, k === 'load'); show(el.tabConfig, k === 'config');
      });
    }
    G.addEventListener('pointerdown', function once() {
      Sound.ensure();
      Sound.setAmbienceForBg(showing(el.title) ? 'title_night' : (state.bgKey || 'hall_night'));
      if (cfg.bgm && !Sound.track) Sound.bgm(Sound.want || 'title');
      G.removeEventListener('pointerdown', once);
    });
  }

  function boot() {
    loadCfg();
    applyLang();
    buildTitleCameos();
    show(el.talk, false);
    hideSprites();
    bind();
    Sound.ambMode = 'shore';
    /* タイトル背景（画像があれば使用） */
    ensureImg('bg', 'title_night', function () {
      var url = assetUrl('bg', 'title_night');
      if (url && imgStatus['bg:title_night'] === 'ok') {
        el.titleBg.style.background = 'url("' + url + '") center / cover no-repeat';
        el.titleBg.style.opacity = '1';
      }
    });
    /* 事前ロード */
    Object.keys(MAP.bg || {}).forEach(function (k) { ensureImg('bg', k); });
    Object.keys(MAP.character || {}).forEach(function (k) { ensureImg('character', k); });
    Object.keys(MAP.cg || {}).forEach(function (k) { ensureImg('cg', k); });
    refreshTitle();
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot);
  else boot();

  G.TOTR = { state: state, goto: goto, config: cfg, sound: Sound };
})(window, document);
