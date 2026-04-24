const venueData = {
	  park: {
	    theme: "Night Park Edition",
	    kicker: "Theme park",
	    title: "夜の遊園地で、相棒が公式ポスターの主役になる。",
	    body:
	      "アトラクション、季節イベント、パレードの世界観を背景に、来場者のロボットやぬいをビジュアル化。園内を巡るきっかけと限定プリント販売を作ります。",
	    outputs: ["アトラクション別ポスター", "15秒の縦型メモリー映像", "限定ステッカー / ポストカード"],
	    image: "./assets/venue-park.jpg",
	    imageAlt: "夜の遊園地で相棒ロボットとぬいぐるみが記念ポスターになる導入イメージ",
	    colors: ["#e25b32", "#147b77", "#fff3d5"],
	  },
  aquarium: {
    theme: "Deep Sea Edition",
    kicker: "Aquarium",
    title: "水槽の光の中で、推しやぬいが深海ポスターになる。",
	    body:
	      "クラゲ、深海、夜の水族館などのテーマで、来場者のぬいぐるみや推しグッズを幻想的な記念ビジュアルにします。",
	    outputs: ["水槽エリア別ビジュアル", "光と泡の15秒映像", "夜間イベント限定カード"],
	    image: "./assets/venue-aquarium.jpg",
	    imageAlt: "水族館でぬいぐるみと推しグッズが深海ポスターになる導入イメージ",
	    colors: ["#2f6fd4", "#0d8b8f", "#e9f5ff"],
	  },
  mall: {
    theme: "Shopping Parade",
    kicker: "Shopping mall",
    title: "買い物の記念を、館内限定のキャンペーンビジュアルに。",
	    body:
	      "購入商品、推しグッズ、家族写真を使い、館内イベントやブランドフェアに合わせた投稿用ビジュアルを作ります。",
	    outputs: ["ブランド連動ポスター", "館内サイネージ表示", "購入特典ステッカー"],
	    image: "./assets/venue-mall.jpg",
	    imageAlt: "商業施設で商品や推しグッズが館内キャンペーンビジュアルになる導入イメージ",
	    colors: ["#d94f84", "#147b77", "#fff0f4"],
	  },
  hotel: {
    theme: "Stay Memory",
    kicker: "Hotel / resort",
    title: "宿泊の一夜を、家族やペットの記念作品として残す。",
	    body:
	      "客室、温泉、レストラン、季節装飾を背景に、宿泊者ごとの記念ポスターやチェックアウト時のカードへ展開できます。",
	    outputs: ["宿泊記念ポスター", "チェックアウトカード", "記念日向け短尺映像"],
	    image: "./assets/venue-hotel.jpg",
	    imageAlt: "ホテルでペット写真や旅の小物が宿泊記念ポスターになる導入イメージ",
	    colors: ["#9a5f2d", "#24745f", "#fff6e6"],
	  },
  ip: {
    theme: "Fan World Edition",
    kicker: "IP / fan event",
	    title: "推しグッズを、イベント限定の一枚に。",
	    body:
	      "ライブ、展示会、ポップアップストアで、来場者の推しグッズや購入商品をイベント限定ビジュアルにします。",
	    outputs: ["イベント限定キービジュアル風", "投稿テンプレート", "物販購入者特典画像"],
	    image: "./assets/venue-ip.jpg",
	    imageAlt: "IPイベントで推しグッズやアクリルスタンドが限定ビジュアルになる導入イメージ",
	    colors: ["#6a45c9", "#e25b32", "#f4edff"],
	  },
};

const root = document.documentElement;
const buttons = document.querySelectorAll(".venue-btn");
const subjectInput = document.querySelector("#subjectInput");
const subjectName = document.querySelector("[data-subject-name]");
const themeLabel = document.querySelector("[data-theme-label]");
const panelKicker = document.querySelector("[data-panel-kicker]");
const panelTitle = document.querySelector("[data-panel-title]");
const panelBody = document.querySelector("[data-panel-body]");
const panelImage = document.querySelector("[data-panel-image]");
const outputA = document.querySelector("[data-output-a]");
const outputB = document.querySelector("[data-output-b]");
const outputC = document.querySelector("[data-output-c]");

function setVenue(key) {
  const data = venueData[key];
  if (!data) return;

  root.style.setProperty("--poster-accent", data.colors[0]);
  root.style.setProperty("--poster-secondary", data.colors[1]);
  root.style.setProperty("--poster-ground", data.colors[2]);

  themeLabel.textContent = data.theme;
	  panelKicker.textContent = data.kicker;
	  panelTitle.textContent = data.title;
	  panelBody.textContent = data.body;
	  panelImage.src = data.image;
	  panelImage.alt = data.imageAlt;
	  outputA.textContent = data.outputs[0];
  outputB.textContent = data.outputs[1];
  outputC.textContent = data.outputs[2];

  buttons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.venue === key);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => setVenue(button.dataset.venue));
});

subjectInput.addEventListener("input", (event) => {
  const value = event.target.value.trim();
  subjectName.textContent = value || "うちの相棒";
});
