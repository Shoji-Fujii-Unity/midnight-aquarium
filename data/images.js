/* ============================================================
   『真夜中のアクアリウム』 / "Midnight Aquarium"
   画像差し替えマップ (IMAGE MAP)
   ------------------------------------------------------------
   ・ゲームで使う画像のパスはすべてこのファイルで管理しています。
   ・assets/images/ 内の同名 PNG を自分の画像に上書きするだけで差し替え完了。
   ・画像が無い・読み込めない場合は fallback のグラデーションを自動表示。
   ・差し替え用プレースホルダの一覧・寸法は README.md の表を参照。
   ============================================================ */
(function (G) {
  'use strict';

  G.IMAGE_MAP = {
    base: 'assets/images/',
    ext: '.png',

    /* 背景 1280x720（横長）推奨 */
    bg: {
      title_night:    'bg/title_night',
      hall_day:       'bg/hall_day',
      hall_night:     'bg/hall_night',
      tank_corridor:  'bg/tank_corridor',
      whale_tank:     'bg/whale_tank',
      jelly_hall:     'bg/jelly_hall',
      backyard:       'bg/backyard',
      office:         'bg/office',
      shore_day:      'bg/shore_day',
      shore_night:    'bg/shore_night',
      shore_rain:     'bg/shore_rain',
      street_night:   'bg/street_night',
      festival_night: 'bg/festival_night'
    },

    /* キャラ Sprite 800x1400（透過PNG）推奨。5表情 x 3キャラ */
    character: {
      neru_normal: 'character/neru_normal',  neru_smile: 'character/neru_smile',
      neru_sad:    'character/neru_sad',     neru_shock: 'character/neru_shock',
      neru_blush:  'character/neru_blush',
      utai_normal: 'character/utai_normal',  utai_smile: 'character/utai_smile',
      utai_sad:    'character/utai_sad',     utai_shock: 'character/utai_shock',
      utai_blush:  'character/utai_blush',
      kanae_normal: 'character/kanae_normal', kanae_smile: 'character/kanae_smile',
      kanae_sad:    'character/kanae_sad',    kanae_shock: 'character/kanae_shock',
      kanae_blush:  'character/kanae_blush'
    },

    /* 事件CG 1280x720 推奨 */
    cg: {
      neru_end_good:   'cg/neru_end_good',
      neru_end_normal: 'cg/neru_end_normal',
      neru_end_bad:    'cg/neru_end_bad',
      utai_end_good:   'cg/utai_end_good',
      utai_end_normal: 'cg/utai_end_normal',
      utai_end_bad:    'cg/utai_end_bad',
      kanae_end_good:  'cg/kanae_end_good',
      kanae_end_normal:'cg/kanae_end_normal',
      kanae_end_bad:   'cg/kanae_end_bad'
    },

    /* UI */
    ui: {
      save_placeholder: 'ui/save_placeholder'
    },

    /* 画像が無いときに出る代替ビジュアル（CSS gradients） */
    fallback: {
      bg: {
        title_night:    'linear-gradient(180deg,#05121f 0%,#0d3350 55%,#0a5a66 100%)',
        hall_day:       'linear-gradient(180deg,#bfe3f2 0%,#7fb6d4 70%,#4a7d99 100%)',
        hall_night:     'linear-gradient(180deg,#071a2c 0%,#0e3a55 60%,#134e66 100%)',
        tank_corridor:  'linear-gradient(180deg,#0a2c46 0%,#116a8a 55%,#0a3550 100%)',
        whale_tank:     'linear-gradient(180deg,#062338 0%,#0f4d70 50%,#071c2e 100%)',
        jelly_hall:     'linear-gradient(180deg,#160f2e 0%,#3b2a63 55%,#6b4a8f 100%)',
        backyard:       'linear-gradient(180deg,#31404d 0%,#55677a 60%,#37424d 100%)',
        office:         'linear-gradient(180deg,#e8dcc2 0%,#b09a76 100%)',
        shore_day:      'linear-gradient(180deg,#9fd8ea 0%,#5aa7c4 55%,#2e6a86 100%)',
        shore_night:    'linear-gradient(180deg,#04101d 0%,#10314a 60%,#0b2334 100%)',
        shore_rain:     'linear-gradient(180deg,#1d2b36 0%,#37525f 60%,#17242c 100%)',
        street_night:   'linear-gradient(180deg,#120f1e 0%,#2b2340 55%,#463055 100%)',
        festival_night: 'linear-gradient(180deg,#1a0f14 0%,#4a2430 55%,#8a4a3a 100%)'
      },
      cg: 'linear-gradient(135deg,#123a52 0%,#06121e 100%)'
    }
  };
})(window);
