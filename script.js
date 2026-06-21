const questions = [
  {
    id: "network",
    label: "1 / 11",
    title: "選擇網路方案",
    scene: "出國前 7 天",
    prompt: "你即將出國 7 天，需要購買網路方案。眼前有三個選項，你會選哪一個？",
    note: "這題是整個遊戲的核心題，網路方案來源會直接影響後續所有連線資料的暴露風險。",
    options: [
      { key: "A", text: "台灣電信商漫遊｜$599", points: 5 },
      { key: "B", text: "Saily eSIM｜$600 無限流量", points: 13, needsTerms: true },
      { key: "C", text: "移動 eSIM｜$299 無限流量", points: 25, needsTerms: true }
    ]
  },
  {
    id: "airport",
    label: "3 / 11",
    title: "紅眼航班的漫漫長夜",
    scene: "機場候機",
    prompt: "你因為機票便宜，買了紅眼航班。漫漫長夜，在機場候機時，你通常會滑什麼？",
    note: "這題主要測的是平台使用與興趣暴露風險。",
    options: [
      { key: "A", text: "IG 看限動", points: 2 },
      { key: "B", text: "Threads 抱怨生活", points: 4 },
      { key: "C", text: "小紅書看穿搭", points: 8 },
      { key: "D", text: "PTT／Dcard 關心時事", points: 6 }
    ]
  },
  {
    id: "job",
    label: "4 / 11",
    title: "入境時填寫職業別",
    scene: "入境審查",
    prompt: "入境時，海關要求你填寫職業別。請問你的職業別是？",
    note: "這題不是判斷哪個職業比較危險，而是判斷不同身分的資料敏感度。",
    options: [
      { key: "A", text: "學生", points: 5 },
      { key: "B", text: "軍公教", points: 8 },
      { key: "C", text: "科技業", points: 6 },
      { key: "D", text: "NGO／媒體／政治工作者", points: 10 },
      { key: "E", text: "普通上班族", points: 2 }
    ]
  },
  {
    id: "first-use",
    label: "5-1 / 11",
    title: "連上 eSIM 後的第一件事",
    scene: "抵達機場",
    prompt: "你剛在機場連上新買的 eSIM，終於有網路了！這時候你第一件事會做什麼？",
    note: "這題測的是連上網路後立刻暴露的資料類型。",
    options: [
      { key: "A", text: "傳 LINE 跟親友報平安", points: 5 },
      { key: "B", text: "打開 Google Maps，查下一站該怎麼前往", points: 8 },
      { key: "C", text: "登入銀行 APP，看刷卡的消費紀錄", points: 10 },
      { key: "D", text: "打開 Nord VPN", points: 1 }
    ]
  },
  {
    id: "search",
    label: "5-2 / 11",
    title: "旅途中搜尋內容",
    scene: "移動途中",
    prompt: "你在旅途中搜尋了什麼？",
    note: "這題測的是搜尋內容所透露的興趣與行為輪廓。",
    options: [
      { key: "A", text: "旅遊攻略", points: 4 },
      { key: "B", text: "時事新聞", points: 7 },
      { key: "C", text: "美妝穿搭", points: 2 },
      { key: "D", text: "股票資訊", points: 8 }
    ]
  },
  {
    id: "checkin",
    label: "5-3 / 11",
    title: "景點打卡習慣",
    scene: "熱門景點",
    prompt: "你到每個景點都會打卡或標記位置嗎？",
    note: "這題測的是位置暴露風險，即時打卡會讓他人知道你當下在哪裡與移動路線。",
    options: [
      { key: "A", text: "會，限動一定要標地點", points: 8 },
      { key: "B", text: "偶爾，看心情", points: 6 },
      { key: "C", text: "回國後才發", points: 3 },
      { key: "D", text: "幾乎不公開即時位置", points: 1 }
    ]
  },
  {
    id: "work",
    label: "5-4 / 11",
    title: "出國期間是否處理工作",
    scene: "咖啡店與飯店",
    prompt: "出國期間，你會處理課業、工作或組織事務嗎？",
    note: "如果出國期間仍處理文件、會議或內部決策，暴露的可能不只是個人資料。",
    options: [
      { key: "A", text: "不會，完全放假", points: 1 },
      { key: "B", text: "偶爾回訊息", points: 4 },
      { key: "C", text: "會開會、收信、看文件、寫作業", points: 8 },
      { key: "D", text: "會處理敏感資料或內部決策", points: 10 }
    ]
  },
  {
    id: "hotel-network",
    label: "5-5 / 11",
    title: "回飯店後的網路選擇",
    scene: "飯店房間",
    prompt: "你回到飯店後，會切換到飯店 Wi-Fi，還是繼續使用原本的網路方案？",
    note: "這題測的是玩家是否持續使用同一個網路來源。",
    options: [
      { key: "A", text: "切換成飯店 Wi-Fi", points: 2 },
      { key: "B", text: "繼續使用原本的網路方案", points: 5 }
    ]
  },
  {
    id: "night",
    label: "5-6 / 11",
    title: "晚上回飯店後的使用情境",
    scene: "夜晚休息",
    prompt: "晚上回到飯店後，你用網路做了什麼？",
    note: "這題測的是夜間使用情境的資料暴露程度。",
    options: [
      { key: "A", text: "滑 IG", points: 4 },
      { key: "B", text: "看 YouTube", points: 2 },
      { key: "C", text: "登入銀行 APP，看刷卡的消費紀錄", points: 8 },
      { key: "D", text: "傳照片給朋友", points: 6 }
    ]
  },
  {
    id: "cleanup",
    label: "6 / 11",
    title: "旅行結束後 eSIM 後續處理",
    scene: "回國後",
    prompt: "旅行結束後，你會怎麼處理這張 eSIM？",
    note: "這題測的是回國後的風險管理能力。",
    options: [
      { key: "A", text: "用完就不管它", points: 8 },
      { key: "B", text: "刪掉 eSIM 設定檔", points: 5 },
      { key: "C", text: "檢查帳號登入紀錄", points: 3 },
      { key: "D", text: "更改重要帳號密碼", points: 1 }
    ]
  }
];

const termItems = [
  "允許蒐集裝置資訊",
  "允許記錄連線位置",
  "允許分析網路流量",
  "允許第三方共享資料"
];

const state = {
  index: 0,
  score: 0,
  answers: [],
  pendingNetwork: null,
  mode: "start"
};

const content = document.querySelector("#content");
const sceneLabel = document.querySelector("#sceneLabel");
const sceneTitle = document.querySelector("#sceneTitle");
const backButton = document.querySelector("#backButton");
const restartButton = document.querySelector("#restartButton");

function renderStart() {
  state.mode = "start";
  sceneLabel.textContent = "互動測驗";
  sceneTitle.textContent = "《行動數據已開啟，祝您旅途愉快》";
  content.innerHTML = `
    <div class="kicker">開場</div>
    <p>你有想過，出國時會有多少使用網路的風險嗎？</p>
    <p>你帶了行李、護照，但你是否留意「數位防護」？</p>
    <p>這場測驗，將測驗出你的「數位風險指數」，從你的日常選擇，理解你的數位風險。</p>
    <div class="options">
      <button class="choice" type="button" id="startButton">
        <b>▶</b>
        <span>開始 7 天旅程</span>
        <em>開始</em>
      </button>
    </div>
  `;
  document.querySelector("#startButton").addEventListener("click", () => {
    state.mode = "quiz";
    renderQuestion();
  });
  updateHud();
  updateFooter();
}

function renderQuestion() {
  const question = questions[state.index];
  state.mode = "quiz";
  sceneLabel.textContent = question.scene;
  sceneTitle.textContent = question.title;
  content.innerHTML = `
    <h2>${question.prompt}</h2>
    <div class="options">
      ${question.options.map((option) => `
        <button class="choice" type="button" data-key="${option.key}">
          <b>${option.key}</b>
          <span>${option.text}</span>
          <em>選擇</em>
        </button>
      `).join("")}
    </div>
  `;

  for (const button of content.querySelectorAll(".choice")) {
    button.addEventListener("click", () => selectOption(button.dataset.key));
  }
  updateHud();
  updateFooter();
}

function renderTerms(option) {
  state.mode = "terms";
  state.pendingNetwork = option;
  sceneLabel.textContent = "安裝階段";
  sceneTitle.textContent = "安裝前，請先同意以下條款";
  content.innerHTML = `
    <h2>${option.text}</h2>
    <div class="terms">
      ${termItems.map((item, index) => `
        <label class="check-row">
          <input type="checkbox" checked data-term="${index}">
          <span>${item}</span>
        </label>
      `).join("")}
    </div>
    <div class="options">
      <button class="choice" type="button" id="agreeButton">
        <b>✓</b>
        <span>同意並繼續</span>
        <em>繼續</em>
      </button>
      <button class="choice" type="button" id="declineButton">
        <b>↺</b>
        <span>不同意，重新選擇網路方案</span>
        <em>回到第 1 題</em>
      </button>
    </div>
  `;

  document.querySelector("#agreeButton").addEventListener("click", () => {
    const termPoints = option.key === "B" ? 6 : 10;
    commitAnswer({
      id: "terms",
      title: "安裝階段同意條款",
      text: `${option.text}，並同意安裝條款`,
      points: termPoints
    });
    state.index = 1;
    renderQuestion();
  });

  document.querySelector("#declineButton").addEventListener("click", () => {
    const removed = state.answers.pop();
    if (removed) state.score -= removed.points;
    state.pendingNetwork = null;
    state.index = 0;
    renderQuestion();
  });
  updateHud();
  updateFooter();
}

function selectOption(key) {
  const question = questions[state.index];
  const option = question.options.find((item) => item.key === key);
  commitAnswer({
    id: question.id,
    title: question.title,
    text: option.text,
    points: option.points
  });

  if (question.id === "network" && option.needsTerms) {
    renderTerms(option);
    return;
  }

  state.index += 1;
  if (state.index >= questions.length) renderResult();
  else renderQuestion();
}

function commitAnswer(answer) {
  state.answers.push(answer);
  state.score += answer.points;
}

function renderResult() {
  state.mode = "result";
  const risk = Math.min(100, Math.max(0, state.score));
  const level = getRiskLevel(risk);
  sceneLabel.textContent = "旅程結束";
  sceneTitle.textContent = `你的資料外洩風險機率：${risk}%`;
  content.innerHTML = `
    <div class="kicker">結果頁</div>
    <h2>風險等級：${level.name}</h2>
    <div class="result-image-wrap">
      <img class="result-image" src="${level.image}" alt="${level.name}測驗結果圖">
    </div>
  `;
  updateHud();
  updateFooter();
}

function getRiskLevel(score) {
  if (score <= 40) {
        return {
          name: "低風險",
          image: "./assets/low-risk-ghost.png",
          text: "你在選擇網路服務時，通常會留意來源與使用方式。",
          paragraphs: [
        "你在選擇網路服務時，通常會留意來源與使用方式。整體而言，你的數位足跡暴露程度較低，對資訊安全有不錯的敏感度。",
        "未來如果使用國內電信業者原號漫遊服務，能更加安全ㄛ！但漫遊中仍可取得 GPS 位置等資訊，因此如果想守護自己的個資，建議開啟飛航模式，必要時再連網唷！",
        "如有機敏資料，仍盡量避免利用漫遊傳輸，以免個人資料在外國網路外洩～～"
      ]
    };
  }

      if (score <= 60) {
        return {
          name: "中風險",
          image: "./assets/moderate-risk-ghost.png",
          text: "你大多能做出方便又合理的選擇，但有些日常使用習慣仍可能讓部分資料被額外蒐集。",
          paragraphs: [
        "你大多能做出方便又合理的選擇，但有些日常使用習慣仍可能讓部分資料被額外蒐集。只要多留意服務來源與權限設定，就能更安心地使用網路。",
        "民眾出國使用 eSIM 時，可能發現大部分沒辦法使用 ChatGPT、Gemini 等 AI 工具，就是因為網路繞到中國或香港等禁用這些工具的地方，就不能使用了 QAQ",
        "仍要留意個資外洩風險，個資外洩後恐造成你的資料被拼貼出你的個人樣貌，像是你在幾月幾號去了哪裡、日常消費習慣如何、朋友群有誰。很恐怖吧～",
        "回國後，你會開始發現你被精準投放廣告，不論是政治假訊息或是商業廣告，你的喜好已經被鎖定了 orz"
      ]
    };
  }

  if (score < 80) {
    return {
      name: "中高風險",
      image: "./assets/elevated-risk-ghost.png",
      text: "你偏向以便利性作為主要考量，可能在不知不覺中留下較多數位足跡。",
      paragraphs: [
        "你偏向以便利性作為主要考量，可能在不知不覺中留下較多數位足跡。部分連線與服務選擇，會讓你的資料流向超出原本預期的範圍。",
        "仍要留意個資外洩風險，個資外洩後恐造成你的資料被拼貼出你的個人樣貌，像是你在幾月幾號去了哪裡、日常消費習慣如何、朋友群有誰。很恐怖吧～",
        "你的數位足跡透過你的網路使用習慣，拼貼出你的完整樣貌，就容易遭詐騙集團鎖定，為你量身訂做詐騙方案，造成財損ＱＱ",
        "越多的台灣人資料被中國蒐集走，他們就會歸納出一套「台灣人行為模式」，對台灣人精準投放政治假訊息，間接提升國安風險。（怕）"
      ]
    };
  }

  return {
    name: "高風險",
    image: "./assets/high-risk-ghost.png",
    text: "你習慣優先追求快速與方便，較少留意服務背後的資料處理方式。",
    paragraphs: [
      "你習慣優先追求快速與方便，較少留意服務背後的資料處理方式。長期下來，你的使用行為、偏好與個人資訊可能更容易被完整描繪。",
      "你的數位足跡透過你的網路使用習慣，拼貼出你的完整樣貌，就容易遭詐騙集團鎖定，為你量身訂做詐騙方案。",
      "陸委會指出，中國以《網絡安全法》、《國家安全法》、《數據安全法》、《反間諜法》等「中國業者須配合國家安全工作」的法規，對網路使用者進行高強度管制。如個人數據未做好保護，個人數據恐被「送中」。你能想像你的個資被一個極權國家高度掌控嗎？！",
      "如後續有去中國旅遊的規劃，可能因個資及搜尋紀錄提前被中國政府得知，而在機場被留置盤查，嚴重的話會違反《國家安全法》而被送上法庭。"
    ]
  };
}

function updateHud() {
}

function updateFooter() {
  backButton.disabled = state.mode === "start";
  backButton.classList.toggle("hidden", state.mode === "start");
}

function goBack() {
  if (state.mode === "start") return;
  if (state.mode === "result") {
    const removed = state.answers.pop();
    if (removed) state.score -= removed.points;
    state.index = questions.length - 1;
    renderQuestion();
    return;
  }

  if (state.mode === "terms") {
    const removed = state.answers.pop();
    if (removed) state.score -= removed.points;
    state.pendingNetwork = null;
    state.index = 0;
    renderQuestion();
    return;
  }

  const removed = state.answers.pop();
  if (removed) state.score -= removed.points;
  if (removed && removed.id === "terms" && state.pendingNetwork) {
    state.index = 0;
    renderTerms(state.pendingNetwork);
    return;
  }
  if (state.index > 0) state.index -= 1;
  if (state.answers.length === 0 && state.index === 0) renderQuestion();
  else renderQuestion();
}

function restart() {
  state.index = 0;
  state.score = 0;
  state.answers = [];
  state.pendingNetwork = null;
  renderStart();
}

backButton.addEventListener("click", goBack);
restartButton.addEventListener("click", restart);

renderStart();
