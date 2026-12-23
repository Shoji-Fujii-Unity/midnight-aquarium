/* ============================================================
   『真夜中のアクアリウム』 / "Midnight Aquarium"
   キャラルート: 塩谷 叶恵 / Kanae Shioya (id: kanae)
   海洋科特進生・閉館運営側の調査インターン。テーマ #5b8cff
   ------------------------------------------------------------
   章ノード数: CH1 18 / CH2 21 / CH3 24（gate 1個）
   結末: good 10 / normal 9 / bad 7 ／ 合計 89ノード
   選択肢: 9箇所（require 3箇所）
   ============================================================ */
(function (G) {
  'use strict';
  G.STORY = G.STORY || {};
  G.STORY.nodes = G.STORY.nodes || {};
  G.STORY.characters = G.STORY.characters || {};
  var N = G.STORY.nodes;

  /* ---------------- character ---------------- */
  G.STORY.characters.kanae = {
    id: 'kanae',
    name: { ja: '塩谷 叶恵', en: 'Kanae Shioya' },
    title: { ja: '海洋科特進生・調査インターン', en: 'Marine Science Intern & Field Observer' },
    color: '#5b8cff',
    intro: {
      ja: '深夜の館に観測機器を持ってくる、閉館側の調査インターン。「感情はノイズ」',
      en: 'The closing-office intern who brings instruments into the dark building. "Emotion is noise."'
    },
    sprites: { normal: 'kanae_normal', smile: 'kanae_smile', sad: 'kanae_sad', shock: 'kanae_shock', blush: 'kanae_blush' },
    entry: 'kanae_ch1_01',
    gate: { minGood: 40, minNormal: 20 }
  };

  /* ============================================================
     第一章　観測対象三号（Day 1-3 / 18ノード）
     ============================================================ */
  N['kanae_ch1_01'] = {
    chapterTitle: { ja: '第一章　観測対象三号', en: 'Chapter 1: Subject Three' },
    bg: 'hall_night', bgm: 'night',
    scene: { day: 1, time: 'night' },
    wait: 3500,
    text: {
      ja: '閉館が決まった水族館で、僕の夜勤が始まった最初の夜だった。',
      en: 'On the very first night of my shift, in an aquarium already slated to close.'
    },
    next: 'kanae_ch1_02'
  };
  N['kanae_ch1_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '深夜二時。モーターの唸りだけが、この館の鼓動のままに残っていた。',
      en: 'Two in the morning. Only the growl of the pumps was left beating inside the building.'
    },
    next: 'kanae_ch1_03'
  };
  N['kanae_ch1_03'] = {
    speaker: { who: 'narration' },
    bg: 'jelly_hall',
    text: {
      ja: '消灯しているはずのクラゲ回廊に、青い灯りが浮いていた。',
      en: 'A blue light floated in the jellyfish corridor, though the hall should have been dark.'
    },
    next: 'kanae_ch1_04'
  };
  N['kanae_ch1_04'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「動かないで。……視認しました。夜間、人個体一名」',
      en: '"Do not move. ...Visual confirmed. One human subject, nighttime."'
    },
    next: 'kanae_ch1_05'
  };
  N['kanae_ch1_05'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '制服の少女が、水温計と端末を構えていた。胸元には運営委員会発行の実習証。',
      en: 'A girl in uniform held a water thermometer and a tablet. At her chest hung an intern badge issued by the closing committee.'
    },
    next: 'kanae_ch1_06'
  };
  N['kanae_ch1_06'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「閉館の調査ってやつですか。こんな夜中に、一人で来てるんですか」',
      en: '"You are here for the closing survey? Alone, in the middle of the night?"'
    },
    next: 'kanae_ch1_07'
  };
  N['kanae_ch1_07'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「塩谷叶恵、海洋科の特進課程です。三日だけ観測します。感情はノイズ、数字だけ持ち帰ります」',
      en: '"Kanae Shioya, advanced track, marine science. Three days of observation. Emotion is noise. I take only numbers back."'
    },
    next: 'kanae_ch1_08'
  };
  N['kanae_ch1_08'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '消灯後の水槽の前で、彼女は本気だった。この夜を測らせる気が、僕にあるだろうか。',
      en: 'Before the darkened tanks she was completely serious. Did I want this night measured at all?'
    },
    choices: [
      { text: { ja: '「じゃあ、僕も測ればいい」', en: '"Then measure me too."' }, aff: { kanae: 4 }, addFlag: 'kanae-open', next: 'kanae_ch1_09' },
      { text: { ja: '「見回りは職務です。勝手にしてください」', en: '"Patrolling is my job. Do as you like."' }, aff: { kanae: 1 }, next: 'kanae_ch1_09' },
      { text: { ja: '「この夜は、渡しません」', en: '"I will not hand this night over."' }, aff: { kanae: -3 }, next: 'kanae_ch1_10' }
    ]
  };
  N['kanae_ch1_09'] = {
    speaker: { who: 'kanae', sprite: 'smile', pos: 'center' },
    effect: { aff: { kanae: 2 } },
    text: {
      ja: '「観測対象が増えました。了解です、三号個体。名前の代わりに番号で記録します」',
      en: '"One more subject. Understood, Subject Three. I will log a number instead of a name."'
    },
    next: 'kanae_ch1_11'
  };
  N['kanae_ch1_10'] = {
    speaker: { who: 'kanae', sprite: 'shock', pos: 'center' },
    text: {
      ja: '「拒否も所見です。……抵抗の程度は、立派なデータになります」',
      en: '"Refusal is also a finding. ...The degree of resistance is respectable data."'
    },
    next: 'kanae_ch1_11'
  };
  N['kanae_ch1_11'] = {
    speaker: { who: 'narration' },
    scene: { day: 2, time: 'night' },
    bg: 'hall_night',
    text: {
      ja: '二日目、彼女は同じ時刻にいた。端末の光が、水槽の青に混ざっていく。',
      en: 'Day two, she was there at the same hour. Her screen glow mixed into the blue of the tanks.'
    },
    next: 'kanae_ch1_12'
  };
  N['kanae_ch1_12'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「夜間照度が想定より高い。誰かが、この館の電気を点けています」',
      en: '"Nighttime light levels exceed the model. Someone is switching the lights of this building on."'
    },
    choices: [
      { text: { ja: '「一緒に記録すれば？」', en: '"Then record it with me?"' }, aff: { kanae: 3 }, require: { aff: { kanae: 6 } }, next: 'kanae_ch1_13' },
      { text: { ja: '「誰もいませんよ。気のせいです」', en: '"No one is here. You imagined it."' }, aff: { kanae: -1 }, next: 'kanae_ch1_13' },
      { text: { ja: '「君に関係ない」', en: '"That is none of your business."' }, aff: { kanae: -3 }, next: 'kanae_ch1_14' }
    ]
  };
  N['kanae_ch1_13'] = {
    speaker: { who: 'kanae', sprite: 'smile', pos: 'center' },
    effect: { aff: { kanae: 2 } },
    text: {
      ja: '「協力は歓迎します。ノイズは、協力者を増やして増えるものですから」',
      en: '"Cooperation is welcome. Noise grows by recruiting more collaborators."'
    },
    next: 'kanae_ch1_15'
  };
  N['kanae_ch1_14'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「……非協力も記録します。観測は、好悪とは無関係なので」',
      en: '"...I will log the refusal too. Observation has nothing to do with liking or disliking."'
    },
    next: 'kanae_ch1_15'
  };
  N['kanae_ch1_15'] = {
    speaker: { who: 'narration' },
    scene: { day: 3, time: 'night' },
    bg: 'tank_corridor',
    text: {
      ja: '三日目、彼女は端末の表を僕に見せた。夜行性の生体二個体と、人間が一名。',
      en: 'Day three. She showed me the table on her tablet: two nocturnal animals and one human.'
    },
    next: 'kanae_ch1_16'
  };
  N['kanae_ch1_16'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '統計に現れない人間、という欄に、僕の番号が書き込まれようとしていた。',
      en: 'In the row for the human no statistic counts, my number was about to be written.'
    },
    choices: [
      { text: { ja: '「書いていいよ。三人目のことも」', en: '"Write it down. Include the third one."' }, aff: { kanae: 4 }, addFlag: 'kanae-trust', next: 'kanae_ch1_17' },
      { text: { ja: '「誤差として置いとけば」', en: '"Just file it as an error."' }, aff: { kanae: 1 }, next: 'kanae_ch1_17' },
      { text: { ja: '「やめてくれ。見てないことにしてくれ」', en: '"Please do not write that down."' }, aff: { kanae: -2 }, next: 'kanae_ch1_17' }
    ]
  };
  N['kanae_ch1_17'] = {
    speaker: { who: 'kanae', sprite: 'smile', pos: 'center' },
    effect: { aff: { kanae: 2 } },
    text: {
      ja: '「記録します。三号個体、夜に生存。……表記を、変える必要が出ましたね」',
      en: '"Logged. Subject Three, alive at night. ...I will have to change the way I write this."'
    },
    next: 'kanae_ch1_18'
  };
  N['kanae_ch1_18'] = {
    speaker: { who: 'narration' },
    bg: 'hall_night',
    text: {
      ja: '三日目の夜、彼女の記録はもう数字だけじゃなかった。それに気づいた最初の人間は、僕だった。',
      en: 'By the third night her notes were no longer only numbers. I was the first person to notice.'
    },
    next: 'kanae_ch2_01'
  };

  /* ============================================================
     第二章　数字と矛盾（Day 4-15 / 21ノード / shore_rain使用）
     ============================================================ */
  N['kanae_ch2_01'] = {
    chapterTitle: { ja: '第二章　数字と矛盾', en: 'Chapter 2: Against the Numbers' },
    bg: 'office', bgm: 'day',
    scene: { day: 4, time: 'after_school' },
    wait: 3500,
    text: {
      ja: 'インターン期間は伸びた。管理人室の隅が、いつの間にか彼女の観測所になっていた。',
      en: 'Her internship was extended. One corner of the guard room had quietly become her observation post.'
    },
    next: 'kanae_ch2_02'
  };
  N['kanae_ch2_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '端末、検温記録、付箋。机には提出前の報告書の下書きが広がっていた。',
      en: 'Tablet, temperature logs, sticky notes. An unfinished draft of her report spread across the desk.'
    },
    next: 'kanae_ch2_03'
  };
  N['kanae_ch2_03'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「見せるのは禁止されています。……でも、三号個体には見せます」',
      en: '"Showing this is forbidden. ...But I will show you, Subject Three."'
    },
    next: 'kanae_ch2_04'
  };
  N['kanae_ch2_04'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '「夜間電力は無駄遣い」　その行の途中で、彼女の筆が止まっていた。',
      en: '"Nighttime power is waste." Her pen stopped in the middle of that line.'
    },
    next: 'kanae_ch2_05'
  };
  N['kanae_ch2_05'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「その行に、僕が載ってるんですね。三号個体、非効率の中心、って」',
      en: '"I am in that line, am I. Subject Three, center of inefficiency."'
    },
    next: 'kanae_ch2_06'
  };
  N['kanae_ch2_06'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「三号個体は、非効率の中心にいます。これは意見ではなくて、計測です」',
      en: '"Subject Three sits at the center of inefficiency. That is not opinion. It is measurement."'
    },
    next: 'kanae_ch2_07'
  };
  N['kanae_ch2_07'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '窓の外では給餌の時間だ。彼女の指は、送信キーの上から動かない。',
      en: 'Outside the window it was feeding time. Her finger did not move off the send key.'
    },
    choices: [
      { text: { ja: '「非効率で結構。この夜は効率で回ってない」', en: '"This night never ran on efficiency."' }, aff: { kanae: 5 }, next: 'kanae_ch2_08' },
      { text: { ja: '「書く前に、僕の話も聞いてくれ」', en: '"Hear me out before you write."' }, aff: { kanae: 2 }, next: 'kanae_ch2_08' },
      { text: { ja: '「その行を、消してくれ」', en: '"Delete that line. That is all."' }, aff: { kanae: -3 }, next: 'kanae_ch2_09' }
    ]
  };
  N['kanae_ch2_08'] = {
    speaker: { who: 'kanae', sprite: 'smile', pos: 'center' },
    effect: { aff: { kanae: 2 } },
    text: {
      ja: '「面白い返答です。……観測を継続します。三号個体の評価欄は、空けておきます」',
      en: '"An interesting answer. ...Observation continues. I will leave the rating field for Subject Three blank."'
    },
    next: 'kanae_ch2_10'
  };
  N['kanae_ch2_09'] = {
    speaker: { who: 'kanae', sprite: 'sad', pos: 'center' },
    text: {
      ja: '「削除はできません。私は運営側の人間なので。そこだけは、曲げられません」',
      en: '"I cannot delete it. I work for the closing office. That much I will not bend."'
    },
    next: 'kanae_ch2_10'
  };
  N['kanae_ch2_10'] = {
    speaker: { who: 'narration' },
    scene: { day: 6, time: 'night' },
    bg: 'whale_tank', bgm: 'night',
    text: {
      ja: '大型水槽の前で、彼女は夜ごとの生体記録を並べた。指が、ある行で止まる。',
      en: 'Before the great tank she lined up her nightly counts of the animals. Her finger stopped on one row.'
    },
    next: 'kanae_ch2_11'
  };
  N['kanae_ch2_11'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「矛盾です。夜に動かしたほうが、魚は生きている。送電を止めれば、数日で崩れます」',
      en: '"A contradiction. The fish live better when the water runs at night. Cut the power and they collapse in days."'
    },
    next: 'kanae_ch2_12'
  };
  N['kanae_ch2_12'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '彼女の数字は、彼女の結論と逆の方向を向き始めていた。',
      en: 'Her numbers had begun pointing away from her own conclusion.'
    },
    choices: [
      { text: { ja: '「観測結果として、添付してくれ」', en: '"Attach it as an observation result."' }, aff: { kanae: 4 }, addFlag: 'kanae-append', require: { flag: 'kanae-trust' }, next: 'kanae_ch2_13' },
      { text: { ja: '「そのまま、正直に書いてくれ」', en: '"Write it honestly, as it is."' }, aff: { kanae: 1 }, next: 'kanae_ch2_13' },
      { text: { ja: '「そのページ、破ってくれるか」', en: '"Can you tear out that page?"' }, aff: { kanae: -3 }, next: 'kanae_ch2_14' }
    ]
  };
  N['kanae_ch2_13'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    effect: { aff: { kanae: 2 } },
    text: {
      ja: '「添付欄に書きます。本文には出しません。……それが、私の出せる限界です」',
      en: '"I will put it in the appendix, not the body of the report. ...That is the most I can give."'
    },
    next: 'kanae_ch2_15'
  };
  N['kanae_ch2_14'] = {
    speaker: { who: 'kanae', sprite: 'sad', pos: 'center' },
    text: {
      ja: '「本文には書きません。……それ以上を、望まないでください」',
      en: '"I will not write it in the body. ...Please do not ask for more than that."'
    },
    next: 'kanae_ch2_15'
  };
  N['kanae_ch2_15'] = {
    speaker: { who: 'narration' },
    scene: { day: 9, time: 'evening' },
    bg: 'shore_rain', bgm: 'tense',
    text: {
      ja: '第九夜、雨。彼女は放水路の水温を測っていた。傘もささず、端末を濡らして。',
      en: 'Night nine, rain. She measured the temperature of the outflow channel, no umbrella, tablet getting wet.'
    },
    next: 'kanae_ch2_16'
  };
  N['kanae_ch2_16'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '手書きの記録用紙が雨に打たれ、インクが滲んだ。彼女は拭おうともしなかった。',
      en: 'Rain struck the handwritten sheet and the ink bled out. She did not even try to wipe it.'
    },
    next: 'kanae_ch2_17'
  };
  N['kanae_ch2_17'] = {
    speaker: { who: 'kanae', sprite: 'sad', pos: 'center' },
    text: {
      ja: '「滲みました。数字が、読めなくなります。……消えないのは、見たことだけですね」',
      en: '"It bled. The numbers cannot be read anymore. ...Only what I saw will not wash away."'
    },
    next: 'kanae_ch2_18'
  };
  N['kanae_ch2_18'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '彼女は濡れた用紙を両手で押さえた。人の手への渡し方すら、知らない顔だった。',
      en: 'She pressed both hands onto the wet sheet, wearing the face of someone who never learned how to hand anything to a person.'
    },
    choices: [
      { text: { ja: '「預かる。写して、残すから」', en: '"Let me keep it. I will copy it."' }, aff: { kanae: 5 }, addFlag: 'kanae-log', next: 'kanae_ch2_19' },
      { text: { ja: '「取り直せばいい。デジタルで」', en: '"Re-take it. On the tablet."' }, next: 'kanae_ch2_19' },
      { text: { ja: '「もう帰ろう。風邪をひく」', en: '"Let us go. You will catch cold."' }, aff: { kanae: -2 }, next: 'kanae_ch2_20' }
    ]
  };
  N['kanae_ch2_19'] = {
    speaker: { who: 'kanae', sprite: 'blush', pos: 'center' },
    effect: { aff: { kanae: 3 } },
    text: {
      ja: '「上書きしないでください。あなたの字で、ここに足してください。……二人分の記録になります」',
      en: '"Do not overwrite it. Add your own handwriting here. ...Then it becomes a record of two people."'
    },
    next: 'kanae_ch2_21'
  };
  N['kanae_ch2_20'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「……観測は続けます。体調はデータになりませんから。そこが、おかしいのです」',
      en: '"...I will keep observing. Health never becomes data. That is the flaw right there."'
    },
    next: 'kanae_ch2_21'
  };
  N['kanae_ch2_21'] = {
    speaker: { who: 'narration' },
    scene: { day: 14, time: 'night' },
    bg: 'hall_night', bgm: 'tense',
    text: {
      ja: '第十四夜。彼女の端末に新しい行が増えていた。深夜開館、未承認、非効率なノイズ。',
      en: 'Night fourteen. A new line had appeared on her tablet. Midnight opening. Unapproved. Inefficient noise.'
    },
    next: 'kanae_ch3_01'
  };

  /* ============================================================
     第三章　深夜開館（Day 16-22 / 24ノード / gate 1個）
     ============================================================ */
  N['kanae_ch3_01'] = {
    chapterTitle: { ja: '第三章　深夜開館', en: 'Chapter 3: Midnight Aquarium' },
    bg: 'hall_night', bgm: 'tense',
    scene: { day: 16, time: 'night' },
    wait: 3500,
    text: {
      ja: '第十六夜。僕の案が、彼女の報告書の一行にされていた。',
      en: 'Night sixteen. My idea had already become one line in her report.'
    },
    next: 'kanae_ch3_02'
  };
  N['kanae_ch3_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '「深夜開館、未承認。想定来場者三十八名。非効率なノイズ」乾いた筆跡だった。',
      en: '"Midnight opening, unapproved. Expected attendance thirty-eight. Inefficient noise." Dry, even handwriting.'
    },
    next: 'kanae_ch3_03'
  };
  N['kanae_ch3_03'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「指導官が今夜から夜間回路を落とします。三日続けば、この館は夜に死にます」',
      en: '"My supervisor is cutting the night circuit starting tonight. Three nights off and this building dies after dark."'
    },
    next: 'kanae_ch3_04'
  };
  N['kanae_ch3_04'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「そのノイズは、僕が出した案です。深夜開館を、今夜やりたかった」',
      en: '"That noise is my idea. I wanted to run the midnight opening tonight."'
    },
    next: 'kanae_ch3_05'
  };
  N['kanae_ch3_05'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '雨上がりの館で、彼女は返事を待たずに端末の蓋を閉じた。',
      en: 'In the hall still damp from rain, she closed the tablet lid without waiting for an answer.'
    },
    choices: [
      { text: { ja: '「観測者として、来てくれ」', en: '"Come as an observer, then."' }, aff: { kanae: 5 }, addFlag: 'kanae-ally', next: 'kanae_ch3_06' },
      { text: { ja: '「報告は、君の判断に任せる」', en: '"The report is your call."' }, aff: { kanae: 2 }, next: 'kanae_ch3_06' },
      { text: { ja: '「君を信じた僕が、馬鹿だった」', en: '"I was a fool to trust you."' }, aff: { kanae: -4 }, next: 'kanae_ch3_07' }
    ]
  };
  N['kanae_ch3_06'] = {
    speaker: { who: 'kanae', sprite: 'smile', pos: 'center' },
    effect: { aff: { kanae: 2 } },
    text: {
      ja: '「観測員として加わります。対象には、私自身も入れるので」',
      en: '"I will join as an observer. I intend to include myself among the subjects."'
    },
    next: 'kanae_ch3_08'
  };
  N['kanae_ch3_07'] = {
    speaker: { who: 'kanae', sprite: 'sad', pos: 'center' },
    text: {
      ja: '「……では、記録から外れます。私は観測の道具ですから」',
      en: '"...Then I will step out of the record. I am only an instrument of observation."'
    },
    next: 'kanae_ch3_08'
  };
  N['kanae_ch3_08'] = {
    speaker: { who: 'narration' },
    scene: { day: 17, time: 'evening' },
    bg: 'backyard', bgm: 'day',
    text: {
      ja: '準備は密かだった。提灯、段ボールの看板、手のひらから手へ渡っていく匿名の告知。',
      en: 'The preparation was secret. Paper lanterns, a cardboard sign, flyers passed from palm to palm without a name.'
    },
    next: 'kanae_ch3_09'
  };
  N['kanae_ch3_09'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「準備工数四十時間。想定来場三十八名。数字は、まだ否定的です」',
      en: '"Forty hours of setup. Thirty-eight expected visitors. The numbers still say no."'
    },
    next: 'kanae_ch3_10'
  };
  N['kanae_ch3_10'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「それでもやります。誰にも見せないまま終わらせたくないんです」',
      en: '"We do it anyway. I refuse to let it end without anyone ever seeing this."'
    },
    next: 'kanae_ch3_11'
  };
  N['kanae_ch3_11'] = {
    speaker: { who: 'narration' },
    scene: { day: 18, time: 'night' },
    bg: 'jelly_hall', bgm: 'night',
    text: {
      ja: '第十八夜、彼女は手書きのノートを持ってきた。数字の横に、言葉が増えていた。',
      en: 'Night eighteen. She brought the handwritten notebook. Beside the numbers, words had multiplied.'
    },
    next: 'kanae_ch3_12'
  };
  N['kanae_ch3_12'] = {
    speaker: { who: 'narration' },
    text: {
      ja: 'ノートの最後の頁が、何も書かれていないまま開かれていた。',
      en: 'The last page of the notebook lay open, still with nothing written on it.'
    },
    choices: [
      { text: { ja: '「僕も、この頁に書く」', en: '"I will write on this page too."' }, aff: { kanae: 5 }, require: { flag: 'kanae-log' }, next: 'kanae_ch3_13' },
      { text: { ja: '「端末にもコピーを残しておこう」', en: '"Keep a copy on the tablet as well."' }, aff: { kanae: 1 }, next: 'kanae_ch3_13' },
      { text: { ja: '「今夜のことだから、残さないでおく」', en: '"Let us leave this night unrecorded."' }, aff: { kanae: -3 }, next: 'kanae_ch3_14' }
    ]
  };
  N['kanae_ch3_13'] = {
    speaker: { who: 'kanae', sprite: 'smile', pos: 'center' },
    effect: { aff: { kanae: 3 }, addFlag: 'kanae-log' },
    text: {
      ja: '「上書き禁止です。……二人分の字になりました。訂正も、禁止ですから」',
      en: '"Overwriting is forbidden. ...Now it is two people in handwriting. Corrections are forbidden too."'
    },
    next: 'kanae_ch3_15'
  };
  N['kanae_ch3_14'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「記録しないなら、その夜は起きません。起こらなかったことになるんです」',
      en: '"If you do not record it, that night never happens. It becomes something that never occurred."'
    },
    next: 'kanae_ch3_15'
  };
  N['kanae_ch3_15'] = {
    speaker: { who: 'narration' },
    scene: { day: 19, time: 'night' },
    bg: 'street_night', bgm: 'tense',
    text: {
      ja: '第十九夜。配電盤には署名入りの停電札。告知の貼り紙は、雨でも剥がれなかった。',
      en: 'Night nineteen. A signed power-cut tag hung on the breaker panel. The flyers would not peel off, even in rain.'
    },
    next: 'kanae_ch3_16'
  };
  N['kanae_ch3_16'] = {
    speaker: { who: 'other', name: { ja: '指導官', en: 'Supervisor' } },
    text: {
      ja: '「塩谷インターン。深夜に館を開ける計画を、私は聞いているぞ」',
      en: '"Intern Shioya. I have heard about a plan to open the building at midnight."'
    },
    next: 'kanae_ch3_17'
  };
  N['kanae_ch3_17'] = {
    speaker: { who: 'kanae', sprite: 'shock', pos: 'center' },
    text: {
      ja: '「私は、まだ何も提出していません。……提出は、していません」',
      en: '"I have submitted nothing yet. ...I have not submitted it."'
    },
    next: 'kanae_ch3_18'
  };
  N['kanae_ch3_18'] = {
    speaker: { who: 'narration' },
    scene: { day: 20, time: 'evening' },
    bg: 'office', bgm: 'night',
    text: {
      ja: '第二十夜、開館当日。提灯に火が入り、町の人たちが通用口に並び始めていた。',
      en: 'Night twenty, opening night. The lanterns were lit, and townspeople were already lining up at the staff gate.'
    },
    next: 'kanae_ch3_19'
  };
  N['kanae_ch3_19'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '彼女は端末を開いたまま、僕のほうを向いた。報告書の提出まで、あともう少しだ。',
      en: 'She turned toward me with the tablet still open. Only minutes left before the report deadline.'
    },
    choices: [
      { text: { ja: '「最初の一行を、君に書かせてくれ」', en: '"You write the first line tonight."' }, aff: { kanae: 6 }, next: 'kanae_ch3_20' },
      { text: { ja: '「隣にいてくれれば、十分です」', en: '"Standing beside you is enough."' }, aff: { kanae: 3 }, next: 'kanae_ch3_20' },
      { text: { ja: '「君はここで待っていてくれ」', en: '"Please wait here."' }, aff: { kanae: -1 }, next: 'kanae_ch3_21' }
    ]
  };
  N['kanae_ch3_20'] = {
    speaker: { who: 'kanae', sprite: 'blush', pos: 'center' },
    effect: { aff: { kanae: 3 } },
    text: {
      ja: '「最初の一行……書き直します。数字じゃなくて、書けるもので」',
      en: '"The first line ... I will rewrite it. In something I can actually write, not in numbers."'
    },
    next: 'kanae_ch3_22'
  };
  N['kanae_ch3_21'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「現場はあなたですね。私は端末の前に残ります。……それが役割です」',
      en: '"You take the floor, then. I will stay here by the tablet. ...That is my role."'
    },
    next: 'kanae_ch3_22'
  };
  N['kanae_ch3_22'] = {
    speaker: { who: 'narration' },
    scene: { day: 20, time: 'night' },
    bg: 'festival_night',
    text: {
      ja: '二十三時五十分。通用口の列が提灯で揺れていた。彼女の指が、送信ボタンの上で止まる。',
      en: 'Twenty-three fifty. The queue at the staff gate swayed with lantern light. Her finger stopped over the send button.'
    },
    next: 'kanae_ch3_23'
  };
  N['kanae_ch3_23'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「報告書は、今から送れます。……回路の鍵は、私のポケットにあります」',
      en: '"The report can be sent right now. ...The key to the circuit is in my pocket."'
    },
    next: 'kanae_ch3_24'
  };
  N['kanae_ch3_24'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '三週間、彼女が何を書いてきたのか。それだけが、今夜の明かりを決めた。',
      en: 'What she had chosen to write across three weeks. That alone would decide the lights of tonight.'
    },
    gate: {
      minGood: 40, minNormal: 20,
      good: 'kanae_end_good',
      normal: 'kanae_end_normal',
      bad: 'kanae_end_bad'
    }
  };

  /* ============================================================
     GOOD END　手書きの観測記録（10ノード）
     ============================================================ */
  N['kanae_end_good'] = {
    speaker: { who: 'narration' },
    cg: 'kanae_end_good',
    bg: 'festival_night', bgm: 'warm',
    scene: { day: 20, time: 'night' },
    effect: { addFlag: 'kanae-handlog' },
    text: {
      ja: '彼女は端末の蓋を、音を立てて閉じた。送信ボタンは、暗いままだった。',
      en: 'She shut the tablet lid with a deliberate snap. The send button went dark.'
    },
    next: 'kanae_end_good_02'
  };
  N['kanae_end_good_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '回路の鍵が僕の手に渡り、配電盤で三段目のブレーカーが音高く上がった。',
      en: 'The circuit key passed into my hand, and the third breaker threw up at the panel with a crack.'
    },
    next: 'kanae_end_good_03'
  };
  N['kanae_end_good_03'] = {
    speaker: { who: 'kanae', sprite: 'smile', pos: 'center' },
    text: {
      ja: '「報告は後です。今夜が先です。……観測員、塩谷叶恵、配置につきました」',
      en: '"The report comes later. Tonight comes first. ...Observer Kanae Shioya, in position."'
    },
    next: 'kanae_end_good_04'
  };
  N['kanae_end_good_04'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '明かりの戻った水槽の前を、提灯の列が泳いだ。深夜の水族館に、人が入った。',
      en: 'A procession of lanterns swam past the relit tanks. People walked into the midnight aquarium.'
    },
    next: 'kanae_end_good_05'
  };
  N['kanae_end_good_05'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「見てろよ。この館は、まだ夜のままだ。走り続けている」',
      en: '"Watch this. The building is still running, still fully in the night."'
    },
    next: 'kanae_end_good_06'
  };
  N['kanae_end_good_06'] = {
    speaker: { who: 'kanae', sprite: 'smile', pos: 'center' },
    text: {
      ja: '「記録します。観測記録三号。本館、二十三時五十五分、開いていました」',
      en: '"Logging. Observation entry three. Main hall, twenty-three fifty-five: open."'
    },
    next: 'kanae_end_good_07'
  };
  N['kanae_end_good_07'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '手書きの三ページ。数字のとなりに、僕たちの字が並んだ。端末は一晩じゅう閉じたままだった。',
      en: 'Three handwritten pages, our handwriting lined up beside the figures. The tablet stayed shut the entire night.'
    },
    next: 'kanae_end_good_08'
  };
  N['kanae_end_good_08'] = {
    speaker: { who: 'other', name: { ja: '館長', en: 'Director' } },
    text: {
      ja: '「こんな夜があったなんてな。記録に残してくれて、ありがとう」',
      en: '"I had no idea a night like this existed. Thank you for writing it down."'
    },
    next: 'kanae_end_good_09'
  };
  N['kanae_end_good_09'] = {
    speaker: { who: 'kanae', sprite: 'blush', pos: 'center' },
    text: {
      ja: '「三号個体。……番号は、やめます。今夜で、名前を記録に返します」',
      en: '"Subject Three. ...I am retiring the number. Tonight I give the name back to the record."'
    },
    next: 'kanae_end_good_10'
  };
  N['kanae_end_good_10'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '閉館は来秋のままだ。それでもあの夜は、僕たちの手で記録された。',
      en: 'The closing still waits next autumn. But that night was written down by our own hands.'
    },
    end: { type: 'good', title: { ja: '手書きの観測記録', en: 'Handwritten Observations' } }
  };

  /* ============================================================
     NORMAL END　ノイズの報告（9ノード）
     ============================================================ */
  N['kanae_end_normal'] = {
    speaker: { who: 'narration' },
    cg: 'kanae_end_normal',
    bg: 'festival_night', bgm: 'night',
    scene: { day: 20, time: 'night' },
    text: {
      ja: '提出の通知音が、提灯の火よりも明るく、この夜でいちばん大きく聞こえた。',
      en: 'The submission chime sounded brighter than the lantern flames, the loudest thing of that night.'
    },
    next: 'kanae_end_normal_02'
  };
  N['kanae_end_normal_02'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「提出しました。……それでも深夜開館は、続いていますね」',
      en: '"Submitted. ...And still, the midnight opening continues."'
    },
    next: 'kanae_end_normal_03'
  };
  N['kanae_end_normal_03'] = {
    speaker: { who: 'narration' },
    text: {
      ja: 'ブレーカーは上がった。客は来た。明かりは、たしかに灯った。',
      en: 'The breakers came up. Visitors came. The lights truly burned.'
    },
    next: 'kanae_end_normal_04'
  };
  N['kanae_end_normal_04'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「ありがとう、と書いていいのか。君の報告で、この夜は残るんだ」',
      en: '"Am I allowed to say thank you? Your report is what will keep this night on file."'
    },
    next: 'kanae_end_normal_05'
  };
  N['kanae_end_normal_05'] = {
    speaker: { who: 'kanae', sprite: 'sad', pos: 'center' },
    text: {
      ja: '「事実なので、どちらでも。私は数字で、ノイズがあると報告しました」',
      en: '"It is a fact, so either is fine. I reported in numbers that the noise exists."'
    },
    next: 'kanae_end_normal_06'
  };
  N['kanae_end_normal_06'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '彼女の端末は開いたままだった。手書きの欄は、最後まで空いた。',
      en: 'Her tablet stayed open. The field for handwriting stayed empty until the last.'
    },
    next: 'kanae_end_normal_07'
  };
  N['kanae_end_normal_07'] = {
    speaker: { who: 'narration' },
    scene: { day: 22, time: 'morning' },
    bg: 'office', bgm: 'day',
    text: {
      ja: '最終日の管理人室は空で、机には印刷済みの報告書が一通だけ残っていた。',
      en: 'On her last day the guard room was empty, with one printed report left on the desk.'
    },
    next: 'kanae_end_normal_08'
  };
  N['kanae_end_normal_08'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「価値がない、とは書きませんでした。そこだけは、読めば分かります」',
      en: '"I did not write that it was worthless. Read it and you will find that much."'
    },
    next: 'kanae_end_normal_09'
  };
  N['kanae_end_normal_09'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '深夜開館は成功した。彼女の記録は、数字のままで運営に届いた。',
      en: 'The midnight opening succeeded. Her record reached the office still only numbers.'
    },
    end: { type: 'normal', title: { ja: 'ノイズの報告', en: 'Reported as Noise' } }
  };

  /* ============================================================
     BAD END　消えた三号個体（7ノード）
     ============================================================ */
  N['kanae_end_bad'] = {
    speaker: { who: 'narration' },
    cg: 'kanae_end_bad',
    bg: 'hall_night', bgm: 'tense',
    scene: { day: 20, time: 'night' },
    text: {
      ja: '二十三時、端末の通知が一度光った。同時に、回廊の照明が落ちた。',
      en: 'At twenty-three hundred her tablet flashed once. At the same instant the corridor lights dropped.'
    },
    next: 'kanae_end_bad_02'
  };
  N['kanae_end_bad_02'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '提灯に火がつかない。通用口は開かず、列は雨の街道に溶けていった。',
      en: 'The lanterns never caught fire. The staff gate stayed shut, and the queue dissolved into the wet street.'
    },
    next: 'kanae_end_bad_03'
  };
  N['kanae_end_bad_03'] = {
    speaker: { who: 'kanae', sprite: 'normal', pos: 'center' },
    text: {
      ja: '「報告しました。……これが、私の仕事です。数字は、もう届きました」',
      en: '"I reported it. ...That is my job. The numbers are already delivered."'
    },
    next: 'kanae_end_bad_04'
  };
  N['kanae_end_bad_04'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '「僕たちの夜は、君の中で数字にしかならなかったのか」',
      en: '"Was our night nothing but a number inside you, after all?"'
    },
    next: 'kanae_end_bad_05'
  };
  N['kanae_end_bad_05'] = {
    speaker: { who: 'kanae', sprite: 'sad', pos: 'center' },
    effect: { delFlag: 'kanae-log' },
    text: {
      ja: '「三号個体、観測終了。……記録は消します。持ち帰れるのは、数字だけなので」',
      en: '"Subject Three, observation ended. ...I will delete the record. Only numbers are mine to carry home."'
    },
    next: 'kanae_end_bad_06'
  };
  N['kanae_end_bad_06'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '実習証も机に残して、彼女は夜の水族館を出た。扉の向こうで、モーターが止まった。',
      en: 'She left her intern badge on the desk and walked out of the night aquarium. Beyond the door, the pumps stopped.'
    },
    next: 'kanae_end_bad_07'
  };
  N['kanae_end_bad_07'] = {
    speaker: { who: 'narration' },
    text: {
      ja: '深夜開館は、開かないまま終わった。守衛ノートに、一行だけ僕が書いた。',
      en: 'The midnight aquarium ended without ever opening. I wrote one line in the guard log myself.'
    },
    end: { type: 'bad', title: { ja: '消えた三号個体', en: 'Subject Three, Discontinued' } }
  };
})(window);
