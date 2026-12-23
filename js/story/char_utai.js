/* ============================================================
   『真夜中のアクアリウム』 / "Midnight Aquarium"
   キャラールート: 九条 詩 / Utai Kujou（19・元ローカルアイドル）
   ------------------------------------------------------------
   テーマカラー #ff7ac6
   選択肢評価軸: 彼女の「声」を商品でなく声として聴けるか
   ノード数: CH1 16 / CH2 20 / CH3 22（gate 1個）
             good 10 / normal 8 / bad 6  = 合計 82
   ============================================================ */
(function (G) {
  'use strict';

  G.STORY = G.STORY || {};
  G.STORY.nodes = G.STORY.nodes || {};
  G.STORY.characters = G.STORY.characters || {};

  var N = G.STORY.nodes;

  /* テキスト helper: {ja,en} を組むだけの関数 */
  function T(ja, en) { return { ja: ja, en: en }; }
  /* speaker helper */
  function U(sprite, pos) { return { who: "utai", sprite: sprite, pos: pos || "center" }; }
  function P() { return { who: "protagonist" }; }
  function O(ja, en) { return { who: "other", name: T(ja, en) }; }

  /* ============================================================
     character 定義
     ============================================================ */
  G.STORY.characters.utai = {
    id: "utai",
    name: { ja: "九条 詩", en: "Utai Kujou" },
    title: { ja: "元ローカルアイドル・案内の声", en: "Former Local Idol & The Aquarium's Voice" },
    color: "#ff7ac6",
    intro: {
      ja: "この町の英雄だった少女。消灯後の水族館で、流すための案内マイクを勝手に吹き込んでいる。",
      en: "The town's old hero. After lights-out she records the aquarium's guided announcements on a mic she never plays back."
    },
    sprites: {
      normal: "utai_normal", smile: "utai_smile", sad: "utai_sad",
      shock: "utai_shock", blush: "utai_blush"
    },
    entry: "utai_ch1_01",
    gate: { minGood: 52, minNormal: 10 }
  };

  /* ============================================================
     第一章（day 1-3）／録音だけの案内人　16ノード
     ============================================================ */
  N["utai_ch1_01"] = {
    chapterTitle: T("第一章　録音だけの案内人", "Chapter 1　A Guide Nobody Hears"),
    text: T("閉館が決まった水族館は、夜だけ息を続けている。守衛ノートにそう書いたのは、僕より前の人だ。",
            "The aquarium is set to close this autumn, yet at night it keeps breathing. The line in the guard log was written before my shift."),
    speaker: null, bg: "hall_night", bgm: "night",
    scene: { day: 1, time: "night" }, wait: 3500, next: "utai_ch1_02"
  };
  N["utai_ch1_02"] = {
    text: T("夏休み最初の夜。盗難は一件もない。夜間警備が守るのは、水槽のポンプと、静寂だけだった。",
            "First night of summer break. Nothing has ever been stolen. Night security guards the pumps, and the silence."),
    speaker: null, bg: "tank_corridor",
    scene: { day: 1, time: "night" }, next: "utai_ch1_03"
  };
  N["utai_ch1_03"] = {
    text: T("クラゲ大水槽の前で、案内放送のアンプだけが通電していた。RECと書かれた赤いランプが点滅している。",
            "In front of the jellyfish tank, only the announcement amp is powered. A red REC lamp keeps blinking."),
    speaker: null, bg: "tank_corridor",
    scene: { day: 1, time: "night" }, next: "utai_ch1_04"
  };
  N["utai_ch1_04"] = {
    text: T("「――渚崎水族館、本日は、皆さんのご来館を……」監視ヘッドホンから少女の声がした。誰もいない館で。",
            "“Nagisaki Aquarium, today we welcome every one of you—” A girl's voice in the monitor headphones. In a building with no one in it."),
    speaker: null, bg: "jelly_hall",
    scene: { day: 1, time: "night" }, next: "utai_ch1_05"
  };
  N["utai_ch1_05"] = {
    text: T("水槽の縁に腰かけた少女が、マイクを口元に倒していた。ガラスに映る顔くらいは、僕も知っていた。",
            "A girl sat on the tank's rim with the mic tilted to her mouth. The face in the glass was one even I recognised."),
    speaker: null, bg: "jelly_hall",
    scene: { day: 1, time: "night" }, next: "utai_ch1_06"
  };
  N["utai_ch1_06"] = {
    text: T("「九条詩です。……この町で、ちょっとだけ有名だったやつ。警備員さん、私を止めます？」",
            "“Utai Kujou. The girl who was briefly famous around here. Are you here to stop me, guard-san?”"),
    speaker: U("smile"), bg: "jelly_hall",
    scene: { day: 1, time: "night" }, next: "utai_ch1_07"
  };
  N["utai_ch1_07"] = {
    text: T("「館の声は私だったんです。だから声だけは残したくて。流すつもりは、ありません」彼女は待った。",
            "“I used to be this aquarium's voice. So I wanted to keep the voice. I never meant to play it back.” She waited for my answer."),
    speaker: U("normal"), bg: "jelly_hall",
    scene: { day: 1, time: "night" },
    choices: [
      { text: T("聞かせてくれ。この館の声だ", "Let me hear it. The aquarium's voice."),
        aff: { utai: 5 }, addFlag: "utai-listener", next: "utai_ch1_08" },
      { text: T("ルールですから、消します", "Rules say I must erase this."),
        next: "utai_ch1_09" },
      { text: T("館長に預けた方がいいと思う", "The director should keep these files."),
        aff: { utai: -4 }, next: "utai_ch1_09" }
    ]
  };
  N["utai_ch1_08"] = {
    text: T("「変な人。聞いてくれた人、ここで会った中じゃ警備員の君だけ」彼女は初めて、再生ボタンを押した。",
            "“Strange person. You're the only one here who ever asked to listen.” For the first time, she pressed play."),
    speaker: U("blush"), bg: "jelly_hall", effect: { aff: { utai: 3 } },
    scene: { day: 1, time: "night" }, next: "utai_ch1_10"
  };
  N["utai_ch1_09"] = {
    text: T("声は止まった。彼女はマイクを丁寧に元の位置へ戻し、自分の足元だけを見ていた。水音だけが戻る。",
            "The voice stopped. She set the mic back precisely where it belonged and looked only at her feet. Only the water kept sounding."),
    speaker: null, bg: "jelly_hall",
    scene: { day: 1, time: "night" }, next: "utai_ch1_10"
  };
  N["utai_ch1_10"] = {
    text: T("翌夜、彼女はまた来ていた。昨日の案内を、まるで最初からやり直すように、もう一度吹き込んでいた。",
            "The next night she came back. She re-recorded the same tour, as if starting the whole day over from the beginning."),
    speaker: null, bg: "whale_tank",
    scene: { day: 2, time: "night" }, next: "utai_ch1_11"
  };
  N["utai_ch1_11"] = {
    text: T("「流したら、使われる。使われると、声じゃなくなるんです」――だから、と彼女は僕を見た。",
            "“Once it's played, it gets used. Used, and it stops being a voice.” That was her reason. She looked at me for one."),
    speaker: U("normal"), bg: "whale_tank",
    scene: { day: 2, time: "night" },
    choices: [
      { text: T("届かなくていい。僕は聞いてる", "It needn't reach anyone. I hear you."),
        aff: { utai: 5 }, addFlag: "utai-listener", next: "utai_ch1_12" },
      { text: T("……どっちでもいいと思う", "...I honestly don't see it either way."),
        aff: { utai: 3 }, next: "utai_ch1_13" },
      { text: T("誰かに聞かせるべきだよ", "Something like this should be heard."),
        aff: { utai: -4 }, next: "utai_ch1_13" }
    ]
  };
  N["utai_ch1_12"] = {
    text: T("「……うん。それでいい。それでいいって言ったの、今日、君が初めて」彼女は続きを録り始めた。",
            "“...Yeah. That's enough. You're the first person today who said that's enough.” She began recording the next section."),
    speaker: U("smile"), bg: "whale_tank", effect: { aff: { utai: 3 } },
    scene: { day: 2, time: "night" }, next: "utai_ch1_14"
  };
  N["utai_ch1_13"] = {
    text: T("彼女は頷いて続きを録った。正解を言えなかったのは僕の方だ。水音が、二人分の間を埋めた。",
            "She nodded and kept recording. I was the one with no right answer. The water filled the space between us."),
    speaker: null, bg: "whale_tank",
    scene: { day: 2, time: "night" }, next: "utai_ch1_14"
  };
  N["utai_ch1_14"] = {
    text: T("「倒れたのは、ここから一番近いステージでした。目が覚めたら声が出なくて、町はそれを引退と呼びました」",
            "“I collapsed on the stage closest to here. When I woke up my voice was gone, and the town called that my retirement.”"),
    speaker: U("sad"), bg: "jelly_hall", bgm: "night",
    scene: { day: 3, time: "night" }, next: "utai_ch1_15"
  };
  N["utai_ch1_15"] = {
    text: T("彼女はマイクを両手で包んで、少し笑った。「警備員さん。私を、なんて呼びます？」",
            "She cupped the mic in both hands and smiled a little. “Guard-san. What would you call me?”"),
    speaker: U("normal"), bg: "jelly_hall",
    scene: { day: 3, time: "night" },
    choices: [
      { text: T("詩", "Utai."),
        aff: { utai: 4 }, addFlag: "utai-first-name", next: "utai_ch1_16" },
      { text: T("九条さん", "Kujou-san."),
        aff: { utai: 3 }, next: "utai_ch1_16" },
      { text: T("伝説のアイドル様", "The legendary idol herself."),
        aff: { utai: -4 }, next: "utai_ch2_01" }
    ]
  };
  N["utai_ch1_16"] = {
    text: T("「名字で呼ばれると、記事の中に戻っちゃうんです」クラゲの光だけが、二人を同じ明るさで照らしていた。",
            "“Called by my surname, I slide back into a news article.” Only the jellyfish light touched us, at the same brightness."),
    speaker: U("blush"), bg: "jelly_hall",
    scene: { day: 3, time: "night" }, next: "utai_ch2_01"
  };

  /* ============================================================
     第二章（day 4-15）／声の流通　20ノード（shore_rain 使用）
     ============================================================ */
  N["utai_ch2_01"] = {
    chapterTitle: T("第二章　声の流通", "Chapter 2　Voice in Circulation"),
    text: T("夜ごとの録音は三十本を越えた。彼女は全館の案内を、閉まる前の順路でやり直していた。",
            "Thirty takes and counting. Night by night she rebuilt the whole tour, following the route as it was before the closing."),
    speaker: null, bg: "hall_night", bgm: "night",
    scene: { day: 4, time: "night" }, wait: 3500, next: "utai_ch2_02"
  };
  N["utai_ch2_02"] = {
    text: T("客のいない通路で、彼女の案内は正確な間を保っていた。僕は誘導の位置に立って、手を挙げて合図した。",
            "In an empty corridor her announcements kept perfect timing. I stood at each guide point and raised my hand to cue her."),
    speaker: null, bg: "tank_corridor",
    scene: { day: 5, time: "night" }, next: "utai_ch2_03"
  };
  N["utai_ch2_03"] = {
    text: T("「ここで一回、息を継ぐんです。昔はここで、客が足を止めた」彼女は胸のあたりに手を当てて言った。",
            "“I take one breath right here. People used to stop walking at this spot.” She put her hand on her chest as she wrote it."),
    speaker: U("normal"), bg: "jelly_hall",
    scene: { day: 6, time: "night" }, next: "utai_ch2_04"
  };
  N["utai_ch2_04"] = {
    text: T("「館、なくなるんでしょ。データ預かってくれませんか。館が消えたら、この声も消えるから」",
            "“The building is disappearing, right? Could you hold the files? When the aquarium goes, this voice goes with it.”"),
    speaker: U("normal"), bg: "office",
    scene: { day: 7, time: "night" },
    choices: [
      { text: T("預からない。ここでしか出ない声だ", "I won't. This voice only exists here."),
        aff: { utai: 5 }, addFlag: "utai-no-copy", next: "utai_ch2_05" },
      { text: T("わかった。僕が預かる", "All right. I'll keep them safe."),
        aff: { utai: 3 }, addFlag: "utai-backup", next: "utai_ch2_06" },
      { text: T("拡散すれば客も来るのでは", "Spread them, and visitors might come."),
        aff: { utai: -5 }, addFlag: "utai-backup", next: "utai_ch2_06" }
    ]
  };
  N["utai_ch2_05"] = {
    text: T("「……声は、ここで出るものか。じゃあ、ここが録音室のままがいいね」彼女はフォルダを閉じた。",
            "“...So a voice belongs to where it's made. Then this place should stay my recording booth.” She closed the folder."),
    speaker: U("smile"), bg: "office", effect: { aff: { utai: 3 } },
    scene: { day: 7, time: "night" }, next: "utai_ch2_07"
  };
  N["utai_ch2_06"] = {
    text: T("僕は録音フォルダごと、守衛室の端末にコピーした。安い保険だとは、このときの僕には思えなかった。",
            "I copied the whole folder to the guard room terminal. Backup, I told myself — cheap insurance, nothing more."),
    speaker: null, bg: "office",
    scene: { day: 7, time: "night" }, next: "utai_ch2_07"
  };
  N["utai_ch2_07"] = {
    text: T("防犯カメラには、昼間に機材室へ入る男が映っていた。かつて協賛ライブを仕切った、元担当の人だった。",
            "The security footage showed a man entering the equipment room at noon. I knew him — her old manager from the sponsor live shows."),
    speaker: null, bg: "office", bgm: "tense",
    scene: { day: 9, time: "night" }, next: "utai_ch2_08"
  };
  N["utai_ch2_08"] = {
    text: T("翌朝、スマホが震え続けた。送られてきた動画に、僕が聴き慣れた案内の声が乗っていた。",
            "By morning my phone would not stop buzzing. A video someone sent carried the guided announcement voice I knew by heart."),
    speaker: P(), bg: "office", bgm: "day",
    scene: { day: 10, time: "morning" }, next: "utai_ch2_09"
  };
  N["utai_ch2_09"] = {
    text: T("「閉館前の奇跡音声」「幻のアイドル健在？」添えられた映像は、消灯後のクラゲ水槽だった。数字は伸び続けた。",
            "“Miracle audio before the closing!” “The phantom idol, still alive?” The clip was my jellyfish hall, lights out. The numbers kept climbing."),
    speaker: null, bg: "hall_day",
    scene: { day: 10, time: "morning" }, next: "utai_ch2_10"
  };
  N["utai_ch2_10"] = {
    text: T("今夜、彼女は来ない。僕は端末を握り直した。声の主は、館の外で数字になっている。",
            "Tonight she isn't coming. I grip the terminal again. The owner of that voice has become a number, outside the building."),
    speaker: P(), bg: "street_night", bgm: "tense",
    scene: { day: 10, time: "evening" },
    choices: [
      { text: T("僕の名前で、消させる", "I'll get it taken down under my name."),
        aff: { utai: 6 }, addFlag: "utai-takedown", next: "utai_ch2_11" },
      { text: T("拡散は追い風だ。告知に使える", "The spread helps us advertise."),
        aff: { utai: -5 }, addFlag: "utai-promo", next: "utai_ch2_12" },
      { text: T("本人が帰るまで待つ", "I'll wait until she comes back."),
        aff: { utai: 3 }, next: "utai_ch2_12" }
    ]
  };
  N["utai_ch2_11"] = {
    text: T("削除依頼の文には、僕の名前を書いた。名前のない声を守るには、誰かの名前が要る。",
            "I signed my own name to every takedown request. To protect a voice with no name, somebody's name has to stand in front."),
    speaker: P(), bg: "street_night", effect: { aff: { utai: 3 } },
    scene: { day: 10, time: "evening" }, next: "utai_ch2_13"
  };
  N["utai_ch2_12"] = {
    text: T("拡散は止まらなかった。館の夏を売れるものへ変える手触りを、僕は一度、確かめてしまった。",
            "The spread did not stop. I had already felt, once, how good it is to turn a summer into something sellable."),
    speaker: null, bg: "street_night",
    scene: { day: 10, time: "evening" }, next: "utai_ch2_13"
  };
  N["utai_ch2_13"] = {
    text: T("二日後、彼女は戻ってきた。マイクを手に取り、口を開き、そして何も言わなかった。声は戻っていなかった。",
            "Two days later she came back. She took up the mic, opened her mouth, and said nothing. The voice had not returned."),
    speaker: null, bg: "jelly_hall", bgm: "night",
    scene: { day: 12, time: "night" }, next: "utai_ch2_14"
  };
  N["utai_ch2_14"] = {
    text: T("彼女は端末に打った。「ごめんなさい、声、でません。これは私のせいです。警備員さんのせいじゃないです」",
            "She typed: “I'm sorry. There's no voice. This one is mine to carry, not yours.”"),
    speaker: U("sad"), bg: "jelly_hall",
    scene: { day: 12, time: "night" }, next: "utai_ch2_15"
  };
  N["utai_ch2_15"] = {
    text: T("館長は紙を伏せて言った。「もう休ませる。彼女は館の音じゃない、ただの十九だ。夜に来るな」と。",
            "The director turned the paper face down. “We rest her now. She isn't this building's sound — she's a girl of nineteen. Tell her to stop coming.”"),
    speaker: O("館長", "Director"), bg: "office", bgm: "day",
    scene: { day: 13, time: "morning" }, next: "utai_ch2_16"
  };
  N["utai_ch2_16"] = {
    text: T("雨の渚。彼女は防波堤に座り、ポケットに手を入れたまま波を聴いていた。マイクは、持っていなかった。",
            "The shore in the rain. She sat on the breakwater, hands in her pockets, listening to the waves. No mic with her."),
    speaker: null, bg: "shore_rain", bgm: "night",
    scene: { day: 13, time: "night" },
    choices: [
      { text: T("聞こえなくていい、ここで待つ", "You don't have to speak. I'll wait here."),
        aff: { utai: 6 }, addFlag: "utai-wait", next: "utai_ch2_17" },
      { text: T("録音がある、それでいいだろ", "Recordings still exist. That's enough."),
        aff: { utai: -5 }, next: "utai_ch2_18" },
      { text: T("黙って隣に立った", "I said nothing and stood beside her."),
        aff: { utai: 3 }, next: "utai_ch2_18" }
    ]
  };
  N["utai_ch2_17"] = {
    text: T("「……待っててくれるなら、声、取り返す。取り返したら、いちばん最初に聴かせます」彼女は傘を出した。",
            "“If you'll wait, I'll take my voice back. And when I do, you hear it first.” She offered me half of her umbrella."),
    speaker: U("blush"), bg: "shore_rain", effect: { aff: { utai: 3 } },
    scene: { day: 13, time: "night" }, next: "utai_ch2_19"
  };
  N["utai_ch2_18"] = {
    text: T("彼女は傘の中で小さく頷いた。ファイルでも自分でもなく、彼女はただ雨の音を聴いていた。",
            "She nodded small inside her umbrella. Not a file, not herself — she just listened to the rain."),
    speaker: U("sad"), bg: "shore_rain",
    scene: { day: 13, time: "night" }, next: "utai_ch2_19"
  };
  N["utai_ch2_19"] = {
    text: T("彼女は案内の台本を手書きで作り直していた。声の代わりではなく、声が通る順番を並べ直していた。",
            "She rewrote the tour script by hand. Not a substitute for her voice — the order of places a voice could travel through."),
    speaker: null, bg: "backyard", bgm: "warm",
    scene: { day: 15, time: "night" }, next: "utai_ch2_20"
  };
  N["utai_ch2_20"] = {
    text: T("「深夜開館」――閉館前に夜の水族館を一夜だけ開く。館長は三日くれた。彼女は紙をめくっていた。",
            "“Midnight Aquarium” — open the darkened aquarium for one last night. The director gave me three days. She turned the pages wordlessly."),
    speaker: null, bg: "backyard",
    scene: { day: 15, time: "night" }, next: "utai_ch3_01"
  };

  /* ============================================================
     第三章（day 16-22）／深夜開館　22ノード（gate 1個）
     ============================================================ */
  N["utai_ch3_01"] = {
    chapterTitle: T("第三章　深夜開館", "Chapter 3　Midnight Aquarium"),
    text: T("許可は出た。当日まで六夜。提灯、矢印、誘導員。準備は、音のない仕事から始まった。",
            "Permission granted. Six nights to go. Lanterns, arrows, ushers. The prep began with all the soundless work."),
    speaker: null, bg: "backyard", bgm: "night",
    scene: { day: 16, time: "night" }, wait: 3500, next: "utai_ch3_02"
  };
  N["utai_ch3_02"] = {
    text: T("館長は条件を紙に書いた。「三百人まで、音は低く、生放送は禁止。一度の事故で館は終わる」と。",
            "The director wrote the terms: “Three hundred people, volume low, no live broadcast. One accident finishes this building.”"),
    speaker: O("館長", "Director"), bg: "office", bgm: "day",
    scene: { day: 16, time: "evening" }, next: "utai_ch3_03"
  };
  N["utai_ch3_03"] = {
    text: T("掲示は手書きだった。彼女は「音声は流しません」と書いた上で、次の行を続けた。「当日、声はここで生まれます」",
            "The notice was handwritten. “No audio will be played,” she wrote, and under it: “On the night, a voice will be born here.”"),
    speaker: null, bg: "backyard",
    scene: { day: 17, time: "evening" }, next: "utai_ch3_04"
  };
  N["utai_ch3_04"] = {
    text: T("元担当から電話が来た。「音源、売れるぞ。集客はうちに回せ。権利はもう散ってる」",
            "Her old manager called. “That audio sells. Route the promotion through me. The rights are already scattered anyway.”"),
    speaker: O("元担当", "Ex-Manager"), bg: "street_night", bgm: "tense",
    scene: { day: 17, time: "night" },
    choices: [
      { text: T("声は商品じゃない。渡さない", "A voice isn't merchandise."),
        aff: { utai: 5 }, addFlag: "utai-not-for-sale", next: "utai_ch3_05" },
      { text: T("彼女に決めさせる", "I'll let her decide that."),
        aff: { utai: 3 }, next: "utai_ch3_06" },
      { text: T("使え、それが現実だ", "Use it. That's how the world works."),
        aff: { utai: -5 }, next: "utai_ch3_06" },
      { text: T("預かったコピーは、今消す", "I'll delete the copy I was holding, now."),
        aff: { utai: 4 }, require: { flag: "utai-backup" }, next: "utai_ch3_05" }
    ]
  };
  N["utai_ch3_05"] = {
    text: T("彼女はメモに短く書いた。「返して、って言えないんです。だから、あなたの消し方を信じてます」",
            "She wrote one line: “I can't bring myself to say give it back. So I'll trust the way you delete things.”"),
    speaker: U("normal"), bg: "street_night", effect: { aff: { utai: 2 } },
    scene: { day: 17, time: "night" }, next: "utai_ch3_07"
  };
  N["utai_ch3_06"] = {
    text: T("漏れた音声は、すでに誰かの夏イベントの背景音になっていた。止める言葉は、見つからなかった。",
            "The leaked audio was already background noise for somebody else's summer event. I found no words that could stop it."),
    speaker: null, bg: "street_night",
    scene: { day: 17, time: "night" }, next: "utai_ch3_07"
  };
  N["utai_ch3_07"] = {
    text: T("提灯の配線、車椅子のルート、給餌の実演。彼女は紙の矢印だけで、全館の導線を設計し直した。",
            "Lantern wiring, a wheelchair route, a feeding demo. With paper arrows alone, she redesigned the flow of the whole aquarium."),
    speaker: null, bg: "backyard", bgm: "warm",
    scene: { day: 19, time: "night" }, next: "utai_ch3_08"
  };
  N["utai_ch3_08"] = {
    text: T("彼女は声を出そうとして、やめた。代わりに再生係の名前欄へ、自分の名前を書き入れた。誰も止めなかった。",
            "She tried to speak, then stopped. Instead she wrote her own name in the slot for the audio operator. Nobody argued."),
    speaker: U("sad"), bg: "jelly_hall", bgm: "night",
    scene: { day: 19, time: "night" }, next: "utai_ch3_09"
  };
  N["utai_ch3_09"] = {
    text: T("当日の台本を前に、彼女は書いた。「録音で回します。それで大丈夫です」。僕は、その紙を静かに置いた。",
            "Before the script she wrote: “I'll run the recordings. That's fine.” I set the paper down, gently."),
    speaker: null, bg: "jelly_hall",
    scene: { day: 20, time: "night" },
    choices: [
      { text: T("台本なしで、今の声で。隣にいます", "No script. Use the voice you have now."),
        aff: { utai: 6 }, addFlag: "utai-live", next: "utai_ch3_10" },
      { text: T("録音でいい。安全にやろう", "Recordings are fine. Play it safe."),
        aff: { utai: -2 }, next: "utai_ch3_11" },
      { text: T("出ないでいい。僕が回す", "You don't have to speak. I'll run it."),
        aff: { utai: -4 }, next: "utai_ch3_11" }
    ]
  };
  N["utai_ch3_10"] = {
    text: T("彼女は一字だけ書いた。「やる」。そして初めて、マイクのスイッチを入れる練習を、僕の前で始めた。",
            "She wrote a single word: “I'll do it.” Then, for the first time, she began practising the mic switch with me watching."),
    speaker: U("smile"), bg: "jelly_hall", effect: { aff: { utai: 3 } },
    scene: { day: 20, time: "night" }, next: "utai_ch3_12"
  };
  N["utai_ch3_11"] = {
    text: T("彼女は頷き、録音データを時刻順に並べ替えた。安心の形は、いつも少し冷たい温度をしている。",
            "She nodded and resorted the recordings by timestamp. Shapes of safety are always a little cold to the touch."),
    speaker: null, bg: "jelly_hall",
    scene: { day: 20, time: "night" }, next: "utai_ch3_12"
  };
  N["utai_ch3_12"] = {
    text: T("前夜、彼女は来なかった。クラゲ水槽の縁に、案内マイクだけが立ててある。赤いランプは点かない。",
            "On the eve she didn't come. Only the guide mic stood propped on the jellyfish tank's rim. Its red lamp stayed dark."),
    speaker: null, bg: "hall_night", bgm: null,
    scene: { day: 20, time: "night" }, next: "utai_ch3_13"
  };
  N["utai_ch3_13"] = {
    text: T("僕は説得しなかった。彼女の古いポスターの前で、同じ高さに座った。深夜開館は、明日の夜だ。",
            "I didn't argue her into it. I sat down at her height in front of her old poster. The midnight opening is tomorrow night."),
    speaker: null, bg: "street_night", bgm: "night",
    scene: { day: 20, time: "night" }, next: "utai_ch3_14"
  };
  N["utai_ch3_14"] = {
    text: T("当日の朝、準備を手伝う少女が訊いた。「案内のお姉さん、今日もいる？」彼女は紙で、うなずいた。",
            "On the morning itself, the girl helping us set up asked: “Is the announcement lady coming tonight too?” She nodded on paper."),
    speaker: O("少女", "A Girl"), bg: "hall_day", bgm: "day",
    scene: { day: 21, time: "morning" }, next: "utai_ch3_15"
  };
  N["utai_ch3_15"] = {
    text: T("夕方、彼女はマイクを提げて現れた。充電は満タン。台本は、彼女の掌の中で丸まっていた。",
            "At dusk she arrived carrying the mic. Fully charged. The script sat curled in her palm."),
    speaker: U("normal"), bg: "hall_day",
    scene: { day: 21, time: "evening" }, next: "utai_ch3_16"
  };
  N["utai_ch3_16"] = {
    text: T("開場。三百人が提灯を持って、消灯はずしの水槽に並ぶ。館長の合図で、僕は誘導に回った。",
            "Doors open. Three hundred lanterns line the tanks mid-darkening. At the director's signal, I went to the crowd flow."),
    speaker: null, bg: "festival_night", bgm: "warm",
    scene: { day: 21, time: "evening" }, next: "utai_ch3_17"
  };
  N["utai_ch3_17"] = {
    text: T("放送十分前、彼女の指先は冷たかった。館長が「録音で行け」と低く言う。使えるマイクは、一本だけだ。",
            "Ten minutes to air, and her fingertips were cold. “Run the recordings,” the director said quietly. One mic left working."),
    speaker: U("normal"), bg: "festival_night", bgm: "tense",
    scene: { day: 21, time: "night" },
    choices: [
      { text: T("聞こえてる。生で、いこう", "I can hear you. Let's do it live."),
        aff: { utai: 7 }, require: { aff: { utai: 30 } }, addFlag: "utai-live", next: "utai_ch3_18" },
      { text: T("大丈夫、録音もあるよ", "It's fine — you have the recordings."),
        aff: { utai: -2 }, next: "utai_ch3_19" },
      { text: T("無理なら、やめよう", "If it's too much, we stop."),
        aff: { utai: -4 }, next: "utai_ch3_19" }
    ]
  };
  N["utai_ch3_18"] = {
    text: T("彼女は息を継いだ。昔、ここで客が足を止めたのと同じ位置に、マイクを置く。館長が息を止めた。",
            "She took one breath. She set the mic at exactly the spot where crowds once stopped walking. The director stopped breathing."),
    speaker: U("normal"), bg: "festival_night", effect: { aff: { utai: 3 } },
    scene: { day: 21, time: "night" }, next: "utai_ch3_20"
  };
  N["utai_ch3_19"] = {
    text: T("彼女は再生画面に指を添えた。準備は整っている。整っているほど、声は要らなくなるものだ。",
            "Her finger rested on the play screen. Everything was ready. The readier things are, the less a voice is needed."),
    speaker: U("sad"), bg: "festival_night",
    scene: { day: 21, time: "night" }, next: "utai_ch3_20"
  };
  N["utai_ch3_20"] = {
    text: T("放送三十分前、主電源のブレーカーが落ち、ミキサーが沈んだ。館内にざわめきが初めて走る。",
            "Thirty minutes before the first announcement, the main breaker tripped and the mixer died. For the first time the hall murmured."),
    speaker: null, bg: "festival_night", bgm: "tense",
    scene: { day: 21, time: "night" }, next: "utai_ch3_21"
  };
  N["utai_ch3_21"] = {
    text: T("電池式のアンプと、手持ちマイク一本だけが生き残った。館長が僕を見る。彼女は、まだ喋っていない。",
            "Only a battery amp and a single handheld mic survived. The director looks at me. She has still not spoken."),
    speaker: null, bg: "festival_night",
    scene: { day: 21, time: "night" }, next: "utai_ch3_22"
  };
  N["utai_ch3_22"] = {
    text: T("停電寸前のクラゲ水槽に、三百人が待っている。僕はマイクを差し出し、彼女は――",
            "Three hundred people wait by the near-dark jellyfish tank. I hold out the mic, and she—"),
    speaker: null, bg: "festival_night",
    gate: { minGood: 52, minNormal: 10, good: "utai_end_good", normal: "utai_end_normal", bad: "utai_end_bad" }
  };

  /* ============================================================
     結末 GOOD（10ノード）／開館成功・彼女の生案内
     ============================================================ */
  N["utai_end_good"] = {
    text: T("「――渚崎水族館、本日は、真夜中の開館へ、ようこそ」。生の声が、提灯の海を一斉に静かにした。",
            "“Nagisaki Aquarium — tonight only, welcome to the midnight opening.” Her live voice hushed the whole sea of lanterns."),
    speaker: null, bg: "festival_night", cg: "utai_end_good", bgm: "warm",
    next: "utai_end_good_02"
  };
  N["utai_end_good_02"] = {
    text: T("彼女は詰まらなかった。詰まりそうになると、そこで一回、息を継いだ。客は歩きながら、彼女の声を追った。",
            "She never faltered. Where she might have, she simply took one breath. The visitors walked on, following her voice."),
    speaker: U("normal"), bg: "festival_night",
    next: "utai_end_good_03"
  };
  N["utai_end_good_03"] = {
    text: T("給餌の実演を彼女の声が導いた。「今、バケツが見える位置に、皆さんがいます」。拍手が水槽に当たった。",
            "Her voice led the feeding demo. “Right now, all of you have a clear view of the bucket.” Applause hit the glass."),
    speaker: null, bg: "whale_tank",
    next: "utai_end_good_04"
  };
  N["utai_end_good_04"] = {
    text: T("朝、手伝いに来た少女が、声のする方へまっすぐ歩いていく。案内の声は、迷わないための地図だった。",
            "The girl who came to help in the morning walked straight toward the voice. An announcement voice is a map you don't get lost with."),
    speaker: null, bg: "whale_tank",
    next: "utai_end_good_05"
  };
  N["utai_end_good_05"] = {
    text: T("館長は配電盤にもたれて、紙を見ていた。「館の音は、九条さんの声だ」と、昔の言葉を取り戻していた。",
            "The director leaned on the switchboard, reading his old note. “The sound of this aquarium is Kujou's voice,” he said, taking the words back."),
    speaker: O("館長", "Director"), bg: "festival_night",
    next: "utai_end_good_06"
  };
  N["utai_end_good_06"] = {
    text: T("彼女は閉館の時間まで喋り続けた。喉は痛かったが、痛みを捨てれば、声も捨てると知っていた。",
            "She spoke until closing time. Her throat ached, but she knew that discarding the pain means discarding the voice."),
    speaker: U("smile"), bg: "festival_night",
    next: "utai_end_good_07"
  };
  N["utai_end_good_07"] = {
    text: T("客のいないクラゲ水槽で、彼女はマイクを置いた。「消さない。でも流さない。ここここに置いておく」と。",
            "In the empty jellyfish hall she set the mic down. “I won't delete them. But I won't play them. I'll leave them here, in this room.”"),
    speaker: U("normal"), bg: "jelly_hall", bgm: "night",
    next: "utai_end_good_08"
  };
  N["utai_end_good_08"] = {
    text: T("「じゃあ、この館が残っている間は、毎晩聴けますね」と僕は言った。声は、聴ける場所の問題なのだから。",
            "“Then every night, as long as this building stands, I can hear it,” I said. A voice is a matter of where it can be heard."),
    speaker: P(), bg: "jelly_hall",
    next: "utai_end_good_09"
  };
  N["utai_end_good_09"] = {
    text: T("朝方の渚は白んで、閉館の日が確かに近い。それでも彼女は、今夜の順路をもう一度、声で並べ直していた。",
            "The shore greyed toward dawn; the closing day is genuinely close. Still, she re-laid tonight's route again, out loud."),
    speaker: null, bg: "shore_day",
    next: "utai_end_good_10"
  };
  N["utai_end_good_10"] = {
    text: T("「警備員さん、明日も、ここでいい？」――「僕がここで聞く」と言った。英雄が必要なのは、町ではなく、聴く一人だ。",
            "“Guard-san — can I be here tomorrow too?” “I'll be right here, listening.” What a hero needs is not a town, but one listener."),
    speaker: U("blush"), bg: "shore_day", bgm: "warm",
    end: { type: "good", title: { ja: "本日は、夜のみ開館中", en: "Now Open — Tonight Only" } }
  };

  /* ============================================================
     結末 NORMAL（8ノード）／開館成功・声は録音で流れる
     ============================================================ */
  N["utai_end_normal"] = {
    text: T("スピーカーから、録音の声が流れ出した。「渚崎水族館、本日は――」。三百人が、うまい録音だと感心した。",
            "The speakers opened with the recorded voice. “Nagisaki Aquarium, today we—” Three hundred people admired the production."),
    speaker: null, bg: "festival_night", cg: "utai_end_normal", bgm: "warm",
    next: "utai_end_normal_02"
  };
  N["utai_end_normal_02"] = {
    text: T("間も、息も、正確に整えられている。整えられた声は、誰の声でもない。館は正しく明るかった。",
            "The pauses, the breaths — all precisely trimmed. A trimmed voice belongs to no one. The aquarium shone, correctly lit."),
    speaker: null, bg: "festival_night",
    next: "utai_end_normal_03"
  };
  N["utai_end_normal_03"] = {
    text: T("僕は外に出た。彼女はガラスの外にいた。自分の声が館から漏れるのを、上着の袖に手を入れて聴いていた。",
            "I stepped outside. She was beyond the glass, listening to her own voice leaking out of the building, hands in her sleeves."),
    speaker: U("sad"), bg: "shore_night", bgm: "night",
    next: "utai_end_normal_04"
  };
  N["utai_end_normal_04"] = {
    text: T("「聞こえてた？」と紙に書いて、彼女は自分で首を振った。「聞こえないほうがいい。今の、いちばん聞きやすい声だから」",
            "She wrote “Could you hear it?”, then shook her head herself. “Better if you can't. That's the easiest version of me to listen to.”"),
    speaker: U("sad"), bg: "shore_night",
    next: "utai_end_normal_05"
  };
  N["utai_end_normal_05"] = {
    text: T("深夜開館は成功した。数字は残った。館の音は一夜だけ戻り、しかし音の主は、館の中にいなかった。",
            "The midnight opening succeeded. The numbers were logged. The aquarium's voice came back for one night — its owner was not inside."),
    speaker: null, bg: "shore_night",
    next: "utai_end_normal_06"
  };
  N["utai_end_normal_06"] = {
    text: T("「声は、また隠すことにします。ここで出すと、ここで売られる」彼女はそう書いて、端末を伏せた。",
            "“I'll hide the voice again. Speak here and it gets sold here,” she wrote, then turned her phone face down."),
    speaker: U("normal"), bg: "shore_night",
    next: "utai_end_normal_07"
  };
  N["utai_end_normal_07"] = {
    text: T("彼女は録音データを館に置いた。「あなたに聞かせたやつ、残します。再生は、警備室でしかできないようにして」",
            "She left the recordings in the aquarium. “I'll keep the ones I let you hear. I set them so they only play in the guard room.”"),
    speaker: U("normal"), bg: "office",
    next: "utai_end_normal_08"
  };
  N["utai_end_normal_08"] = {
    text: T("それ以来、僕が守るのはポンプと静寂だけじゃない。深夜二時、僕はヘッドホンを取り、彼女の一夜だけを聴く。",
            "Since then I guard more than pumps and silence. At two in the morning I put on the headphones and hear only her one night."),
    speaker: null, bg: "office", bgm: "night",
    end: { type: "normal", title: { ja: "スピーカーの向こうの声", en: "The Voice Beyond the Speaker" } }
  };

  /* ============================================================
     結末 BAD（6ノード）／開館は潰え、録音も消える
     ============================================================ */
  N["utai_end_bad"] = {
    text: T("館長が提灯を一個消した。「中止だ。三百人を暗い館に置けない」。二度目のブレーカーが、館を完全に暗くした。",
            "The director killed one lantern. “It's over. I can't keep three hundred people in a dark building.” A second breaker took all the light."),
    speaker: O("館長", "Director"), bg: "festival_night", cg: "utai_end_bad", bgm: "tense",
    next: "utai_end_bad_02"
  };
  N["utai_end_bad_02"] = {
    text: T("提灯は順に消え、人は誘導され、文句は静かだった。深夜開館は、最初の一言を待たずに終わった。",
            "The lanterns went out one by one. People were ushered home, complaining quietly. The midnight aquarium ended before its first word."),
    speaker: null, bg: "hall_night",
    next: "utai_end_bad_03"
  };
  N["utai_end_bad_03"] = {
    text: T("機材室は空だった。サーバーも消えていた。拡散でばらけた声は、誰も消さない限り消えないまま残った。",
            "The equipment room was empty, and the server wiped. Audio scattered by the leak only disappears if someone deletes it. Nobody did."),
    speaker: null, bg: "office", bgm: null,
    next: "utai_end_bad_04"
  };
  N["utai_end_bad_04"] = {
    text: T("彼女はマイクを持たなかった。「声、やっぱり、ないです」。筆跡は最初の夜より整っていて、整いすぎていた。",
            "She carried no mic. “There's still no voice,” she wrote. Her handwriting was neater than that first night. Too neat."),
    speaker: U("sad"), bg: "hall_night",
    next: "utai_end_bad_05"
  };
  N["utai_end_bad_05"] = {
    text: T("消灯したクラゲ水槽に、案内マイクだけが立ててある。赤いランプは点かず、水音だけが正しく続いていた。",
            "In the darkened jellyfish hall the guide mic stands alone. Its red lamp stays off. Only the water keeps correctly sounding."),
    speaker: null, bg: "jelly_hall",
    next: "utai_end_bad_06"
  };
  N["utai_end_bad_06"] = {
    text: T("翌朝、ガラスに彼女の顔は映らなかった。守衛ノートに僕は書けない。夜の間、水族館は生きている、と。",
            "Next morning no face of hers showed in the glass. I cannot write it in the guard log: at night, the aquarium is alive."),
    speaker: null, bg: "jelly_hall", bgm: "night",
    end: { type: "bad", title: { ja: "誰もいない館の案内マイク", en: "A Guide Mic for Nobody" } }
  };

})(window);
