/* ============================================================
   共通ルート（プロローグ）
   『真夜中のアクアリウム』 / "Midnight Aquarium"
   ------------------------------------------------------------
   閉館内定の渚崎マリンパーク・アクアリウム。浪人中のカイは
   夏休み、夜間警備のバイトを始める。守衛ノートには一行——
   「夜の間、水族館は生きている」。
   終盤の charSelect ノードからキャラルートへ分岐する。
   ============================================================ */
(function (G) {
  'use strict';
  G.STORY = G.STORY || {};
  G.STORY.nodes = G.STORY.nodes || {};
  G.STORY.characters = G.STORY.characters || {};
  var N = G.STORY.nodes;

  G.STORY.entry = 'com_01';

  N['com_01'] = {
    chapterTitle: { ja: 'プロローグ　閉館前の夏', en: 'Prologue — Summer Before the Doors Close' },
    scene: { day: 1, time: 'evening' },
    bg: 'hall_day',
    bgm: 'day',
    text: {
      ja: '渚崎マリンパーク・アクアリウムは、今秋、閉館する。三十八年を経た水槽は、まだ嘘みたいに青かった。',
      en: 'The Nagisaki Marine Park Aquarium closes this autumn. Its thirty-eight-year-old tanks were still blue, blue as if in a lie.'
    },
    next: 'com_02'
  };

  N['com_02'] = {
    text: {
      ja: '浪人一年目の夏、僕は故郷のこの水族館で、夜間警備のバイトを始めた。誰も見に来ない館の、誰もいない時間を監視する仕事。',
      en: 'In the first summer of my gap year, I took a night-security job at my hometown aquarium — to watch over the hours no one visits.'
    },
    next: 'com_03'
  };

  N['com_03'] = {
    bg: 'office',
    bgm: 'night',
    speaker: { who: 'other', name: { ja: '守衛長', en: 'Head Guard' } },
    text: {
      ja: '「巡回は三時と五時。それと——守衛ノートは読むこと。先代たちが残した“ルール”じゃなくて“記録”だからな」',
      en: '"Patrol at three and five. And read the guard log. It isn\'t the old keepers\' rules — it\'s their record."'
    },
    next: 'com_04'
  };

  N['com_04'] = {
    bg: 'hall_night',
    text: {
      ja: '最初の夜、消灯した大水槽だけが青く光っていた。フィルターの低い唸りのなかに、たしかに——呼吸のある音がした。',
      en: 'On my first night, only the great darkened tank glowed blue. Inside the low hum of the filters, there was unmistakably the sound of breathing.'
    },
    next: 'com_05'
  };

  N['com_05'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '（守衛ノートの最初のページに、インクのかすれた一行。——「夜の間、水族館は生きている」）',
      en: '(On the first page of the guard log, in faded ink, one line: "Through the night, the aquarium is alive.")'
    },
    next: 'com_06'
  };

  N['com_06'] = {
    bg: 'tank_corridor',
    text: {
      ja: 'アーチ水槽のトンネルに、人の影があった。閉館済みの館に、鍵持ちは私ひとりのはずなのに。',
      en: 'In the arch of the tunnel tank, there was a human shadow. I was supposed to be the only person holding a key.'
    },
    choices: [
      { text: { ja: '声をかける前に、足音を消す', en: 'Quiet my steps before speaking' }, addFlag: 'com-quiet', next: 'com_07' },
      { text: { ja: '「見回りの時間です」と照明をつける', en: '"Patrol time," and switch on the lights' }, addFlag: 'com-light', next: 'com_08' }
    ]
  };

  N['com_07'] = {
    text: {
      ja: '暗がりで観察すると、影は慣れた手つきで水槽を磨いていた。敵じゃない。だが、部外者だ。',
      en: 'Watching from the dark, I saw the shadow polishing the glass with practiced hands. Not an enemy — but an intruder.'
    },
    next: 'com_09'
  };

  N['com_08'] = {
    text: {
      ja: '照明の音ひとつで、影は水槽の影へ溶けた。走らない。慣れている。この館では、光も音も正直すぎる。',
      en: 'At the sound of the lights, the shadow dissolved into the tank\'s shadow. No running — just practice. In this building, light and sound are too honest.'
    },
    next: 'com_09'
  };

  N['com_09'] = {
    bg: 'shore_night',
    bgm: 'night',
    scene: { day: 2, time: 'night' },
    text: {
      ja: '翌夜、波止場で缶コーヒーを飲みながら、僕は考えた。閉館まで、この夜を守るのは誰だ、と。',
      en: 'The next night, with canned coffee at the pier, I thought: until the closing day, whose job is it to keep these nights?'
    },
    next: 'com_10'
  };

  N['com_10'] = {
    speaker: { who: 'protagonist' },
    text: {
      ja: '（閉館の前に、一度だけ——夜の水族館を、誰にも見せてやろう。深夜開館。僕にも、鍵はある）',
      en: '(Before the doors close forever, let\'s show the night aquarium to someone — just once. A midnight opening. I, too, have a key.)'
    },
    next: 'com_11'
  };

  N['com_11'] = {
    text: {
      ja: 'その計画には、協力者が要る。夜ごと館に通う、あの影たちのうち、誰かと。',
      en: 'The plan needed an ally. One of those shadows — whoever kept returning to the building each night.'
    },
    charSelect: true
  };
})(window);
