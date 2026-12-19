const ITEMS = [
  {
    subject: "カレーパンマン",
    image: "images/img2.jpg",
    guesses: [
      { label: "カレーパンマン", reason: "輪郭とパーツの配置から的中判定！ただしあだ名は「ウネウネ口ひげクラゲ」。", isCorrect: true },
      { label: "ウネウネ口ひげクラゲ", reason: "波打つ口元と下の線が軟体動物っぽくも見えました。", isCorrect: false },
      { label: "ヒゲを蓄えたゆるキャラ", reason: "中央の丸鼻と横の線が口ひげに見えました。", isCorrect: false }
    ]
  },
  {
    subject: "ドラえもん",
    image: "images/img5.jpg",
    guesses: [
      { label: "ドラえもん", reason: "二重の顔輪郭とヒゲの記号が一致して的中！ただし「フードかぶりヒゲ坊や」。", isCorrect: true },
      { label: "フードかぶりヒゲ坊や", reason: "顔を囲む枠がフードやタテガミに見えました。", isCorrect: false },
      { label: "ポン・デ・ライオン風", reason: "丸い縁取りがドーナツのようにも見えます。", isCorrect: false }
    ]
  },
  {
    subject: "ミッキーマウス",
    image: "images/img6.jpg",
    guesses: [
      { label: "ミッキーマウス", reason: "大きな丸耳で的中！ただし中身はドラえもん寄りで「デカ耳まるヒゲくん」。", isCorrect: true },
      { label: "デカ耳まるヒゲくん", reason: "耳はネズミなのに顔がヒゲ系に見えました。", isCorrect: false },
      { label: "ネズミ着ぐるみのネコ", reason: "被り物の奥に別の動物がいるようにも見えます。", isCorrect: false }
    ]
  },
  {
    subject: "しょくぱんまん",
    image: "images/img3.jpg",
    guesses: [
      { label: "にこやかタコパン", reason: "最初は丸い頭と足のような線のバランスがタコ寄りでした。", isCorrect: false },
      { label: "キノコ系マスコット", reason: "傘と軸のようなシルエットに見えました。", isCorrect: false },
      { label: "しょくぱんまん（3位で掠り）", reason: "山型食パンの要素を3番目でようやく拾って正解！", isCorrect: true }
    ]
  },
  {
    subject: "ガチャピン",
    image: "images/img1.jpg",
    guesses: [
      { label: "虚無のツギハギくん", reason: "胴体の縞模様を縫い目だと思ってしまいました。", isCorrect: false },
      { label: "ブードゥー人形・ガイコツ系", reason: "ずんぐりした人型と表情から人形寄りに判断しました。", isCorrect: false },
      { label: "ジンジャーブレッドマン", reason: "輪郭がクッキー型にも見えました。", isCorrect: false }
    ]
  },
  {
    subject: "スフィンクス",
    image: "images/img4.jpg",
    guesses: [
      { label: "困り眉ダックス魚（ぎょ）", reason: "前足と垂れ耳（頭巾）をダックスフンド＋魚と誤認しました。", isCorrect: false },
      { label: "ダックスフンド", reason: "胴長の姿勢がかなり犬っぽく見えました。", isCorrect: false },
      { label: "人魚風の生き物", reason: "後ろ側の丸みが尾びれのように見えました。", isCorrect: false }
    ]
  },
  {
    subject: "ミャクミャク",
    image: "images/img7.jpg",
    guesses: [
      { label: "増殖スマイル四つ目ちゃん", reason: "複数の目玉を4つと認識してしまいました。", isCorrect: false },
      { label: "四つ目の宇宙人・モンスター", reason: "目玉の配置が未知の生命体っぽく見えました。", isCorrect: false },
      { label: "リトルグリーンメン", reason: "上部の丸い要素がエイリアンを連想させました。", isCorrect: false }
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

    btn.innerHTML = `
      <div class="rank-label">第${idx + 1}候補</div>
      <div class="answer-title">
        <span>${guess.label}</span>
        ${guess.isCorrect ? '<span class="hit-tag">見事正解🎯</span>' : ""}
      </div>
      <p class="answer-reason">${guess.reason}</p>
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
    setCheer(hasHit ? "⚡ 一気に全オープン！" : "⚡ 全オープン（今回は誤認祭り）！");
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
