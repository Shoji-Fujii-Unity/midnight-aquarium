/* ============================================================
   『真夜中のアクアリウム』 / "Midnight Aquarium"
   キャラルート: 潮波 ねる / Neru Shionami（18・飼育員見習い兼ダイバー）
   ------------------------------------------------------------
   テーマ #35e0b8 ／ 評価軸: 言葉より背中で応えられるか
   CH1 18 / CH2 22 / CH3 24 ／ 結末 good 10・normal 8・bad 6 = 計88ノード
   ============================================================ */
(function (G) {
  'use strict';
  G.STORY = G.STORY || {};
  G.STORY.nodes = G.STORY.nodes || {};
  G.STORY.characters = G.STORY.characters || {};
  var N = G.STORY.nodes;

  /* ------------------------------------------------------------
     character
     ------------------------------------------------------------ */
  G.STORY.characters.neru = {
    id: 'neru',
    name: { ja: '潮波 ねる', en: 'Neru Shionami' },
    title: { ja: '飼育見習い・ダイバー', en: 'Keeper Apprentice & Diver' },
    color: '#35e0b8',
    intro: {
      ja: '夜だけ水槽に入る、嘘をつかない少女',
      en: 'A girl who feeds the tank only at night'
    },
    sprites: { normal: 'neru_normal', smile: 'neru_smile', sad: 'neru_sad', shock: 'neru_shock', blush: 'neru_blush' },
    entry: 'neru_ch1_01',
    gate: { minGood: 34, minNormal: 18 }
  };

  /* ============================================================
     第一章（day 1-3／18ノード／選択肢3箇所）
     ============================================================ */

  N['neru_ch1_01'] = {
    chapterTitle: { ja: '第一章　鍵をかけたあとの灯り', en: 'Chapter 1 - The Light After Locking' },
    speaker: { who: 'narration' },
    text: {
      ja: '施錠を終えた午後十一時。守衛ノートに、先代が一行だけ書き置いていた。夜の間、水族館は生きている。',
      en: 'Past eleven, locks done. The previous guard had left one line in the notebook: at night, the aquarium is alive.'
    },
    bg: 'hall_night', bgm: 'night', scene: { day: 1, time: 'night' }, wait: 3500,
    next: 'neru_ch1_02'
  };

  N['neru_ch1_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '大水槽の照明だけが青く残っていた。水音のなかで、中の明かりがゆっくり横へ動く。',
      en: 'Only the big tank light stayed blue. Inside the sound of water, a glow moved slowly sideways.'
    },
    bg: 'whale_tank', scene: { day: 1, time: 'night' },
    next: 'neru_ch1_03'
  };

  N['neru_ch1_03'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '客ではない。この鍵は、僕が三つとも回して預かったはずなのに。',
      en: 'Not a visitor. I was the one who turned all three locks and took the keys.'
    },
    bg: 'whale_tank', scene: { day: 1, time: 'night' },
    next: 'neru_ch1_04'
  };

  N['neru_ch1_04'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「音、消して。魚が驚く。ここで音にいちばん敏感なのは、人間じゃない」',
      en: 'Cut the noise. You are scaring the fish, and the most sound-sensitive thing in here is not human.'
    },
    bg: 'whale_tank', scene: { day: 1, time: 'night' },
    next: 'neru_ch1_05'
  };

  N['neru_ch1_05'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '声を上げた相手の手には、餌のバケツが下がっていた。僕はペンを取った。',
      en: 'The voice belonged to someone holding a feeding bucket. I reached for my pen.'
    },
    bg: 'whale_tank', scene: { day: 1, time: 'night' },
    choices: [
      { text: { ja: '懐中電灯を落とし、椅子を水槽まで運んだ', en: 'I dimmed the light and moved my chair in' }, aff: { neru: 4 }, next: 'neru_ch1_06' },
      { text: { ja: '「誰ですか」と、ただ訊いた', en: 'I only asked who was there' }, aff: { neru: 2 }, next: 'neru_ch1_06' },
      { text: { ja: '守衛ノートに経緯を書き始めた', en: 'I began writing it up in the log' }, aff: { neru: -3 }, next: 'neru_ch1_07' }
    ]
  };

  N['neru_ch1_06'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '名前を聞くと、彼女はバケツを僕の胸に押し付けた。中身は半分か、それ以下だった。',
      en: 'When I asked her name, she pushed the bucket into my arms. It was half empty, or worse.'
    },
    bg: 'whale_tank', scene: { day: 1, time: 'night' },
    next: 'neru_ch1_08'
  };

  N['neru_ch1_07'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「書いていい。その代わり、三十分だけ手を貸して」。ペンはずっと、彼女の手の中にあった。',
      en: 'Write it down, fine. But thirty minutes of your hands first. The pen was already in hers.'
    },
    bg: 'whale_tank', scene: { day: 1, time: 'night' },
    next: 'neru_ch1_08'
  };

  N['neru_ch1_08'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '給餌は三十分で終わった。暗い通路で、彼女は壁の閉館ポスターを一度も見なかった。',
      en: 'Feeding took thirty minutes. In the dark corridor she never once looked at the closing notice on the wall.'
    },
    bg: 'tank_corridor', scene: { day: 1, time: 'night' },
    next: 'neru_ch1_09'
  };

  N['neru_ch1_09'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「魚は嘘をつかない。お腹が空くから。発表の日も、同じ時間に餌をやった。それだけ」',
      en: 'Fish do not lie, because they get hungry. On the day of the announcement I fed them at the same hour. That is all.'
    },
    bg: 'tank_corridor', scene: { day: 1, time: 'night' },
    next: 'neru_ch1_10'
  };

  N['neru_ch1_10'] = {
    speaker: { who: 'neru', sprite: 'smile', pos: 'center' },
    text: {
      ja: '「明日も当番？　なら電気は左から二番目。私を照らさなくていい、水槽の左だけ点けて」',
      en: 'On duty again tomorrow? Then use the second switch on the left. Do not light me, just the left side of the tank.'
    },
    bg: 'office', scene: { day: 1, time: 'night' },
    next: 'neru_ch1_11'
  };

  N['neru_ch1_11'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '二夜目。守衛ノートを開いたまま、僕はペンを握っていた。',
      en: 'Second night. I sat with the guard notebook open, pen in hand.'
    },
    bg: 'office', scene: { day: 2, time: 'night' },
    choices: [
      { text: { ja: '「異常なし」と書き、給餌時刻を当番表に足した', en: 'All clear, plus feeding on my chart' }, aff: { neru: 4 }, next: 'neru_ch1_12' },
      { text: { ja: '何も書かず、ノートを閉じた', en: 'I wrote nothing and closed the book' }, aff: { neru: 2 }, next: 'neru_ch1_12' },
      { text: { ja: '報告書の余白に、経緯を細かく記した', en: 'I noted every detail in the margin' }, aff: { neru: -3 }, next: 'neru_ch1_12' }
    ]
  };

  N['neru_ch1_12'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '三日目の夜、通用口の施錠が解かれていた。壁に、彼女の字で餌の時刻が貼られている。',
      en: 'On the third night the side door was unlocked. Her handwriting listed the feeding times on the wall.'
    },
    bg: 'office', scene: { day: 3, time: 'night' },
    effect: { aff: { neru: 2 }, addFlag: 'neru-pact' },
    next: 'neru_ch1_13'
  };

  N['neru_ch1_13'] = {
    speaker: { who: 'narration' },
    text: {
      ja: 'バケツは二つになった。一つは僕の分らしい。彼女は当然という顔で水中に沈んでいく。',
      en: 'There were two buckets now. One of them seemed to be mine, and she sank without a word about it.'
    },
    bg: 'whale_tank', scene: { day: 3, time: 'night' },
    next: 'neru_ch1_14'
  };

  N['neru_ch1_14'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「搬送の計画が、来月に追いついていない。中の命は、今も夜だけ動いているの」',
      en: 'The transport plan is behind schedule again. The lives in here still run only through the night.'
    },
    bg: 'whale_tank', scene: { day: 3, time: 'night' },
    next: 'neru_ch1_15'
  };

  N['neru_ch1_15'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '器材棚に、県外の種苗場のパンフレットが挟まっていた。「秋から」と丸が付いていた。',
      en: 'A brochure for an out-of-prefecture hatchery was clipped to her gear shelf, a circle around the word autumn.'
    },
    bg: 'whale_tank', scene: { day: 3, time: 'night' },
    choices: [
      { text: { ja: '予備のバルブを、彼女の取りやすい棚へ移した', en: 'I moved her spare valve within reach' }, aff: { neru: 4 }, require: { flag: 'neru-pact' }, next: 'neru_ch1_16' },
      { text: { ja: '「行ってほしくない」と言った', en: 'I said I did not want her to go' }, aff: { neru: 1 }, next: 'neru_ch1_16' },
      { text: { ja: '「行った方がいいよな」と笑った', en: 'I laughed and said she should go' }, aff: { neru: -2 }, next: 'neru_ch1_16' }
    ]
  };

  N['neru_ch1_16'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '三夜目、彼女は水中で一度だけ僕を見た。それだけで、翌夜の同じ時間にいることにした。',
      en: 'On the third night she looked at me once, underwater. That was enough to keep the same hour the next night.'
    },
    bg: 'whale_tank', scene: { day: 3, time: 'night' },
    next: 'neru_ch1_17'
  };

  N['neru_ch1_17'] = {
    speaker: { who: 'neru', sprite: 'smile', pos: 'center' },
    text: {
      ja: '「これ、通用の合鍵。明日、四時にずれる。遅刻しないよね、警備員さん」',
      en: 'Spare key for the side door. Tomorrow shifts to four. Do not be late, night guard.'
    },
    bg: 'tank_corridor', scene: { day: 3, time: 'night' },
    effect: { addFlag: 'neru-key' },
    next: 'neru_ch1_18'
  };

  N['neru_ch1_18'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '帰り道、街灯の下でビニール手袋の匂いがした。駅前の掲示板に、閉館と解体の日付が貼られていた。',
      en: 'On the way home, under a streetlamp, my hands still smelled of vinyl gloves. The station board carried the demolition date.'
    },
    bg: 'street_night', scene: { day: 3, time: 'night' },
    next: 'neru_ch2_01'
  };

  /* ============================================================
     第二章（day 4-15／22ノード／選択肢3箇所／shore_rain使用）
     ============================================================ */

  N['neru_ch2_01'] = {
    chapterTitle: { ja: '第二章　移送不適', en: 'Chapter 2 - Unfit for Transport' },
    speaker: { who: 'narration' },
    text: {
      ja: '四夜目からは、クラゲのあいだを通った。落ちる照明のなかで、人の形がゆっくり漂っていた。',
      en: 'From the fourth night we cut through the jellies. Under the dimming lights a human shape drifted slowly.'
    },
    bg: 'jelly_hall', bgm: 'night', scene: { day: 4, time: 'night' }, wait: 3500,
    next: 'neru_ch2_02'
  };

  N['neru_ch2_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: 'ねるは自分の仕事を、三つのバケツと一個のストップウォッチで管理していた。',
      en: 'Neru ran her whole job from three buckets and a single stopwatch.'
    },
    bg: 'jelly_hall', scene: { day: 4, time: 'night' },
    next: 'neru_ch2_03'
  };

  N['neru_ch2_03'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '大水槽の底から、斑のあるエイが滑ってきた。ねるはそれを、人の名前みたいに呼んだ。',
      en: 'A spotted ray slid up from the bottom of the big tank. Neru called it by what sounded like a person name.'
    },
    bg: 'whale_tank', scene: { day: 5, time: 'night' },
    next: 'neru_ch2_04'
  };

  N['neru_ch2_04'] = {
    speaker: { who: 'neru', sprite: 'smile', pos: 'center' },
    text: {
      ja: '「ゴマ。ここ二十六年の住民。あんたのこと、この子は結構気に入っているよ」',
      en: 'This is Goma. Twenty-six years a resident here. It quite likes you, actually.'
    },
    bg: 'whale_tank', scene: { day: 5, time: 'night' },
    next: 'neru_ch2_05'
  };

  N['neru_ch2_05'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '指先を水につけると、ゴマの胸びれが、それを狙ったみたいに寄ってきた。',
      en: 'When I dipped my fingers in, Goma came toward them as if it had been aiming all along.'
    },
    bg: 'whale_tank', scene: { day: 5, time: 'night' },
    next: 'neru_ch2_06'
  };

  N['neru_ch2_06'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '七日、館長は電話を切ると、用紙を机に置いた。「健康診断の結果が来たぞ」とだけ言った。',
      en: 'On the seventh day the director hung up and set a sheet on the desk. Only this: the health check results came.'
    },
    bg: 'office', bgm: 'tense', scene: { day: 7, time: 'night' },
    next: 'neru_ch2_07'
  };

  N['neru_ch2_07'] = {
    speaker: { who: 'neru', sprite: 'shock', pos: 'center' },
    text: {
      ja: '用紙の末尾に、赤い判が押してあった。移送不適。ゴマの個体番号の隣に、四文字。',
      en: 'A red stamp sat at the bottom of the sheet. Unfit for transport. Four characters beside Goma’s number.'
    },
    bg: 'office', bgm: 'tense', scene: { day: 7, time: 'night' },
    next: 'neru_ch2_08'
  };

  N['neru_ch2_08'] = {
    speaker: { who: 'narration' },
    text: {
      ja: 'ねるは用紙を持つと、何も言わずに搬入口のほうへ歩いていった。僕はペンを置いた。',
      en: 'Neru took the sheet and walked toward the loading door without a word. I put my pen down.'
    },
    bg: 'office', bgm: 'tense', scene: { day: 7, time: 'night' },
    choices: [
      { text: { ja: '黙ってバケツを持ち、横に並んで歩いた', en: 'I took a bucket and walked beside her' }, aff: { neru: 5 }, next: 'neru_ch2_09' },
      { text: { ja: '「まだ何も決まってないだろ」と追った', en: 'Nothing is decided yet, I called out' }, aff: { neru: 2 }, next: 'neru_ch2_10' },
      { text: { ja: '館長の言い分を、先に訊こうとした', en: 'I asked the director to explain first' }, aff: { neru: -4 }, next: 'neru_ch2_10' }
    ]
  };

  N['neru_ch2_09'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '雨だった。波止場で彼女はバケツを蹴り、音は雨に負けた。僕は隣で濡れていた。',
      en: 'It was raining. On the pier she kicked over the bucket and the rain swallowed the sound. I stood there getting wet.'
    },
    bg: 'shore_rain', bgm: 'tense', scene: { day: 9, time: 'night' },
    next: 'neru_ch2_11'
  };

  N['neru_ch2_10'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '波止場の屋根の下、彼女は背中を向けたまま震えていた。追いついた僕に、彼女は振り向かない。',
      en: 'Under the pier roof she stood trembling, back turned. Even when I caught up, she did not look around.'
    },
    bg: 'shore_rain', bgm: 'tense', scene: { day: 9, time: 'night' },
    next: 'neru_ch2_11'
  };

  N['neru_ch2_11'] = {
    speaker: { who: 'neru', sprite: 'sad', pos: 'center' },
    text: {
      ja: '「帰る場所がなくなるだけ、って、ずっと言い訳にした。違った。ここが、場所だったんだ」',
      en: 'Losing a place to go home to. I used that as my excuse for years. I was wrong. This was the place.'
    },
    bg: 'shore_rain', bgm: 'tense', scene: { day: 9, time: 'night' },
    next: 'neru_ch2_12'
  };

  N['neru_ch2_12'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '彼女は初めて声を上げて泣き、それから自分の涙を手の甲で雑に拭った。ダイバーの手だった。',
      en: 'For the first time she cried out loud, then wiped it off with the back of her hand. A diver hand.'
    },
    bg: 'shore_rain', bgm: 'tense', scene: { day: 9, time: 'night' },
    next: 'neru_ch2_13'
  };

  N['neru_ch2_13'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '雨は弱まらない。彼女は膝をついたまま、動けなかった。',
      en: 'The rain did not ease. She stayed on her knees, unable to move.'
    },
    bg: 'shore_rain', bgm: 'tense', scene: { day: 9, time: 'night' },
    choices: [
      { text: { ja: 'バケツを拾い、濡れたまま餌の仕度を続けた', en: 'I grabbed the bucket and kept working' }, aff: { neru: 5 }, next: 'neru_ch2_14' },
      { text: { ja: '傘を差し出して、雨が弱まるのを待った', en: 'I held the umbrella out and waited' }, aff: { neru: 2 }, next: 'neru_ch2_14' },
      { text: { ja: '「何かできることを探すよ」と言った', en: 'I said I would look for options' }, aff: { neru: 1 }, next: 'neru_ch2_14' }
    ]
  };

  N['neru_ch2_14'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '雨は上がらなかった。それでも二人で床を拭き、バケツを戻した。帰りの電車は動いていた。',
      en: 'The rain never stopped. We still wiped the deck and put the buckets back, and the last train was running.'
    },
    bg: 'shore_rain', scene: { day: 11, time: 'night' },
    next: 'neru_ch2_15'
  };

  N['neru_ch2_15'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '裏庭の仮設水槽に、搬送予定の札が並んでいた。ゴマの札には、まだ何も書かれていない。',
      en: 'Transport tags hung on the temporary tanks in the yard. Goma’s tag was still blank.'
    },
    bg: 'backyard', scene: { day: 12, time: 'evening' },
    next: 'neru_ch2_16'
  };

  N['neru_ch2_16'] = {
    speaker: { who: 'other', name: { ja: '搬送業者', en: 'Contractor' } },
    text: {
      ja: '「不適は引き取り先ゼロ。書類が動かない以上、解体までここで待つしかない」',
      en: 'Unfit animals have zero receiving facilities. Until the paperwork moves, it waits here until demolition.'
    },
    bg: 'office', bgm: 'tense', scene: { day: 13, time: 'night' },
    next: 'neru_ch2_17'
  };

  N['neru_ch2_17'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「県に書類を出す。不適でも運べる方法があるなら、私が書く」。彼女は夜ごとコピー機の前に残った。',
      en: 'I will file with the prefecture. If there is a way to move an unfit animal, I will write it myself. Night after night she stayed by the copier.'
    },
    bg: 'office', scene: { day: 13, time: 'night' },
    effect: { addFlag: 'neru-papers' },
    next: 'neru_ch2_18'
  };

  N['neru_ch2_18'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「手伝うことある？」と訊く前に、僕は自分の当番表の空きを見ていた。',
      en: 'Before I asked if she needed help, I was already looking at the empty hours on my own shift chart.'
    },
    bg: 'office', scene: { day: 14, time: 'night' },
    choices: [
      { text: { ja: '書類仕事を、自分の当番の時間に割り振った', en: 'I gave my shift hours to her paperwork' }, aff: { neru: 4 }, require: { aff: { neru: 10 } }, next: 'neru_ch2_19' },
      { text: { ja: '「頑張れよ」と、背中を押した', en: 'I told her good luck and patted her back' }, aff: { neru: 1 }, next: 'neru_ch2_19' },
      { text: { ja: '「あんた自身の進路はどうなるの」と訊いた', en: 'I asked what becomes of her own plans' }, aff: { neru: -4 }, next: 'neru_ch2_19' }
    ]
  };

  N['neru_ch2_19'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '昼休み、波止場で彼女は封筒を出した。県外の種苗場、秋から。すでに印鑑は押したと言った。',
      en: 'Over lunch on the pier she took out an envelope. The hatchery, starting in autumn. The seal was already on it.'
    },
    bg: 'shore_day', scene: { day: 14, time: 'after_school' },
    next: 'neru_ch2_20'
  };

  N['neru_ch2_20'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「秋には、ここに居る人間が一人減る。だから私は、その前に終わらせるのが筋だと思ってた」',
      en: 'In autumn there will be one fewer person here. So I thought the decent thing was to finish things before then.'
    },
    bg: 'shore_day', scene: { day: 14, time: 'after_school' },
    next: 'neru_ch2_21'
  };

  N['neru_ch2_21'] = {
    speaker: { who: 'neru', sprite: 'smile', pos: 'center' },
    text: {
      ja: '「あんた、返事を言葉で返さない人だな。……嫌いじゃない。明日からも来いよ、カイ」',
      en: 'You never answer with words. I do not hate that. Come back tomorrow too, Kai.'
    },
    bg: 'shore_night', scene: { day: 15, time: 'night' },
    effect: { addFlag: 'neru-back' },
    next: 'neru_ch2_22'
  };

  N['neru_ch2_22'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '深夜の大水槽に、二つの影が重なった。閉館まで三週間もないことに、その夜気づいた。',
      en: 'Two shadows overlapped on the midnight tank. That night I noticed less than three weeks were left.'
    },
    bg: 'hall_night', bgm: 'night', scene: { day: 15, time: 'night' },
    next: 'neru_ch3_01'
  };

  /* ============================================================
     第三章（day 16-22／24ノード／選択肢4箇所／gate 1個）
     ============================================================ */

  N['neru_ch3_01'] = {
    chapterTitle: { ja: '第三章　深夜開館', en: 'Chapter 3 - Midnight Aquarium' },
    speaker: { who: 'narration' },
    text: {
      ja: '十六夜目。思いついたのは、警備の合間に缶コーヒーを啜っていたときだった。',
      en: 'The sixteenth night. The idea came while I was nursing a canned coffee between patrols.'
    },
    bg: 'hall_night', bgm: 'night', scene: { day: 16, time: 'night' }, wait: 3500,
    next: 'neru_ch3_02'
  };

  N['neru_ch3_02'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「閉館の前に、一夜だけ開ける」。メモを書いた瞬間、消す前に彼女の指が押さえた。',
      en: 'One night only, before we close. The moment I wrote it, her finger pinned the note before I could erase it.'
    },
    bg: 'hall_night', scene: { day: 16, time: 'night' },
    next: 'neru_ch3_03'
  };

  N['neru_ch3_03'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「誰に見せるの。閉館を先延ばしにするための、催し？」',
      en: 'Show it to whom. An event to postpone the closing?'
    },
    bg: 'hall_night', scene: { day: 16, time: 'night' },
    next: 'neru_ch3_04'
  };

  N['neru_ch3_04'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '準備は警備の当番表の上で始まった。何を背負うかで、夜の見え方が変わる。',
      en: 'Preparation began on the back of my shift chart. What you carry changes how the night looks.'
    },
    bg: 'office', scene: { day: 17, time: 'night' },
    choices: [
      { text: { ja: '運用表を作り、照明と配線を自分で点検した', en: 'I built the run sheet, checked wiring' }, aff: { neru: 4 }, next: 'neru_ch3_05' },
      { text: { ja: '「潜ってくれれば、それで十分」と頼んだ', en: 'I asked her only to dive for us' }, aff: { neru: 2 }, next: 'neru_ch3_05' },
      { text: { ja: '全部、館長に任せることにした', en: 'I left the whole thing to the director' }, aff: { neru: -3 }, next: 'neru_ch3_05' }
    ]
  };

  N['neru_ch3_05'] = {
    speaker: { who: 'other', name: { ja: '館長', en: 'Director' } },
    text: {
      ja: '館長は黙ってブレーカー図を渡した。「当日は俺は表に出ない。照明は落とすな。魚が驚く」',
      en: 'The director handed over the breaker map without a word. I stay off stage that night. Keep the lights up, the fish get scared.'
    },
    bg: 'office', scene: { day: 18, time: 'night' },
    next: 'neru_ch3_06'
  };

  N['neru_ch3_06'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '駅の改札裏に手書きのビラを置き、町内会から提灯を十二本借りた。担ぐのは僕の肩に決まった。',
      en: 'We left handwritten flyers behind the station gate and borrowed twelve paper lanterns. The carrying fell to my shoulders.'
    },
    bg: 'street_night', scene: { day: 19, time: 'night' },
    effect: { addFlag: 'neru-flyers' },
    next: 'neru_ch3_07'
  };

  N['neru_ch3_07'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「私は魚を見せる係。自分の顔を見せる係じゃない」。クラゲの光が、彼女の輪郭を薄くした。',
      en: 'I am the one who shows the fish, not my own face. The jelly light thinned the outline of her.'
    },
    bg: 'jelly_hall', scene: { day: 19, time: 'night' },
    next: 'neru_ch3_08'
  };

  N['neru_ch3_08'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '前夜、彼女はタンク点検を断った。逃げるとは言わない言葉で、まだ迷っていた。',
      en: 'The night before, she refused to check the tank. She was still deciding, in words that would not say running away.'
    },
    bg: 'shore_night', scene: { day: 20, time: 'night' },
    choices: [
      { text: { ja: '彼女のタンクを点検し、自分の機材も合わせた', en: 'I checked her tank and set my gear too' }, aff: { neru: 5 }, next: 'neru_ch3_09' },
      { text: { ja: '「大丈夫だよ」と言ってしまった', en: 'I just said it would be fine' }, aff: { neru: 1 }, next: 'neru_ch3_09' },
      { text: { ja: '「嫌ならやめるぞ」と先に線を引いた', en: 'I drew the line first: we can still quit' }, aff: { neru: -3 }, next: 'neru_ch3_09' }
    ]
  };

  N['neru_ch3_09'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '当日の朝。拭き上げられた看板の隅で、作業員が計器を覗いていた。提灯は物置に並んだ。',
      en: 'Opening day, morning. At the edge of the wiped sign, a worker peered at a meter. The lanterns waited in the storage shed.'
    },
    bg: 'hall_day', bgm: 'day', scene: { day: 21, time: 'morning' },
    next: 'neru_ch3_10'
  };

  N['neru_ch3_10'] = {
    speaker: { who: 'other', name: { ja: '館長', en: 'Director' } },
    text: {
      ja: '県から電話が入った。「当日の夜間立入りの再確認をしたい」。館長は受話器を置くとき、手を止めた。',
      en: 'A call from the prefecture. We need to reconfirm tonight’s entry. The director paused before setting the receiver down.'
    },
    bg: 'office', bgm: 'tense', scene: { day: 21, time: 'morning' },
    next: 'neru_ch3_11'
  };

  N['neru_ch3_11'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '物置で、ねるはダイブスーツに腕を通したまま動かなくなった。',
      en: 'In the shed, Neru slid her arms into the wetsuit and then stopped moving.'
    },
    bg: 'office', bgm: 'tense', scene: { day: 21, time: 'evening' },
    choices: [
      { text: { ja: '黙って彼女の機材を搬入口まで運んだ', en: 'I carried her gear to the loading door' }, aff: { neru: 3 }, next: 'neru_ch3_12' },
      { text: { ja: '「一緒にやろう」と声をかけた', en: 'I said: let us do this together' }, aff: { neru: 1 }, next: 'neru_ch3_12' },
      { text: { ja: '「鍵は俺が回す。潜る準備だけしていろ」', en: 'I will turn the locks. You just dive' }, aff: { neru: 5 }, require: { aff: { neru: 24 }, flag: 'neru-key' }, next: 'neru_ch3_12' }
    ]
  };

  N['neru_ch3_12'] = {
    speaker: { who: 'neru', sprite: 'blush', pos: 'center' },
    text: {
      ja: '「……わかった。じゃあ今夜は、あんたの背中に全部乗せるから」。彼女は沈む前に笑った。',
      en: 'Fine. Then tonight I put all of it on your back. She smiled before she went under.'
    },
    bg: 'whale_tank', bgm: 'warm', scene: { day: 21, time: 'evening' },
    next: 'neru_ch3_13'
  };

  N['neru_ch3_13'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '午後九時。提灯の並ぶ入口に、人影が途切れずに続いた。配った数の、三倍はいた。',
      en: 'Nine at night. Figures kept arriving at the lantern-lined entrance. Three times the number of flyers we handed out.'
    },
    bg: 'festival_night', bgm: 'warm', scene: { day: 21, time: 'evening' },
    next: 'neru_ch3_14'
  };

  N['neru_ch3_14'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '零時、想定を超えた館内は、それでも静かだった。人が夜を見る音を、僕は聞いていた。',
      en: 'At midnight the hall was over capacity and still quiet. I listened to people watching the night.'
    },
    bg: 'hall_night', bgm: 'warm', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_15'
  };

  N['neru_ch3_15'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '水中のねるが明かりの中で手を上げた。その隣をゴマが回って、光の輪が開いた。',
      en: 'Underwater, Neru raised a hand in the light. Goma circled beside her and rings of light opened.'
    },
    bg: 'whale_tank', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_16'
  };

  N['neru_ch3_16'] = {
    speaker: { who: 'narration' },
    text: {
      ja: 'クラゲの部屋で、少年が息を吸う音がした。暗がりの中で、彼の手のひらがガラスに沿った。',
      en: 'In the jelly hall a boy drew a breath. In the dark, his palm followed the glass.'
    },
    bg: 'jelly_hall', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_17'
  };

  N['neru_ch3_17'] = {
    speaker: { who: 'other', name: { ja: '客', en: 'Visitor' } },
    text: {
      ja: '「閉まる前に見られて、よかった」。入口で、年寄りの男性が靴の砂を落としていた。',
      en: 'Glad I saw it before the doors close. At the entrance an old man shook the sand off his shoes.'
    },
    bg: 'hall_night', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_18'
  };

  N['neru_ch3_18'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '正面口に黒い車が止まり、館長の携帯が鳴った。ねるが水から上がり、僕を見た。',
      en: 'A black car stopped at the main gate and the director’s phone rang. Neru came up out of the water and looked at me.'
    },
    bg: 'festival_night', bgm: 'tense', scene: { day: 21, time: 'night' },
    choices: [
      { text: { ja: '提灯を一本ずつ消しながら、列を外へ案内した', en: 'I led them out, putting lanterns out' }, aff: { neru: 4 }, require: { flag: 'neru-flyers' }, next: 'neru_ch3_19' },
      { text: { ja: '「続けよう」とだけ言った', en: 'I only said: keep going' }, aff: { neru: 1 }, next: 'neru_ch3_19' },
      { text: { ja: '「もう上がっていい」と合図した', en: 'I signalled her to get out now' }, aff: { neru: -4 }, next: 'neru_ch3_19' }
    ]
  };

  N['neru_ch3_19'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「まだ、終わってない」。彼女は濡れたまま立ち、館長の背後に並んだ。逃げるとは言わなかった。',
      en: 'Not finished yet. Dripping wet she stood up and lined up behind the director. She did not say she was leaving.'
    },
    bg: 'festival_night', bgm: 'tense', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_20'
  };

  N['neru_ch3_20'] = {
    speaker: { who: 'other', name: { ja: '保安課員', en: 'Security Officer' } },
    text: {
      ja: '「県からの指示。今夜の夜間立ち入りは、保安上認めない」。声は暗い館内にやけに通った。',
      en: 'Order from the prefecture. Night entry today is not permitted for safety reasons. His voice carried too well through the dark hall.'
    },
    bg: 'festival_night', bgm: 'tense', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_21'
  };

  N['neru_ch3_21'] = {
    speaker: { who: 'other', name: { ja: '館長', en: 'Director' } },
    text: {
      ja: '館長は前に出て、自分の名を名乗った。「中は俺が受ける。客を返す時間だけは、やる」',
      en: 'The director stepped forward and gave his name. I take the responsibility. We still get time to walk the guests out.'
    },
    bg: 'festival_night', bgm: 'tense', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_22'
  };

  N['neru_ch3_22'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '待合で、子どもが提灯を消したくないと泣いた。誰も笑わなかった。僕は水槽の前で振り返った。',
      en: 'In the lobby a child cried at having to put the lantern out. Nobody laughed. I turned back toward the tank.'
    },
    bg: 'festival_night', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_23'
  };

  N['neru_ch3_23'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: 'ねるは水中で、拳を胸に当てた。返事は言葉でなくていい、と最初に教えたのは彼女だった。',
      en: 'Underwater Neru pressed a fist to her chest. She was the one who first taught me an answer need not be words.'
    },
    bg: 'whale_tank', bgm: 'night', scene: { day: 21, time: 'night' },
    next: 'neru_ch3_24'
  };

  /* 好感度分岐（CH3最終盤・1個のみ） */
  N['neru_ch3_24'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '開くか、閉じるか。その返事は、彼女の背中に預けられていた。',
      en: 'Open or shut. The answer had been left in her back, and mine.'
    },
    bg: 'whale_tank', scene: { day: 21, time: 'night' },
    gate: { minGood: 34, minNormal: 18, good: 'neru_end_good', normal: 'neru_end_normal', bad: 'neru_end_bad' }
  };

  /* ============================================================
     結末 GOOD（10ノード）: 開館成功／彼女は故郷に残る
     ============================================================ */

  N['neru_end_good'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '保安課は三十分の立会いだけを条件に、開館を黙認した。解体の告知は、翌朝にまた延期された。',
      en: 'The security office allowed the night to run, on condition of thirty minutes of supervision. The demolition notice was postponed again by morning.'
    },
    bg: 'festival_night', bgm: 'warm', cg: 'neru_end_good', scene: { day: 21, time: 'night' },
    next: 'neru_end_good_02'
  };

  N['neru_end_good_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '午前三時。館内に残ったのは二人だけだった。年寄りの男性と、まだ提灯を持つ少年。',
      en: 'Three in the morning. Only two visitors left: the old man and the boy still holding his lantern.'
    },
    bg: 'hall_night', bgm: 'warm', scene: { day: 21, time: 'night' },
    next: 'neru_end_good_03'
  };

  N['neru_end_good_03'] = {
    speaker: { who: 'narration' },
    text: {
      ja: 'ねるは水から上がった。濡れた髪もそのままに、マイクを入れた箱を抱えて、僕を見た。',
      en: 'Neru came out of the water. She did not wring her hair out, and she looked at the case holding the microphone.'
    },
    bg: 'whale_tank', scene: { day: 21, time: 'night' },
    next: 'neru_end_good_04'
  };

  N['neru_end_good_04'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「……ただいまより、最後の水槽をご案内します」。彼女の声は、夜の中で一度も震えなかった。',
      en: 'And now, the last tank of this aquarium. Her voice did not tremble once inside that night.'
    },
    bg: 'whale_tank', bgm: 'warm', scene: { day: 21, time: 'night' },
    next: 'neru_end_good_05'
  };

  N['neru_end_good_05'] = {
    speaker: { who: 'other', name: { ja: '客', en: 'Visitor' } },
    text: {
      ja: '「案内、ありがとう」。男性はゴマを見てから、彼女に尋ねた。「この子たちは、どこへ行く」',
      en: 'Thank you for the tour. The man watched Goma a while, then asked her: and where do these ones go?'
    },
    bg: 'whale_tank', scene: { day: 21, time: 'night' },
    next: 'neru_end_good_06'
  };

  N['neru_end_good_06'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '週明け、不適個体を特別搬送で引き取る県外の施設が決まった。同伴欄は、まだ空欄だった。',
      en: 'Early in the week an out-of-prefecture facility agreed to take the unfit animals by special transport. The escort field was still blank.'
    },
    bg: 'shore_day', bgm: 'day', scene: { day: 22, time: 'morning' },
    next: 'neru_end_good_07'
  };

  N['neru_end_good_07'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「送るのは館長に頼んだ。私は町内の中間育成水槽に残る。解体の後も、ここには水がいる」',
      en: 'I asked the director to escort them. I am staying for the town grow-out tanks. After the demolition, there will still be water here.'
    },
    bg: 'shore_day', scene: { day: 22, time: 'morning' },
    next: 'neru_end_good_08'
  };

  N['neru_end_good_08'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '彼女は故郷に残ると決めた。水族館のあとに何を置くかで、迷わない人の顔をしていた。',
      en: 'She had decided to stay in her hometown. Her face belonged to someone no longer torn about what comes after an aquarium.'
    },
    bg: 'shore_day', scene: { day: 22, time: 'morning' },
    next: 'neru_end_good_09'
  };

  N['neru_end_good_09'] = {
    speaker: { who: 'neru', sprite: 'blush', pos: 'center' },
    text: {
      ja: '「カイ。私の帰る場所、数えてるところ。あんたの名前、もう一個書いといた」。彼女はバケツを僕の手に戻した。',
      en: 'Kai. I am counting my places to come back to. I wrote your name down one more time. She put a bucket back into my hands.'
    },
    bg: 'shore_night', bgm: 'warm', scene: { day: 22, time: 'night' },
    next: 'neru_end_good_10'
  };

  N['neru_end_good_10'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '夜明けの手前、私たちは同じ水槽の前で二つのバケツを並べていた。それ以上、必要なかった。',
      en: 'Before dawn we set two buckets side by side in front of the same tank. Nothing more was needed.'
    },
    bg: 'shore_night', bgm: 'warm', scene: { day: 22, time: 'night' },
    end: { type: 'good', title: { ja: '帰る場所の数え方', en: 'How To Count Home' } }
  };

  /* ============================================================
     結末 NORMAL（8ノード）: 開館成功／彼女は不適個体と先に県外へ
     ============================================================ */

  N['neru_end_normal'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '開館は朝まで続いた。保安課は名簿だけ残して去った。提灯は、最後まで消えなかった。',
      en: 'The opening ran until morning. The security office left only a name list. The lanterns never went out.'
    },
    bg: 'festival_night', bgm: 'warm', cg: 'neru_end_normal', scene: { day: 21, time: 'night' },
    next: 'neru_end_normal_02'
  };

  N['neru_end_normal_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '午前五時、決裁書が一枚。不適個体は県外の施設へ。同伴飼育員には、ねると書いてあった。',
      en: 'Five in the morning, one approval sheet. The unfit animals to a facility out of prefecture. Escort keeper, printed: Neru.'
    },
    bg: 'office', scene: { day: 22, time: 'morning' },
    next: 'neru_end_normal_03'
  };

  N['neru_end_normal_03'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '波止場には仮設の運搬水槽と、冷えたトラックが一台。彼女はもうスーツのまま待っていた。',
      en: 'On the pier: a portable transport tank and one cold truck. She was already waiting in her wetsuit.'
    },
    bg: 'shore_night', scene: { day: 22, time: 'morning' },
    next: 'neru_end_normal_04'
  };

  N['neru_end_normal_04'] = {
    speaker: { who: 'neru', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「先に発つ。移送不適になったゴマを、他の人に任せられない。あの子が落ち着くまで、私が付き合う」',
      en: 'I go ahead. Nobody else can be trusted with Goma, who was deemed unfit for transport. I will stay with her until she settles.'
    },
    bg: 'shore_night', scene: { day: 22, time: 'morning' },
    next: 'neru_end_normal_05'
  };

  N['neru_end_normal_05'] = {
    speaker: { who: 'neru', sprite: 'sad', pos: 'center' },
    text: {
      ja: '「ごめんじゃなくて、これを選んだ。開けるのはあんたが上手い。面倒を見るのは、私が上手い」',
      en: 'This is not sorry, it is a choice. You are better at opening things. I am better at looking after them.'
    },
    bg: 'shore_night', scene: { day: 22, time: 'morning' },
    next: 'neru_end_normal_06'
  };

  N['neru_end_normal_06'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '僕は黙ってタンクを持ち、彼女と並んでトラックまで運んだ。荷台が空になると、言葉が残った。',
      en: 'I said nothing, took my side of the tank and carried it to the truck beside her. When the bed was empty, words were left over.'
    },
    bg: 'shore_night', scene: { day: 22, time: 'morning' },
    next: 'neru_end_normal_07'
  };

  N['neru_end_normal_07'] = {
    speaker: { who: 'neru', sprite: 'smile', pos: 'center' },
    text: {
      ja: '「マイク、あんたが読め。案内の声、録音しとくから。流すのは、あんたの判断でいい」',
      en: 'You read the microphone part. I will record the tour voice, and you decide when it gets played.'
    },
    bg: 'shore_night', scene: { day: 22, time: 'morning' },
    next: 'neru_end_normal_08'
  };

  N['neru_end_normal_08'] = {
    speaker: { who: 'narration' },
    text: {
      ja: 'トラックは埠頭をゆっくり出ていった。守衛ノートに、僕は一行だけ足し置いた。また、夜に会う。',
      en: 'The truck eased out of the pier. In the guard notebook I added a single line: we meet again at night.'
    },
    bg: 'shore_day', bgm: null, scene: { day: 22, time: 'morning' },
    end: { type: 'normal', title: { ja: '先回りの出発', en: 'Ahead Of The Tide' } }
  };

  /* ============================================================
     結末 BAD（6ノード）: 開館は当日中止／彼女は黙って出勤をやめる
     ============================================================ */

  N['neru_end_bad'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '県は当日の夜間立入りを認めず、開館は中止になった。提灯は濡れる前に物置へ戻された。',
      en: 'The prefecture refused night entry that day and the opening was cancelled. The lanterns went back to the shed before the rain could reach them.'
    },
    bg: 'festival_night', bgm: 'tense', cg: 'neru_end_bad', scene: { day: 21, time: 'night' },
    next: 'neru_end_bad_02'
  };

  N['neru_end_bad_02'] = {
    speaker: { who: 'other', name: { ja: '館長', en: 'Director' } },
    text: {
      ja: '館長は看板を外しながら、一度もこちらを見なかった。「当日、お前を一人にしてすまなかった」',
      en: 'The director took the sign down and never looked at me. Sorry I left you alone on the day.'
    },
    bg: 'office', bgm: 'tense', scene: { day: 22, time: 'morning' },
    next: 'neru_end_bad_03'
  };

  N['neru_end_bad_03'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '通用の合鍵を返した。壁には彼女の字の給餌時刻表が、四枚、順番に貼られたままだった。',
      en: 'I returned the spare key. On the wall her handwritten feeding schedule was still posted, four sheets, in order.'
    },
    bg: 'hall_day', scene: { day: 22, time: 'morning' },
    next: 'neru_end_bad_04'
  };

  N['neru_end_bad_04'] = {
    speaker: { who: 'other', name: { ja: '館長', en: 'Director' } },
    text: {
      ja: '翌週、彼女は出勤しなかった。「潮波は来ない」。電話のあと、館長はそれ以上、何も言わなかった。',
      en: 'The next week she did not come in. Neru is not coming. After the call, the director said nothing more.'
    },
    bg: 'street_night', bgm: 'tense', scene: { day: 22, time: 'night' },
    next: 'neru_end_bad_05'
  };

  N['neru_end_bad_05'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '暗い大水槽の前で、餌の時刻は過ぎた。誰もバケツを運ばない夜でも、魚はガラスに寄る。',
      en: 'In front of the dark tank the feeding hour passed. Even on a night when nobody carries a bucket, the fish still come to the glass.'
    },
    bg: 'whale_tank', bgm: null, scene: { day: 22, time: 'night' },
    next: 'neru_end_bad_06'
  };

  N['neru_end_bad_06'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '守衛ノートに、僕は一行も書けなかった。嘘をつかないのはお腹が空くからだと、彼女は言っていた。',
      en: 'I could not write a single line in the guard notebook. Fish do not lie because they get hungry, she had said.'
    },
    bg: 'hall_night', bgm: null, scene: { day: 22, time: 'night' },
    end: { type: 'bad', title: { ja: '誰も運ばないバケツ', en: 'The Bucket Nobody Carries' } }
  };
})(window);
