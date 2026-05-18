/**
 * Inner Personality Quiz  -  隠れ性癖診断 v2
 *
 * 3軸スコアリング:
 *   軸A: 主導(aDom) <-> 反応(aSub)   -- D/s スペクトル理論
 *   軸B: 感情(bEmo) <-> 感覚(bSen)   -- Morin コア・エロティック・テーマ
 *   軸C: 融合(cMer) <-> 独立(cInd)   -- 愛着理論
 */

// ===== 12問 (軸ごと4問・弱/中/強/極) =====
const questions = [

  // ---- 軸A  弱 ----
  {
    text: "グループLINEで話し合いになったとき、あなたは？",
    choices: [
      { label: "自分がまとめ役になって仕切りたい",             scores: { aDom: 2 } },
      { label: "案は出すが、最終決定は誰かに委ねる",           scores: { aDom: 1, cInd: 1 } },
      { label: "誰かがリードしてくれると自然と安心する",       scores: { aSub: 1, cMer: 1 } },
      { label: "特に何もしない。流れに乗るだけ",               scores: { aSub: 2 } },
    ],
  },

  // ---- 軸B  弱 ----
  {
    text: "初対面の人に惹かれるとき、最初に気になるのは？",
    choices: [
      { label: "話の内容や価値観、その人の「物語」",           scores: { bEmo: 2 } },
      { label: "表情や声に滲み出る感情の揺れ",                 scores: { bEmo: 1, cMer: 1 } },
      { label: "声のトーン、仕草、全体の感触",                 scores: { bSen: 1, cInd: 1 } },
      { label: "目が合った瞬間の、あの電流のような感覚",       scores: { bSen: 2 } },
    ],
  },

  // ---- 軸C  弱 ----
  {
    text: "好きな人との連絡頻度、理想はどれ？",
    choices: [
      { label: "起きてから寝るまで、ずっとつながっていたい",   scores: { cMer: 2 } },
      { label: "毎日連絡はしたい、返信は気が向いたらでいい",   scores: { cMer: 1, aSub: 1 } },
      { label: "会いたくなったときに連絡できればそれでいい",   scores: { cInd: 1, aDom: 1 } },
      { label: "連絡の頻度より、会ったときの濃さが全て",       scores: { cInd: 2 } },
    ],
  },

  // ---- 軸A  中 ----
  {
    text: "旅行の計画を立てるとき、どちらが近い？",
    choices: [
      { label: "全部自分で決めたい。任せてくれた方が燃える",   scores: { aDom: 2 } },
      { label: "提案はするが、相手の意見を聞いて最終判断",     scores: { aDom: 1, bEmo: 1 } },
      { label: "「ここ行こう」と引っ張ってくれると嬉しい",     scores: { aSub: 1, bEmo: 1 } },
      { label: "計画なんてどうでもいい、流れに身を任せたい",   scores: { aSub: 2 } },
    ],
  },

  // ---- 軸B  中 ----
  {
    text: "記憶に深く残っている体験はどんなもの？",
    choices: [
      { label: "誰かと深夜まで語り合った、あの会話",           scores: { bEmo: 2 } },
      { label: "涙が出るほど感動した、あの映画や音楽",         scores: { bEmo: 1, cMer: 1 } },
      { label: "肌で感じた、あの場所の空気や温度",             scores: { bSen: 1, cInd: 1 } },
      { label: "全身が震えた、あの衝動的な瞬間",               scores: { bSen: 2 } },
    ],
  },

  // ---- 軸C  中 ----
  {
    text: "恋人と過ごす理想の休日は？",
    choices: [
      { label: "朝から晩まで、ずっと一緒にいたい",             scores: { cMer: 2 } },
      { label: "一緒にいるけど、それぞれ好きなことをする",     scores: { cMer: 1, cInd: 1 } },
      { label: "午後だけ会って、夜は一人でいたい",             scores: { cInd: 1, bEmo: 1 } },
      { label: "会わない日もある。だから会う日が濃くなる",     scores: { cInd: 2 } },
    ],
  },

  // ---- 軸A  強 ----
  {
    text: "口論になったとき、自分はどうなる？",
    choices: [
      { label: "絶対に引かない。論破するまで続ける",           scores: { aDom: 2 } },
      { label: "最終的に自分の意見を通したいが、話は聞く",     scores: { aDom: 1, bEmo: 1 } },
      { label: "強く出られると、つい折れてしまう",             scores: { aSub: 1, bEmo: 1 } },
      { label: "争いが嫌。全て相手に合わせて終わらせたい",     scores: { aSub: 2 } },
    ],
  },

  // ---- 軸B  強 ----
  {
    text: "恋愛で「最もドキドキした」のはどんな場面？",
    choices: [
      { label: "深夜、二人で本音を全部話したあの夜",           scores: { bEmo: 2 } },
      { label: "相手が泣いているのを、黙って抱きしめた瞬間",   scores: { bEmo: 1, cMer: 1 } },
      { label: "手が触れた瞬間、頭が真っ白になったあの感覚",   scores: { bSen: 1, cMer: 1 } },
      { label: "衝動に任せて、気づいたら動いていた瞬間",       scores: { bSen: 2 } },
    ],
  },

  // ---- 軸C  強 ----
  {
    text: "自分の「見せたくない部分」について、あなたは？",
    choices: [
      { label: "全部見せたい。隠しごとゼロの関係がいい",       scores: { cMer: 2 } },
      { label: "深い部分は見せたいが、少しは謎も持っていたい", scores: { cMer: 1, cInd: 1 } },
      { label: "大事な核心部分は、絶対に守っておきたい",       scores: { cInd: 1, aDom: 1 } },
      { label: "完全に理解されることは、むしろ怖い",           scores: { cInd: 2 } },
    ],
  },

  // ---- 軸A  極 ----
  {
    text: "親密な関係の中で、最もゾクっとする瞬間は？",
    choices: [
      { label: "相手を完全にコントロールしている、あの感覚",   scores: { aDom: 2 } },
      { label: "相手が自分だけを求めて、自分がリードする瞬間", scores: { aDom: 1, cMer: 1 } },
      { label: "全てを委ねて、相手に決めてもらえる安心感",     scores: { aSub: 1, cMer: 1 } },
      { label: "相手に完全に支配されている、あの感覚",         scores: { aSub: 2 } },
    ],
  },

  // ---- 軸B  極 ----
  {
    text: "最も深いところで「求めている」のはどれ？",
    choices: [
      { label: "魂レベルで、誰かと完全に理解し合うこと",       scores: { bEmo: 2 } },
      { label: "「この人だけは違う」と特別視されること",        scores: { bEmo: 1, cMer: 1 } },
      { label: "全身の感覚が鋭くなる、あの刺激の瞬間",         scores: { bSen: 1, cMer: 1 } },
      { label: "理性が溶けていく、あの感覚の極致",             scores: { bSen: 2 } },
    ],
  },

  // ---- 軸C  極 ----
  {
    text: "あなたにとって「究極の親密さ」とは？",
    choices: [
      { label: "相手と完全に溶け合い、境界がなくなること",     scores: { cMer: 2 } },
      { label: "相手の全てを知り、自分も全て受け入れてもらうこと", scores: { cMer: 1, bEmo: 1 } },
      { label: "相手を深く知りながら、自分らしさも保っていること", scores: { cInd: 1, bEmo: 1 } },
      { label: "絶対に理解されない部分を持ちながら、愛されること", scores: { cInd: 2 } },
    ],
  },
];

// ===== 8タイプ定義 =====
const resultTypes = [
  {
    id: "empress",
    label: "クモ",
    sprite: "assets/characters/empress.png",
    catch: "愛しながら、飲み込む",
    axes: { A: "Dom", B: "Emo", C: "Mer" },
    desc: "愛情の深さと支配欲が表裏一体。相手を心から愛しているからこそ、全てを掌握したくなる。執着を「愛」と呼び、相手の全てを知り尽くして初めて安心できる。その熱量は異常なほど激しく、気づけば相手を完全に包囲している。",
    tags: ["#執着型愛情", "#感情支配", "#重めな愛", "#深淵の溺愛"],
    compat: {
      best:   { typeId: "lover",    reason: "感情の深さが共鳴し、支配と服従が鏡のように噛み合う。互いを深みへ引き込む、危険なほど相性がいい。" },
      danger: { typeId: "fool",     reason: "感情の重さと刺激追求の軽さが衝突。どちらも消耗し、関係が爆発しやすい。" },
    },
  },
  {
    id: "magician",
    label: "ヘビ",
    sprite: "assets/characters/magician.png",
    catch: "距離から、糸を引く",
    axes: { A: "Dom", B: "Emo", C: "Ind" },
    desc: "感情で動きながら、決して手の内を明かさない。相手を理解し尽くしてから動く慎重さと、適度な距離から静かに操る技術を持つ。冷たく見えるが、内心は誰よりも燃えている。その謎めいた磁力が、相手を引き寄せ続ける。",
    tags: ["#感情操作", "#ミステリアス", "#計算された愛情", "#冷熱両面"],
    compat: {
      best:   { typeId: "moon",     reason: "互いに距離を保ちながら、感情の深さで静かに共鳴する。言葉より沈黙で理解し合える稀な関係。" },
      danger: { typeId: "devil",    reason: "感覚優先で境界が曖昧な相手の「溶け方」に、計算的な自分が翻弄される。" },
    },
  },
  {
    id: "force",
    label: "クロヒョウ",
    sprite: "assets/characters/force.png",
    catch: "感覚で征服し、溶ける",
    axes: { A: "Dom", B: "Sen", C: "Mer" },
    desc: "感覚的な支配欲と、相手と溶け合いたい融合願望が同居する矛盾した欲求。圧倒的な存在感で相手を引き込みながら、その感覚の渦の中に自分も溶け込んでいく。征服しながら、されている。その逆説こそが快楽の核心。",
    tags: ["#感覚の支配者", "#征服と融合", "#本能優先", "#矛盾した欲望"],
    compat: {
      best:   { typeId: "devil",    reason: "感覚と融合の波長が完璧に一致。支配と陶酔が循環し、どこまでも深みにはまっていく。" },
      danger: { typeId: "magician", reason: "知的な距離感と計算に、本能で動く自分が苛立ちを覚える。" },
    },
  },
  {
    id: "chariot",
    label: "ウマ",
    sprite: "assets/characters/chariot.png",
    catch: "欲望のまま、疾走する",
    axes: { A: "Dom", B: "Sen", C: "Ind" },
    desc: "ルールも束縛も意に介さない。感覚に従い、欲望の赴くままに動く。誰にも縛られず、しかし確かに誰かを引きつける磁力を持つ。自由であることが最大の武器であり、最も危険な誘惑でもある。",
    tags: ["#自由奔放", "#感覚至上主義", "#束縛拒否", "#本能の化身"],
    compat: {
      best:   { typeId: "fool",     reason: "刺激を追う同志として波長が完璧に合う。互いの自由を侵さず、共に疾走できる唯一の相手。" },
      danger: { typeId: "empress",  reason: "感情の重さと束縛に、自分の自由が窒息しそうになる。" },
    },
  },
  {
    id: "lover",
    label: "イルカ",
    sprite: "assets/characters/lover.png",
    catch: "感情の渦に、全てを委ねる",
    axes: { A: "Sub", B: "Emo", C: "Mer" },
    desc: "愛することに全力投球。相手の感情を自分のものとして受け取り、共に溺れることに喜びを感じる。深みにはまることを恐れず、むしろ求めている。その純粋な没入感は誰をも惹きつけるが、自分が消えそうになることもある。",
    tags: ["#全力溺愛", "#感情の渦", "#純粋な没入", "#一途すぎる"],
    compat: {
      best:   { typeId: "empress",  reason: "支配と服従が完璧に噛み合い、感情の共鳴が止まらない。互いを深みへと引き込む絆。" },
      danger: { typeId: "chariot",  reason: "感情の重さを理解されず、軽さに傷つく。追いかけるほど離れていく。" },
    },
  },
  {
    id: "moon",
    label: "フクロウ",
    sprite: "assets/characters/moon.png",
    catch: "陰から、ひそかに崇拝する",
    axes: { A: "Sub", B: "Emo", C: "Ind" },
    desc: "誰よりも深く感じるが、それを見せない。距離を置きながら相手を観察し、心の中で密かに崇め続ける。表面上は淡白でも、内側では誰も知らない感情の嵐が吹いている。その静けさの裏に、燃え尽きそうな熱がある。",
    tags: ["#内なる崇拝", "#秘密の感情", "#観察者", "#距離の美学"],
    compat: {
      best:   { typeId: "magician", reason: "互いの「見せない感情」が静かに共鳴する。言葉より沈黙で理解し合える、稀な関係。" },
      danger: { typeId: "lover",    reason: "感情の爆発量に圧倒され、自分の空間が侵食される恐怖を感じる。" },
    },
  },
  {
    id: "devil",
    label: "キツネ",
    sprite: "assets/characters/devil.png",
    catch: "快楽に溶け、消えていく",
    axes: { A: "Sub", B: "Sen", C: "Mer" },
    desc: "感覚的な快楽の中に自分を失うことへの抵抗がない。相手と溶け合いながら刺激の波に身を任せ、「自分」の輪郭が曖昧になるほど没入することに恐怖より快楽を見出す。境界のなさが、最も深い喜びになる。",
    tags: ["#感覚への溺没", "#境界の消失", "#快楽至上主義", "#危険な融合"],
    compat: {
      best:   { typeId: "force",    reason: "征服と陶酔が完璧に噛み合い、支配する側と溶ける側が循環していく。" },
      danger: { typeId: "magician", reason: "感情的な計算と距離感に、素直に溶けようとする自分が傷つく。" },
    },
  },
  {
    id: "fool",
    label: "クラゲ",
    sprite: "assets/characters/fool.png",
    catch: "刺激を追い、さまよい続ける",
    axes: { A: "Sub", B: "Sen", C: "Ind" },
    desc: "特定の誰かに縛られることなく、常に新しい刺激と感覚を求めて動き続ける。自由に見えるが、実は「完全に安心できる場所」を求めて漂っている。その放浪の中に、本物の孤独が隠れている。",
    tags: ["#刺激中毒", "#自由な漂流", "#隠れた孤独", "#永遠の旅人"],
    compat: {
      best:   { typeId: "chariot",  reason: "刺激追求の波長が完璧に一致。互いの自由を認め合い、共に疾走できる唯一の相手。" },
      danger: { typeId: "empress",  reason: "重い感情の渦に飲み込まれ、自由を奪われる恐怖を感じる。" },
    },
  },
];

// typeId -> type オブジェクトのマップ
const typeMap = Object.fromEntries(resultTypes.map((t) => [t.id, t]));

// ===== タイプ判定 =====
function determineType(sc) {
  const A = sc.aDom >= sc.aSub ? "Dom" : "Sub";
  const B = sc.bEmo >= sc.bSen ? "Emo" : "Sen";
  const C = sc.cMer >= sc.cInd ? "Mer" : "Ind";
  return resultTypes.find((t) => t.axes.A === A && t.axes.B === B && t.axes.C === C);
}

// ===== State =====
let currentIndex  = 0;
let currentResult = null;
const scores = { aDom: 0, aSub: 0, bEmo: 0, bSen: 0, cMer: 0, cInd: 0 };

// ===== DOM =====
const screenStart  = document.getElementById("screen-start");
const screenQuiz   = document.getElementById("screen-quiz");
const screenResult = document.getElementById("screen-result");

const totalCountEl         = document.getElementById("total-count");
const progressBar          = document.getElementById("progress-bar");
const questionCountEl      = document.getElementById("question-count");
const questionTextEl       = document.getElementById("question-text");
const choicesEl            = document.getElementById("choices");

const resultSpriteEl       = document.getElementById("result-sprite");
const resultTypeEl         = document.getElementById("result-type");
const resultCatchEl        = document.getElementById("result-catch");
const resultDescEl         = document.getElementById("result-desc");
const resultTagsEl         = document.getElementById("result-tags");
const compatBestTypeEl     = document.getElementById("compat-best-type");
const compatBestReasonEl   = document.getElementById("compat-best-reason");
const compatDangerTypeEl   = document.getElementById("compat-danger-type");
const compatDangerReasonEl = document.getElementById("compat-danger-reason");

// ===== Screen =====
function showScreen(el) {
  [screenStart, screenQuiz, screenResult].forEach((s) => s.classList.remove("active"));
  el.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== Quiz =====
function initQuiz() {
  currentIndex  = 0;
  currentResult = null;
  Object.keys(scores).forEach((k) => (scores[k] = 0));
  showScreen(screenQuiz);
  renderQuestion();
}

function renderQuestion() {
  const q   = questions[currentIndex];
  const pct = (currentIndex / questions.length) * 100;

  progressBar.style.width     = pct + "%";
  questionCountEl.textContent = `Q${currentIndex + 1} / ${questions.length}`;
  questionTextEl.textContent  = q.text;

  choicesEl.innerHTML = "";
  q.choices.forEach((c) => {
    const btn = document.createElement("button");
    btn.className   = "choice-btn";
    btn.textContent = c.label;
    btn.addEventListener("click", () => {
      // 連打防止
      choicesEl.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));
      btn.classList.add("selected");
      setTimeout(() => selectChoice(c.scores), 260);
    });
    choicesEl.appendChild(btn);
  });
}

function selectChoice(choiceScores) {
  Object.entries(choiceScores).forEach(([key, val]) => { scores[key] += val; });
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    progressBar.style.width = "100%";
    showResult();
  }
}

// ===== Result =====
function showResult() {
  currentResult = determineType(scores);

  resultSpriteEl.src = currentResult.sprite;
  resultSpriteEl.alt = currentResult.label;
  resultTypeEl.textContent  = currentResult.label;
  resultCatchEl.textContent = `"${currentResult.catch}"`;
  resultDescEl.textContent  = currentResult.desc;

  resultTagsEl.innerHTML = "";
  currentResult.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className   = "tag";
    span.textContent = tag;
    resultTagsEl.appendChild(span);
  });

  const best   = typeMap[currentResult.compat.best.typeId];
  const danger = typeMap[currentResult.compat.danger.typeId];

  compatBestTypeEl.textContent     = best.label;
  compatBestReasonEl.textContent   = currentResult.compat.best.reason;
  compatDangerTypeEl.textContent   = danger.label;
  compatDangerReasonEl.textContent = currentResult.compat.danger.reason;

  showScreen(screenResult);
}

// ===== Share =====
function shareResult() {
  if (!currentResult) return;
  const best = typeMap[currentResult.compat.best.typeId];
  const text =
    `【隠れ性癖診断】\n` +
    `私のタイプは「${currentResult.label}」\n` +
    `${currentResult.catch}\n\n` +
    `最高相性：${best.label}\n` +
    `${location.href}\n` +
    `#隠れ性癖診断`;

  if (navigator.share) {
    navigator.share({ title: "隠れ性癖診断", text }).catch(() => {});
  } else {
    window.open(
      "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text),
      "_blank",
      "noopener,noreferrer"
    );
  }
}

// ===== Events =====
document.getElementById("btn-start").addEventListener("click", initQuiz);
document.getElementById("btn-retry").addEventListener("click", initQuiz);
document.getElementById("btn-share").addEventListener("click", shareResult);

// init
totalCountEl.textContent = questions.length;
