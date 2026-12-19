const ITEMS = [
  {
    subject: "カレーパンマン",
    image: "images/img2.jpg",
    guesses: [
      {
        label: "カレーパンマン",
        reason: "中央の丸くてテカりのある鼻と、横に大きくうねった口元、縦長の目といった特徴が非常によく捉えられています。",
        note: "カレーパンマンとは：『それいけ！アンパンマン』に登場するヒーローの一人。カレーパンがモチーフで、熱血漢で少し気が短い性格ですが、口から熱いカレーを飛ばして敵と戦います。",
        isCorrect: true
      },
      {
        label: "クラゲやタコ風の宇宙人（エイリアン）",
        reason: "下に向かって伸びる4本の線が足や触手に見え、横長の膨らんだ顔が奇妙で愛嬌のある生き物のようにも見えます。",
        isCorrect: false
      },
      {
        label: "ヒゲを蓄えたゆるいキャラクター（おじさん風）",
        reason: "横一文字のうねった線が立派な口ひげ、中央の丸が鼻に見え、全体としてとぼけた表情のデフォルメキャラのようにも解釈できます。",
        isCorrect: false
      }
    ]
  },
  {
    subject: "ドラえもん",
    image: "images/img5.jpg",
    guesses: [
      {
        label: "ドラえもん",
        reason: "丸い頭の中の二重構造（顔の輪郭）、丸い鼻、左右3本ずつのヒゲ、そして鼻の下の縦線と丸みのある口がドラえもんの記号をそのまま捉えています。1枚目の絵と全く同じ「人型のベース」に顔だけ描き変えたようなシュールさも味があります。",
        note: "ドラえもんとは：藤子・F・不二雄の漫画・アニメ作品に登場する、22世紀から来たネコ型ロボット。四次元ポケットから様々な「ひみつ道具」を取り出してのび太を助けます。",
        isCorrect: true
      },
      {
        label: "着ぐるみ（またはフード）をかぶったネコ・ライオン",
        reason: "顔の周りをぐるっと囲む輪がフードやタテガミのように見え、ひげのある動物がもこもこのスーツを着て立っている姿にも解釈できます。",
        isCorrect: false
      },
      {
        label: "ポン・デ・ライオン（風）のキャラクター",
        reason: "顔の周りの丸い枠をライオンのタテガミに見立てた場合、ミスタードーナツのキャラクターのような可愛らしいマスコットにも見えます。",
        note: "ポン・デ・ライオンとは：ミスタードーナツの人気商品「ポン・デ・リング」をモチーフにしたキャラクター。首の周りにドーナツ状のタテガミをつけています。",
        isCorrect: false
      }
    ]
  },
  {
    subject: "ミッキーマウス",
    image: "images/img6.jpg",
    guesses: [
      {
        label: "ミッキーマウス",
        reason: "頭の上に大きく並んだ2つの丸い耳が象徴的ですが、中身の顔だけ見ると直前の「ドラえもん」とほぼ同じパーツ（丸い輪郭、鼻、ヒゲ、口）がそのまま移植されたようなシュールな構造になっています。",
        note: "ミッキーマウスとは：ウォルト・ディズニーが生み出した世界的に有名なネズミのキャラクター。大きな丸い耳、赤いズボン、白い手袋がトレードマークで、ディズニーの顔として親しまれています。",
        isCorrect: true
      },
      {
        label: "「ドラえもん」と「ミッキーマウス」が合体したキャラクター",
        reason: "耳のシルエットは完全にネズミ（ミッキーマウス）なのに、顔の中心がヒゲを生やしたネコ型ロボット（ドラえもん）になっているため、2大国民的キャラの夢の（あるいは禁断の）コラボレーションに見えます。",
        isCorrect: false
      },
      {
        label: "ネズミ（またはハムスター・クマ）の着ぐるみをかぶったネコ",
        reason: "大きな丸い耳のついた頭巾・被り物をすっぽりかぶり、中からヒゲの生えたネコのような顔が覗いている可愛らしい姿にも解釈できます。",
        isCorrect: false
      }
    ]
  },
  {
    subject: "しょくぱんまん",
    image: "images/img3.jpg",
    guesses: [
      {
        label: "タコ（またはタコのゆるキャラ）",
        reason: "丸く膨らんだ頭に、下へ広がる線状の足、横にある波状のヒレや吸盤・墨のようなパーツがタコの特徴をよく捉えています。",
        note: "タコとは：8本の足と柔らかい丸い頭（胴）を持つ軟体動物。日本ではデフォルメして「たこ焼き」や「タコさんウインナー」のモチーフ、あるいはとぼけた表情の愛嬌あるキャラクターとして親しまれています。",
        isCorrect: false
      },
      {
        label: "キノコ風のキャラクター（きのこのこ／マッシュルーム）",
        reason: "上の丸く大きな部分がかさ（傘）、下の四角くくびれた部分が柄（軸）に見え、にっこり笑った可愛らしい顔が描かれているためです。",
        isCorrect: false
      },
      {
        label: "しょくぱんまん（または山型食パン）のキャラクター",
        reason: "上半分が丸く膨らんで下半分が四角い輪郭が「山型食パン（イギリスパン）」の形にそっくりで、前回のカレーパンマンに続くパン系キャラのようにも見えます。",
        note: "しょくぱんまんとは：『それいけ！アンパンマン』に登場するヒーローの一人。白い食パンがモチーフで、礼儀正しく優しい性格のハンサムなキャラクターです。",
        isCorrect: true
      }
    ]
  },
  {
    subject: "ガチャピン",
    image: "images/img1.jpg",
    guesses: [
      {
        label: "ブードゥー人形風のキャラクター",
        reason: "胴体の縦と横の線が縫い目のように見え、少し虚無感のある目つきとずんぐりした人型が人形らしさを引き立てています。",
        note: "ブードゥー人形とは：西アフリカ由来の信仰や民間伝承・フィクションに登場する呪術的な人形のこと。創作では、針を刺す・縫い目があるといった不気味さや脱力感のあるモチーフとしてよく使われます。",
        isCorrect: false
      },
      {
        label: "骨・ガイコツモチーフのゆるいキャラクター",
        reason: "白地のシルエットと胴体の線が、肋骨や背骨を簡略化して描いたようにも見えます。",
        isCorrect: false
      },
      {
        label: "ジンジャーブレッドマン風のデフォルメキャラクター",
        reason: "頭・胴体・開いた手足の輪郭がクッキー型に近く、アイシングで目と模様を付けたような印象があります。",
        note: "ジンジャーブレッドマンとは：ショウガなどを効かせた生地を人型に抜いて焼く、欧米の伝統的なクリスマス菓子（クッキー）。アイシングで顔やボタン模様を描いた親しみやすい姿が定番です。",
        isCorrect: false
      }
    ]
  },
  {
    subject: "スフィンクス",
    image: "images/img4.jpg",
    guesses: [
      {
        label: "ダックスフンド（または垂れ耳の犬）",
        reason: "左右に大きく垂れた耳、胴長で短い足、そして少し困ったような眉と口元（への字口）が特徴的で、愛嬌のある犬の姿を捉えています。",
        note: "ダックスフンドとは：ドイツ原産の犬種で、「ダックス（アナグマ）」「フンド（犬）」を意味します。巣穴に入りやすいように改良された、胴が長く足が短いユニークな体型と垂れ耳が大きな特徴です。",
        isCorrect: false
      },
      {
        label: "チーズ（『それいけ！アンパンマン』の犬）",
        reason: "垂れた大きな耳や、丸みのある頭・体のバランスが『アンパンマン』のサブキャラクターである名犬チーズに似ており、これまでの流れ（カレーパンマンなど）を踏まえると最有力候補の一つです。",
        note: "チーズとは：『それいけ！アンパンマン』に登場するジャムおじさんたちの飼い犬。人語は話さず「アンアン」と鳴きますが、頭が良くアンパンマン号の運転までこなす頼もしい相棒です。",
        isCorrect: false
      },
      {
        label: "人魚（マーメイド）の要素が混ざった犬・架空の生き物",
        reason: "お尻のあたりにある2つに分かれた丸いパーツが、しっぽではなく魚の尾びれのようにも見えるため、少しシュールなクリーチャー（あるいはウサギやカエルとの合体キャラ）にも見えます。",
        isCorrect: false
      }
    ]
  },
  {
    subject: "ミャクミャク",
    image: "images/img7.jpg",
    guesses: [
      {
        label: "四つ目の宇宙人（またはモンスター）",
        reason: "胴体（顔）のど真ん中に大きな目が1つ、さらに頭の上と左右に3つの目玉がくっついており、棒状の手足とにっこり笑った口元がシュールで愛嬌のある生き物に見えます。",
        isCorrect: false
      },
      {
        label: "リトルグリーンメン（エイリアン）",
        reason: "頭の上に並んだ3つの丸いパーツが象徴的な「三つ目」に見え、にっこりとした口元も『トイ・ストーリー』のエイリアンの雰囲気を捉えています（真ん中にも目が描かれて計4つになっているのがポイントです）。",
        note: "リトルグリーンメンとは：ディズニー＆ピクサー映画『トイ・ストーリー』に登場する、三つ目の緑色のエイリアンのおもちゃ。「ウゥー！」という独特の声で鳴き、クレーンゲームの景品として親しまれています。",
        isCorrect: false
      },
      {
        label: "合体・分裂した「目玉おやじ」",
        reason: "丸い輪郭の中に黒目を描いたようなパーツが4つも集まっており、日本の有名な妖怪が不思議な増殖を果たした姿のようにも見えます。",
        note: "目玉おやじとは：水木しげるの漫画・アニメ『ゲゲゲの鬼太郎』に登場する主人公・鬼太郎の父親。病に倒れた後、残った片方の目玉に魂が宿って動き出したというユニークな妖怪です。",
        isCorrect: false
      }
    ]
  }
];

const CHEERS = [
  "📣 AI、渾身の1手目！",
  "🔥 応援してるぞAI！2手目いけ！",
  "✨ ラスト1手！頼むぞAI！"
];

function scrollTopSafe() {
  try {
    window.scrollTo(0, 0);
  } catch (_) {}
}

document.addEventListener("DOMContentLoaded", () => {
  let itemIndex = 0;
  let revealedCount = 0;

  const el = {
    coverArea: document.getElementById("coverArea"),
    gameArea: document.getElementById("gameArea"),
    startGameBtn: document.getElementById("startGameBtn"),
    backCoverBtn: document.getElementById("backCoverBtn"),
    progress: document.getElementById("progress"),
    cheerBadge: document.getElementById("cheerBadge"),
    revealAllBtn: document.getElementById("revealAllBtn"),
    prompt: document.getElementById("prompt"),
    artwork: document.getElementById("artwork"),
    blockList: document.getElementById("blockList"),
    prevBtn: document.getElementById("prevBtn"),
    skipNextBtn: document.getElementById("skipNextBtn"),
    nextBtn: document.getElementById("nextBtn")
  };

  function setCheer(text) {
    el.cheerBadge.textContent = text;
    el.cheerBadge.classList.remove("pop");
    void el.cheerBadge.offsetWidth;
    el.cheerBadge.classList.add("pop");
  }

  function paintRevealedCard(btn, guess, idx) {
    btn.classList.remove("locked", "disabled");
    btn.classList.add("revealed");
    if (guess.isCorrect) {
      btn.classList.add("is-hit");
    }

    const noteHtml = guess.note ? `<p class="answer-note">${guess.note}</p>` : "";

    btn.innerHTML = `
      <div class="rank-label">第${idx + 1}候補</div>
      <div class="answer-title">
        <span>${guess.label}</span>
        ${guess.isCorrect ? '<span class="hit-tag">見事正解🎯</span>' : ""}
      </div>
      <p class="answer-reason">${guess.reason}</p>
      ${noteHtml}
    `;
  }

  function handleReveal(btn, guess, idx) {
    if (idx !== revealedCount) return;

    revealedCount += 1;
    paintRevealedCard(btn, guess, idx);

    if (guess.isCorrect) {
      setCheer("🎯 見事正解！AIやったね！");
    } else if (revealedCount === 3) {
      const hasHit = ITEMS[itemIndex].guesses.some((g) => g.isCorrect);
      setCheer(hasHit ? "👏 3つオープン完了！" : "😅 今回は全ハズレ…でも味がある！");
    } else {
      setCheer(CHEERS[Math.min(idx, CHEERS.length - 1)]);
    }

    const nextBtnCard = el.blockList.querySelector(`.guess-card[data-index="${revealedCount}"]`);
    if (nextBtnCard) {
      nextBtnCard.classList.remove("disabled");
      nextBtnCard.classList.add("locked");
      nextBtnCard.querySelector(".cover-text").textContent = `👆 タップして${revealedCount + 1}つ目を開く`;
    }

    if (revealedCount === 3) {
      el.revealAllBtn.disabled = true;
      el.nextBtn.disabled = false;
      el.nextBtn.textContent = itemIndex === ITEMS.length - 1 ? "最初に戻る" : "次のイラストへ →";
    }
  }

  function revealAllGuesses() {
    const item = ITEMS[itemIndex];
    const cards = el.blockList.querySelectorAll(".guess-card");

    item.guesses.forEach((guess, idx) => {
      const btn = cards[idx];
      if (btn && idx >= revealedCount) {
        paintRevealedCard(btn, guess, idx);
      }
    });

    revealedCount = item.guesses.length;
    el.revealAllBtn.disabled = true;
    el.nextBtn.disabled = false;
    el.nextBtn.textContent = itemIndex === ITEMS.length - 1 ? "最初に戻る" : "次のイラストへ →";
    const hasHit = item.guesses.some((g) => g.isCorrect);
    setCheer(hasHit ? "⚡ 一気に全オープン！" : "⚡ 全オープン（今回は全ハズレ）！");
  }

  function renderItem() {
    const item = ITEMS[itemIndex];
    revealedCount = 0;

    el.progress.textContent = `${itemIndex + 1} / ${ITEMS.length}`;
    el.prompt.innerHTML = `<span class="subject-badge"><strong>${item.subject}</strong><br>を真面目に描きました</span><br>生成AIに「何を描いたでしょう？可能性が高いものから順に答えて」と聞きました。`;
    el.artwork.src = item.image;
    el.artwork.alt = `${item.subject}のイラスト`;

    setCheer("🤖 AI待機中…タップしてめくろう");
    el.revealAllBtn.disabled = false;
    el.prevBtn.disabled = itemIndex === 0;
    el.skipNextBtn.textContent = itemIndex === ITEMS.length - 1 ? "スキップして最初へ" : "スキップして次へ";
    el.nextBtn.disabled = true;
    el.nextBtn.textContent = itemIndex === ITEMS.length - 1 ? "最初に戻る（3つ開くと有効）" : "3つ開くと次へ";

    el.blockList.innerHTML = "";

    item.guesses.forEach((guess, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = idx === 0 ? "guess-card locked" : "guess-card disabled";
      btn.dataset.index = String(idx);
      btn.innerHTML = `
        <div class="rank-label">第${idx + 1}候補</div>
        <div class="cover-text">${idx === 0 ? "👆 タップして1つ目を開く" : "🔒 前の候補を開くとタップできます"}</div>
      `;

      btn.addEventListener("click", () => handleReveal(btn, guess, idx));
      el.blockList.appendChild(btn);
    });

    scrollTopSafe();
  }

  function showCover() {
    el.gameArea.classList.add("hidden");
    el.coverArea.classList.remove("hidden");
    scrollTopSafe();
  }

  function goToNextItem() {
    itemIndex = itemIndex < ITEMS.length - 1 ? itemIndex + 1 : 0;
    renderItem();
  }

  if (el.startGameBtn) {
    el.startGameBtn.addEventListener("click", () => {
      itemIndex = 0;
      el.coverArea.classList.add("hidden");
      el.gameArea.classList.remove("hidden");
      renderItem();
    });
  }

  if (el.backCoverBtn) el.backCoverBtn.addEventListener("click", showCover);
  if (el.revealAllBtn) el.revealAllBtn.addEventListener("click", revealAllGuesses);

  if (el.prevBtn) {
    el.prevBtn.addEventListener("click", () => {
      if (itemIndex > 0) {
        itemIndex -= 1;
        renderItem();
      }
    });
  }

  if (el.skipNextBtn) el.skipNextBtn.addEventListener("click", goToNextItem);
  if (el.nextBtn) el.nextBtn.addEventListener("click", goToNextItem);
});
